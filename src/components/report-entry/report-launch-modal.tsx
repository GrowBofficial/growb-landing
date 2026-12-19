"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Globe,
  Loader2,
  Phone,
  Sparkles,
  Target,
  X,
} from "lucide-react";
import {
  type CreateReportRequestPayload,
  normalizeWebsiteUrl,
  REPORT_GOAL_OPTIONS_TR,
  REPORT_SESSION_PREFIX,
  type ReportGoal,
  validateTurkishMobilePhone,
} from "@/lib/growb-report-types";

export interface ReportLaunchModalProps {
  isOpen: boolean;
  initialUrl: string;
  onClose: () => void;
}

export const ReportLaunchModal: React.FC<ReportLaunchModalProps> = ({
  isOpen,
  initialUrl,
  onClose,
}) => {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const urlInputRef = useRef<HTMLInputElement>(null);
  const phoneInputRef = useRef<HTMLInputElement>(null);
  const sectorInputRef = useRef<HTMLInputElement>(null);

  const baseId = useId();
  const titleId = `${baseId}-dialog-title`;
  const urlInputId = `${baseId}-url`;
  const urlHintId = `${baseId}-url-hint`;
  const urlErrorId = `${baseId}-url-error`;
  const phoneInputId = `${baseId}-phone`;
  const phoneHintId = `${baseId}-phone-hint`;
  const phoneErrorId = `${baseId}-phone-error`;
  const sectorInputId = `${baseId}-sector`;
  const sectorHintId = `${baseId}-sector-hint`;
  const sectorErrorId = `${baseId}-sector-error`;

  const [url, setUrl] = useState(initialUrl);
  const [phone, setPhone] = useState("");
  const [sector, setSector] = useState("");
  const [selectedGoal, setSelectedGoal] = useState<ReportGoal | "">("");

  const [urlEdited, setUrlEdited] = useState(false);
  const [phoneEdited, setPhoneEdited] = useState(false);

  const [urlError, setUrlError] = useState<string | null>(null);
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const [sectorError, setSectorError] = useState<string | null>(null);
  const [storageError, setStorageError] = useState<string | null>(null);
  const [isLaunching, setIsLaunching] = useState(false);

  // Sync native <dialog> top-layer modal lifecycle with React state
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      setUrl(initialUrl);
      setUrlEdited(false);
      setUrlError(null);
      setPhoneError(null);
      setSectorError(null);
      setStorageError(null);
      setIsLaunching(false);

      if (!dialog.open) {
        dialog.showModal();
      }

      const prefilledValid = normalizeWebsiteUrl(initialUrl).ok;
      requestAnimationFrame(() => {
        if (prefilledValid) {
          phoneInputRef.current?.focus();
        } else {
          urlInputRef.current?.focus();
        }
      });
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen, initialUrl]);

  // Fallback light-dismiss for browsers where HTMLDialogElement.prototype.closedBy is unavailable
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || typeof HTMLDialogElement === "undefined") return;
    if ("closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (event: PointerEvent, el: HTMLDialogElement) => {
      const rect = el.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    let pressedOutside = false;

    const handlePointerDown = (event: PointerEvent) => {
      pressedOutside = event.target === dialog && isOutside(event, dialog);
    };

    const handlePointerUp = (event: PointerEvent) => {
      if (pressedOutside && event.target === dialog && isOutside(event, dialog)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", handlePointerDown);
    dialog.addEventListener("pointerup", handlePointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", handlePointerDown);
      dialog.removeEventListener("pointerup", handlePointerUp);
    };
  }, []);

  const handleNativeDialogClose = () => {
    const dialog = dialogRef.current;
    if (dialog) {
      dialog.returnValue = "";
    }
    onClose();
  };

  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextValue = e.target.value;
    setUrl(nextValue);
    setUrlEdited(true);
    if (urlError && normalizeWebsiteUrl(nextValue).ok) {
      setUrlError(null);
    }
  };

  const handleUrlBlur = () => {
    if (!urlEdited && !url.trim()) return;
    const check = normalizeWebsiteUrl(url);
    if (!check.ok) {
      setUrlError(check.errorTr);
    } else {
      setUrlError(null);
    }
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextValue = e.target.value;
    setPhone(nextValue);
    setPhoneEdited(true);
    if (phoneError && validateTurkishMobilePhone(nextValue).ok) {
      setPhoneError(null);
    }
  };

  const handlePhoneBlur = () => {
    if (!phoneEdited) return;
    const check = validateTurkishMobilePhone(phone);
    if (!check.ok) {
      setPhoneError(check.errorTr);
    } else {
      setPhoneError(null);
    }
  };

  const handleSectorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextValue = e.target.value;
    setSector(nextValue);
    if (sectorError && nextValue.trim().length <= 80) {
      setSectorError(null);
    }
  };

  const handleGoalToggle = (goalValue: ReportGoal) => {
    setSelectedGoal((prev) => (prev === goalValue ? "" : goalValue));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isLaunching) return;

    setStorageError(null);

    const urlCheck = normalizeWebsiteUrl(url);
    const phoneCheck = validateTurkishMobilePhone(phone);
    const trimmedSector = sector.trim();
    const isSectorTooLong = trimmedSector.length > 80;

    const nextUrlError = urlCheck.ok ? null : urlCheck.errorTr;
    const nextPhoneError = phoneCheck.ok ? null : phoneCheck.errorTr;
    const nextSectorError = isSectorTooLong
      ? "Sektör bilgisi en fazla 80 karakter olabilir."
      : null;

    setUrlError(nextUrlError);
    setPhoneError(nextPhoneError);
    setSectorError(nextSectorError);

    if (!urlCheck.ok) {
      urlInputRef.current?.focus();
      return;
    }

    if (!phoneCheck.ok) {
      phoneInputRef.current?.focus();
      return;
    }

    if (isSectorTooLong) {
      sectorInputRef.current?.focus();
      return;
    }

    setIsLaunching(true);

    const token =
      typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;

    const payload: CreateReportRequestPayload = {
      url: urlCheck.url,
      phone: phoneCheck.phone,
      ...(trimmedSector ? { sector: trimmedSector } : {}),
      ...(selectedGoal ? { goal: selectedGoal } : {}),
    };

    try {
      sessionStorage.setItem(
        `${REPORT_SESSION_PREFIX}${token}`,
        JSON.stringify({ ...payload, createdAt: Date.now() })
      );
    } catch {
      setIsLaunching(false);
      setStorageError(
        "Tarayıcı oturum belleğine erişilemedi. Lütfen gizli sekme kısıtlamalarını kontrol edip tekrar deneyin."
      );
      return;
    }

    if (dialogRef.current?.open) {
      dialogRef.current.close();
    }
    onClose();
    router.push(`/rapor?req=${encodeURIComponent(token)}`);
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      data-testid="report-launch-modal"
      onClose={handleNativeDialogClose}
      {...({ closedby: "any" } as Record<string, unknown>)}
      className="m-auto max-h-[92vh] w-[calc(100%-1.5rem)] max-w-xl overflow-y-auto rounded-3xl border border-[#FFC300]/35 bg-[#111111] p-0 text-white shadow-[0_30px_90px_rgba(0,0,0,0.92),0_0_50px_rgba(255,195,0,0.14)] [&::backdrop]:overflow-hidden [&::backdrop]:overscroll-contain [&::backdrop]:bg-black/80 [&::backdrop]:backdrop-blur-md [&:modal]:overscroll-contain"
    >
      <div className="relative p-5 sm:p-7">
        {/* Ambient Top Gold Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#FFC300] to-transparent opacity-80"
        />

        {/* Close Button */}
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Pencereyi kapat"
          data-testid="report-modal-close"
          className="absolute right-4 top-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/5 text-neutral-300 transition-colors hover:border-[#FFC300]/40 hover:bg-white/10 hover:text-white"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        {/* Modal Header */}
        <div className="mb-4 pr-10">
          <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-[#FFC300]/30 bg-[#FFC300]/10 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#FFC300]">
            <Sparkles className="h-3.5 w-3.5 text-[#FFC300]" aria-hidden="true" />
            <span>ÜCRETSİZ CANLI PERFORMANS RAPORU</span>
          </div>
          <h2 id={titleId} className="text-xl font-black tracking-tight text-white sm:text-2xl">
            Analiz Raporunuzu Başlatın
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-neutral-300 sm:text-sm">
            Sitenizin hız, SEO, erişilebilirlik ve teknik güven skorlarını canlı ölçüp size özel
            aksiyon planı oluşturuyoruz.
          </p>
        </div>

        {/* Mandatory Top Warning Callout */}
        <div
          data-testid="report-mandatory-callout"
          className="mb-5 flex items-start gap-3 rounded-2xl border border-[#FFC300]/45 bg-gradient-to-r from-[#FFC300]/15 via-[#FFC300]/10 to-transparent p-3.5 text-xs leading-relaxed text-amber-100"
        >
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#FFC300]" aria-hidden="true" />
          <p>
            <strong className="font-extrabold text-[#FFC300]">Zorunlu Alan Uyarısı:</strong>{" "}
            <span className="font-bold text-[#FFC300]">*</span> işaretli zorunlu alanların eksiksiz
            doldurulması analiz raporunun başlatılabilmesi için gereklidir.
          </p>
        </div>

        {storageError && (
          <div
            role="alert"
            className="mb-4 flex items-start gap-2.5 rounded-xl border border-red-500/45 bg-red-500/10 p-3 text-xs font-medium text-red-200"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" aria-hidden="true" />
            <span>{storageError}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate aria-busy={isLaunching} className="space-y-5">
          {/* TOP SECTION: MANDATORY FIELDS (* ZORUNLU) */}
          <div className="space-y-4 rounded-2xl border border-[#FFC300]/30 bg-[#17150F] p-4 sm:p-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
              <span className="font-mono text-xs font-extrabold uppercase tracking-wider text-[#FFC300]">
                Zorunlu Bilgiler
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-[#FFC300]/50 bg-[#FFC300]/15 px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#FFC300]">
                <span aria-hidden="true">*</span>
                <span> Doldurulması Zorunludur</span>
              </span>
            </div>

            {/* 1. Mandatory Field: Phone Number */}
            <div>
              <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor={phoneInputId}
                  className="flex items-center gap-1.5 text-sm font-extrabold text-white"
                >
                  <span>Telefon Numaranız</span>
                  <span aria-hidden="true" className="text-base font-black text-[#FFC300]">
                    *
                  </span>
                </label>
                <span className="inline-flex items-center rounded-md border border-amber-400/40 bg-amber-400/15 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide text-[#FFC300]">
                  * Zorunlu
                </span>
              </div>

              <p id={phoneHintId} className="mb-2 text-xs leading-relaxed text-neutral-300">
                Rapor limit doğrulaması için geçerli bir Türkiye cep telefonu numarası zorunludur
                (Örn: <span className="font-mono font-semibold text-white">05553332211</span>).
              </p>

              <div className="relative">
                <Phone
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#FFC300]"
                />
                <input
                  ref={phoneInputRef}
                  id={phoneInputId}
                  name="phone"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  enterKeyHint="next"
                  required
                  maxLength={16}
                  placeholder="05553332211"
                  value={phone}
                  onChange={handlePhoneChange}
                  onBlur={handlePhoneBlur}
                  aria-invalid={phoneError ? "true" : "false"}
                  aria-describedby={phoneError ? `${phoneHintId} ${phoneErrorId}` : phoneHintId}
                  data-testid="report-modal-phone-input"
                  className={`min-h-[48px] w-full rounded-xl border bg-[#0A0A0A] py-3 pl-10 pr-4 font-mono text-base text-white placeholder-neutral-500 transition-colors ${
                    phoneError
                      ? "border-red-500 bg-red-950/20"
                      : "border-white/20 hover:border-[#FFC300]/50 focus:border-[#FFC300]"
                  }`}
                />
              </div>

              {phoneError && (
                <div
                  id={phoneErrorId}
                  role="alert"
                  data-testid="report-modal-phone-error"
                  className="mt-2 flex items-start gap-2 rounded-xl border border-red-500/50 bg-red-500/15 px-3 py-2 text-xs font-semibold text-red-200"
                >
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-red-400"
                    aria-hidden="true"
                  />
                  <span>{phoneError}</span>
                </div>
              )}
            </div>

            {/* 2. Mandatory Field: Website URL (pre-filled & editable) */}
            <div>
              <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor={urlInputId}
                  className="flex items-center gap-1.5 text-sm font-extrabold text-white"
                >
                  <span>Web Sitesi Adresi</span>
                  <span aria-hidden="true" className="text-base font-black text-[#FFC300]">
                    *
                  </span>
                </label>
                <span className="inline-flex items-center rounded-md border border-amber-400/40 bg-amber-400/15 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide text-[#FFC300]">
                  * Zorunlu
                </span>
              </div>

              <p id={urlHintId} className="mb-2 text-xs text-neutral-400">
                Analiz edilecek açık web adresi (yazım hatası varsa düzeltebilirsiniz).
              </p>

              <div className="relative">
                <Globe
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#FFC300]"
                />
                <input
                  ref={urlInputRef}
                  id={urlInputId}
                  name="url"
                  type="text"
                  inputMode="url"
                  autoComplete="url"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  enterKeyHint="next"
                  required
                  placeholder="https://ornekfirma.com"
                  value={url}
                  onChange={handleUrlChange}
                  onBlur={handleUrlBlur}
                  aria-invalid={urlError ? "true" : "false"}
                  aria-describedby={urlError ? `${urlHintId} ${urlErrorId}` : urlHintId}
                  data-testid="report-modal-url-input"
                  className={`min-h-[48px] w-full rounded-xl border bg-[#0A0A0A] py-3 pl-10 pr-4 text-base text-white placeholder-neutral-500 transition-colors ${
                    urlError
                      ? "border-red-500 bg-red-950/20"
                      : "border-white/20 hover:border-[#FFC300]/50 focus:border-[#FFC300]"
                  }`}
                />
              </div>

              {urlError && (
                <div
                  id={urlErrorId}
                  role="alert"
                  data-testid="report-modal-url-error"
                  className="mt-2 flex items-start gap-2 rounded-xl border border-red-500/50 bg-red-500/15 px-3 py-2 text-xs font-semibold text-red-200"
                >
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-red-400"
                    aria-hidden="true"
                  />
                  <span>{urlError}</span>
                </div>
              )}
            </div>
          </div>

          {/* BOTTOM SECTION: OPTIONAL FIELDS (İSTEĞE BAĞLI BİLGİLER) */}
          <div className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-neutral-300">
                İsteğe Bağlı Bilgiler
              </span>
              <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[10px] text-neutral-300">
                Opsiyonel
              </span>
            </div>

            {/* Optional Field 1: Sector */}
            <div>
              <div className="mb-1 flex items-center justify-between gap-2">
                <label htmlFor={sectorInputId} className="text-sm font-bold text-neutral-200">
                  Sektörünüz{" "}
                  <span className="text-xs font-normal text-neutral-400">(İsteğe bağlı)</span>
                </label>
                <span className="font-mono text-[11px] text-neutral-400" aria-live="off">
                  {sector.length}/80
                </span>
              </div>

              <p id={sectorHintId} className="mb-2 text-xs text-neutral-400">
                Örn: Diş Kliniği, E-Ticaret, Hukuk Bürosu (İsteğe bağlı)
              </p>

              <div className="relative">
                <Briefcase
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400"
                />
                <input
                  ref={sectorInputRef}
                  id={sectorInputId}
                  name="sector"
                  type="text"
                  maxLength={80}
                  enterKeyHint="done"
                  placeholder="Örn: Diş Kliniği, E-Ticaret, Mimarlık"
                  value={sector}
                  onChange={handleSectorChange}
                  aria-invalid={sectorError ? "true" : "false"}
                  aria-describedby={sectorError ? `${sectorHintId} ${sectorErrorId}` : sectorHintId}
                  data-testid="report-modal-sector-input"
                  className="min-h-[48px] w-full rounded-xl border border-white/15 bg-[#0A0A0A] py-2.5 pl-10 pr-4 text-base text-white placeholder-neutral-500 transition-colors hover:border-white/30 focus:border-[#FFC300]"
                />
              </div>

              {sectorError && (
                <div
                  id={sectorErrorId}
                  role="alert"
                  className="mt-2 flex items-start gap-2 rounded-xl border border-red-500/50 bg-red-500/15 px-3 py-2 text-xs font-semibold text-red-200"
                >
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-red-400"
                    aria-hidden="true"
                  />
                  <span>{sectorError}</span>
                </div>
              )}
            </div>

            {/* Optional Field 2: Primary Goal */}
            <fieldset className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <legend className="flex items-center gap-1.5 text-sm font-bold text-neutral-200">
                  <Target className="h-4 w-4 text-[#FFC300]" aria-hidden="true" />
                  <span>
                    Öncelikli Hedefiniz{" "}
                    <span className="text-xs font-normal text-neutral-400">(İsteğe bağlı)</span>
                  </span>
                </legend>
                {selectedGoal && (
                  <button
                    type="button"
                    onClick={() => setSelectedGoal("")}
                    className="cursor-pointer text-xs font-semibold text-[#FFC300] underline decoration-[#FFC300]/40 underline-offset-2 transition-colors hover:text-[#FFE082]"
                  >
                    Seçimi Temizle
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {REPORT_GOAL_OPTIONS_TR.map((option) => {
                  const isSelected = selectedGoal === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => handleGoalToggle(option.value)}
                      data-testid={`report-goal-${option.value}`}
                      className={`group flex min-h-[52px] cursor-pointer flex-col items-start justify-center rounded-xl border p-3 text-left transition-all ${
                        isSelected
                          ? "border-[#FFC300] bg-[#FFC300]/15 text-white shadow-[0_0_20px_rgba(255,195,0,0.12)]"
                          : "border-white/10 bg-[#0A0A0A]/80 text-neutral-300 hover:border-white/25 hover:bg-white/[0.04]"
                      }`}
                    >
                      <div className="flex w-full items-center justify-between gap-2">
                        <span
                          className={`text-xs font-extrabold ${
                            isSelected ? "text-[#FFC300]" : "text-white"
                          }`}
                        >
                          {option.label}
                        </span>
                        {isSelected && (
                          <CheckCircle2
                            className="h-4 w-4 shrink-0 text-[#FFC300]"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                      <span className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-neutral-400">
                        {option.description}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>
          </div>

          {/* Non-blocking KVKK Informational Note */}
          <p className="text-[11px] leading-relaxed text-neutral-400">
            İletişim bilgileriniz rapor oluşturma ve günlük limit doğrulaması kapsamında işlenir.
            Detaylı bilgi için{" "}
            <Link
              href="/kvkk-aydinlatma-metni"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#FFC300] underline decoration-[#FFC300]/40 underline-offset-2 transition-colors hover:text-[#FFE082]"
            >
              KVKK Aydınlatma Metni
            </Link>
            &apos;ni inceleyebilirsiniz.
          </p>

          {/* Primary Launch Button */}
          <button
            type="submit"
            disabled={isLaunching}
            data-testid="report-modal-submit"
            className="group flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-2xl bg-[#FFC300] px-6 py-3.5 text-base font-black tracking-tight text-[#0A0A0A] shadow-[0_12px_35px_rgba(255,195,0,0.3)] transition-all hover:bg-[#FFA000] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLaunching ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                <span>Analiz Ekranına Yönlendiriliyor...</span>
              </>
            ) : (
              <>
                <span>Analizi Hemen Başlat</span>
                <ArrowRight
                  className="h-5 w-5 stroke-[2.75] transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </>
            )}
          </button>
        </form>
      </div>
    </dialog>
  );
};
