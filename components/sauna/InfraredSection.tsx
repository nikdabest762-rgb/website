import EstimateButton from "@/components/ui/EstimateButton";
import Reveal from "@/components/ui/Reveal";
import LazyInfrared3D from "./LazyInfrared3D";
import { Heading } from "./Parts";

const facts = [
  { title: "How it's different", body: "A traditional sauna heats the air and a pile of stones. Infrared panels warm you more directly, so the air stays cooler. There are no stones and no steam." },
  { title: "Room for 1 to 4", body: "Cabins are commonly sized for one, two, three or four people. Tell us who will use it and we'll help you match the size to your room." },
  { title: "Where it goes", body: "Most are made for indoors: a spare room, a home gym or a finished garage. Plan on a dry, level floor and space for the door to swing open." },
  { title: "Power it needs", body: "Power needs vary by model. Some smaller cabins run on 120 volts, others need 240, and many need their own circuit. We check the model against your home before you order." },
];

/** Infrared saunas on the sauna page. Self-contained: the 3D cabin loads only once it is on screen. */
export default function InfraredSection() {
  return (
    <section id="infrared" className="container-x scroll-mt-20 py-24">
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <Heading eyebrow="Gentler heat, indoors" title="Infrared Saunas" body="A compact wood and glass cabin with warm panels in the walls instead of a stove. Open the door, take a seat on the bench and let the panels do the work." />
          <div className="mt-8"><EstimateButton service="saunas" label="Get an infrared sauna quote" /></div>
        </div>
        <LazyInfrared3D />
      </div>
      <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {facts.map((f, i) => (
          <Reveal as="li" key={f.title} delay={i * 0.06} className="card p-7">
            <h3 className="font-display text-xl font-bold">{f.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-stone-light">{f.body}</p>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
