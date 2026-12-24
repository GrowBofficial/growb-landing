import React from "react";
import {
  Car,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  ShieldCheck,
  Truck,
  Wrench,
  Zap,
} from "lucide-react";
import {
  buildMailtoHref,
  buildTelHref,
  buildWhatsAppHref,
  formatLocationLabel,
  getBusinessInitials,
  getContrastTextColor,
  type YolYardimDemoConfig,
} from "@/lib/growb-demo-types";

export interface YolYardimTemplateProps {
  config: YolYardimDemoConfig;
}

export function YolYardimTemplate({ config }: YolYardimTemplateProps) {
  const initials = getBusinessInitials(config.businessName);
  const primaryFg = getContrastTextColor(config.primaryColor);
  const accentFg = getContrastTextColor(config.accentColor);
  const locationLabel = formatLocationLabel(config.city, config.district);

  const telHref = buildTelHref(config.phone);
  const whatsappHref = buildWhatsAppHref(
    config.whatsappPhone,
    `Merhaba ${config.businessName}, acil yol yardım / çekici hizmeti için konum paylaşmak istiyorum.`
  );
  const mailtoHref = buildMailtoHref(config.email, `${config.businessName} Yol Yardım Talebi`);

  const workingHoursText =
    config.workingHours ?? (config.is24Hours ? "7 Gün 24 Saat Kesintisiz" : undefined);

  const themeVars = {
    "--demo-primary": config.primaryColor,
    "--demo-accent": config.accentColor,
    "--demo-primary-fg": primaryFg,
    "--demo-accent-fg": accentFg,
  } as React.CSSProperties;

  return (
    <div style={themeVars} className="min-h-dvh bg-slate-50 pb-24 text-slate-900 md:pb-0">
      {/* Brand Header */}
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
                <span>Konum Gönder</span>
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
                <span>{config.phone}</span>
              </a>
            )}
          </div>
        </div>
      </header>

      <main id="main-content">
        {/* Emergency High-Trust Hero */}
        <section className="relative overflow-hidden bg-slate-950 text-white">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-25"
            style={{
              backgroundImage:
                "radial-gradient(circle at 20% 20%, var(--demo-primary) 0%, transparent 55%), radial-gradient(circle at 85% 80%, var(--demo-accent) 0%, transparent 45%)",
            }}
          />

          <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="mb-5 flex flex-wrap items-center gap-2">
                {config.is24Hours && (
                  <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wide text-emerald-300">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
                    <span>7/24 Açık &amp; Acil Müdahale</span>
                  </span>
                )}

                {typeof config.avgArrivalMinutes === "number" && (
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-extrabold shadow-sm"
                    style={{
                      backgroundColor: "var(--demo-accent)",
                      color: "var(--demo-accent-fg)",
                    }}
                  >
                    <Zap className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Ortalama {config.avgArrivalMinutes} dk Varış</span>
                  </span>
                )}

                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-slate-200">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{locationLabel}</span>
                </span>
              </div>

              <h1 className="text-3xl font-black tracking-tight text-white sm:text-5xl sm:leading-[1.08]">
                {config.businessName}
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                {config.tagline}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                {telHref && (
                  <a
                    href={telHref}
                    className="inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-2xl px-7 py-3.5 text-base font-black shadow-lg transition-all hover:brightness-105 active:scale-[0.98]"
                    style={{
                      backgroundColor: "var(--demo-accent)",
                      color: "var(--demo-accent-fg)",
                    }}
                  >
                    <Phone className="h-5 w-5" aria-hidden="true" />
                    <span>Hemen Ara · {config.phone}</span>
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
                    <span>WhatsApp Konum Gönder</span>
                  </a>
                )}
              </div>
            </div>

            {/* Instant Dispatch Steps Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur-md sm:p-7">
                <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
                      Hızlı Destek Hattı
                    </p>
                    <p className="mt-1 text-xl font-black tracking-tight text-white">
                      {config.phone}
                    </p>
                  </div>
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-2xl"
                    style={{
                      backgroundColor: "var(--demo-primary)",
                      color: "var(--demo-primary-fg)",
                    }}
                  >
                    <Truck className="h-6 w-6" aria-hidden="true" />
                  </div>
                </div>

                <ol className="mt-5 space-y-4">
                  <li className="flex items-start gap-3">
                    <span
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-black"
                      style={{
                        backgroundColor: "var(--demo-accent)",
                        color: "var(--demo-accent-fg)",
                      }}
                    >
                      1
                    </span>
                    <div>
                      <p className="text-sm font-bold text-white">
                        Tek dokunuşla arayın veya konum atın
                      </p>
                      <p className="mt-0.5 text-xs text-slate-300">
                        Araç tipinizi ve bulunduğunuz noktayı paylaşın.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-black"
                      style={{
                        backgroundColor: "var(--demo-accent)",
                        color: "var(--demo-accent-fg)",
                      }}
                    >
                      2
                    </span>
                    <div>
                      <p className="text-sm font-bold text-white">
                        En yakın çekici ekibi yönlendirilir
                      </p>
                      <p className="mt-0.5 text-xs text-slate-300">
                        {typeof config.avgArrivalMinutes === "number"
                          ? `${locationLabel} bölgesinde ortalama ${config.avgArrivalMinutes} dakikada yanınızdayız.`
                          : `${locationLabel} ve çevresinde en hızlı rota ile yola çıkıyoruz.`}
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-black"
                      style={{
                        backgroundColor: "var(--demo-accent)",
                        color: "var(--demo-accent-fg)",
                      }}
                    >
                      3
                    </span>
                    <div>
                      <p className="text-sm font-bold text-white">
                        Güvenli yükleme ve şeffaf ücret
                      </p>
                      <p className="mt-0.5 text-xs text-slate-300">
                        Sürpriz maliyet olmadan dilediğiniz servise güvenli teslimat.
                      </p>
                    </div>
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </section>

        {/* Trust Badges */}
        {config.trustBadges && config.trustBadges.length > 0 && (
          <section className="border-b border-slate-200 bg-white">
            <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {config.trustBadges.slice(0, 4).map((badge, index) => (
                  <div
                    key={`${badge}-${index}`}
                    className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-slate-50 px-4 py-3.5"
                  >
                    <ShieldCheck
                      className="h-5 w-5 shrink-0"
                      style={{ color: "var(--demo-primary)" }}
                      aria-hidden="true"
                    />
                    <span className="text-sm font-bold text-slate-800">{badge}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Services Section */}
        {config.services.length > 0 && (
          <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
            <div className="max-w-2xl">
              <p
                className="text-xs font-extrabold uppercase tracking-[0.18em]"
                style={{ color: "var(--demo-primary)" }}
              >
                Hizmetlerimiz
              </p>
              <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
                Yolda Kaldığınız Her Anda Yanınızdayız
              </h2>
              <p className="mt-2 text-sm text-slate-600 sm:text-base">
                {locationLabel} bölgesinde profesyonel ekipman ve deneyimli operatörlerimizle hızlı
                müdahale sunuyoruz.
              </p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {config.services.map((service, index) => (
                <div
                  key={`${service}-${index}`}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
                >
                  <div>
                    <div
                      className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl"
                      style={{
                        backgroundColor: "var(--demo-primary)",
                        color: "var(--demo-primary-fg)",
                      }}
                    >
                      <Wrench className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-extrabold text-slate-950">{service}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {locationLabel} ve çevresinde hızlı, güvenli ve hasarsız{" "}
                      {service.toLocaleLowerCase("tr-TR")} desteği.
                    </p>
                  </div>

                  {telHref && (
                    <a
                      href={telHref}
                      className="mt-5 inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider"
                      style={{ color: "var(--demo-primary)" }}
                    >
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Hemen Destek Al</span>
                    </a>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Coverage Areas & Vehicle Types */}
        {(config.coverageAreas.length > 0 ||
          (config.vehicleTypes && config.vehicleTypes.length > 0)) && (
          <section className="border-y border-slate-200 bg-white">
            <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-2">
              {config.coverageAreas.length > 0 && (
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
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
                      <h2 className="text-xl font-black text-slate-950">Hizmet Bölgelerimiz</h2>
                      <p className="text-xs font-medium text-slate-500">
                        Aktif çekici ve yol yardım kapsama alanları
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2.5">
                    {config.coverageAreas.map((area, index) => (
                      <span
                        key={`${area}-${index}`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-800 shadow-sm"
                      >
                        <MapPin
                          className="h-3.5 w-3.5 shrink-0"
                          style={{ color: "var(--demo-primary)" }}
                          aria-hidden="true"
                        />
                        <span>{area}</span>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {config.vehicleTypes && config.vehicleTypes.length > 0 && (
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
                  <div className="flex items-center gap-3">
                    <div
                      className="flex h-10 w-10 items-center justify-center rounded-xl"
                      style={{
                        backgroundColor: "var(--demo-accent)",
                        color: "var(--demo-accent-fg)",
                      }}
                    >
                      <Car className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h2 className="text-xl font-black text-slate-950">
                        Desteklenen Araç Tipleri
                      </h2>
                      <p className="text-xs font-medium text-slate-500">
                        Aracınıza uygun kayar kasa ve kurtarıcı çözümleri
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 grid grid-cols-2 gap-3">
                    {config.vehicleTypes.map((vehicle, index) => (
                      <div
                        key={`${vehicle}-${index}`}
                        className="flex items-center gap-2.5 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-800 shadow-sm"
                      >
                        <CheckCircle2
                          className="h-4 w-4 shrink-0"
                          style={{ color: "var(--demo-primary)" }}
                          aria-hidden="true"
                        />
                        <span>{vehicle}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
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
                Hakkımızda
              </p>
              <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
                {config.businessName} Güvencesi
              </h2>
              <p className="mt-4 max-w-3xl whitespace-pre-line text-base leading-relaxed text-slate-600">
                {config.aboutText}
              </p>
            </div>
          </section>
        )}

        {/* Emergency CTA Banner */}
        <section className="mx-auto max-w-6xl px-4 pb-14 sm:px-6 sm:pb-16">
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
                  Acil çekici veya yol yardıma mı ihtiyacınız var?
                </h2>
                <p className="mt-2 text-sm opacity-90 sm:text-base">
                  Beklemeden arayın veya WhatsApp üzerinden canlı konumunuzu gönderin; en yakın
                  ekibimiz hemen yola çıksın.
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
                    <span>Hemen Ara</span>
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
                    <span>WhatsApp Konum Gönder</span>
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
                      <span>WhatsApp Destek Hattı</span>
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
                <span>{workingHoursText ?? "Haftanın 7 günü destek"}</span>
              </div>
              {config.is24Hours && (
                <p className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                  <span>Gece ve hafta sonu aktif</span>
                </p>
              )}
            </div>
          </div>

          <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-slate-500">
            Bu sayfa GrowB Dijital tarafından {config.businessName} için hazırlanan geçici bir web
            sitesi önizlemesidir.
          </div>
        </div>
      </footer>

      {/* Sticky Mobile Emergency Bar */}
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
                <span>Hemen Ara</span>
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
                <span>Konum Gönder</span>
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
