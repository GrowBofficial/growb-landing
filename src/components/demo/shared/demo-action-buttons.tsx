import React from "react";
import { MessageCircle, Phone } from "lucide-react";
import { buildTelHref, buildWhatsAppHref } from "@/lib/growb-demo-types";

interface DemoActionButtonsProps {
  phone: string;
  whatsappPhone?: string;
  message: string;
  callLabel?: string;
}

export function DemoActionButtons({
  phone,
  whatsappPhone,
  message,
  callLabel,
}: DemoActionButtonsProps) {
  const tel = buildTelHref(phone);
  const whatsapp = buildWhatsAppHref(whatsappPhone, message);
  if (!tel && !whatsapp) return null;

  const button =
    "inline-flex min-h-[52px] flex-auto items-center justify-center gap-2 rounded-full border px-3 py-3 text-sm font-bold motion-safe:transition-transform motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-[0.98] md:flex-none lg:px-5 lg:text-base lg:min-h-[58px] xl:px-6";
  return (
    <div className="flex flex-wrap gap-2.5 sm:gap-3">
      {tel && (
        <a
          href={tel}
          aria-label={`${callLabel ?? "Ara"} ${phone}`}
          className={`${button} border-[var(--demo-ink)] bg-[var(--demo-primary)] text-[var(--demo-primary-fg)]`}
        >
          <Phone size={19} aria-hidden="true" />
          <span>{callLabel ?? phone}</span>
        </a>
      )}
      {whatsapp && (
        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className={`${button} border-[#236344] bg-white text-[#165337]`}
        >
          <MessageCircle size={21} aria-hidden="true" />
          <span>
            WhatsApp<span className="hidden xl:inline">’tan yaz</span>
          </span>
        </a>
      )}
    </div>
  );
}
