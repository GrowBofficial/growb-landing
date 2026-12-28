import React from "react";
import { MessageCircle, Phone } from "lucide-react";
import { buildTelHref, buildWhatsAppHref } from "@/lib/growb-demo-types";

interface DemoActionButtonsProps {
  phone: string;
  whatsappPhone?: string;
  message: string;
  callLabel?: string;
  whatsappLabel?: string;
  whatsappAriaLabel?: string;
  callClassName?: string;
  whatsappClassName?: string;
  className?: string;
  callPriority?: boolean;
  primaryChannel?: "phone" | "whatsapp";
  whatsappPriority?: boolean;
  shape?: "pill" | "rect";
}

export function DemoActionButtons({
  phone,
  whatsappPhone,
  message,
  callLabel,
  whatsappLabel,
  whatsappAriaLabel,
  callClassName,
  whatsappClassName,
  className,
  callPriority = false,
  primaryChannel = "phone",
  whatsappPriority = false,
  shape = "pill",
}: DemoActionButtonsProps) {
  const tel = buildTelHref(phone);
  const whatsapp = buildWhatsAppHref(whatsappPhone, message);
  if (!tel && !whatsapp) return null;

  const radius = shape === "rect" ? "rounded-[3px]" : "rounded-full";
  const button = `inline-flex min-h-[52px] flex-auto items-center justify-center gap-2 ${radius} border px-3 py-3 text-sm font-bold motion-safe:transition-transform motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-[0.98] md:flex-none lg:px-5 lg:text-base lg:min-h-[58px] xl:px-6`;

  const callButton = tel ? (
    <a
      key="tel"
      href={tel}
      aria-label={`${callLabel ?? "Ara"} ${phone}`}
      className={`${button} ${
        callPriority
          ? "flex-[1.35] px-4 text-[15px] font-extrabold"
          : whatsappPriority
            ? "flex-1"
            : ""
      } ${
        callClassName ??
        "border-[var(--demo-ink)] bg-[var(--demo-primary)] text-[var(--demo-primary-fg)]"
      }`}
    >
      <Phone size={19} aria-hidden="true" className="shrink-0" />
      <span className="truncate">{callLabel ?? phone}</span>
    </a>
  ) : null;

  const whatsappButton = whatsapp ? (
    <a
      key="whatsapp"
      href={whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={whatsappAriaLabel}
      className={`${button} ${
        whatsappPriority
          ? "flex-[1.35] px-4 text-[15px] font-extrabold"
          : callPriority
            ? "flex-1"
            : ""
      } ${whatsappClassName ?? "border-[#236344] bg-white text-[#165337]"}`}
    >
      <MessageCircle size={21} aria-hidden="true" className="shrink-0" />
      {whatsappLabel ? (
        <span className="truncate">{whatsappLabel}</span>
      ) : (
        <span>
          WhatsApp<span className="hidden xl:inline">’tan yaz</span>
        </span>
      )}
    </a>
  ) : null;

  return (
    <div className={className ?? "flex flex-wrap gap-2.5 sm:gap-3"}>
      {primaryChannel === "whatsapp" ? (
        <>
          {whatsappButton}
          {callButton}
        </>
      ) : (
        <>
          {callButton}
          {whatsappButton}
        </>
      )}
    </div>
  );
}
