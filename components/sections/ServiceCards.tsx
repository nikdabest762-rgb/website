import Link from "next/link";
import FireplaceVisual from "../visuals/FireplaceVisual";
import Reveal from "../ui/Reveal";
import { services } from "@/lib/services";

export default function ServiceCards({ slugs, columns = 4 }: { slugs: string[]; columns?: 2 | 3 | 4 }) {
  const items = slugs.map((s) => services.find((x) => x.slug === s)!).filter(Boolean);
  const cols = columns === 4 ? "lg:grid-cols-4" : columns === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2";
  return (
    <ul className={`grid gap-5 sm:grid-cols-2 ${cols}`}>
      {items.map((s, i) => (
        <Reveal as="li" key={s.slug} delay={(i % 4) * 0.06}>
          <Link href={`/${s.slug}`} className="card group block h-full transition duration-500 hover:-translate-y-1 hover:border-copper/40">
            <FireplaceVisual variant={s.visual} lite embers={false} toggle={false} className="aspect-[16/11] w-full" />
            <div className="p-6">
              <h3 className="font-display text-xl font-bold">{s.navLabel}</h3>
              <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-stone-light">{s.seoDescription.split(".")[0]}.</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-flame">
                Explore <span aria-hidden="true" className="transition group-hover:translate-x-1">→</span>
              </span>
            </div>
          </Link>
        </Reveal>
      ))}
    </ul>
  );
}
