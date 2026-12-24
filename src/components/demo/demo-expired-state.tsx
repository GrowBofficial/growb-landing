import React from "react";
import Link from "next/link";
import { Clock, Home, MessageCircle, ShieldOff } from "lucide-react";
import type { DemoExpiredCode } from "@/lib/growb-demo-server";
import { SITE_CONFIG } from "@/lib/site-config";

export interface DemoExpiredStateProps {
  code: DemoExpiredCode;
}

export function DemoExpiredState({ code }: DemoExpiredStateProps) {
  const isRevoked = code === "DEMO_REVOKED";

  const heading = isRevoked
    ? "Bu demo bağlantısı iptal edildi"
    : "Bu demo bağlantısının süresi doldu (48 saat)";

  const description = isRevoked
    ? "Bu geçici web sitesi önizlemesi artık aktif değil. İşletmeniz için yeni bir canlı önizleme bağlantısı talep etmek üzere WhatsApp üzerinden ekibimize ulaşabilirsiniz."
    : "Size özel hazırlanan geçici web sitesi önizlemesi gizlilik ve güvenlik gereği 48 saat sonunda otomatik olarak kapatılmıştır. Yeni bir önizleme bağlantısı almak için bizimle iletişime geçebilirsiniz.";

  const whatsappHref = SITE_CONFIG.getWhatsappUrl(
    isRevoked
      ? "Merhaba, iptal edilen demo web sitesi bağlantım hakkında yeni bir önizleme talep etmek istiyorum."
      : "Merhaba, 48 saatlik süresi dolan demo web sitem için yeni bir önizleme bağlantısı talep ediyorum."
  );

  return (
    <main
      id="main-content"
      className="flex min-h-dvh flex-col items-center justify-center bg-[#0A0A0A] px-4 py-16 text-[#FFFDF5]"
    >
      <div className="mx-auto w-full max-w-lg rounded-3xl border border-white/10 bg-[#141414] p-8 text-center shadow-2xl sm:p-10">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#FFC300]/30 bg-[#FFC300]/10 text-[#FFC300]">
          {isRevoked ? (
            <ShieldOff className="h-7 w-7" aria-hidden="true" />
          ) : (
            <Clock className="h-7 w-7" aria-hidden="true" />
          )}
        </div>

        <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.2em] text-[#FFC300]">
          {SITE_CONFIG.brandName} · Geçici Önizleme
        </p>

        <h1 className="text-2xl font-black tracking-tight text-white sm:text-3xl">{heading}</h1>

        <p className="mt-4 text-sm leading-relaxed text-neutral-400 sm:text-base">{description}</p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-extrabold text-[#052E16] shadow-lg transition-all hover:brightness-105 active:scale-[0.98]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Yeni Önizleme Talep Et</span>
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
