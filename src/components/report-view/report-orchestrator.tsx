"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AlertTriangle, ArrowLeft, MessageSquare, RefreshCw } from "lucide-react";
import {
  REPORT_SESSION_PREFIX,
  type ClientApiErrorResponse,
  type ClientReportDocument,
  type CreateReportClientResponse,
  type CreateReportRequestPayload,
  type JobStatusClientResponse,
  getErrorMessageTr,
  isValidReportGoal,
} from "@/lib/growb-report-types";
import { SITE_CONFIG } from "@/lib/site-config";
import { ReportLoadingStage } from "./report-loading-stage";
import { ReportDashboard } from "./report-dashboard";

const RESULT_CACHE_PREFIX = "growb_report_result_";
const POLL_INTERVAL_MS = 2500;
const CONFLICT_RETRY_DELAY_MS = 1500;
const MAX_CONFLICT_RETRIES = 3;

interface CachedReportResult {
  report: ClientReportDocument;
  url?: string;
  domain?: string;
  reportDate?: string;
}

type CreateInitiationResult =
  | {
      ok: true;
      outcome: CreateReportClientResponse;
      payload: CreateReportRequestPayload;
    }
  | {
      ok: false;
      code?: string;
      messageTr: string;
    };

/**
 * CRITICAL React 18 StrictMode Protection:
 * Module-level Map keyed by request token ensures double-invocation of useEffect
 * NEVER fires duplicate POST /api/reports calls (preventing double quota consumption).
 */
const inflightCreateRequests = new Map<string, Promise<CreateInitiationResult>>();
const retryListeners = new Map<string, Set<(attempt: number) => void>>();

function notifyRetryAttempt(token: string, attempt: number): void {
  const listeners = retryListeners.get(token);
  if (!listeners) return;
  listeners.forEach((cb) => cb(attempt));
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

function extractDomainSafe(rawUrl?: string): string | undefined {
  if (!rawUrl) return undefined;
  try {
    return new URL(rawUrl).hostname.replace(/^www\./, "");
  } catch {
    return undefined;
  }
}

function parseSessionPayload(rawJson: string): CreateReportRequestPayload | null {
  try {
    const parsed = JSON.parse(rawJson) as Record<string, unknown>;
    if (!parsed || typeof parsed.url !== "string" || typeof parsed.phone !== "string") {
      return null;
    }
    const clean: CreateReportRequestPayload = {
      url: parsed.url.trim(),
      phone: parsed.phone.trim(),
    };
    if (typeof parsed.sector === "string" && parsed.sector.trim().length > 0) {
      clean.sector = parsed.sector.trim().slice(0, 80);
    }
    if (isValidReportGoal(parsed.goal)) {
      clean.goal = parsed.goal;
    }
    return clean;
  } catch {
    return null;
  }
}

function readCachedReport(token: string): CachedReportResult | null {
  try {
    const raw = window.sessionStorage.getItem(`${RESULT_CACHE_PREFIX}${token}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachedReportResult;
    if (parsed && parsed.report && Array.isArray(parsed.report.sections)) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

function writeCachedReport(token: string, entry: CachedReportResult): void {
  try {
    window.sessionStorage.setItem(`${RESULT_CACHE_PREFIX}${token}`, JSON.stringify(entry));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

async function initiateReportOnce(
  token: string,
  payload: CreateReportRequestPayload
): Promise<CreateInitiationResult> {
  const existing = inflightCreateRequests.get(token);
  if (existing) {
    return existing;
  }

  const requestPromise = (async (): Promise<CreateInitiationResult> => {
    for (let attempt = 0; attempt <= MAX_CONFLICT_RETRIES; attempt += 1) {
      if (attempt > 0) {
        notifyRetryAttempt(token, attempt);
        await sleep(CONFLICT_RETRY_DELAY_MS);
      }

      let response: Response;
      try {
        response = await fetch("/api/reports", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(payload),
          cache: "no-store",
        });
      } catch {
        return {
          ok: false,
          code: "UPSTREAM_UNREACHABLE",
          messageTr: getErrorMessageTr("UPSTREAM_UNREACHABLE"),
        };
      }

      let jsonBody: unknown = null;
      try {
        jsonBody = await response.json();
      } catch {
        jsonBody = null;
      }

      if (response.ok && jsonBody && typeof jsonBody === "object") {
        const data = jsonBody as CreateReportClientResponse;
        if (data.kind === "report") {
          writeCachedReport(token, {
            report: data.report,
            url: data.url || payload.url,
            domain: data.domain || extractDomainSafe(payload.url),
            reportDate: data.reportDate,
          });
        }
        return {
          ok: true,
          outcome: data,
          payload,
        };
      }

      const errObj = (jsonBody ?? {}) as Partial<ClientApiErrorResponse>;
      const errCode = typeof errObj.code === "string" ? errObj.code : undefined;

      // Per OpenAPI spec: 409 REPORT_ALREADY_QUEUED retries up to 3 times with 1.5s delay
      if (
        (response.status === 409 || errCode === "REPORT_ALREADY_QUEUED") &&
        attempt < MAX_CONFLICT_RETRIES
      ) {
        continue;
      }

      return {
        ok: false,
        code: errCode,
        messageTr:
          (typeof errObj.messageTr === "string" && errObj.messageTr.trim()) ||
          getErrorMessageTr(errCode),
      };
    }

    return {
      ok: false,
      code: "REPORT_ALREADY_QUEUED",
      messageTr: getErrorMessageTr("REPORT_ALREADY_QUEUED"),
    };
  })();

  inflightCreateRequests.set(token, requestPromise);
  return requestPromise;
}

type OrchestratorState =
  | {
      phase: "loading";
      jobStatus: "initiating" | "queued" | "running";
      targetUrl?: string;
      targetDomain?: string;
    }
  | {
      phase: "ready";
      report: ClientReportDocument;
      url?: string;
      domain?: string;
      reportDate?: string;
    }
  | {
      phase: "error";
      titleTr: string;
      messageTr: string;
      code?: string;
    };

export const ReportOrchestrator: React.FC = () => {
  const searchParams = useSearchParams();
  const reqToken = searchParams.get("req")?.trim() || "";
  const urlJobId = searchParams.get("id")?.trim() || "";

  const [activeJobId, setActiveJobId] = useState<string | null>(urlJobId || null);
  const [retryAttempt, setRetryAttempt] = useState(0);
  const [state, setState] = useState<OrchestratorState>({
    phase: "loading",
    jobStatus: urlJobId ? "queued" : "initiating",
  });

  // Sync direct navigation to /rapor?id=...
  useEffect(() => {
    if (urlJobId) {
      setActiveJobId(urlJobId);
    }
  }, [urlJobId]);

  // Effect 1: Handle /rapor?req=<token> creation flow (when no jobId yet)
  useEffect(() => {
    if (urlJobId) {
      return;
    }

    if (!reqToken) {
      setState({
        phase: "error",
        titleTr: "Analiz Bağlantısı Eksik veya Geçersiz",
        messageTr:
          "Görüntülenecek bir analiz isteği bulunamadı. Ana sayfadan web sitenizin adresini girerek hemen ücretsiz performans analizi başlatabilirsiniz.",
        code: "MISSING_PARAMS",
      });
      return;
    }

    // 1. Check cached 200 report result in sessionStorage first (handles F5 refresh cleanly)
    const cached = readCachedReport(reqToken);
    if (cached) {
      setState({
        phase: "ready",
        report: cached.report,
        url: cached.url,
        domain: cached.domain,
        reportDate: cached.reportDate,
      });
      return;
    }

    // 2. Read request payload stored by the homepage modal
    let rawSession: string | null = null;
    try {
      rawSession = window.sessionStorage.getItem(`${REPORT_SESSION_PREFIX}${reqToken}`);
    } catch {
      rawSession = null;
    }

    const payload = rawSession ? parseSessionPayload(rawSession) : null;
    if (!payload) {
      setState({
        phase: "error",
        titleTr: "Analiz Oturumu Bulunamadı",
        messageTr:
          "Bu analiz bağlantısına ait oturum bilgisi sona ermiş veya farklı bir sekmede açılmış. Lütfen ana sayfadan yeni bir analiz başlatın.",
        code: "SESSION_EXPIRED",
      });
      return;
    }

    let cancelled = false;
    setState({
      phase: "loading",
      jobStatus: "initiating",
      targetUrl: payload.url,
      targetDomain: extractDomainSafe(payload.url),
    });

    const onRetry = (attempt: number) => {
      if (!cancelled) {
        setRetryAttempt(attempt);
      }
    };
    const setForToken = retryListeners.get(reqToken) ?? new Set();
    setForToken.add(onRetry);
    retryListeners.set(reqToken, setForToken);

    void initiateReportOnce(reqToken, payload).then((res) => {
      if (cancelled) return;

      if (!res.ok) {
        setState({
          phase: "error",
          titleTr: "Analiz Başlatılamadı",
          messageTr: res.messageTr,
          code: res.code,
        });
        return;
      }

      if (res.outcome.kind === "report") {
        setState({
          phase: "ready",
          report: res.outcome.report,
          url: res.outcome.url || res.payload.url,
          domain: res.outcome.domain || extractDomainSafe(res.payload.url),
          reportDate: res.outcome.reportDate,
        });
        return;
      }

      // 202 Accepted: silently replace URL to /rapor?id=<uuid> so F5 resumes polling
      const job = res.outcome.job;
      if (typeof window !== "undefined") {
        window.history.replaceState(null, "", `/rapor?id=${encodeURIComponent(job.id)}`);
      }

      setState({
        phase: "loading",
        jobStatus: job.status,
        targetUrl: job.url || res.payload.url,
        targetDomain: job.domain || extractDomainSafe(job.url || res.payload.url),
      });
      setActiveJobId(job.id);
    });

    return () => {
      cancelled = true;
      const listeners = retryListeners.get(reqToken);
      if (listeners) {
        listeners.delete(onRetry);
        if (listeners.size === 0) {
          retryListeners.delete(reqToken);
        }
      }
    };
  }, [reqToken, urlJobId]);

  // Effect 2: Poll GET /api/reports/<activeJobId> every 2.5s until succeeded or failed
  useEffect(() => {
    if (!activeJobId) {
      return;
    }

    let cancelled = false;
    let pollTimer: number | undefined;

    const pollJob = async () => {
      if (cancelled) return;

      let response: Response;
      try {
        response = await fetch(`/api/reports/${encodeURIComponent(activeJobId)}`, {
          method: "GET",
          headers: { Accept: "application/json" },
          cache: "no-store",
        });
      } catch {
        if (!cancelled) {
          pollTimer = window.setTimeout(pollJob, POLL_INTERVAL_MS);
        }
        return;
      }

      let jsonBody: unknown = null;
      try {
        jsonBody = await response.json();
      } catch {
        jsonBody = null;
      }

      if (cancelled) return;

      if (!response.ok) {
        const errObj = (jsonBody ?? {}) as Partial<ClientApiErrorResponse>;
        const errCode = typeof errObj.code === "string" ? errObj.code : undefined;
        setState({
          phase: "error",
          titleTr: "Rapor Durumu Alınamadı",
          messageTr:
            (typeof errObj.messageTr === "string" && errObj.messageTr.trim()) ||
            getErrorMessageTr(errCode),
          code: errCode,
        });
        return;
      }

      const jobData = jsonBody as JobStatusClientResponse;

      if (jobData.status === "succeeded" && jobData.report) {
        setState({
          phase: "ready",
          report: jobData.report,
          url: jobData.url,
          domain: jobData.domain || extractDomainSafe(jobData.url),
          reportDate: jobData.reportDate,
        });
        return;
      }

      if (jobData.status === "failed") {
        setState({
          phase: "error",
          titleTr: "Web Sitesi Analizi Tamamlanamadı",
          messageTr:
            (typeof jobData.errorTr === "string" && jobData.errorTr.trim()) ||
            getErrorMessageTr("REPORT_FAILED"),
          code: "REPORT_FAILED",
        });
        return;
      }

      // Still queued or running -> keep live timer & activity steps running and poll again in 2.5s
      setState((prev) => ({
        phase: "loading",
        jobStatus: jobData.status === "running" ? "running" : "queued",
        targetUrl: jobData.url || (prev.phase === "loading" ? prev.targetUrl : undefined),
        targetDomain:
          jobData.domain ||
          extractDomainSafe(jobData.url) ||
          (prev.phase === "loading" ? prev.targetDomain : undefined),
      }));

      pollTimer = window.setTimeout(pollJob, POLL_INTERVAL_MS);
    };

    void pollJob();

    return () => {
      cancelled = true;
      if (pollTimer !== undefined) {
        window.clearTimeout(pollTimer);
      }
    };
  }, [activeJobId]);

  if (state.phase === "ready") {
    return (
      <ReportDashboard
        report={state.report}
        url={state.url}
        domain={state.domain}
        reportDate={state.reportDate}
      />
    );
  }

  if (state.phase === "error") {
    return (
      <section
        role="alert"
        data-testid="report-error-view"
        className="mx-auto w-full max-w-2xl px-4 py-12 sm:px-6 sm:py-16"
      >
        <div className="overflow-hidden rounded-[2rem] border border-amber-500/30 bg-[#131313] p-6 text-center shadow-2xl sm:p-10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-amber-500/35 bg-amber-500/15 text-[#FFC300]">
            <AlertTriangle className="h-8 w-8" aria-hidden="true" />
          </div>

          <h1 className="mt-5 font-sans text-2xl font-black tracking-tight text-white sm:text-3xl">
            {state.titleTr}
          </h1>

          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-neutral-300 sm:text-base">
            {state.messageTr}
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FFC300] px-7 py-3.5 text-sm font-black text-[#0A0A0A] shadow-lg transition-all hover:bg-[#FFA000] sm:w-auto"
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              <span>Yeni Analiz Başlat</span>
            </Link>

            <a
              href={SITE_CONFIG.getWhatsappUrl(
                "Merhaba GrowB Dijital, web sitesi performans analizi hakkında destek almak istiyorum."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:border-[#FFC300]/40 hover:text-[#FFC300] sm:w-auto"
            >
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              <span>Ekibimize Ulaşın</span>
            </a>
          </div>

          <div className="mt-6 border-t border-white/10 pt-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-neutral-400 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Ana Sayfaya Dön</span>
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <ReportLoadingStage
      targetUrl={state.targetUrl}
      targetDomain={state.targetDomain}
      jobStatus={state.jobStatus}
      retryAttempt={retryAttempt}
    />
  );
};
