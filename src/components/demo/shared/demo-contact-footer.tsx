import React from "react";
import { Clock, Mail, MapPin } from "lucide-react";
import { buildMailtoHref } from "@/lib/growb-demo-types";

interface DemoContactFooterProps {
  address?: string;
  workingHours?: string;
  email?: string;
  children: React.ReactNode;
}

export function DemoContactFooter({
  address,
  workingHours,
  email,
  children,
}: DemoContactFooterProps) {
  const mailto = buildMailtoHref(email);
  return (
    <footer
      id="iletisim"
      aria-label="İletişim"
      className="bg-[var(--demo-footer)] text-white [&_a[href^=tel]]:border-white"
    >
      <div className="mx-auto grid max-w-[1280px] items-center gap-6 px-5 py-10 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-12 lg:py-16">
        {children}
        <address className="grid gap-4 text-[15px] not-italic leading-relaxed">
          {workingHours && (
            <p className="flex gap-3">
              <Clock className="mt-0.5 shrink-0" size={20} aria-hidden="true" />
              {workingHours}
            </p>
          )}
          {address && (
            <p className="flex gap-3">
              <MapPin className="mt-0.5 shrink-0" size={20} aria-hidden="true" />
              {address}
            </p>
          )}
          {mailto && (
            <a className="flex gap-3 underline underline-offset-4" href={mailto}>
              <Mail className="mt-0.5 shrink-0" size={20} aria-hidden="true" />
              {email}
            </a>
          )}
        </address>
      </div>
    </footer>
  );
}
