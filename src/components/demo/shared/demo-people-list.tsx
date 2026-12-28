import React from "react";
import { getBusinessInitials, type DemoPerson } from "@/lib/growb-demo-types";

export interface DemoPeopleListProps {
  people: readonly DemoPerson[];
  cardClassName?: string;
  avatarClassName?: string;
  nameClassName?: string;
  titleClassName?: string;
  gridClassName?: string;
}

const PERSON_TITLE_PREFIX_REGEX = /^(?:(?:prof|doç|yrd|uzm|op|dr|dt|fzt|dyt|psk)\.?\s+)+/i;

function getPersonInitials(name: string): string {
  const withoutPrefix = name.trim().replace(PERSON_TITLE_PREFIX_REGEX, "").trim();
  return getBusinessInitials(withoutPrefix || name);
}

/**
 * Adaptive, truthful list of clinic/team people (1 to 8 entries).
 * Renders only the provided name and optional title — never invents credentials.
 */
export function DemoPeopleList({
  people,
  cardClassName = "flex items-center gap-4 rounded-2xl border border-[#182226]/10 bg-white p-5 sm:p-6",
  avatarClassName = "flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--demo-paper)] text-base font-bold tracking-tight text-[var(--demo-ink)] ring-1 ring-[#182226]/8",
  nameClassName = "text-[1.03rem] font-bold leading-snug tracking-[-0.015em] text-[#131c20]",
  titleClassName = "mt-1 text-[14px] leading-snug text-[#46545a]",
  gridClassName,
}: DemoPeopleListProps) {
  if (people.length === 0) return null;

  const isSingle = people.length === 1;
  const adaptiveCols =
    gridClassName ??
    (isSingle
      ? "grid-cols-1 max-w-xl"
      : people.length === 2 || people.length === 4
        ? "grid-cols-1 sm:grid-cols-2"
        : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3");

  return (
    <ul className={`grid gap-4 sm:gap-5 ${adaptiveCols}`}>
      {people.map((person, index) => (
        <li key={`${person.name}-${index}`} className={cardClassName}>
          <span aria-hidden="true" className={avatarClassName}>
            {getPersonInitials(person.name)}
          </span>
          <div className="min-w-0">
            <h3 className={nameClassName}>{person.name}</h3>
            {person.title && <p className={titleClassName}>{person.title}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}
