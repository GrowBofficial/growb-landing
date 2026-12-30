import React from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { buildMailtoHref, buildTelHref } from "@/lib/growb-demo-types";

interface DemoContactFooterProps {
  businessName?: string;
  location?: string;
  phone?: string;
  address?: string;
  workingHours?: string;
  email?: string;
  fallbackNote?: string;
  navItems?: { href: string; label: string }[];
  children: React.ReactNode;
}

export function DemoContactFooter({
  businessName,
  location,
  phone,
  address,
  workingHours,
  email,
  fallbackNote = "Detayları paylaşmak ve bilgi almak için doğrudan arayabilirsiniz.",
  navItems = [],
  children,
}: DemoContactFooterProps) {
  const mailto = buildMailtoHref(email);
  const tel = buildTelHref(phone);
  const hasDetails = Boolean(workingHours || address || mailto);

  return (
    <footer
      id="iletisim"
      aria-label="İletişim"
      data-demo-section="footer"
      className="bg-[var(--demo-footer)] text-white [&_a[href^=tel]]:border-white"
    >
      <div className="mx-auto max-w-[1280px] px-5 py-12 sm:px-8 lg:px-12 lg:py-20">
        <div
          data-demo-section="contact"
          className="grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-16"
        >
          <div>{children}</div>

          <address className="grid gap-4 border-t border-white/15 pt-7 text-[15px] not-italic leading-relaxed text-white/90 lg:border-l lg:border-t-0 lg:py-2 lg:pl-10">
            {workingHours && (
              <p className="flex gap-3">
                <Clock className="mt-0.5 shrink-0 text-white/75" size={20} aria-hidden="true" />
                <span>{workingHours}</span>
              </p>
            )}
            {address && (
              <p className="flex gap-3">
                <MapPin className="mt-0.5 shrink-0 text-white/75" size={20} aria-hidden="true" />
                <span>{address}</span>
              </p>
            )}
            {mailto && (
              <a
                className="flex gap-3 underline decoration-white/50 underline-offset-4 hover:decoration-white"
                href={mailto}
              >
                <Mail className="mt-0.5 shrink-0 text-white/75" size={20} aria-hidden="true" />
                <span>{email}</span>
              </a>
            )}
            {!hasDetails && (
              <>
                {location && (
                  <p className="flex gap-3">
                    <MapPin
                      className="mt-0.5 shrink-0 text-white/75"
                      size={20}
                      aria-hidden="true"
                    />
                    <span>{location}</span>
                  </p>
                )}
                {tel && phone && (
                  <p className="flex gap-3">
                    <Phone className="mt-0.5 shrink-0 text-white/75" size={20} aria-hidden="true" />
                    <span>{phone}</span>
                  </p>
                )}
                <p className="max-w-[36ch] text-sm leading-relaxed text-white/75">{fallbackNote}</p>
              </>
            )}
          </address>
        </div>

        {(businessName || navItems.length > 0) && (
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 text-sm text-white/70">
            <p className="min-w-0">
              {businessName}
              {location && !address ? ` · ${location}` : ""}
            </p>
            {navItems.length > 0 && (
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                {navItems.map(({ href, label }) => (
                  <a
                    key={href}
                    href={href}
                    className="underline-offset-4 hover:text-white hover:underline"
                  >
                    {label}
                  </a>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </footer>
  );
}
