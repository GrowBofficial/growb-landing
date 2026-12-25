import React from "react";

interface DemoSiteHeaderProps {
  businessName: string;
  mark: React.ReactNode;
  navItems: { href: string; label: string }[];
}

export function DemoSiteHeader({ businessName, mark, navItems }: DemoSiteHeaderProps) {
  return (
    <header className="mx-auto flex w-full max-w-[1280px] items-center justify-between gap-8 px-5 py-5 sm:px-8 lg:px-12 lg:py-7">
      <div className="flex min-w-0 items-center gap-3 font-extrabold leading-tight tracking-tight text-[var(--demo-ink)]">
        {mark}
        <span
          className={businessName.length > 55 ? "max-w-[58ch] text-sm" : "text-lg lg:text-[22px]"}
        >
          {businessName}
        </span>
      </div>
      {navItems.length > 0 && (
        <nav
          aria-label="Ana gezinme"
          className="hidden shrink-0 gap-8 text-[15px] font-medium md:flex"
        >
          {navItems.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="py-3 decoration-2 underline-offset-8 hover:underline"
            >
              {label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
