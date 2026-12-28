import React from "react";

export interface DemoProcessStep {
  title: string;
  description: string;
}

interface DemoProcessStepsProps {
  steps: readonly DemoProcessStep[];
  variant?: "default" | "structural";
}

/**
 * Calm, unboxed 3-step horizontal flow for explaining how a local service works
 * from first contact to completion — without numbered badges or boxed card grids.
 */
export function DemoProcessSteps({ steps, variant = "default" }: DemoProcessStepsProps) {
  if (variant === "structural") {
    return (
      <ol className="grid gap-8 md:grid-cols-3 md:gap-10">
        {steps.map((step, index) => (
          <li key={step.title} className="border-t-2 border-[#171513]/20 pt-5">
            <div className="mb-3 flex items-center gap-3">
              <span
                aria-hidden="true"
                className="font-mono text-xs font-extrabold tracking-[0.14em] text-[var(--demo-ink)]"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <span aria-hidden="true" className="h-[2px] w-7 shrink-0 bg-[var(--demo-accent)]" />
            </div>
            <h3 className="text-lg font-extrabold tracking-[-0.025em] text-[#171513] lg:text-[1.2rem]">
              {step.title}
            </h3>
            <p className="mt-2.5 max-w-[36ch] text-[15px] leading-[1.68] text-[#47433e]">
              {step.description}
            </p>
          </li>
        ))}
      </ol>
    );
  }

  return (
    <ol className="grid gap-8 md:grid-cols-3 md:gap-10">
      {steps.map((step) => (
        <li key={step.title} className="border-t border-[#19251f]/15 pt-6">
          <div className="mb-3 flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--demo-accent)]"
            />
            <h3 className="text-lg font-bold tracking-[-0.025em] text-[#19251f] lg:text-[1.18rem]">
              {step.title}
            </h3>
          </div>
          <p className="max-w-[36ch] text-[15px] leading-[1.68] text-[#48544c]">
            {step.description}
          </p>
        </li>
      ))}
    </ol>
  );
}
