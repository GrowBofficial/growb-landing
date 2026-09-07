"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Sparkles, CheckCircle2, X, Send, MessageSquare } from "lucide-react";
import { ServiceDetail } from "@/data/services-detail-data";
import { SITE_CONFIG } from "@/data/content";
import { useFocusTrap } from "@/hooks/use-focus-trap";
import { trackLead, trackWhatsAppClick } from "@/lib/analytics";

interface ServiceDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  service: ServiceDetail;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({
  isOpen,
  onClose,
  service,
}) => {
  const [detailForm, setDetailForm] = useState({ name: "", phone: "", note: "", website: "" });
  const [kvkkConsent, setKvkkConsent] = useState(false);
  const [isDetailSubmitted, setIsDetailSubmitted] = useState(false);
  const [isDetailSubmitting, setIsDetailSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const modalRef = useFocusTrap(isOpen, onClose);

  const handleDetailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!detailForm.phone || !kvkkConsent) return;
    setIsDetailSubmitting(true);
    setErrorMessage(null);
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "DETAY_AL",
          name: detailForm.name || "Belirtilmedi",
          phone: detailForm.phone,
          service: service.title,
          notes: detailForm.note || "",
          website: detailForm.website,
          source: `Hizmetler Bölümü (#${service.num} ${service.title} Detay Al Modalı)`,
          kvkkConsent: true,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setIsDetailSubmitted(true);
        trackLead({
          formId: "service_detail_modal",
          source: "Hizmetler Modalı",
          service: service.title,
        });
      } else {
        setErrorMessage(data.error || "Form iletilemedi. Lütfen bilgilerinizi kontrol ediniz.");
      }
    } catch (err) {
      console.error("Detail lead submission error:", err);
      setErrorMessage("Bağlantı hatası oluştu. Lütfen tekrar deneyiniz.");
    } finally {
      setIsDetailSubmitting(false);
    }
  };

  const getWaServiceUrl = () => {
    const msg = `Merhaba GrowB Dijital, "${service.title}" hizmetiniz hakkında detaylı bilgi ve teklif almak istiyorum.\n\n👤 Yetkili: ${detailForm.name || "Yetkili"}\n📞 Tel: ${detailForm.phone || ""}`;
    return SITE_CONFIG.getWhatsappUrl(msg);
  };

  return (
    <>
      {isOpen && (
        <div className="animate-in fade-in fixed inset-0 z-[99999] flex items-center justify-center p-4 duration-200">
          <div
            onClick={onClose}
            aria-hidden="true"
            className="absolute inset-0 cursor-pointer bg-black/85 backdrop-blur-md"
          />

          <div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
            className="animate-in zoom-in-95 slide-in-from-bottom-5 relative z-10 my-auto max-h-[92vh] w-full max-w-lg select-text overflow-y-auto rounded-3xl border border-white/15 bg-[#111111] p-5 shadow-2xl duration-200 sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/10 text-neutral-300 transition-colors hover:bg-white/20 hover:text-white focus-visible:ring-2 focus-visible:ring-[#FFC300]"
              aria-label="Kapat"
            >
              <X className="h-4 w-4" />
            </button>

            {!isDetailSubmitted ? (
              <div>
                <div className="mb-2 flex items-center gap-2 font-mono text-xs uppercase text-[#FFC300]">
                  <Sparkles className="h-4 w-4" />
                  <span>HİZMET DETAYI & TEKLİF FORMU</span>
                </div>
                <h3 id="service-modal-title" className="mb-2 text-2xl font-black text-white">
                  {service.title}
                </h3>
                <p className="mb-5 text-xs text-neutral-400 sm:text-sm">
                  Bu uzmanlık alanımız hakkında detaylı bilgi, kapsam ve işletmenize özel teklif
                  almak için numaranızı iletin.
                </p>

                {errorMessage && (
                  <div
                    role="alert"
                    className="mb-4 rounded-xl border border-red-500/40 bg-red-500/10 p-3 text-xs text-red-300"
                  >
                    {errorMessage}
                  </div>
                )}

                <form
                  onSubmit={handleDetailSubmit}
                  aria-busy={isDetailSubmitting}
                  className="space-y-4"
                >
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    value={detailForm.website}
                    onChange={(e) => setDetailForm({ ...detailForm, website: e.target.value })}
                    className="pointer-events-none absolute -z-10 h-0 w-0 overflow-hidden opacity-0"
                  />
                  <div>
                    <label
                      htmlFor="service-author-name"
                      className="mb-1 block font-mono text-xs text-neutral-300"
                    >
                      Yetkili Adı Soyadı
                    </label>
                    <input
                      id="service-author-name"
                      type="text"
                      autoCapitalize="words"
                      placeholder="Adınız ve Soyadınız"
                      value={detailForm.name}
                      onChange={(e) => setDetailForm({ ...detailForm, name: e.target.value })}
                      className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-base text-white placeholder:text-neutral-500 focus:border-[#FFC300] focus:outline-none sm:text-sm"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="service-phone"
                      className="mb-1 block font-mono text-xs text-neutral-300"
                    >
                      WhatsApp Telefon Numaranız *
                    </label>
                    <input
                      id="service-phone"
                      type="tel"
                      inputMode="tel"
                      required
                      placeholder="05XX XXX XX XX"
                      value={detailForm.phone}
                      onChange={(e) => setDetailForm({ ...detailForm, phone: e.target.value })}
                      className="w-full rounded-xl border border-[#FFC300]/40 bg-white/5 px-4 py-3 text-base text-white placeholder:text-neutral-500 focus:border-[#FFC300] focus:outline-none sm:text-sm"
                    />

                    <label
                      htmlFor="service-note"
                      className="mb-1 mt-3.5 block font-mono text-xs text-neutral-300"
                    >
                      Eklemek İstediğiniz Not (Opsiyonel)
                    </label>
                    <textarea
                      id="service-note"
                      rows={2}
                      placeholder="Örn: Mevcut sitemiz var, dönüşümleri artırmak istiyoruz..."
                      value={detailForm.note}
                      onChange={(e) => setDetailForm({ ...detailForm, note: e.target.value })}
                      className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-base text-white placeholder:text-neutral-500 focus:border-[#FFC300] focus:outline-none sm:text-sm"
                    />
                  </div>

                  <div className="flex select-none items-start gap-2.5 rounded-xl border border-white/5 bg-white/[0.02] p-2.5 text-xs text-neutral-300">
                    <input
                      id="kvkk-consent-service"
                      type="checkbox"
                      required
                      checked={kvkkConsent}
                      onChange={(e) => setKvkkConsent(e.target.checked)}
                      className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border border-white/20 bg-white/5 text-[#FFC300] accent-[#FFC300]"
                    />
                    <label
                      htmlFor="kvkk-consent-service"
                      className="cursor-pointer text-neutral-400"
                    >
                      <Link
                        href="/kvkk-aydinlatma-metni"
                        target="_blank"
                        className="text-white underline hover:text-[#FFC300]"
                      >
                        KVKK Aydınlatma Metni
                      </Link>
                      &apos;ni okudum, verilerimin işlenmesine açık rıza veriyorum. *
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={isDetailSubmitting || !kvkkConsent}
                    className="flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#FFC300] py-3.5 text-sm font-black tracking-tight text-[#0A0A0A] shadow-lg transition-all hover:bg-[#FFA000] active:scale-[0.98] disabled:opacity-50"
                  >
                    {isDetailSubmitting ? (
                      <span>İletiliyor...</span>
                    ) : (
                      <>
                        <span>Detay ve Teklif İste</span>
                        <Send className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </form>
              </div>
            ) : (
              <div role="alert" className="py-6 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/20 text-emerald-400">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h3 className="mb-2 text-2xl font-black text-white">Talebiniz Alındı!</h3>
                <p className="mb-6 text-sm leading-relaxed text-neutral-300">
                  <strong>{service.title}</strong> talebiniz doğrudan yetkili ekibimize iletildi. En
                  kısa sürede WhatsApp veya telefon ile geri dönüş yapılacaktır.
                </p>
                <a
                  href={getWaServiceUrl()}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackWhatsAppClick("service_modal_success", service.title)}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 py-3.5 text-sm font-bold tracking-tight text-white shadow-lg transition-all hover:bg-emerald-400"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>WhatsApp ile Hızlı Bağlan</span>
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
