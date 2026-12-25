import React from "react";
import { ChevronDown } from "lucide-react";

interface DemoDisclosureProps {
  title: string;
  children: React.ReactNode;
}

export function DemoDisclosure({ title, children }: DemoDisclosureProps) {
  return (
    <details className="group border-b border-[#19251f]/15">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-4 text-[15px] font-semibold text-[var(--demo-ink)] [&::-webkit-details-marker]:hidden">
        <span>{title}</span>
        <ChevronDown
          size={19}
          aria-hidden="true"
          className="shrink-0 group-open:rotate-180 motion-safe:transition-transform"
        />
      </summary>
      <div className="space-y-3 whitespace-pre-line pb-5 leading-relaxed">{children}</div>
    </details>
  );
}
