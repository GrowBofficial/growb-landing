import React from "react";
import { Cog, Forklift, Hammer, Truck, Wrench } from "lucide-react";
import { DemoDisclosure } from "../shared/demo-disclosure";
import styles from "./yapi.module.css";

interface YapiMachinesProps {
  machines: string[];
  surface?: "white" | "concrete";
}

function machineIcon(name: string) {
  const text = name.toLocaleLowerCase("tr-TR");
  if (/kamyon|damper|tır|lowbed|taşıyıcı/.test(text)) return Truck;
  if (/forklift|telehandler|manlift|sepetli|platform|vinç/.test(text)) return Forklift;
  if (/kırıcı|hilti|kompresör|matkap/.test(text)) return Hammer;
  if (/ekskavatör|kepçe|beko|loder|bobcat|dozer|greyder|silindir|kompaktör/.test(text)) return Cog;
  return Wrench;
}

function MachineGrid({ items, surface }: { items: string[]; surface: "white" | "concrete" }) {
  const cellBg = surface === "white" ? "bg-[var(--demo-paper)]" : "bg-white";
  return (
    <ul
      className={`grid gap-3 ${items.length === 1 ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2"}`}
    >
      {items.map((machine) => {
        const Icon = machineIcon(machine);
        return (
          <li
            key={machine}
            className={`flex items-center gap-3.5 border border-[#171513]/15 px-4 py-4 ${cellBg}`}
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#171513]/15 bg-[#171513] text-white">
              <Icon size={17} aria-hidden="true" strokeWidth={2} />
            </span>
            <span className="min-w-0 text-[15.5px] font-bold leading-snug text-[#141210]">
              {machine}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

export function YapiMachines({ machines, surface = "concrete" }: YapiMachinesProps) {
  if (machines.length === 0) return null;

  const visible = machines.slice(0, 10);
  const hidden = machines.slice(10);

  return (
    <section
      id="makineler"
      aria-labelledby="ym-machines-heading"
      data-demo-section="machines"
      className={surface === "white" ? "bg-white" : "bg-[var(--demo-paper)]"}
    >
      <div className={styles.section}>
        <div className="md:sticky md:top-24">
          <p className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[var(--demo-ink)]">
            <span aria-hidden="true" className="h-[2px] w-5 bg-[var(--demo-accent)]" />
            <span>Makine & Ekipman</span>
          </p>
          <h2 id="ym-machines-heading" className="mt-3">
            Kullanılan makineler
          </h2>
          <p className="mt-4 max-w-[36ch] text-[15.5px] leading-[1.68] text-[#47433e]">
            Çalışma alanının genişliğine ve işin türüne göre hangi makinenin uygun olduğunu
            telefonda birlikte netleştirebilirsiniz.
          </p>
        </div>

        <div>
          <MachineGrid items={visible} surface={surface} />
          {hidden.length > 0 && (
            <div className="mt-4">
              <DemoDisclosure title={`Diğer makineler (${hidden.length})`}>
                <div className="pt-2">
                  <MachineGrid items={hidden} surface={surface} />
                </div>
              </DemoDisclosure>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
