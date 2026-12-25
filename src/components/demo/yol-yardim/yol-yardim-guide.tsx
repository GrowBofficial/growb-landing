import React from "react";
import Image from "next/image";
import { AlertTriangle, MapPinned, ShieldCheck, TriangleAlert } from "lucide-react";
import { DemoProcessSteps, type DemoProcessStep } from "../shared/demo-process-steps";
import styles from "./yol-yardim.module.css";

const ROADSIDE_STEPS: readonly DemoProcessStep[] = [
  {
    title: "Arayın veya konum paylaşın",
    description:
      "Bulunduğunuz noktayı, aracın durumunu ve neye ihtiyacınız olduğunu kısaca paylaşmanız yeterlidir.",
  },
  {
    title: "Bilgi ve rota netleşir",
    description:
      "Mesafeye ve aracın durumuna göre yapılacak işlem ile ücret bilgisi yola çıkılmadan önce konuşulur.",
  },
  {
    title: "Yardım yanınıza yönlenir",
    description:
      "Onayınızla birlikte yönlendirme yapılır; aracınız yerinde desteklenir ya da belirlediğiniz noktaya ulaştırılır.",
  },
];

const SAFETY_TIPS = [
  {
    icon: AlertTriangle,
    title: "Dörtlü ikaz lambalarını hemen açın",
    description:
      "Aracı mümkünse emniyet şeridine veya yolun güvenli kenarına alın; akşam ve gece saatlerinde park lambalarını açık bırakın.",
  },
  {
    icon: TriangleAlert,
    title: "Reflektör üçgeni güvenli mesafeye koyun",
    description:
      "Şehir içinde aracın yaklaşık 30 metre, bölünmüş yol ve otoyollarda en az 150 metre gerisine reflektör yerleştirin.",
  },
  {
    icon: ShieldCheck,
    title: "Trafikten uzak, bariyer arkasında bekleyin",
    description:
      "Hızlı akan trafikte aracın içinde veya yol şeridinde durmayın; mümkünse yolcu ve sürücü olarak bariyerin dış tarafına geçin.",
  },
  {
    icon: MapPinned,
    title: "Konum ve yol bilgisini hazır tutun",
    description:
      "Bulunduğunuz yolun adı, yakın bir tabela, kavşak ya da telefonunuzdaki canlı konum ekibin sizi daha kolay bulmasını sağlar.",
  },
] as const;

export function YolYardimProcess({ surface = "white" }: { surface?: "white" | "mist" }) {
  return (
    <section
      id="nasil-isler"
      aria-labelledby="yy-process-heading"
      className={surface === "white" ? "bg-white" : "bg-[var(--demo-paper)]"}
    >
      <div className={styles.band}>
        <div className="mb-10 lg:mb-12">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--demo-ink)]">
            Adım Adım
          </p>
          <h2 id="yy-process-heading" className="mt-2.5">
            Aradıktan sonra nasıl ilerler?
          </h2>
          <p className="mt-3.5 max-w-[56ch] text-[15.5px] leading-[1.68] text-[#475569]">
            Stresli bir anda gereksiz form ya da uzun bekleme olmadan, doğrudan konuşarak adım adım
            ilerlenir.
          </p>
        </div>
        <DemoProcessSteps steps={ROADSIDE_STEPS} />
      </div>
    </section>
  );
}

export function YolYardimSafety({ surface = "mist" }: { surface?: "white" | "mist" }) {
  return (
    <section
      id="guvenlik"
      aria-labelledby="yy-safety-heading"
      className={surface === "white" ? "bg-white" : "bg-[var(--demo-paper)]"}
    >
      <div className={styles.split}>
        <div className="w-full">
          <div className={styles.safetyPhoto}>
            <Image
              src="/demo/yol-yardim/yol-kenari-destek.webp"
              alt="Emniyet şeridinde dörtlüleri yanan araç arkasında yol kenarına yerleştirilmiş reflektör üçgen"
              fill
              sizes="(min-width: 1280px) 520px, (min-width: 768px) 44vw, 100vw"
              className="object-cover"
            />
          </div>
          <p className="mt-3 text-xs leading-relaxed text-[#64748b]">
            Genel yol güvenliği hatırlatması: Acil yaralanma veya yangın riski varsa önce 112 Acil
            Çağrı Merkezi’ni arayın.
          </p>
        </div>

        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--demo-ink)]">
            Yol Güvenliği
          </p>
          <h2 id="yy-safety-heading" className="mt-2.5">
            Yardım beklerken güvende kalın
          </h2>
          <p className="mt-3.5 max-w-[52ch] text-[15.5px] leading-[1.68] text-[#475569]">
            Yardım yoldayken birkaç basit önlem hem sizi hem de geçen diğer sürücüleri korur.
          </p>

          <ul className="divide-[#0f172a]/12 border-[#0f172a]/12 mt-7 divide-y border-t">
            {SAFETY_TIPS.map(({ icon: Icon, title, description }) => (
              <li key={title} className="flex items-start gap-3.5 py-4 first:pt-5 last:pb-0">
                <span className="bg-[var(--demo-ink)]/10 mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[var(--demo-ink)]">
                  <Icon size={17} aria-hidden="true" strokeWidth={2} />
                </span>
                <div className="min-w-0">
                  <h3 className="text-[1rem] font-bold tracking-[-0.015em] text-[#0f172a]">
                    {title}
                  </h3>
                  <p className="mt-1 max-w-[52ch] text-[14.5px] leading-[1.62] text-[#475569]">
                    {description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
