import React from "react";

interface DemoSiteHeaderProps {
  businessName: string;
  mark: React.ReactNode;
  navItems: { href: string; label: string }[];
  tone?: "light" | "dark";
  action?: React.ReactNode;
}

export function DemoSiteHeader({
  businessName,
  mark,
  navItems,
  tone = "light",
  action,
}: DemoSiteHeaderProps) {
  const isDark = tone === "dark";
  return (
    <header className="mx-auto flex w-full max-w-[1280px] items-center justify-between gap-6 px-5 py-4 sm:px-8 lg:gap-8 lg:px-12 lg:py-6">
      <div
        className={`flex min-w-0 items-center gap-3 font-extrabold leading-tight tracking-tight ${
          isDark ? "text-white" : "text-[var(--demo-ink)]"
        }`}
      >
        {mark}
        <span
          className={
            businessName.length > 55
              ? "max-w-[58ch] text-sm leading-snug"
              : "text-base sm:text-lg lg:text-[21px]"
          }
        >
          {businessName}
        </span>
      </div>
      {(navItems.length > 0 || action) && (
        <div className="hidden shrink-0 items-center gap-4 md:flex lg:gap-7">
          {navItems.length > 0 && (
            <nav
              aria-label="Ana gezinme"
              className={`flex shrink-0 gap-4 text-[14px] font-medium lg:gap-7 lg:text-[15px] ${
                isDark ? "text-white/85" : ""
              }`}
            >
              {navItems.map(({ href, label }) => (
                <a
                  key={href}
                  href={href}
                  className={`whitespace-nowrap py-3 decoration-2 underline-offset-8 hover:underline ${
                    isDark ? "hover:text-white" : ""
                  }`}
                >
                  {label}
                </a>
              ))}
            </nav>
          )}
          {action}
        </div>
      )}
    </header>
  );
}
