"use client";

import React, { useState } from "react";
import { FileDown, Loader2 } from "lucide-react";

export interface ReportPdfButtonProps {
  targetId: string;
  domain?: string;
}

function sanitizeDomainForFilename(domain?: string): string {
  if (!domain) return "analiz";
  const cleaned = domain
    .toLowerCase()
    .trim()
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "")
    .replace(/[^a-z0-9.-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  return cleaned || "analiz";
}

export const ReportPdfButton: React.FC<ReportPdfButtonProps> = ({ targetId, domain }) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorTr, setErrorTr] = useState<string | null>(null);

  const handleDownloadPdf = async () => {
    if (isGenerating) return;

    const targetEl = document.getElementById(targetId);
    if (!targetEl) {
      setErrorTr("Rapor alanı bulunamadı. Lütfen sayfayı yenileyip tekrar deneyin.");
      return;
    }

    setIsGenerating(true);
    setErrorTr(null);

    try {
      // Wait for local Inter Latin-Ext webfonts so Turkish glyphs render razor-sharp
      if (typeof document !== "undefined" && "fonts" in document) {
        await document.fonts.ready;
      }

      const [html2canvasMod, jspdfMod] = await Promise.all([
        import("html2canvas"),
        import("jspdf"),
      ]);

      const html2canvas = html2canvasMod.default;
      const JsPDF = jspdfMod.jsPDF ?? jspdfMod.default;

      const canvas = await html2canvas(targetEl, {
        scale: 2,
        useCORS: true,
        allowTaint: false,
        backgroundColor: "#0A0A0A",
        logging: false,
        windowWidth: Math.max(targetEl.scrollWidth, 1280),
        onclone: (clonedDoc) => {
          const styleEl = clonedDoc.createElement("style");
          styleEl.textContent = `
            #${targetId} * {
              transition: none !important;
              animation: none !important;
              backdrop-filter: none !important;
              -webkit-backdrop-filter: none !important;
            }
            #${targetId} [data-postit-card="true"] {
              transform: none !important;
            }
          `;
          clonedDoc.head.appendChild(styleEl);
        },
      });

      const pdf = new JsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
        compress: true,
      });

      const pageWidthMm = pdf.internal.pageSize.getWidth();
      const pageHeightMm = pdf.internal.pageSize.getHeight();
      const marginMm = 7;
      const printableWidthMm = pageWidthMm - marginMm * 2;
      const printableHeightMm = pageHeightMm - marginMm * 2;

      // Pixel height on captured canvas corresponding to one printable A4 page height
      const pxPerMm = canvas.width / printableWidthMm;
      const sliceMaxHeightPx = Math.max(1, Math.floor(printableHeightMm * pxPerMm));

      let offsetYPx = 0;
      let pageIndex = 0;

      while (offsetYPx < canvas.height) {
        if (pageIndex > 0) {
          pdf.addPage();
        }

        // Paint dark brand background (#0A0A0A) on every A4 page
        pdf.setFillColor(10, 10, 10);
        pdf.rect(0, 0, pageWidthMm, pageHeightMm, "F");

        const currentSliceHeightPx = Math.min(sliceMaxHeightPx, canvas.height - offsetYPx);

        const sliceCanvas = document.createElement("canvas");
        sliceCanvas.width = canvas.width;
        sliceCanvas.height = currentSliceHeightPx;

        const ctx = sliceCanvas.getContext("2d");
        if (ctx) {
          ctx.fillStyle = "#0A0A0A";
          ctx.fillRect(0, 0, sliceCanvas.width, sliceCanvas.height);
          ctx.drawImage(
            canvas,
            0,
            offsetYPx,
            canvas.width,
            currentSliceHeightPx,
            0,
            0,
            canvas.width,
            currentSliceHeightPx
          );
        }

        const renderedSliceHeightMm = currentSliceHeightPx / pxPerMm;
        const sliceDataUrl = sliceCanvas.toDataURL("image/jpeg", 0.94);

        pdf.addImage(
          sliceDataUrl,
          "JPEG",
          marginMm,
          marginMm,
          printableWidthMm,
          renderedSliceHeightMm,
          undefined,
          "FAST"
        );

        offsetYPx += currentSliceHeightPx;
        pageIndex += 1;
      }

      const safeDomain = sanitizeDomainForFilename(domain);
      pdf.save(`growb-rapor-${safeDomain}.pdf`);
    } catch (err) {
      console.error("PDF oluşturma hatası:", err);
      setErrorTr("PDF oluşturulurken bir sorun oluştu. Lütfen tekrar deneyin.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="fixed right-4 top-4 z-[60] flex flex-col items-end gap-2 sm:right-6 sm:top-6">
      <button
        type="button"
        data-testid="report-pdf-download-btn"
        onClick={handleDownloadPdf}
        disabled={isGenerating}
        aria-busy={isGenerating}
        className="inline-flex items-center gap-3 rounded-2xl border-2 border-black/15 bg-[#FFC300] px-6 py-4 font-sans text-base font-black tracking-tight text-[#0A0A0A] shadow-[0_20px_50px_rgba(255,195,0,0.4)] transition-all duration-200 hover:scale-[1.03] hover:bg-[#FFA000] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-[0.98] disabled:cursor-wait disabled:opacity-90 sm:px-8 sm:py-4 sm:text-lg"
      >
        {isGenerating ? (
          <>
            <Loader2
              className="h-5 w-5 animate-spin stroke-[2.75] sm:h-6 sm:w-6"
              aria-hidden="true"
            />
            <span>PDF İndiriliyor...</span>
          </>
        ) : (
          <>
            <FileDown className="h-5 w-5 stroke-[2.75] sm:h-6 sm:w-6" aria-hidden="true" />
            <span>PDF&apos;ye Dönüştür</span>
          </>
        )}
      </button>

      {errorTr && (
        <p
          role="alert"
          className="max-w-xs rounded-xl border border-rose-500/40 bg-[#1A0D0D]/95 px-3.5 py-2 text-xs font-bold text-rose-200 shadow-xl backdrop-blur-md"
        >
          {errorTr}
        </p>
      )}
    </div>
  );
};
