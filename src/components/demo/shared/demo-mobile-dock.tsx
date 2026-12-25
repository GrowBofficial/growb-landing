import React from "react";

interface DemoMobileDockProps {
  children: React.ReactNode;
}

export function DemoMobileDock({ children }: DemoMobileDockProps) {
  return (
    <div className="sticky bottom-0 z-30 mt-auto border-t border-[#19251f]/15 bg-white px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 empty:hidden md:hidden">
      {children}
    </div>
  );
}
