import React from "react";
import {
  BatteryCharging,
  CarFront,
  Disc,
  Fuel,
  KeyRound,
  Route,
  ShieldAlert,
  Truck,
  Wrench,
  Zap,
} from "lucide-react";
import styles from "./yol-yardim.module.css";

function serviceIcon(service: string) {
  const name = service.toLocaleLowerCase("tr-TR");
  if (/akü|takviye|şarj/.test(name)) return BatteryCharging;
  if (/lastik|stepne|jant|patla/.test(name)) return Disc;
  if (/yakıt|benzin|mazot|ikmal/.test(name)) return Fuel;
  if (/kaza|şarampol|hendek|vinç/.test(name)) return ShieldAlert;
  if (/şehirler|otoban|otoyol|transfer/.test(name)) return Route;
  if (/anahtar|kilit|kapı|çilingir/.test(name)) return KeyRound;
  if (/elektrik|marş|arıza|diagnostik/.test(name)) return Zap;
  if (/çekici|kurtarma|kayar|platform|taşıma/.test(name)) return Truck;
  if (/tamir|bakım|servis|mekanik|oto/.test(name)) return Wrench;
  return CarFront;
}

export function yolYardimServiceDescription(service: string): string {
  const name = service.toLocaleLowerCase("tr-TR");
  if (/akü|takviye|şarj/.test(name)) {
    return "Aracınız marş basmadığında veya akü zayıfladığında bulunduğunuz noktada destek talebi oluşturabilirsiniz.";
  }
  if (/lastik|stepne|jant|patla/.test(name)) {
    return "Lastik patlaması, stepne değişimi veya lastik kaynaklı yolda kalma durumlarında durumunuzu iletin.";
  }
  if (/yakıt|benzin|mazot|ikmal/.test(name)) {
    return "Yakıtın bitmesi hâlinde konumunuzu ve yakıt türünü paylaşarak yol yardım talebinde bulunabilirsiniz.";
  }
  if (/kaza/.test(name)) {
    return "Kaza sonrası hareket edemeyen araçlar için bulunduğunuz yeri ve aracın durumunu paylaşın, uygun yönlendirme konuşulsun.";
  }
  if (/vinç|şarampol|hendek/.test(name)) {
    return "Yoldan çıkan veya çekiciyle doğrudan alınamayan araçlar için arazi ve konum bilgisine göre destek planlanır.";
  }
  if (/şehirler|otoban|otoyol|transfer/.test(name)) {
    return "Otoyol üzerindeki arızalar veya şehir dışına araç taşıma talepleri için çıkış ve varış noktasını paylaşabilirsiniz.";
  }
  if (/anahtar|kilit|kapı|çilingir/.test(name)) {
    return "Anahtarın araç içinde kalması veya kilit sorunlarında aracın marka ve konum bilgisini paylaşın.";
  }
  if (/elektrik|marş/.test(name)) {
    return "Elektrik veya marş kaynaklı çalışmama durumlarında sorunun özetini iletip yönlendirme alabilirsiniz.";
  }
  if (/tamir|bakım|mekanik/.test(name) && !/çekici/.test(name)) {
    return "Aracınızdaki arıza belirtilerini paylaştığınızda yerinde kontrol veya servise yönlendirme seçeneği konuşulur.";
  }
  if (/çekici|kurtarma|kayar|platform/.test(name)) {
    return "Hareket edemeyen veya yolda kalan aracınızı dilediğiniz servise ya da adrese ulaştırmak için konumunuzu paylaşın.";
  }
  return "Yaşadığınız durumu ve bulunduğunuz konumu kısaca iletin, aracınız için uygun adımı birlikte netleştirelim.";
}

interface YolYardimServicesProps {
  services: string[];
  surface?: "white" | "mist";
}

export function YolYardimServices({ services, surface = "white" }: YolYardimServicesProps) {
  if (services.length === 0) return null;

  const isSingle = services.length === 1;

  return (
    <section
      id="hizmetler"
      aria-labelledby="yy-services-heading"
      data-demo-section="services"
      className={surface === "white" ? "bg-white" : "bg-[var(--demo-paper)]"}
    >
      <div className={styles.section}>
        <div className="md:sticky md:top-24">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--demo-ink)]">
            Hizmetler
          </p>
          <h2 id="yy-services-heading" className="mt-2.5">
            {isSingle ? "Size nasıl yardımcı oluyoruz?" : "Ne konuda yardımcı oluyoruz?"}
          </h2>
          <p className="mt-4 max-w-[36ch] text-[15.5px] leading-[1.68] text-[#475569]">
            Arayıp ya da konum gönderip aracınızın durumunu paylaşın; yapılacak işlem ve rota baştan
            netleşsin.
          </p>
        </div>

        <ul className={isSingle ? "grid grid-cols-1" : styles.serviceGrid}>
          {services.map((service) => {
            const Icon = serviceIcon(service);
            return (
              <li
                key={service}
                className={
                  isSingle
                    ? "border-[#0f172a]/12 rounded-2xl border bg-[var(--demo-paper)] p-6 sm:p-7"
                    : "border-[#0f172a]/12 border-t pt-5"
                }
              >
                <div className="flex items-start gap-4">
                  <span
                    className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                      surface === "white" && !isSingle
                        ? "bg-[var(--demo-paper)] text-[var(--demo-ink)]"
                        : "bg-white text-[var(--demo-ink)] shadow-sm ring-1 ring-[#0f172a]/10"
                    }`}
                  >
                    <Icon size={20} aria-hidden="true" strokeWidth={1.9} />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[1.05rem] font-bold leading-snug tracking-[-0.02em] text-[#0f172a]">
                      {service}
                    </h3>
                    <p className="mt-1.5 text-[14.5px] leading-[1.64] text-[#475569]">
                      {yolYardimServiceDescription(service)}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
