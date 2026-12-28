import React from "react";
import Image from "next/image";
import { MessageCircle, Phone } from "lucide-react";
import { DemoProcessSteps, type DemoProcessStep } from "../shared/demo-process-steps";
import { GAYRIMENKUL_OFFICE_PHOTO, type GayrimenkulOwnerPrepItem } from "./gayrimenkul-media";
import { buildTelHref, buildWhatsAppHref } from "@/lib/growb-demo-types";
import styles from "./gayrimenkul.module.css";

interface GayrimenkulOwnerGuideProps {
  intro: string;
  prepItems: readonly GayrimenkulOwnerPrepItem[];
  steps: readonly DemoProcessStep[];
  phone: string;
  whatsappPhone?: string;
  ownerWhatsappMessage: string;
  showOfficePhoto?: boolean;
  surface?: "white" | "alabaster";
}

export function GayrimenkulOwnerGuide({
  intro,
  prepItems,
  steps,
  phone,
  whatsappPhone,
  ownerWhatsappMessage,
  showOfficePhoto = false,
  surface = "white",
}: GayrimenkulOwnerGuideProps) {
  const waHref = buildWhatsAppHref(whatsappPhone, ownerWhatsappMessage);
  const telHref = buildTelHref(phone);
  const cardSurface = surface === "white" ? "bg-[var(--gm-band)]" : "bg-white";

  const ownerCta = waHref ? (
    <a
      href={waHref}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-[48px] items-center gap-2 rounded-[2px] border border-[var(--gm-cta-border)] bg-[var(--gm-cta-bg)] px-5 py-2.5 text-[14.5px] font-semibold text-[var(--gm-cta-fg)] hover:opacity-90 motion-safe:transition-opacity"
    >
      <MessageCircle size={17} aria-hidden="true" className="shrink-0" />
      <span>Mülkünüz Hakkında Yazın</span>
    </a>
  ) : telHref ? (
    <a
      href={telHref}
      className="inline-flex min-h-[48px] items-center gap-2 rounded-[2px] border border-[var(--gm-cta-border)] bg-[var(--gm-cta-bg)] px-5 py-2.5 text-[14.5px] font-semibold tabular-nums text-[var(--gm-cta-fg)] hover:opacity-90 motion-safe:transition-opacity"
    >
      <Phone size={16} aria-hidden="true" className="shrink-0" />
      <span>Görüşmek İçin Ara · {phone}</span>
    </a>
  ) : null;

  return (
    <section
      id="mulk-sahipleri"
      aria-labelledby="gm-owner-heading"
      className={surface === "white" ? "bg-white" : "bg-[var(--gm-band)]"}
    >
      <div className={styles.band}>
        {showOfficePhoto ? (
          <div className="grid items-center gap-8 md:grid-cols-[1.05fr_0.95fr] lg:gap-14">
            <div>
              <p className={styles.eyebrow}>
                <span aria-hidden="true" className={styles.eyebrowLine} />
                <span>Mülk Sahipleri İçin</span>
              </p>
              <h2 id="gm-owner-heading" className="mt-3 max-w-[20ch]">
                Mülkünüzü satmak mı istiyorsunuz?
              </h2>
              <p className="mt-4 max-w-[48ch] text-[15.5px] leading-[1.72] text-[#4f4b44]">
                {intro}
              </p>
              {ownerCta && <div className="mt-7">{ownerCta}</div>}
            </div>

            <div className={styles.editorialPhoto}>
              <Image
                src={GAYRIMENKUL_OFFICE_PHOTO.src}
                alt={GAYRIMENKUL_OFFICE_PHOTO.alt}
                fill
                sizes="(min-width: 1280px) 520px, (min-width: 768px) 44vw, 94vw"
                className="object-cover"
              />
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-[52ch]">
              <p className={styles.eyebrow}>
                <span aria-hidden="true" className={styles.eyebrowLine} />
                <span>Mülk Sahipleri İçin</span>
              </p>
              <h2 id="gm-owner-heading" className="mt-3">
                Mülkünüzü satmak mı istiyorsunuz?
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.72] text-[#4f4b44]">{intro}</p>
            </div>
            {ownerCta && <div className="shrink-0">{ownerCta}</div>}
          </div>
        )}

        <div className="border-[#191816]/12 mt-12 border-t pt-10">
          <h3
            className={`${styles.serif} text-[1.35rem] font-normal text-[#151412] sm:text-[1.5rem]`}
          >
            Görüşme öncesi neleri hazır bulundurmak faydalı olur?
          </h3>
          <ul className="mt-6 grid gap-5 md:grid-cols-3 md:gap-6">
            {prepItems.map((item) => (
              <li
                key={item.title}
                className={`border-[#191816]/12 rounded-[2px] border ${cardSurface} p-5 sm:p-6`}
              >
                <p className="text-[15.5px] font-semibold leading-snug text-[#151412]">
                  {item.title}
                </p>
                <p className="mt-2.5 text-[14.5px] leading-[1.68] text-[#5a554e]">{item.detail}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12">
          <h3
            className={`${styles.serif} mb-7 text-[1.35rem] font-normal text-[#151412] sm:text-[1.5rem]`}
          >
            Süreç genel olarak nasıl ilerler?
          </h3>
          <DemoProcessSteps steps={steps} />
        </div>
      </div>
    </section>
  );
}
