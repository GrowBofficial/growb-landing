import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Footer } from "@/components/footer";
import { ReportOrchestrator } from "@/components/report-view/report-orchestrator";
import { ReportLoadingStage } from "@/components/report-view/report-loading-stage";

export const metadata: Metadata = {
  title: "Web Sitesi Performans ve SEO Raporu",
  description:
    "GrowB Dijital canlı web sitesi performans, hız, SEO, erişilebilirlik ve teknik güven analiz raporu.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function RaporPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-[#0A0A0A] text-[#FFFDF5]">
      {/* Dedicated /rapor Top Bar — leaves top-right clear so the big fixed "PDF'ye Dönüştür" button never overlaps */}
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

      {/* Main Content Landmark */}
      <main id="main-content" className="flex-1 py-4 sm:py-6">
        <Suspense
          fallback={
            <ReportLoadingStage jobStatus="initiating" targetDomain="Analiz Hazırlanıyor..." />
          }
        >
          <ReportOrchestrator />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}
