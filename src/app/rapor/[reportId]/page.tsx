import React, { cache } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Footer } from "@/components/footer";
import { ReportDashboard } from "@/components/report-view/report-dashboard";
import { ReportByIdError } from "@/components/report-view/report-by-id-error";
import { ReportPanelFrameBridge } from "@/components/report-view/report-panel-frame-bridge";
import { fetchReportById } from "@/lib/growb-report-server";
import { parseReportFrameAncestors } from "@/lib/security-headers";

export const dynamic = "force-dynamic";

interface ReportByIdPageProps {
  params: {
    reportId: string;
  };
  searchParams?: {
    gorunum?: string | string[];
  };
}

function isPanelView(searchParams?: { gorunum?: string | string[] }): boolean {
  const value = searchParams?.gorunum;
  if (Array.isArray(value)) {
    return value.includes("panel");
  }
  return value === "panel";
}

const getReportForRequest = cache(async (reportId: string) => {
  return fetchReportById(reportId);
});

export async function generateMetadata({ params }: ReportByIdPageProps): Promise<Metadata> {
  const result = await getReportForRequest(params.reportId);

  const noIndexRobots: Metadata["robots"] = {
    index: false,
    follow: false,
  };

  if (result.status === "ok") {
    const label = result.data.domain || "Web Sitesi";
    return {
      title: `${label} — Performans Raporu`,
      description: `${label} için GrowB Dijital web sitesi performans, hız, SEO ve teknik analiz raporu.`,
      robots: noIndexRobots,
    };
  }

  if (result.status === "not_found") {
    return {
      title: "Rapor Bulunamadı",
      description: "Aradığınız performans raporu bulunamadı veya bağlantı geçersiz.",
      robots: noIndexRobots,
    };
  }

  return {
    title: "Rapor Yüklenemiyor",
    description: "GrowB Dijital performans raporuna şu anda ulaşılamıyor.",
    robots: noIndexRobots,
  };
}

export default async function ReportByIdPage({ params, searchParams }: ReportByIdPageProps) {
  const panelMode = isPanelView(searchParams);
  const result = await getReportForRequest(params.reportId);

  if (panelMode) {
    const allowedOrigins = parseReportFrameAncestors(process.env.REPORT_FRAME_ANCESTORS);

    return (
      <ReportPanelFrameBridge
        status={result.status === "ok" ? "ready" : "error"}
        allowedOrigins={allowedOrigins}
      >
        <main id="main-content" className="w-full">
          {result.status === "ok" ? (
            <ReportDashboard
              report={result.data.report}
              url={result.data.url}
              domain={result.data.domain}
              reportDate={result.data.reportDate}
              variant="panel"
            />
          ) : (
            <ReportByIdError
              kind={result.status === "not_found" ? "not_found" : "error"}
              variant="panel"
            />
          )}
        </main>
      </ReportPanelFrameBridge>
    );
  }

  return (
    <div className="flex min-h-dvh flex-col bg-[#0A0A0A] text-[#FFFDF5]">
      <header className="w-full border-b border-white/10 bg-[#0A0A0A]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 pr-44 sm:px-6 sm:py-5 sm:pr-72 lg:px-8">
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <Link
              href="/"
              className="group inline-flex items-center rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC300]"
            >
              <span className="font-sans text-2xl font-black tracking-tight text-white transition-opacity group-hover:opacity-90">
                Growb<span className="text-[#FFC300]">.</span>
              </span>
            </Link>

            <span aria-hidden="true" className="hidden h-5 w-px bg-white/15 sm:inline-block" />

            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-bold text-neutral-300 transition-colors hover:border-[#FFC300]/40 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#FFC300]" aria-hidden="true" />
              <span>Ana Sayfa</span>
            </Link>
          </div>
        </div>
      </header>

      <main id="main-content" className="flex-1 py-4 sm:py-6">
        {result.status === "ok" ? (
          <ReportDashboard
            report={result.data.report}
            url={result.data.url}
            domain={result.data.domain}
            reportDate={result.data.reportDate}
            variant="public"
          />
        ) : (
          <ReportByIdError
            kind={result.status === "not_found" ? "not_found" : "error"}
            variant="public"
          />
        )}
      </main>

      <Footer />
    </div>
  );
}
