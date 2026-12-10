import type { ReactNode } from "react";
import FireplaceVisual, { type VisualVariant } from "../visuals/FireplaceVisual";
import Breadcrumbs from "../ui/Breadcrumbs";
import Reveal from "../ui/Reveal";

export default function PageHero({
  eyebrow, title, intro, visual, crumbs, actions, aside,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  visual?: VisualVariant;
  crumbs: { name: string; href: string }[];
  actions?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden pt-[76px]">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-20 h-[520px] w-[520px] rounded-full bg-ember/10 blur-[120px]" />
      <div className="container-x grid items-center gap-12 py-14 lg:grid-cols-[1.05fr_1fr] lg:py-20">
        <div>
          <Breadcrumbs items={crumbs} />
          <Reveal>
            <p className="eyebrow mt-8">{eyebrow}</p>
            <h1 className="h-display mt-5 text-[2.6rem] sm:text-6xl lg:text-[4.2rem]">{title}</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-stone-light">{intro}</p>
            {actions && <div className="mt-9 flex flex-wrap gap-3">{actions}</div>}
          </Reveal>
        </div>
        {aside ?? (visual && (
          <Reveal delay={0.15}>
            <FireplaceVisual variant={visual} className="aspect-[4/3.4] w-full rounded-[28px] border border-white/[0.07] shadow-2xl shadow-black/60" />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
