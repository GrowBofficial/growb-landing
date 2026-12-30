import React from "react";
import Image from "next/image";
import { MapPin } from "lucide-react";
import styles from "./tasimacilik.module.css";

interface HeroProps {
  location: string;
  tagline: string;
  service?: string;
  children: React.ReactNode;
}

export function TasimacilikHero({ location, tagline, service, children }: HeroProps) {
  return (
    <section data-demo-section="hero" className={styles.hero}>
      <div className={styles.copy}>
        <p className="flex items-center gap-2 text-[15px] font-semibold text-[var(--demo-ink)] sm:text-base">
          <MapPin size={19} className="shrink-0" aria-hidden="true" />
          <span>
            {location}
            {service && (
              <>
                {" "}
                · <span>{service}</span>
              </>
            )}
          </span>
        </p>
        <h1>
          Nereden nereye{" "}
          <em>
            taşınıyorsunuz?
            <svg aria-hidden="true" viewBox="0 0 310 18" fill="none">
              <path d="M3 14Q120 -4 306 9Q162 5 3 17Z" fill="currentColor" />
            </svg>
          </em>
        </h1>
        <p className={styles.lead}>{tagline}</p>
        <div className="hidden md:block">{children}</div>
      </div>
      <div className={styles.photo}>
        <Image
          src="/demo/tasimacilik/yeni-ev.webp"
          priority
          fill
          sizes="(min-width: 1280px) 620px, (min-width: 768px) 48vw, 100vw"
          alt="Yeni evlerinde kolileri açan bir çift"
          className="object-cover"
        />
        <svg
          viewBox="0 0 80 76"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="6"
        >
          <path d="M8 54l29 7M27 18l24 25M67 5l1 26" />
        </svg>
      </div>
    </section>
  );
}
