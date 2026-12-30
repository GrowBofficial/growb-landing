import React from "react";
import { DemoDisclosure } from "../shared/demo-disclosure";
import styles from "./tasimacilik.module.css";

interface TasimacilikRoutesProps {
  routes: string[];
  surface?: "white" | "paper";
}

function RouteList({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-x-8 gap-y-3.5 text-[15px] font-medium text-[#19251f] sm:grid-cols-2 sm:text-base">
      {items.map((route) => (
        <li key={route} className="flex items-center gap-2.5 border-b border-[#19251f]/10 pb-3.5">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--demo-accent)]"
          />
          <span>{route}</span>
        </li>
      ))}
    </ul>
  );
}

export function TasimacilikRoutes({ routes, surface = "paper" }: TasimacilikRoutesProps) {
  if (routes.length === 0) return null;

  return (
    <section
      id="guzergahlar"
      data-demo-section="routes"
      className={surface === "white" ? "bg-white" : "bg-[var(--demo-paper)]"}
    >
      <div className={styles.sectionTop}>
        <div>
          <h2>Güzergâhlarımız</h2>
          <p className="mt-4 max-w-[34ch] text-[15.5px] leading-[1.68] text-[#48544c]">
            Sık çalıştığımız hatlar burada. Listede olmayan bir il ya da ilçe için de arayıp
            sorabilirsiniz.
          </p>
        </div>

        <div>
          <RouteList items={routes.slice(0, 6)} />
          {routes.length > 6 && (
            <div className="mt-3">
              <DemoDisclosure title={`Diğer güzergâhlar (${routes.length - 6})`}>
                <div className="pt-1">
                  <RouteList items={routes.slice(6)} />
                </div>
              </DemoDisclosure>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
