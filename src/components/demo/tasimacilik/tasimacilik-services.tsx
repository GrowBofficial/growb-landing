import React from "react";
import Image from "next/image";
import {
  ArrowUpDown,
  Boxes,
  Building2,
  ChevronDown,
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
  if (/ofis|iş yeri|fuar/.test(name)) return Building2;
  if (/parça|piyano/.test(name)) return Package;
  if (/şehirler|uluslar/.test(name)) return Route;
  if (/evden|villa|konut/.test(name)) return House;
  return Truck;
}

function Disclosure({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <details className="group border-b border-black/15">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-4 font-semibold text-[var(--demo-ink)] [&::-webkit-details-marker]:hidden">
        {title}
        <ChevronDown
          size={19}
          aria-hidden="true"
          className="shrink-0 group-open:rotate-180 motion-safe:transition-transform"
        />
      </summary>
      <div className="space-y-3 whitespace-pre-line pb-5 leading-relaxed">{children}</div>
    </details>
  );
}

interface ServicesProps {
  services: string[];
  badges: string[];
  config: TasimacilikDemoConfig;
}

export function TasimacilikServices({ services, badges, config }: ServicesProps) {
  const { aboutText, fleetSummary } = config;
  return (
    <section id="hizmetler" className="bg-white">
      <div className={`${styles.section} md:gap-y-4`}>
        <h2 className="md:self-end">{services.length ? "Hizmetlerimiz" : "Hakkımızda"}</h2>
        {services.length > 0 && (
          <ul className={styles.services}>
            {services.map((service) => {
              const Icon = serviceIcon(service);
              return (
                <li key={service}>
                  <Icon aria-hidden="true" strokeWidth={1.7} />
                  {service}
                </li>
              );
            })}
          </ul>
        )}
        <div className="md:self-start">
          {(aboutText || badges.length > 0) && (
            <Disclosure title="Bizi tanıyın">
              {aboutText && <p>{aboutText}</p>}
              {badges.length > 0 && (
                <ul className="list-inside list-disc">
                  {badges.map((badge) => (
                    <li key={badge}>{badge}</li>
                  ))}
                </ul>
              )}
            </Disclosure>
          )}
          {fleetSummary && <Disclosure title="Araçlarımız">{fleetSummary}</Disclosure>}
        </div>
      </div>
    </section>
  );
}

export function TasimacilikRoutes({ routes }: { routes: string[] }) {
  const list = (items: string[]) => (
    <ul className="grid grid-cols-2 gap-x-5 gap-y-4 text-sm font-medium sm:text-base">
      {items.map((route) => (
        <li key={route}>{route}</li>
      ))}
    </ul>
  );
  return (
    <section id="guzergahlar" className={styles.section}>
      <div className="relative hidden aspect-[3/2] overflow-hidden rounded-[28px] md:block">
        <Image
          src="/demo/tasimacilik/route-horizon.webp"
          alt=""
          fill
          sizes="(min-width:1280px) 480px, 40vw"
          className="object-cover"
        />
      </div>
      <div>
        <h2 className="mb-7">Güzergâhlarımız</h2>
        {list(routes.slice(0, 6))}
        {routes.length > 6 && (
          <div className="mt-4">
            <Disclosure title={`Diğer güzergâhlar (${routes.length - 6})`}>
              {list(routes.slice(6))}
            </Disclosure>
          </div>
        )}
      </div>
    </section>
  );
}
