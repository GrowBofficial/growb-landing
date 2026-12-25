import React from "react";
import { CheckCircle2, Clock, MapPin } from "lucide-react";
import { DemoActionButton } from "@/components/demo/shared/demo-action-buttons";
import { DemoReveal } from "@/components/demo/shared/demo-reveal";
import { DemoSectionHeader } from "@/components/demo/shared/demo-section-header";
import type { TasimacilikDemoConfig } from "@/lib/growb-demo-types";

export interface TasimacilikAboutProps {
  sectionIndex: string;
  config: TasimacilikDemoConfig;
  locationLabel: string;
  telHref: string | null;
  whatsappHref: string | null;
}

const QUOTE_PREP_ITEMS = [
  {
    code: "01",
    title: "Çıkış ve Varış Noktası",
    description: "Taşınacağınız ve eşyaların teslim edileceği ilçe / şehir bilgisini paylaşın.",
  },
  {
    code: "02",
    title: "Eşya & Oda Yoğunluğu",
    description: "Ev, ofis veya parça eşya kapsamı ile yaklaşık oda / koli bilgisini iletin.",
  },
  {
    code: "03",
    title: "Kat ve Tarih Tercihi",
    description: "Bina kat durumu, asansör imkânı ve hedeflediğiniz taşınma gününü belirtin.",
  },
];

export function TasimacilikAbout({
  sectionIndex,
  config,
  locationLabel,
  telHref,
  whatsappHref,
}: TasimacilikAboutProps) {
  const paragraphs = config.aboutText
    ? config.aboutText
        .split(/\n+/)
        .map((line) => line.trim())
        .filter(Boolean)
    : [];

  const trustBadges = (config.trustBadges ?? []).slice(0, 4);

  return (
    <section
      id="hakkimizda"
      className="scroll-mt-20 border-b border-[#14181F]/10 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {paragraphs.length > 0 ? (
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
            {/* Editorial about prose */}
            <DemoReveal className="lg:col-span-7">
              <DemoSectionHeader
                index={sectionIndex}
                eyebrow="KURUMSAL"
                title={`${config.businessName} Hakkında`}
              />

              <div className="mt-6 max-w-[62ch] space-y-4 text-base leading-[1.76] text-[#4B5563]">
                {paragraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className={
                      idx === 0 ? "text-lg font-semibold leading-[1.55] text-[#14181F]" : undefined
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                {telHref && (
                  <DemoActionButton
                    href={telHref}
                    label="Hemen Ara"
                    sublabel={config.phone}
                    icon="phone"
                    variant="light-primary"
                  />
                )}
                {whatsappHref && (
                  <DemoActionButton
                    href={whatsappHref}
                    label="WhatsApp ile Yaz"
                    icon="whatsapp"
                    variant="whatsapp"
                    external
                  />
                )}
              </div>
            </DemoReveal>

            {/* Structured business profile dossier */}
            <DemoReveal delayMs={80} className="lg:col-span-5">
              <aside
                aria-label="İşletme özeti"
                className="rounded-3xl border border-[#14181F]/10 bg-[#F6F4EF] p-6 sm:p-8"
              >
                <div className="flex items-center justify-between gap-3 border-b border-[#14181F]/10 pb-4">
                  <span
                    className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em]"
                    style={{ color: "var(--demo-primary-ink)" }}
                  >
                    / FİRMA BİLGİLERİ
                  </span>
                  <span className="rounded-full bg-white px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#14181F]">
                    {config.city}
                  </span>
                </div>

                <dl className="mt-5 space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0"
                      style={{ color: "var(--demo-primary-ink)" }}
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#57606F]">
                        Bölge
                      </dt>
                      <dd className="mt-0.5 font-semibold text-[#14181F]">
                        {config.address ?? locationLabel}
                      </dd>
                    </div>
                  </div>

                  {config.workingHours && (
                    <div className="flex items-start gap-3">
                      <Clock
                        className="mt-0.5 h-4 w-4 shrink-0"
                        style={{ color: "var(--demo-primary-ink)" }}
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#57606F]">
                          Çalışma Saatleri
                        </dt>
                        <dd className="mt-0.5 font-semibold text-[#14181F]">
                          {config.workingHours}
                        </dd>
                      </div>
                    </div>
                  )}
                </dl>

                {trustBadges.length > 0 && (
                  <div className="mt-6 border-t border-[#14181F]/10 pt-5">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#57606F]">
                      ÖNE ÇIKAN ÖZELLİKLER
                    </p>
                    <ul className="mt-3 space-y-2">
                      {trustBadges.map((badge, index) => (
                        <li
                          key={`${badge}-${index}`}
                          className="flex items-center gap-2.5 rounded-xl border border-[#14181F]/10 bg-white px-3.5 py-2.5 text-sm font-semibold text-[#14181F]"
                        >
                          <CheckCircle2
                            className="h-4 w-4 shrink-0"
                            style={{ color: "var(--demo-primary-ink)" }}
                            aria-hidden="true"
                          />
                          <span>{badge}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </aside>
            </DemoReveal>
          </div>
        ) : (
          /* Clean, genuinely useful pre-call guide when aboutText is omitted (minimal data) */
          <DemoReveal>
            <DemoSectionHeader
              index={sectionIndex}
              eyebrow="HIZLI TEKLİF REHBERİ"
              title="Görüşmeden önce bu 3 bilgiyi paylaşmanız yeterli"
              lead="Kısa bir telefon görüşmesi veya WhatsApp mesajıyla taşınma planınızı hızla netleştirebilirsiniz."
            />

            <div className="mt-9 grid gap-4 md:grid-cols-3">
              {QUOTE_PREP_ITEMS.map((item) => (
                <article
                  key={item.code}
                  className="rounded-3xl border border-[#14181F]/10 bg-[#F6F4EF]/80 p-6"
                >
                  <span
                    className="inline-flex h-9 w-9 items-center justify-center rounded-xl font-mono text-xs font-bold"
                    style={{
                      backgroundColor: "var(--demo-primary-soft)",
                      color: "var(--demo-primary-ink)",
                    }}
                  >
                    {item.code}
                  </span>
                  <h3 className="mt-4 text-lg font-extrabold tracking-[-0.02em] text-[#14181F]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">{item.description}</p>
                </article>
              ))}
            </div>

            {trustBadges.length > 0 && (
              <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {trustBadges.map((badge, index) => (
                  <li
                    key={`${badge}-${index}`}
                    className="flex items-center gap-2.5 rounded-2xl border border-[#14181F]/10 bg-white px-4 py-3.5 text-sm font-semibold text-[#14181F] shadow-sm"
                  >
                    <CheckCircle2
                      className="h-4 w-4 shrink-0"
                      style={{ color: "var(--demo-primary-ink)" }}
                      aria-hidden="true"
                    />
                    <span>{badge}</span>
                  </li>
                ))}
              </ul>
            )}
          </DemoReveal>
        )}
      </div>
    </section>
  );
}
