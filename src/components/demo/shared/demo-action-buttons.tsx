import React from "react";
import { ArrowUpRight, MessageCircle, Phone } from "lucide-react";

export type DemoActionVariant =
  "hero-primary" | "light-primary" | "whatsapp" | "whatsapp-subtle" | "glass" | "outline";

export interface DemoActionButtonProps {
  href: string;
  label: string;
  sublabel?: string;
  icon?: "phone" | "whatsapp" | "arrow";
  variant?: DemoActionVariant;
  external?: boolean;
  fullWidth?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<DemoActionButtonProps["size"]>, string> = {
  sm: "min-h-[42px] px-4 py-2 text-xs",
  md: "min-h-[48px] px-5 py-3 text-sm",
  lg: "min-h-[54px] px-6 py-3.5 text-[15px]",
};

export function DemoActionButton({
  href,
  label,
  sublabel,
  icon = "phone",
  variant = "hero-primary",
  external = false,
  fullWidth = false,
  size = "md",
  className = "",
}: DemoActionButtonProps) {
  const baseClass =
    "group inline-flex items-center justify-center gap-2.5 rounded-full font-semibold tracking-[-0.01em] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-[0.985]";

  let variantClass = "";
  let inlineStyle: React.CSSProperties | undefined;

  switch (variant) {
    case "hero-primary":
      variantClass = "shadow-[0_14px_30px_-10px_rgba(0,0,0,0.45)] hover:brightness-105";
      inlineStyle = {
        backgroundColor: "var(--demo-cta-dark-bg)",
        color: "var(--demo-cta-dark-fg)",
      };
      break;
    case "light-primary":
      variantClass = "border shadow-[0_12px_26px_-12px_rgba(16,20,26,0.35)] hover:brightness-105";
      inlineStyle = {
        backgroundColor: "var(--demo-cta-light-bg)",
        color: "var(--demo-cta-light-fg)",
        borderColor: "var(--demo-cta-light-border)",
      };
      break;
    case "whatsapp":
      variantClass =
        "bg-[#1F9D55] text-white shadow-[0_12px_26px_-10px_rgba(22,128,67,0.5)] hover:bg-[#198547]";
      break;
    case "whatsapp-subtle":
      variantClass =
        "border border-emerald-700/20 bg-emerald-50 text-emerald-950 hover:bg-emerald-100";
      break;
    case "glass":
      variantClass =
        "border border-white/25 bg-white/10 text-white backdrop-blur-md hover:border-white/45 hover:bg-white/20";
      break;
    case "outline":
      variantClass =
        "border border-[#14181F]/15 bg-white text-[#14181F] hover:border-[#14181F]/35 hover:bg-[#F6F4EF]";
      break;
  }

  const iconEl =
    icon === "phone" ? (
      <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
    ) : icon === "whatsapp" ? (
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
    ) : null;

  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      style={inlineStyle}
      className={`${baseClass} ${SIZE_CLASSES[size]} ${variantClass} ${fullWidth ? "w-full justify-between" : ""} ${className}`}
    >
      <span className="inline-flex min-w-0 items-center gap-2">
        {iconEl}
        <span className="truncate">{label}</span>
        {sublabel && (
          <span className="hidden font-mono text-xs opacity-85 sm:inline">{sublabel}</span>
        )}
      </span>
      <ArrowUpRight
        className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        aria-hidden="true"
      />
    </a>
  );
}
