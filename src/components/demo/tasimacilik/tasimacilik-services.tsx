import React from "react";
import {
  ArrowUpDown,
  Boxes,
  Building2,
  House,
  Package,
  PackageOpen,
  Route,
  ShieldCheck,
  Truck,
} from "lucide-react";
import type { TasimacilikDemoConfig } from "@/lib/growb-demo-types";
import styles from "./tasimacilik.module.css";

const extras = [
  {
    field: "hasInsuredShipping",
    match: /sigorta/i,
    label: "Sigortalı Taşıma Seçeneği",
    icon: ShieldCheck,
  },
  { field: "hasElevatorService", match: /asansör/i, label: "Asansörlü Taşıma", icon: ArrowUpDown },
  {
    field: "hasPackagingService",
    match: /paketleme|ambalaj/i,
    label: "Paketleme",
    icon: PackageOpen,
  },
] as const;

export function movingServices(config: TasimacilikDemoConfig) {
  const services = new Set(config.serviceModes);
  const badges = new Set(config.trustBadges);
  for (const { field, match, label } of extras) {
    const alreadyListed = [...services].some((name) => match.test(name.toLocaleLowerCase("tr-TR")));
    if (config[field] && !alreadyListed) services.add(label);
    for (const badge of badges) {
      if (match.test(badge.toLocaleLowerCase("tr-TR"))) badges.delete(badge);
    }
  }
  return { services: [...services], badges: [...badges].filter((badge) => !services.has(badge)) };
}

function serviceIcon(service: string) {
  const name = service.toLocaleLowerCase("tr-TR");
  const extra = extras.find(({ match }) => match.test(name));
  if (extra) return extra.icon;
  if (/depo|arşiv/.test(name)) return Boxes;
  if (/ofis|iş yeri|fuar|kurumsal/.test(name)) return Building2;
  if (/parça|piyano|hassas/.test(name)) return Package;
  if (/şehirler|uluslar/.test(name)) return Route;
  if (/evden|villa|konut|yazlık/.test(name)) return House;
  return Truck;
}

export function serviceDescription(service: string): string {
  const name = service.toLocaleLowerCase("tr-TR");
  if (/sigorta/.test(name)) {
    return "Yolculuk öncesinde talep ettiğiniz eşyalar için taşıma sigortası seçeneğini birlikte değerlendiriyoruz.";
  }
  if (/asansör/.test(name)) {
    return "Yüksek katlarda dış cephe asansörüyle dar merdivenleri ve bina içi zahmeti azaltıyoruz.";
  }
  if (/paketleme|ambalaj/.test(name)) {
    return "Kırılacak eşyalardan mobilyalara kadar yola çıkmadan önce koruyucu sarma desteği veriyoruz.";
  }
  if (/arşiv|evrak/.test(name)) {
    return "Kurumsal dosya ve evraklarınızı düzenli biçimde muhafaza edip erişilebilir tutuyoruz.";
  }
  if (/depo/.test(name)) {
    return "Yeni eviniz hazır olana kadar eşyalarınızı temiz ve düzenli alanlarda bekletiyoruz.";
  }
  if (/fuar|stand/.test(name)) {
    return "Sergi ve stand malzemelerinizi etkinlik takvimine uygun saatlerde alana ulaştırıyoruz.";
  }
  if (/piyano|hassas/.test(name)) {
    return "Ağır ve hassas parçalar için taşınma öncesi geçiş yollarını ölçüp özel düzen kuruyoruz.";
  }
  if (/ofis|iş yeri|kurumsal/.test(name)) {
    return "Masa, dolap ve çalışma düzeninizi iş akışınızı aksatmayacak saatlerde yeni yere taşıyoruz.";
  }
  if (/parça/.test(name)) {
    return "Tek bir koltuk, beyaz eşya ya da birkaç koli için tam araç tutmadan çözüm sunuyoruz.";
  }
  if (/şehirler|uluslar/.test(name)) {
    return "Farklı şehirler arasındaki taşınmalarda yol ve saat planını baştan netleştiriyoruz.";
  }
  if (/villa|yazlık/.test(name)) {
    return "Geniş evler ve mevsimlik taşınmalar için eşya hacmine göre sakin bir gün planlıyoruz.";
  }
  if (/evden|konut/.test(name)) {
    return "Eşyalarınızı eski evinizden yeni adresinize düzenli ve sakin bir planla taşıyoruz.";
  }
  return "Eşya yoğunluğunu ve bina koşullarını baştan konuşup ihtiyacınıza uygun şekilde planlıyoruz.";
}

interface ServicesProps {
  services: string[];
  surface?: "white" | "paper";
}

export function TasimacilikServices({ services, surface = "white" }: ServicesProps) {
  if (services.length === 0) return null;

  return (
    <section
      id="hizmetler"
      data-demo-section="services"
      className={surface === "white" ? "bg-white" : "bg-[var(--demo-paper)]"}
    >
      <div className={styles.sectionTop}>
        <div className="md:sticky md:top-24">
          <h2>Hizmetlerimiz</h2>
          <p className="mt-4 max-w-[34ch] text-[15.5px] leading-[1.68] text-[#48544c]">
            Evinizin düzenine ve eşyalarınızın ihtiyacına göre taşınma gününü birlikte planlıyoruz.
          </p>
        </div>

        <ul className={styles.serviceList}>
          {services.map((service) => {
            const Icon = serviceIcon(service);
            return (
              <li key={service} className="border-[#19251f]/12 border-t pt-5">
                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--demo-paper)] text-[var(--demo-ink)]">
                    <Icon size={19} aria-hidden="true" strokeWidth={1.8} />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[1.02rem] font-bold leading-snug tracking-[-0.02em] text-[#19251f]">
                      {service}
                    </h3>
                    <p className="mt-1.5 text-[14.5px] leading-[1.6] text-[#48544c]">
                      {serviceDescription(service)}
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
