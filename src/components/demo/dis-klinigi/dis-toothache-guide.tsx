import React from "react";
import { AlertCircle, Droplets, Moon, ShieldAlert, Snowflake } from "lucide-react";
import styles from "./dis.module.css";

interface DisToothacheGuideProps {
  surface?: "white" | "porcelain";
}

const TOOTHACHE_TIPS = [
  {
    icon: Droplets,
    title: "Ilık su ile nazikçe çalkalayın",
    detail:
      "Ağzı ılık suyla çalkalamak ve diş ipiyle zorlamadan temizlemek, diş arasına sıkışmış yiyecek artıklarının oluşturduğu baskıyı azaltabilir.",
  },
  {
    icon: Snowflake,
    title: "Yanak dışından kısa soğuk kompres",
    detail:
      "Zonklama veya hafif şişlik varsa havluya sarılı soğuk kompresi yanak dışından kısa aralıklarla tutabilirsiniz; buzu doğrudan cilde ya da dişe temas ettirmeyin.",
  },
  {
    icon: ShieldAlert,
    title: "Diş üzerine doğrudan ilaç veya ısı koymayın",
    detail:
      "Ağrıyan dişin üzerine aspirin bastırmak, alkol veya kolonya sürmek ya da sıcak kompres uygulamak diş etini tahriş edebilir ve şikâyeti artırabilir.",
  },
  {
    icon: Moon,
    title: "Başınızı hafifçe yüksekte tutarak dinlenin",
    detail:
      "Uzanırken ek bir yastıkla başı biraz yükseltmek gece artan zonklamayı hafifletmeye yardımcı olabilir; çok sıcak, çok soğuk veya sert gıdalardan uzak durun.",
  },
] as const;

export function DisToothacheGuide({ surface = "white" }: DisToothacheGuideProps) {
  const cardSurface = surface === "white" ? "bg-[var(--dk-band)]" : "bg-white";

  return (
    <section
      id="ani-dis-agrisi"
      aria-labelledby="dk-toothache-heading"
      className={surface === "white" ? "bg-white" : "bg-[var(--dk-band)]"}
    >
      <div className={styles.band}>
        <div className="mb-8 max-w-[60ch] lg:mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--demo-ink)]">
            Ani Diş Ağrısında Genel Öneriler
          </p>
          <h2 id="dk-toothache-heading" className="mt-2.5">
            Randevuya kadar neler yapabilirsiniz?
          </h2>
          <p className="mt-3.5 text-[15.5px] leading-[1.68] text-[#425560]">
            Beklenmedik bir diş ağrısı başladığında muayeneye kadar rahat etmenize yardımcı
            olabilecek basit ve güvenli adımlar.
          </p>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 lg:gap-5">
          {TOOTHACHE_TIPS.map(({ icon: Icon, title, detail }) => (
            <li
              key={title}
              className={`rounded-[1.65rem] border border-[#102029]/10 p-5 sm:p-6 ${cardSurface}`}
            >
              <div className="flex items-start gap-4">
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-[var(--dk-glaze-border)] bg-[var(--dk-glaze)] text-[var(--demo-ink)]"
                >
                  <Icon size={19} strokeWidth={1.85} />
                </span>
                <div className="min-w-0">
                  <h3 className="text-[1.02rem] font-bold leading-snug tracking-[-0.015em] text-[#0b1922]">
                    {title}
                  </h3>
                  <p className="mt-1.5 text-[14.5px] leading-[1.64] text-[#425560]">{detail}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div
          role="note"
          className={`mt-6 flex items-start gap-3.5 rounded-[1.5rem] border border-[#102029]/15 px-5 py-4 text-[13.5px] leading-[1.64] text-[#354853] ${cardSurface}`}
        >
          <AlertCircle
            size={18}
            aria-hidden="true"
            className="mt-0.5 shrink-0 text-[var(--demo-ink)]"
          />
          <p>
            <strong className="font-bold text-[#0b1922]">Ne zaman acil destek almalısınız?</strong>{" "}
            Yüzde veya boyunda hızla artan şişlik, yutkunma ya da nefes almada güçlük, yüksek ateş
            veya durmayan kanama varsa randevu beklemeden en yakın acil servise başvurun ya da
            112’yi arayın. Bu bilgiler genel bilgilendirme amaçlıdır, hekim muayenesinin yerine
            geçmez.
          </p>
        </div>
      </div>
    </section>
  );
}
