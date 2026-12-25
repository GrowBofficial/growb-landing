import React from "react";
import { DemoEditorialPhoto } from "../shared/demo-editorial-photo";
import { DemoProcessSteps, type DemoProcessStep } from "../shared/demo-process-steps";
import styles from "./tasimacilik.module.css";

const MOVING_STEPS: readonly DemoProcessStep[] = [
  {
    title: "İlk konuşma",
    description:
      "Nereden nereye taşınacağınızı, oda sayısını ve kat durumunu paylaşırsınız; ihtiyaçlar birlikte netleşir.",
  },
  {
    title: "Günü ve saati belirleme",
    description:
      "Uygun tarih ve saat konuşulur, taşınma sabahı için bina girişi ve park alanı göz önünde bulundurulur.",
  },
  {
    title: "Yeni eve yerleşme",
    description:
      "Eşyalarınız sırayla araca alınır, yeni adresinizde odalarına bırakılır ve gün telaşsız tamamlanır.",
  },
];

const PREP_TIPS = [
  {
    title: "Oda sayısı ve büyük eşyalar",
    description:
      "Koltuk, dolap ya da beyaz eşya gibi büyük parçaları baştan söylemek doğru araç boyutunu belirlemeye yardımcı olur.",
  },
  {
    title: "Bina ve sokak erişimi",
    description:
      "Eski ve yeni binanın kat bilgisini, merdiven genişliğini ve kapı önü park durumunu önceden not etmek günü rahatlatır.",
  },
  {
    title: "İlk gün çantası",
    description:
      "Anahtar, şarj aleti, günlük kıyafet ve su gibi hemen gerekecek eşyaları ayrı bir çantada yanınızda tutmak yeni evde ilk saati kolaylaştırır.",
  },
] as const;

export function TasimacilikProcess({ surface = "white" }: { surface?: "white" | "paper" }) {
  return (
    <section
      id="nasil-ilerler"
      className={surface === "white" ? "bg-white" : "bg-[var(--demo-paper)]"}
    >
      <div className={styles.band}>
        <div className="mb-10 lg:mb-12">
          <h2>Taşınma nasıl ilerler?</h2>
          <p className="mt-3.5 max-w-[54ch] text-[15.5px] leading-[1.68] text-[#48544c]">
            İlk telefondan yeni evin kapısını açana kadar her taşınma benzer bir sakin düzenle
            ilerler.
          </p>
        </div>
        <DemoProcessSteps steps={MOVING_STEPS} />
      </div>
    </section>
  );
}

export function TasimacilikPrepGuide({ surface = "paper" }: { surface?: "white" | "paper" }) {
  return (
    <section id="hazirlik" className={surface === "white" ? "bg-white" : "bg-[var(--demo-paper)]"}>
      <div className={styles.storyGrid}>
        <div className="w-full">
          <DemoEditorialPhoto
            src="/demo/tasimacilik/tasinma-gunu.webp"
            alt="Taşınma sabahında kolilerin yanında güneşli pencere önünde çay molası veren bir çift"
            sizes="(min-width: 1280px) 520px, (min-width: 768px) 44vw, 100vw"
            variant="secondary"
            className="max-h-[22rem] md:aspect-[1.15] md:max-h-none"
          />
        </div>

        <div className="min-w-0">
          <h2>Aramadan önce aklınızda olsun</h2>
          <p className="mt-4 max-w-[50ch] text-[15.5px] leading-[1.68] text-[#48544c]">
            Birkaç küçük detayı baştan hazır etmek, hem ilk konuşmayı hem taşınma sabahını çok
            kolaylaştırır.
          </p>

          <ul className="divide-[#19251f]/12 border-[#19251f]/12 mt-7 divide-y border-t">
            {PREP_TIPS.map((tip) => (
              <li key={tip.title} className="py-5 first:pt-5 last:pb-0">
                <h3 className="text-[1.02rem] font-bold tracking-[-0.02em] text-[#19251f]">
                  {tip.title}
                </h3>
                <p className="mt-1.5 max-w-[50ch] text-[14.5px] leading-[1.64] text-[#48544c]">
                  {tip.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
