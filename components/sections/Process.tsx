import Reveal from "../ui/Reveal";

export default function Process({ steps, title = "How an installation works" }: { steps: { title: string; body: string }[]; title?: string }) {
  return (
    <div>
      <p className="eyebrow">Our process</p>
      <h2 className="h-section mt-5 max-w-2xl">{title}</h2>
      <ol className={`relative mt-14 grid gap-10 md:gap-6 ${steps.length === 4 ? "md:grid-cols-4" : steps.length === 3 ? "md:grid-cols-3" : "md:grid-cols-5"}`}>
        <div aria-hidden="true" className="absolute left-0 right-0 top-[22px] hidden h-px bg-gradient-to-r from-copper/0 via-copper/50 to-copper/0 md:block" />
        {steps.map((s, i) => (
          <Reveal as="li" key={s.title} delay={i * 0.08} className="relative">
            <span className="relative z-10 grid h-11 w-11 place-items-center rounded-full border border-copper/50 bg-coal font-display font-bold text-lg text-flame shadow-[0_0_30px_rgba(255,106,31,.25)]">
              {i + 1}
            </span>
            <h3 className="mt-5 text-base font-semibold text-cream">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-stone-light">{s.body}</p>
          </Reveal>
        ))}
      </ol>
    </div>
  );
}
