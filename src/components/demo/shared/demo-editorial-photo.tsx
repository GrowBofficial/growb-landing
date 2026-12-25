import React from "react";
import Image from "next/image";
import { DemoCornerSparks } from "./demo-accent-strokes";

interface DemoEditorialPhotoProps {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  /** Mirrors the hero's asymmetric organic corners so secondary photos feel drawn by the same hand. */
  variant?: "primary" | "secondary";
  withAccent?: boolean;
  className?: string;
}

const RADIUS_BY_VARIANT = {
  primary: "27% 5% 27% 5% / 32% 6% 32% 6%",
  secondary: "5% 27% 5% 27% / 6% 32% 6% 32%",
} as const;

export function DemoEditorialPhoto({
  src,
  alt,
  sizes,
  priority = false,
  variant = "secondary",
  withAccent = true,
  className = "",
}: DemoEditorialPhotoProps) {
  return (
    <div className={`relative aspect-[4/3] w-full ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className="object-cover"
        style={{ borderRadius: RADIUS_BY_VARIANT[variant] }}
      />
      {withAccent && (
        <DemoCornerSparks
          className={
            variant === "primary"
              ? "pointer-events-none absolute left-0 top-0 w-[11%] text-[var(--demo-accent)]"
              : "pointer-events-none absolute bottom-0 left-0 w-[10%] -scale-y-100 text-[var(--demo-accent)]"
          }
        />
      )}
    </div>
  );
}
