"use client";

import React, { useState, useRef } from "react";
import { Gauge, ArrowUpRight, RefreshCw, ShieldCheck, Activity } from "lucide-react";
import { WebsiteAuditResult, AuditData } from "./audit/website-audit-result";
import { WebsiteAuditError } from "./audit/website-audit-error";
import { WebsiteAuditInputs } from "./audit/website-audit-inputs";
import { trackLead } from "@/lib/analytics";

export const WebsiteScoreAudit: React.FC = () => {
  const [url, setUrl] = useState("");
  const [sector, setSector] = useState("");
  const [phone, setPhone] = useState("");
  const [website, setWebsite] = useState("");
  const [kvkkConsent, setKvkkConsent] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [scanStatus, setScanStatus] = useState(
    "Google sitenizi tarıyor, 20-30 saniye sürebilir..."
  );
  const [result, setResult] = useState<AuditData | null>(null);
  const [errorInfo, setErrorInfo] = useState<string | null>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  const handleScan = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedUrl = url.trim();
    if (!trimmedUrl) {
      setErrorInfo(
        "Lütfen skorunu öğrenmek istediğiniz web sitesi adresinizi giriniz (Örn: www.firmaniz.com)."
      );
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }, 100);
      return;
    }
    if (phone && !kvkkConsent) {
      setErrorInfo(
        "Telefon numaranız ile iletişime geçebilmemiz için lütfen KVKK Aydınlatma Metni'ni onaylayınız."
      );
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }, 100);
      return;
    }

    setIsScanning(true);
    setResult(null);
    setErrorInfo(null);
    setScanStatus("Google sitenizi tarıyor, 20-30 saniye sürebilir...");

    try {
      const res = await fetch("/api/pagespeed", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: trimmedUrl }),
      });

      const data = await res.json();
      if (res.ok && data.success && data.data) {
        setResult(data.data);
        setTimeout(() => {
          resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }, 100);
        if (phone && kvkkConsent) {
          trackLead({
            formId: "speed_audit_form",
            source: "Hız & SEO Testi Bölümü",
            service: "Canlı Lighthouse Skoru",
          });
          const perf = data.data.performanceScore ?? data.data.speedScore ?? 0;
          const seo = data.data.seoScore ?? 0;
          const bp = data.data.bestPracticesScore ?? 0;
          fetch("/api/lead", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              type: "HIZ_SKORU",
              phone,
              siteUrl: trimmedUrl,
              sector: sector || "Belirtilmedi",
              notes: `Canlı PageSpeed - Performans: ${perf}/100, SEO: ${seo}/100, Best Practices: ${bp}/100, LCP: ${data.data.lcp}, FCP: ${data.data.fcp}, CLS: ${data.data.cls}`,
              source: "Hız & SEO Testi Bölümü (#skor-ogren)",
              kvkkConsent: true,
              website,
            }),
          }).catch((err) => console.error("Audit lead error:", err));
        }
      } else {
        setErrorInfo(
          data.error ||
            "Web sitenize Google sunucuları üzerinden erişilemedi. Alan adınız yayında olmayabilir."
        );
        setTimeout(() => {
          resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }, 100);
      }
    } catch (err) {
      console.error("Audit fetch error:", err);
      setErrorInfo(
        "Bağlantı zaman aşımına uğradı. Lütfen URL adresinizi kontrol edip tekrar deneyiniz."
      );
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }, 100);
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <section
      id="skor-ogren"
      className="relative overflow-hidden border-y border-white/10 bg-[#0D0D0D] py-12 font-sans text-white sm:py-16"
    >
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[400px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFC300]/5 blur-[160px]" />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-8 max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#FFC300]/30 bg-[#FFC300]/15 px-3.5 py-1.5 font-mono text-xs font-bold uppercase text-[#FFC300]">
            <Gauge className="h-4 w-4 text-[#FFC300]" />
            <span>CANLI GOOGLE PAGESPEED & CORE WEB VITALS TESTİ</span>
          </div>

          <h2 className="mb-4 text-3xl font-black tracking-tight text-white sm:text-5xl">
            Mevcut Dijital Varlığınızın
            <br />
            <span className="bg-gradient-to-r from-white via-neutral-200 to-[#FFC300] bg-clip-text text-transparent">
              Gerçek Satış ve Hız Skorunu Öğrenin.
            </span>
          </h2>

          <p className="text-sm leading-relaxed text-neutral-400 sm:text-base">
            Google Lighthouse v10 analiz motoruyla web sitenizi canlı tarıyoruz. Gerçek mobil açılış
            hızı, LCP, CLS ve teknik optimizasyon açıklarınızı şeffaf olarak görün.
          </p>
        </div>

        <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#141414] p-6 shadow-2xl sm:p-10">
          <form onSubmit={handleScan} noValidate aria-busy={isScanning} className="space-y-6">
            <WebsiteAuditInputs
              url={url}
              setUrl={setUrl}
              sector={sector}
              setSector={setSector}
              phone={phone}
              setPhone={setPhone}
              website={website}
              setWebsite={setWebsite}
              kvkkConsent={kvkkConsent}
              setKvkkConsent={setKvkkConsent}
            />

            <div className="flex flex-col items-center justify-between gap-4 pt-2 sm:flex-row">
              <div className="flex items-center gap-2 text-xs text-neutral-400">
                <ShieldCheck className="h-4 w-4 text-[#FFC300]" />
                <span>Google PageSpeed v5 API ile canlı ölçüm yapılır.</span>
              </div>

              <button
                type="submit"
                disabled={isScanning}
                className="flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#FFC300] px-8 py-3.5 text-sm font-extrabold tracking-wider text-[#0A0A0A] shadow-lg transition-all hover:bg-[#e6b000] focus-visible:ring-2 focus-visible:ring-white disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {isScanning ? (
                  <>
                    <RefreshCw className="h-4 w-4 shrink-0 animate-spin" />
                    <span>Google sitenizi tarıyor, 20-30 saniye sürebilir...</span>
                  </>
                ) : (
                  <>
                    <span>Canlı Skoru Şimdi Hesapla</span>
                    <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
                  </>
                )}
              </button>
            </div>
          </form>

          {isScanning && (
            <div
              role="status"
              aria-live="polite"
              className="animate-in fade-in mt-6 flex items-center gap-3 rounded-2xl border border-[#FFC300]/20 bg-[#FFC300]/10 p-4 text-xs text-[#FFC300] duration-300"
            >
              <Activity className="h-4 w-4 shrink-0 animate-pulse" />
              <span>{scanStatus}</span>
            </div>
          )}

          <div ref={resultsRef}>
            {errorInfo && !isScanning && <WebsiteAuditError errorInfo={errorInfo} url={url} />}
            {result && !isScanning && <WebsiteAuditResult result={result} />}
          </div>
        </div>
      </div>
    </section>
  );
};
