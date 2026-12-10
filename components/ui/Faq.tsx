import JsonLd from "./JsonLd";
import type { Faq as FaqT } from "@/lib/services";

export default function Faq({ faqs, title = "Questions we hear often" }: { faqs: FaqT[]; title?: string }) {
  return (
    <div>
      <h2 className="h-section">{title}</h2>
      <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
        {faqs.map((f) => (
          <details key={f.q} className="group py-5 [&_summary::-webkit-details-marker]:hidden">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-left text-lg font-medium text-cream transition hover:text-flame">
              {f.q}
              <span aria-hidden="true" className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full border border-white/15 text-copper-light transition group-open:rotate-45 group-open:border-copper">+</span>
            </summary>
            <p className="mt-3 max-w-3xl leading-relaxed text-stone-light">{f.a}</p>
          </details>
        ))}
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
    </div>
  );
}
