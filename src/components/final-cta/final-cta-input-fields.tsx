import React from "react";
import { SITE_CONFIG } from "@/lib/site-config";
import { Clock } from "lucide-react";

interface FinalCtaInputFieldsProps {
  name: string;
  setName: (v: string) => void;
  phone: string;
  setPhone: (v: string) => void;
  sector: string;
  setSector: (v: string) => void;
  notes: string;
  setNotes: (v: string) => void;
  appointmentTime: string;
  setAppointmentTime: (v: string) => void;
  onFieldFocus: (field: string) => void;
  onFieldBlur: (field: string) => void;
}

const TIME_SLOTS = [
  "Hemen / Bugün",
  "Yarın 10:00 - 12:00",
  "Yarın 14:00 - 16:00",
  "İlk Uygun Saat",
];

export const FinalCtaInputFields: React.FC<FinalCtaInputFieldsProps> = ({
  name,
  setName,
  phone,
  setPhone,
  sector,
  setSector,
  notes,
  setNotes,
  appointmentTime,
  setAppointmentTime,
  onFieldFocus,
  onFieldBlur,
}) => {
  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="final-name"
            className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-neutral-400"
          >
            Yetkili Adı Soyadı
          </label>
          <input
            id="final-name"
            type="text"
            autoCapitalize="words"
            value={name}
            onFocus={() => onFieldFocus("name")}
            onBlur={() => onFieldBlur("name")}
            onChange={(e) => setName(e.target.value)}
            placeholder="Örn: Mehmet Elma"
            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-base text-white placeholder-neutral-500 focus:border-[#FFC300] focus:outline-none sm:text-sm"
          />
        </div>

        <div>
          <label
            htmlFor="final-phone"
            className="mb-1.5 block font-mono text-xs font-bold uppercase tracking-wider text-[#FFC300]"
          >
            Telefon Numarası *
          </label>
          <input
            id="final-phone"
            type="tel"
            inputMode="tel"
            required
            value={phone}
            onFocus={() => onFieldFocus("phone")}
            onBlur={() => onFieldBlur("phone")}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={SITE_CONFIG.phone}
            className="w-full rounded-xl border border-[#FFC300]/50 bg-white/5 px-4 py-3 text-base text-white placeholder-neutral-500 focus:border-[#FFC300] focus:outline-none sm:text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="final-sector"
            className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-neutral-400"
          >
            Sektörünüz / İşletmeniz
          </label>
          <input
            id="final-sector"
            type="text"
            value={sector}
            onFocus={() => onFieldFocus("sector")}
            onBlur={() => onFieldBlur("sector")}
            onChange={(e) => setSector(e.target.value)}
            placeholder="Örn: Evden Eve Nakliyat, Klinik, Otel..."
            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-base text-white placeholder-neutral-500 focus:border-[#FFC300] focus:outline-none sm:text-sm"
          />
        </div>

        <div>
          <label className="mb-1.5 flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-neutral-400">
            <Clock className="h-3 w-3 text-[#FFC300]" />
            <span>Görüşme Zamanı Tercihi</span>
          </label>
          <div className="grid grid-cols-2 gap-1.5">
            {TIME_SLOTS.map((slot) => {
              const isSelected = appointmentTime === slot;
              return (
                <button
                  key={slot}
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setAppointmentTime(slot);
                  }}
                  className={`min-h-[40px] cursor-pointer rounded-lg px-2 py-2 text-center text-xs font-medium transition-all ${
                    isSelected
                      ? "border border-[#FFC300] bg-[#FFC300]/20 text-[#FFC300]"
                      : "border border-white/5 bg-white/5 text-neutral-400 hover:text-white"
                  }`}
                >
                  {slot}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div>
        <label
          htmlFor="final-notes"
          className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-neutral-400"
        >
          Eklemek İstediğiniz Not (Opsiyonel)
        </label>
        <textarea
          id="final-notes"
          rows={2}
          value={notes}
          onFocus={() => onFieldFocus("notes")}
          onBlur={() => onFieldBlur("notes")}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Örn: 15 dakikalık strateji görüşmesinde Google reklamlarımızı ve web sitemizi değerlendirmek istiyoruz..."
          className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-base text-white placeholder-neutral-500 focus:border-[#FFC300] focus:outline-none sm:text-sm"
        />
      </div>
    </>
  );
};
