import React from "react";
import Link from "next/link";
import { AlertTriangle, Home, MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

export function DemoErrorState() {
  const whatsappHref = SITE_CONFIG.getWhatsappUrl(
    "Merhaba, bana paylaşılan demo web sitesi bağlantısı açılırken geçici bir hata oluştu. Destek alabilir miyim?"
  );

  return (
    <main
      id="main-content"
      className="flex min-h-dvh flex-col items-center justify-center bg-[#0A0A0A] px-4 py-16 text-[#FFFDF5]"
    >
      <div className="mx-auto w-full max-w-lg rounded-3xl border border-white/10 bg-[#141414] p-8 text-center shadow-2xl sm:p-10">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-400/30 bg-amber-400/10 text-amber-400">
          <AlertTriangle className="h-7 w-7" aria-hidden="true" />
        </div>

        <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.2em] text-[#FFC300]">
          {SITE_CONFIG.brandName} · Geçici Hata
        </p>

        <h1 className="text-2xl font-black tracking-tight text-white sm:text-3xl">
          Önizleme geçici olarak yüklenemedi
        </h1>

        <p className="mt-4 text-sm leading-relaxed text-neutral-400 sm:text-base">
          Bağlantı sırasında kısa süreli bir teknik aksaklık oluştu. Lütfen birkaç saniye sonra
          sayfayı yenileyin veya WhatsApp üzerinden ekibimize ulaşın.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FFC300] px-6 py-3.5 text-sm font-extrabold text-[#0A0A0A] shadow-lg transition-all hover:bg-[#FFA000] active:scale-[0.98]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>WhatsApp ile Ulaş</span>
          </a>

          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-bold text-neutral-200 transition-colors hover:border-[#FFC300]/40 hover:text-white"
          >
            <Home className="h-4 w-4 text-[#FFC300]" aria-hidden="true" />
            <span>GrowB Ana Sayfa</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
