"use client";

import React, { useEffect, useRef, useState } from "react";
import { CheckCircle2, ExternalLink, FileDown, Loader2, Share2, X } from "lucide-react";

export interface ReportPdfButtonProps {
  targetId: string;
  domain?: string;
  placement?: "fixed" | "inline";
}

interface ReadyPdfState {
  url: string;
  filename: string;
  blob: Blob;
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

function detectMobileBrowser(): boolean {
  if (typeof window === "undefined") return false;
  const ua = typeof navigator !== "undefined" ? navigator.userAgent : "";
  const isMobileUa = /Android|iPhone|iPad|iPod|Mobile|CriOS|FxiOS/i.test(ua);
  const isCoarsePointer =
    typeof window.matchMedia === "function" && window.matchMedia("(pointer: coarse)").matches;
  return isMobileUa || isCoarsePointer || window.innerWidth < 768;
}

function computeSafeCaptureScale(
  targetEl: HTMLElement,
  captureWindowWidth: number,
  isMobile: boolean
): number {
  const maxScale = isMobile ? 1.5 : 2;
  const minScale = 0.75;
  // iOS Safari hard limit is 16,777,216 px (4096x4096); stay well below it to leave headroom for slice canvases
  const maxPixels = isMobile ? 10_000_000 : 32_000_000;
  const maxDimension = isMobile ? 8_192 : 15_000;

  const liveWidth = Math.max(targetEl.scrollWidth || targetEl.clientWidth || captureWindowWidth, 1);
  const liveHeight = Math.max(targetEl.scrollHeight || targetEl.clientHeight || 1200, 1);
  // When a narrow mobile viewport is rendered at desktop width in the clone, height shrinks proportionally
  const widthRatio = Math.min(1, liveWidth / captureWindowWidth);
  const estimatedHeight = Math.max(1200, liveHeight * Math.max(widthRatio, 0.45));

  const scaleByArea = Math.sqrt(maxPixels / (captureWindowWidth * estimatedHeight));
  const scaleByHeight = maxDimension / estimatedHeight;
  const scaleByWidth = maxDimension / captureWindowWidth;

  return Math.max(minScale, Math.min(maxScale, scaleByArea, scaleByHeight, scaleByWidth));
}

function triggerBlobDownload(blobUrl: string, filename: string): void {
  const anchor = document.createElement("a");
  anchor.href = blobUrl;
  anchor.download = filename;
  anchor.rel = "noopener noreferrer";
  anchor.style.display = "none";
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
}

export const ReportPdfButton: React.FC<ReportPdfButtonProps> = ({
  targetId,
  domain,
  placement = "fixed",
}) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorTr, setErrorTr] = useState<string | null>(null);
  const [readyPdf, setReadyPdf] = useState<ReadyPdfState | null>(null);
  const [canNativeShare, setCanNativeShare] = useState(false);
  const activeBlobUrlRef = useRef<string | null>(null);

  useEffect(() => {
    return () => {
      if (activeBlobUrlRef.current) {
        URL.revokeObjectURL(activeBlobUrlRef.current);
        activeBlobUrlRef.current = null;
      }
    };
  }, []);

  const clearReadyPdf = () => {
    if (activeBlobUrlRef.current) {
      URL.revokeObjectURL(activeBlobUrlRef.current);
      activeBlobUrlRef.current = null;
    }
    setReadyPdf(null);
    setCanNativeShare(false);
  };

  const handleNativeShare = async () => {
    if (!readyPdf || typeof navigator === "undefined" || typeof navigator.share !== "function") {
      return;
    }

    try {
      const pdfFile = new File([readyPdf.blob], readyPdf.filename, {
        type: "application/pdf",
      });
      await navigator.share({
        title: readyPdf.filename,
        files: [pdfFile],
      });
    } catch (err) {
      // Ignore user cancellation (AbortError); fall back to direct open for other errors
      if (err instanceof DOMException && err.name === "AbortError") {
        return;
      }
      window.open(readyPdf.url, "_blank", "noopener,noreferrer");
    }
  };

  const handleDownloadPdf = async () => {
    if (isGenerating) return;

    const targetEl = document.getElementById(targetId);
    if (!targetEl) {
      setErrorTr("Rapor alanı bulunamadı. Lütfen sayfayı yenileyip tekrar deneyin.");
      return;
    }

    setIsGenerating(true);
    setErrorTr(null);
    clearReadyPdf();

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

      const isMobile = detectMobileBrowser();
      const captureWindowWidth = Math.max(targetEl.scrollWidth, isMobile ? 1024 : 1280);
      const initialScale = computeSafeCaptureScale(targetEl, captureWindowWidth, isMobile);

      const renderCanvas = async (scale: number): Promise<HTMLCanvasElement> => {
        const rendered = await html2canvas(targetEl, {
          scale,
          useCORS: true,
          allowTaint: false,
          backgroundColor: "#0A0A0A",
          logging: false,
          scrollX: 0,
          scrollY: 0,
          windowWidth: captureWindowWidth,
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

        if (!rendered || rendered.width === 0 || rendered.height === 0) {
          throw new Error("EMPTY_CANVAS");
        }
        return rendered;
      };

      const buildPdfFromCanvas = (canvas: HTMLCanvasElement): Blob => {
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

          try {
            const ctx = sliceCanvas.getContext("2d");
            if (!ctx) {
              throw new Error("CANVAS_CONTEXT_UNAVAILABLE");
            }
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

            const renderedSliceHeightMm = currentSliceHeightPx / pxPerMm;
            const sliceDataUrl = sliceCanvas.toDataURL("image/jpeg", isMobile ? 0.88 : 0.94);

            if (!sliceDataUrl || !sliceDataUrl.startsWith("data:image/")) {
              throw new Error("CANVAS_EXPORT_EMPTY");
            }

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
          } finally {
            // Explicitly release mobile GPU backing store on every page slice
            sliceCanvas.width = 0;
            sliceCanvas.height = 0;
          }

          offsetYPx += currentSliceHeightPx;
          pageIndex += 1;
        }

        return pdf.output("blob");
      };

      let pdfBlob: Blob;
      let canvas: HTMLCanvasElement | null = null;
      try {
        canvas = await renderCanvas(initialScale);
        pdfBlob = buildPdfFromCanvas(canvas);
      } catch (firstErr) {
        if (canvas) {
          canvas.width = 0;
          canvas.height = 0;
          canvas = null;
        }
        if (initialScale <= 0.85) {
          throw firstErr;
        }
        // Retry once at reduced scale for memory-constrained mobile devices
        canvas = await renderCanvas(0.8);
        pdfBlob = buildPdfFromCanvas(canvas);
      } finally {
        if (canvas) {
          canvas.width = 0;
          canvas.height = 0;
        }
      }

      const safeDomain = sanitizeDomainForFilename(domain);
      const filename = `growb-rapor-${safeDomain}.pdf`;
      const blobUrl = URL.createObjectURL(pdfBlob);
      activeBlobUrlRef.current = blobUrl;

      let supportsFileShare = false;
      if (
        isMobile &&
        typeof navigator !== "undefined" &&
        typeof navigator.share === "function" &&
        typeof navigator.canShare === "function" &&
        typeof File !== "undefined"
      ) {
        try {
          const probeFile = new File([pdfBlob], filename, { type: "application/pdf" });
          supportsFileShare = navigator.canShare({ files: [probeFile] });
        } catch {
          supportsFileShare = false;
        }
      }

      setCanNativeShare(supportsFileShare);
      setReadyPdf({ url: blobUrl, filename, blob: pdfBlob });

      // Attempt immediate download; if a mobile browser blocks async programmatic download,
      // the ready-to-tap pill below lets the user open/save/share on a fresh gesture.
      triggerBlobDownload(blobUrl, filename);
    } catch (err) {
      console.error("PDF oluşturma hatası:", err);
      setErrorTr("PDF oluşturulurken bir sorun oluştu. Lütfen tekrar deneyin.");
    } finally {
      setIsGenerating(false);
    }
  };

  const wrapperClasses =
    placement === "inline"
      ? "mx-auto flex w-full max-w-7xl flex-col items-end gap-2 px-4 pt-4 sm:px-6 lg:px-8"
      : "fixed right-3 top-3 z-[60] flex flex-col items-end gap-2 sm:right-6 sm:top-6";

  const buttonClasses =
    placement === "inline"
      ? "inline-flex items-center gap-2 rounded-2xl border-2 border-black/15 bg-[#FFC300] px-4 py-2.5 font-sans text-sm font-black tracking-tight text-[#0A0A0A] shadow-[0_12px_32px_rgba(255,195,0,0.3)] transition-all duration-200 hover:scale-[1.02] hover:bg-[#FFA000] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-[0.98] disabled:cursor-wait disabled:opacity-90 sm:gap-2.5 sm:px-6 sm:py-3 sm:text-base"
      : "inline-flex items-center gap-2.5 rounded-2xl border-2 border-black/15 bg-[#FFC300] px-4 py-3 font-sans text-sm font-black tracking-tight text-[#0A0A0A] shadow-[0_20px_50px_rgba(255,195,0,0.4)] transition-all duration-200 hover:scale-[1.03] hover:bg-[#FFA000] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-[0.98] disabled:cursor-wait disabled:opacity-90 sm:gap-3 sm:px-8 sm:py-4 sm:text-lg";

  return (
    <div className={wrapperClasses}>
      <button
        type="button"
        data-testid="report-pdf-download-btn"
        onClick={handleDownloadPdf}
        disabled={isGenerating}
        aria-busy={isGenerating}
        className={buttonClasses}
      >
        {isGenerating ? (
          <>
            <Loader2
              className="h-4 w-4 animate-spin stroke-[2.75] sm:h-6 sm:w-6"
              aria-hidden="true"
            />
            <span>PDF Hazırlanıyor...</span>
          </>
        ) : (
          <>
            <FileDown className="h-4 w-4 stroke-[2.75] sm:h-6 sm:w-6" aria-hidden="true" />
            <span>PDF&apos;ye Dönüştür</span>
          </>
        )}
      </button>

      {readyPdf && !isGenerating && (
        <div
          role="status"
          data-testid="report-pdf-ready-banner"
          className="flex max-w-[calc(100vw-1.5rem)] flex-wrap items-center justify-end gap-2 rounded-2xl border border-emerald-400/40 bg-[#0D1A12]/95 px-3 py-2 text-xs font-bold text-emerald-100 shadow-2xl backdrop-blur-md"
        >
          <span className="inline-flex items-center gap-1.5 text-emerald-300">
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>PDF hazır</span>
          </span>

          <a
            href={readyPdf.url}
            download={readyPdf.filename}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="report-pdf-manual-download"
            className="inline-flex items-center gap-1 rounded-xl bg-emerald-400 px-3 py-1.5 text-xs font-black text-neutral-950 transition-colors hover:bg-emerald-300"
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            <span>İndir / Aç</span>
          </a>

          {canNativeShare && (
            <button
              type="button"
              onClick={handleNativeShare}
              data-testid="report-pdf-share-btn"
              className="inline-flex items-center gap-1 rounded-xl border border-emerald-400/40 bg-emerald-500/15 px-3 py-1.5 text-xs font-bold text-emerald-100 transition-colors hover:bg-emerald-500/25"
            >
              <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Paylaş</span>
            </button>
          )}

          <button
            type="button"
            onClick={clearReadyPdf}
            aria-label="Bildirimi kapat"
            className="rounded-lg p-1 text-emerald-200/75 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      )}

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
