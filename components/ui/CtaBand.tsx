import EstimateButton from "./EstimateButton";
import CallButton from "./CallButton";
import FireplaceVisual from "../visuals/FireplaceVisual";

export default function CtaBand({
  title = "Ready when you are.",
  body = "Book a chimney sweep, schedule fireplace service or get a free estimate. Call or text 7 days a week, 6 AM to 6 PM.",
  service,
}: {
  title?: string;
  body?: string;
  service?: string;
}) {
  return (
    <section className="container-x py-24">
      <div className="card grid items-stretch gap-0 lg:grid-cols-[1.1fr_1fr]">
        <div className="relative z-10 p-8 sm:p-12 lg:p-16">
          <p className="eyebrow">Book service</p>
          <h2 className="h-section mt-5">{title}</h2>
          <p className="mt-5 max-w-lg leading-relaxed text-stone-light">{body}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <EstimateButton service={service ?? "chimney-sweep"} label="Book a chimney sweep" />
            <CallButton />
          </div>
        </div>
        <FireplaceVisual variant="stone" lite className="min-h-[280px] lg:min-h-full" />
      </div>
    </section>
  );
}
