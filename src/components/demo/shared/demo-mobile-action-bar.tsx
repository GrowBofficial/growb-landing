import React from "react";
import { MessageCircle, Phone } from "lucide-react";

export interface DemoMobileActionBarProps {
  telHref: string | null;
  whatsappHref: string | null;
  callLabel?: string;
  whatsappLabel?: string;
}

export function DemoMobileActionBar({
  telHref,
  whatsappHref,
  callLabel = "Hemen Ara",
  whatsappLabel = "WhatsApp",
}: DemoMobileActionBarProps) {
  if (!telHref && !whatsappHref) {
    return null;
  }

  return (
    <div
      role="region"
      aria-label="Hızlı iletişim çubuğu"
      className="border-[#14181F]/12 fixed inset-x-0 bottom-0 z-40 border-t bg-white/95 px-3 py-2.5 shadow-[0_-10px_28px_rgba(16,20,26,0.14)] backdrop-blur-md md:hidden"
    >
      <div className="mx-auto flex max-w-md items-center gap-2.5">
        {telHref && (
          <a
            href={telHref}
            className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full border px-4 py-2.5 text-sm font-bold shadow-sm transition-transform active:scale-[0.98]"
            style={{
              backgroundColor: "var(--demo-cta-light-bg)",
              color: "var(--demo-cta-light-fg)",
              borderColor: "var(--demo-cta-light-border)",
            }}
          >
            <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{callLabel}</span>
          </a>
        )}
        {whatsappHref && (
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-[#1F9D55] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition-transform active:scale-[0.98]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{whatsappLabel}</span>
          </a>
        )}
      </div>
    </div>
  );
}
