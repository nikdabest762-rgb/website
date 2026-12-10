import { CallTrigger } from "./CallButton";
import type { ReactNode } from "react";
import { site, placeholders } from "@/lib/site";

/** Renders real contact details when configured, otherwise labelled placeholders. */
export default function ContactDetails({ className = "" }: { className?: string }) {
  const rows: { label: string; value: ReactNode }[] = [
    {
      label: "Phone",
      value: site.phone ? <CallTrigger className="hover:text-flame" label={`Call or text ${site.phone.display}`}>{site.phone.display}</CallTrigger> : <span className="placeholder-chip">{placeholders.phone}</span>,
    },
    {
      label: "Email",
      value: site.email ? <a className="hover:text-flame" href={`mailto:${site.email}`}>{site.email}</a> : <span className="placeholder-chip">{placeholders.email}</span>,
    },
    {
      label: "Based in",
      value: site.address ? [site.address.street, `${site.address.city}, ${site.address.region}`, site.address.postalCode].filter(Boolean).join(" ") : <span className="placeholder-chip">{placeholders.address}</span>,
    },
    { label: "Hours", value: site.hours ?? <span className="placeholder-chip">{placeholders.hours}</span> },
    { label: "License", value: site.rocLicense ?? <span className="placeholder-chip">{placeholders.roc}</span> },
  ];
  return (
    <dl className={`grid gap-4 text-sm ${className}`}>
      {rows.map((r) => (
        <div key={r.label} className="grid grid-cols-[88px_1fr] items-baseline gap-3">
          <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-stone">{r.label}</dt>
          <dd className="text-cream">{r.value}</dd>
        </div>
      ))}
    </dl>
  );
}
