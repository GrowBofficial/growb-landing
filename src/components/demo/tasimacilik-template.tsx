import React from "react";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Package,
  Phone,
  ShieldCheck,
  Truck,
} from "lucide-react";
import {
  buildMailtoHref,
  buildTelHref,
  buildWhatsAppHref,
  formatLocationLabel,
  getBusinessInitials,
  getContrastTextColor,
  type TasimacilikDemoConfig,
} from "@/lib/growb-demo-types";

export interface TasimacilikTemplateProps {
  config: TasimacilikDemoConfig;
}

export function TasimacilikTemplate({ config }: TasimacilikTemplateProps) {
  const initials = getBusinessInitials(config.businessName);
  const primaryFg = getContrastTextColor(config.primaryColor);
  const accentFg = getContrastTextColor(config.accentColor);
  const locationLabel = formatLocationLabel(config.city, config.district);

  const telHref = buildTelHref(config.phone);
  const whatsappHref = buildWhatsAppHref(
    config.whatsappPhone,
    `Merhaba ${config.businessName}, taşımacılık / nakliyat hizmeti için fiyat teklifi almak istiyorum.`
  );
  const mailtoHref = buildMailtoHref(
    config.email,
    `${config.businessName} Taşımacılık Teklif Talebi`
  );

  const assuranceFeatures = [
    config.hasInsuredShipping
      ? {
          id: "insured",
          title: "Sigortalı Taşımacılık",
          description:
            "Tüm eşya ve ticari yükleriniz taşıma süreci boyunca sözleşmeli sigorta güvencesi altında taşınır.",
          icon: ShieldCheck,
        }
      : null,
    config.hasElevatorService
      ? {
          id: "elevator",
          title: "Asansörlü Taşıma",
          description:
            "Yüksek katlı binalarda dış cephe asansörü ile hızlı, güvenli ve sıfır hasar hedefli taşıma.",
          icon: Building2,
        }
      : null,
    config.hasPackagingService
      ? {
          id: "packaging",
          title: "Profesyonel Paketleme",
          description:
            "Darbe emici kaliteli ambalajlama ve özenli demontaj-montaj ile eşyalarınız güvenle korunur.",
          icon: Package,
        }
      : null,
  ].filter((item): item is NonNullable<typeof item> => item !== null);

  const themeVars = {
    "--demo-primary": config.primaryColor,
    "--demo-accent": config.accentColor,
    "--demo-primary-fg": primaryFg,
    "--demo-accent-fg": accentFg,
  } as React.CSSProperties;

  return (
    <div style={themeVars} className="min-h-dvh bg-slate-50 pb-24 text-slate-900 md:pb-0">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <div
              aria-hidden="true"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-base font-black tracking-tight shadow-sm"
              style={{
                backgroundColor: "var(--demo-primary)",
                color: "var(--demo-primary-fg)",
              }}
            >
              {initials}
            </div>
            <div className="min-w-0">
              <p className="truncate text-base font-extrabold tracking-tight text-slate-950 sm:text-lg">
                {config.businessName}
              </p>
              <p className="flex items-center gap-1 truncate text-xs font-medium text-slate-500">
                <MapPin
                  className="h-3.5 w-3.5 shrink-0"
                  style={{ color: "var(--demo-primary)" }}
                  aria-hidden="true"
                />
                <span>{locationLabel}</span>
              </p>
            </div>
          </div>

          <div className="hidden items-center gap-2.5 sm:flex">
            {whatsappHref && (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-bold text-emerald-800 transition-colors hover:bg-emerald-100"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            )}
            {telHref && (
              <a
                href={telHref}
                className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-extrabold shadow-sm transition-transform hover:brightness-105 active:scale-[0.98]"
                style={{
                  backgroundColor: "var(--demo-primary)",
                  color: "var(--demo-primary-fg)",
                }}
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Teklif Al</span>
              </a>
            )}
          </div>
        </div>
      </header>

      <main id="main-content">
        {/* Trust-Focused Logistics Hero */}
        <section className="relative overflow-hidden border-b border-slate-200 bg-white">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-full opacity-[0.07]"
            style={{
              backgroundImage:
                "radial-gradient(circle at 15% 25%, var(--demo-primary) 0%, transparent 50%), radial-gradient(circle at 90% 15%, var(--demo-accent) 0%, transparent 45%)",
            }}
          />

          <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="mb-5 flex flex-wrap items-center gap-2">
                <span
                  className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-extrabold shadow-sm"
                  style={{
                    backgroundColor: "var(--demo-primary)",
                    color: "var(--demo-primary-fg)",
                  }}
                >
                  <Truck className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{locationLabel} Taşımacılık</span>
                </span>

                {config.hasInsuredShipping && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-800">
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Sigortalı Taşıma</span>
                  </span>
                )}

                {config.hasElevatorService && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700">
                    <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Asansörlü Sistem</span>
                  </span>
                )}
              </div>

              <h1 className="text-3xl font-black tracking-tight text-slate-950 sm:text-5xl sm:leading-[1.08]">
                {config.businessName}
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                {config.tagline}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                {telHref && (
                  <a
                    href={telHref}
                    className="inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-2xl px-7 py-3.5 text-base font-black shadow-lg transition-all hover:brightness-105 active:scale-[0.98]"
                    style={{
                      backgroundColor: "var(--demo-primary)",
                      color: "var(--demo-primary-fg)",
                    }}
                  >
                    <Phone className="h-5 w-5" aria-hidden="true" />
                    <span>Teklif Al · {config.phone}</span>
                  </a>
                )}

                {whatsappHref && (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-2xl bg-[#25D366] px-7 py-3.5 text-base font-extrabold text-[#052E16] shadow-lg transition-all hover:brightness-105 active:scale-[0.98]"
                  >
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    <span>WhatsApp Fiyat Sor</span>
                  </a>
                )}
              </div>
            </div>

            {/* Operational Guarantee Summary Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-slate-200 bg-slate-950 p-6 text-white shadow-xl sm:p-7">
                <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
                      Hızlı Fiyat &amp; Ekspertiz
                    </p>
                    <p className="mt-1 text-xl font-black tracking-tight text-white">
                      {config.phone}
                    </p>
                  </div>
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-2xl"
                    style={{
                      backgroundColor: "var(--demo-accent)",
                      color: "var(--demo-accent-fg)",
                    }}
                  >
                    <Truck className="h-6 w-6" aria-hidden="true" />
                  </div>
                </div>

                <ul className="mt-5 space-y-3.5 text-sm">
                  <li className="flex items-center justify-between gap-3 rounded-xl bg-white/5 px-3.5 py-2.5">
                    <span className="text-slate-300">Sigortalı Taşımacılık</span>
                    <span className="font-bold text-white">
                      {config.hasInsuredShipping ? "Mevcut" : "Talep Üzerine"}
                    </span>
                  </li>
                  <li className="flex items-center justify-between gap-3 rounded-xl bg-white/5 px-3.5 py-2.5">
                    <span className="text-slate-300">Asansörlü Taşıma</span>
                    <span className="font-bold text-white">
                      {config.hasElevatorService ? "Mevcut" : "Standart Ekip"}
                    </span>
                  </li>
                  <li className="flex items-center justify-between gap-3 rounded-xl bg-white/5 px-3.5 py-2.5">
                    <span className="text-slate-300">Profesyonel Paketleme</span>
                    <span className="font-bold text-white">
                      {config.hasPackagingService ? "Dahil / Opsiyonel" : "Müşteri Tercihli"}
                    </span>
                  </li>
                  {config.workingHours && (
                    <li className="flex items-center justify-between gap-3 rounded-xl bg-white/5 px-3.5 py-2.5">
                      <span className="text-slate-300">Çalışma Saatleri</span>
                      <span className="font-bold text-white">{config.workingHours}</span>
                    </li>
                  )}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Assurance Highlights (Insurance / Elevator / Packaging) */}
        {assuranceFeatures.length > 0 && (
          <section className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 sm:pt-14">
            <div
              className={`grid gap-4 ${
                assuranceFeatures.length === 1
                  ? "sm:grid-cols-1"
                  : assuranceFeatures.length === 2
                    ? "sm:grid-cols-2"
                    : "sm:grid-cols-3"
              }`}
            >
              {assuranceFeatures.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.id}
                    className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                  >
                    <div
                      className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl"
                      style={{
                        backgroundColor: "var(--demo-accent)",
                        color: "var(--demo-accent-fg)",
                      }}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h2 className="text-lg font-extrabold text-slate-950">{item.title}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Service Modes Grid */}
        {config.serviceModes.length > 0 && (
          <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
            <div className="max-w-2xl">
              <p
                className="text-xs font-extrabold uppercase tracking-[0.18em]"
                style={{ color: "var(--demo-primary)" }}
              >
                Taşımacılık Çözümlerimiz
              </p>
              <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
                İhtiyacınıza Özel Planlı Nakliyat
              </h2>
              <p className="mt-2 text-sm text-slate-600 sm:text-base">
                Bireysel ev taşımalarından kurumsal ve şehirlerarası sevkiyatlara kadar zamanında
                teslimat.
              </p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {config.serviceModes.map((mode, index) => (
                <div
                  key={`${mode}-${index}`}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
                >
                  <div>
                    <div
                      className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl"
                      style={{
                        backgroundColor: "var(--demo-primary)",
                        color: "var(--demo-primary-fg)",
                      }}
                    >
                      <Truck className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-extrabold text-slate-950">{mode}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      Deneyimli personel ve düzenli araç planlaması ile güvenli{" "}
                      {mode.toLocaleLowerCase("tr-TR")} hizmeti.
                    </p>
                  </div>

                  {telHref && (
                    <a
                      href={telHref}
                      className="mt-5 inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider"
                      style={{ color: "var(--demo-primary)" }}
                    >
                      <span>Fiyat Teklifi Al</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Active Routes & Fleet Summary */}
        {(config.routes.length > 0 || config.fleetSummary) && (
          <section className="border-y border-slate-200 bg-white">
            <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-12">
              {config.routes.length > 0 && (
                <div
                  className={`rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8 ${
                    config.fleetSummary ? "lg:col-span-7" : "lg:col-span-12"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="flex h-10 w-10 items-center justify-center rounded-xl"
                      style={{
                        backgroundColor: "var(--demo-primary)",
                        color: "var(--demo-primary-fg)",
                      }}
                    >
                      <Navigation className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h2 className="text-xl font-black text-slate-950">Aktif Güzergâhlarımız</h2>
                      <p className="text-xs font-medium text-slate-500">
                        Düzenli şehir içi ve şehirlerarası sefer hatları
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2.5">
                    {config.routes.map((route, index) => (
                      <span
                        key={`${route}-${index}`}
                        className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-800 shadow-sm"
                      >
                        <MapPin
                          className="h-3.5 w-3.5 shrink-0"
                          style={{ color: "var(--demo-primary)" }}
                          aria-hidden="true"
                        />
                        <span>{route}</span>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {config.fleetSummary && (
                <div
                  className={`rounded-3xl border border-slate-200 bg-slate-950 p-6 text-white sm:p-8 ${
                    config.routes.length > 0 ? "lg:col-span-5" : "lg:col-span-12"
                  }`}
                >
                  <div
                    className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl"
                    style={{
                      backgroundColor: "var(--demo-accent)",
                      color: "var(--demo-accent-fg)",
                    }}
                  >
                    <Truck className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="text-xl font-black text-white">Araç Filomuz</h2>
                  <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-slate-300">
                    {config.fleetSummary}
                  </p>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Trust Badges */}
        {config.trustBadges && config.trustBadges.length > 0 && (
          <section className="mx-auto max-w-6xl px-4 pt-14 sm:px-6">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {config.trustBadges.slice(0, 4).map((badge, index) => (
                <div
                  key={`${badge}-${index}`}
                  className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-4 shadow-sm"
                >
                  <CheckCircle2
                    className="h-5 w-5 shrink-0"
                    style={{ color: "var(--demo-primary)" }}
                    aria-hidden="true"
                  />
                  <span className="text-sm font-bold text-slate-800">{badge}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* About Section */}
        {config.aboutText && (
          <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-10">
              <p
                className="text-xs font-extrabold uppercase tracking-[0.18em]"
                style={{ color: "var(--demo-primary)" }}
              >
                Kurumsal
              </p>
              <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
                {config.businessName} Hakkında
              </h2>
              <p className="mt-4 max-w-3xl whitespace-pre-line text-base leading-relaxed text-slate-600">
                {config.aboutText}
              </p>
            </div>
          </section>
        )}

        {/* Quote Callout Banner */}
        <section className="mx-auto max-w-6xl px-4 pb-14 pt-6 sm:px-6 sm:pb-16">
          <div
            className="rounded-3xl px-6 py-10 shadow-xl sm:px-10 sm:py-12"
            style={{
              backgroundColor: "var(--demo-primary)",
              color: "var(--demo-primary-fg)",
            }}
          >
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <h2 className="text-2xl font-black tracking-tight sm:text-3xl">
                  Taşınma planınız için ücretsiz fiyat teklifi alın
                </h2>
                <p className="mt-2 text-sm opacity-90 sm:text-base">
                  Güzergâh ve eşya bilgilerinizi paylaşın, dakikalar içinde net ve sürprizsiz fiyat
                  teklifi sunalım.
                </p>
              </div>

              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                {telHref && (
                  <a
                    href={telHref}
                    className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-2xl px-6 py-3 text-sm font-black shadow-md transition-transform hover:brightness-105 active:scale-[0.98]"
                    style={{
                      backgroundColor: "var(--demo-accent)",
                      color: "var(--demo-accent-fg)",
                    }}
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>Teklif Al</span>
                  </a>
                )}

                {whatsappHref && (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-6 py-3 text-sm font-extrabold text-[#052E16] shadow-md transition-transform hover:brightness-105 active:scale-[0.98]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp ile Yaz</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Contact & Working Hours Footer */}
      <footer className="border-t border-slate-800 bg-slate-950 text-slate-300">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <div className="flex items-center gap-3">
                <div
                  aria-hidden="true"
                  className="flex h-10 w-10 items-center justify-center rounded-xl text-sm font-black"
                  style={{
                    backgroundColor: "var(--demo-primary)",
                    color: "var(--demo-primary-fg)",
                  }}
                >
                  {initials}
                </div>
                <div>
                  <p className="text-base font-extrabold text-white">{config.businessName}</p>
                  <p className="text-xs text-slate-400">{locationLabel}</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-400">{config.tagline}</p>
            </div>

            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-400">
                İletişim Bilgileri
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {telHref && (
                  <li>
                    <a
                      href={telHref}
                      className="inline-flex items-center gap-2 font-semibold text-white hover:underline"
                    >
                      <Phone className="h-4 w-4 text-slate-400" aria-hidden="true" />
                      <span>{config.phone}</span>
                    </a>
                  </li>
                )}
                {whatsappHref && (
                  <li>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-emerald-400 hover:underline"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>WhatsApp Teklif Hattı</span>
                    </a>
                  </li>
                )}
                {mailtoHref && config.email && (
                  <li>
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 text-slate-300 hover:text-white hover:underline"
                    >
                      <Mail className="h-4 w-4 text-slate-400" aria-hidden="true" />
                      <span>{config.email}</span>
                    </a>
                  </li>
                )}
                {config.address && (
                  <li className="flex items-start gap-2 text-slate-400">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{config.address}</span>
                  </li>
                )}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-400">
                Çalışma Saatleri
              </h3>
              <div className="mt-4 flex items-start gap-2.5 text-sm text-slate-300">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                <span>{config.workingHours ?? "Pazartesi - Pazar · Randevulu Planlama"}</span>
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-slate-500">
            Bu sayfa GrowB Dijital tarafından {config.businessName} için hazırlanan geçici bir web
            sitesi önizlemesidir.
          </div>
        </div>
      </footer>

      {/* Sticky Mobile Bottom Bar */}
      {(telHref || whatsappHref) && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 p-3 shadow-[0_-8px_24px_rgba(15,23,42,0.12)] backdrop-blur-md md:hidden">
          <div className="mx-auto flex max-w-md items-center gap-2.5">
            {telHref && (
              <a
                href={telHref}
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-black shadow-sm active:scale-[0.98]"
                style={{
                  backgroundColor: "var(--demo-primary)",
                  color: "var(--demo-primary-fg)",
                }}
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Teklif Al</span>
              </a>
            )}
            {whatsappHref && (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-sm font-extrabold text-[#052E16] shadow-sm active:scale-[0.98]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
