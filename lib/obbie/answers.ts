/**
 * Obbie's built-in answers. They come only from facts already on this website
 * (lib/site.ts, lib/services.ts, lib/locations.ts, lib/promo.ts), need no account
 * and cost nothing. Emergencies are checked first and always get the same wording.
 */
import { gnomePromo } from "@/lib/promo";
import { brands } from "@/lib/brands";
import { locations, otherCommunities } from "@/lib/locations";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export type Reply = {
  text: string;
  /** Service page that goes with the answer; also picks the kind of request. */
  service?: string;
  /** Emergency wording. */
  urgent?: boolean;
  /** Obbie had no answer on file. */
  unsure?: boolean;
};

const phone = site.phone?.display ?? "";

const STOP = new Set(
  "a an and any are as at be been but by can could did do does for from get got had has have how i if in into is it its just like me my need of on or our out please should so some that the their them there they thing this to too up us want was we what when where which who why will with would you your about tell know im ive obbie hey hi".split(" "),
);
/** Everyday words that mean the same thing on the site. */
const SAME: Record<string, string> = {
  clean: "sweep", cleaning: "sweep", cleaned: "sweep", swept: "sweep", sweeping: "sweep", sweeps: "sweep",
  fix: "repair", fixed: "repair", broken: "repair", broke: "repair", flue: "chimney", skylight: "tunnel", solar: "tunnel",
  maintain: "maintenance", inspected: "inspection", inspect: "inspection", smoky: "smoke", smoking: "smoke", smokes: "smoke",
  television: "tv", heater: "heat", heats: "heat", heating: "heat", install: "installation", installed: "installation", installing: "installation", installs: "installation",
  fires: "fire", firepit: "pit", often: "often", convert: "convert", conversion: "convert", light: "light", lit: "light", lights: "light", dies: "out",
};
export const words = (s: string) =>
  s
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .split(" ")
    .filter((w) => w.length > 1 && !STOP.has(w))
    .map((w) => SAME[w] ?? (w.length > 4 && w.endsWith("s") && !w.endsWith("ss") ? w.slice(0, -1) : w));

type Entry = { q: Set<string>; a: Set<string>; text: string; service: string };
const entries: Entry[] = services.flatMap((s) => [
  ...s.faqs.map((f) => ({ q: new Set(words(f.q)), a: new Set([...words(f.a), ...words(s.navLabel)]), text: f.a, service: s.slug })),
  // lists of warning signs and "when to book" tips don't read as answers
  ...(/^(signs|when)/i.test(s.options.title) ? [] : s.options.items).map((o) => ({ q: new Set(words(o.name)), a: new Set([...words(o.body), ...words(s.navLabel)]), text: `${o.name}: ${o.body}`, service: s.slug })),
]);

/** Common questions whose best answer sits outside the FAQs. Wording follows the service pages. */
const COMMON: [RegExp, string, string?][] = [
  [/(wo ?n.?t|not|doesn.?t|can.?t|cannot|never) (light|start|ignite|turn on|come on|stay (lit|on))|not lighting/, "If it's gas, it's usually a dirty pilot, a weak thermocouple or thermopile, the igniter, or dead batteries. If it burns wood, it's usually draft: a dirty flue, a closed damper or a blocked cap. We clean, diagnose and repair both, and you approve the price first."],
  [/\b(birds?|nests?|nesting|squirrels?|packrats?|critters?|animals?|bats?|bees)\b/, "That happens a lot out here. We clear nests and debris out of chimneys and can fit a cap to keep critters out. Don't light a fire until it's been cleared.", "chimney-sweep"],
  [/chimney cap|spark arrestor|\bcaps?\b/, "Yes. We replace missing or damaged chimney caps and spark arrestors, which keeps rain, critters and embers in check.", "fireplace-repair"],
  [/creosote/, "Creosote is the tar-like stuff wood smoke leaves inside the flue. It's highly flammable and it weakens the draft, so it needs sweeping out. For most homes that burn wood through the winter, that means once a year.", "chimney-sweep"],
  [/burn(ing)? (pine|softwood)|(pine|ponderosa|green wood|wet wood)/, "You can, but pine leaves more creosote than seasoned hardwood, so the flue needs sweeping more often. Whatever you burn, make sure it's dry and seasoned.", "chimney-sweep"],
  [/(glass).*(black|soot|cloudy|dirty|foggy)|(black|soot|cloudy|dirty|foggy).*glass/, "On a gas fireplace, that's usually log placement or the air mixture. We clean the glass and correct the cause so it doesn't come back.", "gas-fireplace-service"],
  [/smok(e|es|ing|ey|y)\b.*(room|house|home|inside|back|living)|smoky/, "The usual causes are a dirty or blocked flue, a damper that isn't fully open, a clogged cap, wet wood, or not enough air in a tight house. Stop burning until it's sorted, and we'll find which one it is.", "fireplace-repair"],
  [/\bsafe\b/, "The only way to know is to have it looked at. We check the firebox, damper, flue, liner, crown and cap, and tell you in plain English what we find. If you're unsure about it, don't light it until then.", "chimney-inspection"],
];

const rarity = new Map<string, number>();
for (const e of entries) for (const w of new Set([...e.q, ...e.a])) rarity.set(w, (rarity.get(w) ?? 0) + 1);
const weight = (w: string) => Math.log(1 + entries.length / (rarity.get(w) ?? 0.5));

function bestEntry(question: string) {
  const ask = [...new Set(words(question))];
  const total = ask.reduce((n, w) => n + weight(w), 0);
  if (!total) return null;
  let best: { e: Entry; score: number } | null = null;
  for (const e of entries) {
    let hit = 0;
    for (const w of ask) hit += e.q.has(w) ? weight(w) : e.a.has(w) ? weight(w) * 0.45 : 0;
    // of two equal matches, prefer the shorter, more exact question
    const score = hit / total - e.q.size * 0.004;
    if (!best || score > best.score) best = { e, score };
  }
  return best;
}

/** Which service a question is about, for the request form and the page link. */
const SERVICE_HINTS: [RegExp, string][] = [
  [/sun ?tunnel|skylight|solar tube|dark room/, "sun-tunnels"],
  [/\b(windows?|(front|patio|entry|exterior|sliding) doors?|doors? (install|replace))/, "windows-doors"],
  [/cook ?(top )?stoves?|stoves?.*\b(cook|bak(e|ing)|oven|bread)|\b(cook|bak(e|ing)|bread).*stoves?/, "wood-cookstoves"],
  [/pellet.*(install|new|buy|insert)|(install|new|buy).*pellet/, "pellet-stove-installation"],
  [/(wood ?)?(burning )?stove.*(install|new|buy)|(install|new|buy).*(wood|burning) ?(burning )?stove/, "wood-stove-installation"],
  [/stoves?\b/, "wood-pellet-stove-service"],
  [/gas insert|(convert|switch|turn).*\bgas/, "gas-insert-installation"],
  [/\binserts?\b/, "fireplace-insert-installation"],
  [/electric/, "electric-fireplaces"],
  [/fire ?pits?|(outdoor|patio|backyard|outside).*fire|fire.*(outdoor|patio|backyard|outside)/, "outdoor-fireplaces-firepits"],
  [/inspect/, "chimney-inspection"],
  [/pilot|thermo(couple|pile)|igniter|remote|gas (log|fireplace)|propane/, "gas-fireplace-service"],
  [/(install|new|replace|add|put in|buy|build).*fireplace/, "fireplace-installation"],
  [/fireplace.*(repair|fix|broke|crack)|(repair|fix|broke|crack).*(fireplace|firebox)|damper|firebrick|smok[ey]|won.?t (draw|draft)/, "fireplace-repair"],
  [/fireplace.*(maintenance|clean|tune.?up)|(maintenance|clean|tune.?up).*fireplace/, "fireplace-maintenance"],
  [/sweep|swept|creosote|chimney|soot/, "chimney-sweep"],
];
export function serviceFor(question: string) {
  const t = question.toLowerCase();
  const slug = SERVICE_HINTS.find(([re]) => re.test(t))?.[1];
  return slug && services.some((s) => s.slug === slug) ? slug : undefined;
}

/** Emergencies get the same fixed wording every time. */
export function urgentReply(question: string): Reply | null {
  const t = question.toLowerCase();
  if (/smell\w*( \w+){0,3} (gas|propane)\b|\b(gas|propane)( \w+)? (smell|leak|odou?r)|leaking (gas|propane)|(gas|propane) is leaking|rotten eggs?/.test(t))
    return { urgent: true, service: "gas-fireplace-service", text: `If you smell gas, leave the house now and call your gas company or 911 from outside. Don't flip switches or light anything. Once it's safe, call us at ${phone} for the repair.` };
  if (/(carbon monoxide|\bco\b)( \w+){0,2} (alarm|detector)( \w+){0,3} (go|going|went|beep\w*|chirp\w*|sound\w*|ring\w*|off)/.test(t))
    return { urgent: true, service: "chimney-inspection", text: `If a carbon monoxide alarm is going off, get everyone outside now and call 911. Don't use the fireplace or stove again until it's been checked. Then call us at ${phone}.` };
  if (!/prevent|avoid|cause|reduce|risk/.test(t) && /chimney fires?|chimney('s| is| caught)?( on)? fire|(house|wall|roof)('s| is) on fire|flames? .*(out of|from) (the |my )?chimney/.test(t))
    return { urgent: true, service: "chimney-inspection", text: `If you think you have or had a chimney fire, stop using the fireplace, get everyone out and call 911. After that, don't light it again until it's been inspected. Call us at ${phone} to book that inspection.` };
  return null;
}

const PRICE = /\b(price[sd]?|pricing|pricey|cost|costs|quotes?|estimates?|fees?|rates?|expensive|cheap|afford\w*|charges?)\b|how much (is|are|do you|would|will|for|to|does (it|a|an|the|your) .*(cost|run))/;
export const priceReply = (question = ""): Reply => ({
  service: serviceFor(question),
  text: `The price depends on the job, so I won't guess at a number. Estimates are free, and you approve the price before any work starts. Call or text ${phone} and you'll get an honest quote.`,
});

/** Answer from the site's own facts. */
export function builtInReply(question: string): Reply {
  const urgent = urgentReply(question);
  if (urgent) return urgent;
  const t = question.toLowerCase().replace(/[’]/g, "'");
  const service = serviceFor(t);
  const on = (text: string, extra: Partial<Reply> = {}): Reply => ({ text, service, ...extra });

  if (/\b(5th|fifth)\b|\brewards?\b|\bloyalty\b/.test(t)) return on("Stay on a cleaning schedule with us and every 5th cleaning is free. It's our thank-you for sticking with us.");
  if (/discount|coupon|promo|\bdeals?\b|special offer|% ?off|percent off/.test(t))
    return on(`I've saved you ${gnomePromo.headline}. It goes on your request when you send it. ${gnomePromo.terms} And every 5th cleaning is free.`);
  if (PRICE.test(t)) return priceReply(t);
  if (/\b(hours|open|closed?|weekends?|saturdays?|sundays?|holidays?)\b/.test(t) && !/open (fireplace|flue|damper|hearth)|damper|glass/.test(t))
    return on(`You can call or text 7 days a week, 6 AM to 6 PM, at ${phone}. You can send a service request here any time.`);
  if (/licen[sc]ed?|insured|insurance|bonded|\broc\b/.test(t)) return on("Yes. Upper Edgee is licensed, bonded and insured, Arizona ROC 348790.");
  if (/reviews?|\bratings?\b|references/.test(t)) return on(`We're rated ${site.reviews.rating} on Google with ${site.reviews.count} reviews. You can read them from our home page.`);
  if (/\b(are you|is this|am i).*(robot|bot|ai|human|real|person)\b/.test(t)) return on(`I'm Obbie, the website's automated helper, not a person. To talk to one of the crew, call or text ${phone}.`);

  const towns = [...locations.map((l) => l.name), ...otherCommunities, "Dewey", "Humboldt"];
  const town = towns.filter((n) => t.includes(n.toLowerCase())).sort((a, b) => b.length - a.length)[0];
  if (/(serve|service|cover|come|travel|drive|go|work) (out |up |down |all the way )?(to|in|near|around)\b|service areas?|what areas?|which (areas?|towns?|cities)|where are you|located|location|my (area|town)|address/.test(t))
    return on(town ? `Yes, we come to ${town}. We're based in Chino Valley and serve all of Arizona.` : "We're based in Chino Valley and we come to you, anywhere in Arizona. That includes Prescott, Prescott Valley, the Verde Valley, Sedona and Flagstaff.");

  if (/\b(book|schedule|appointment|request (a )?service|set up a (time|visit)|come (out|by|over)|(send|get) (someone|somebody))\b/.test(t) && !/when should|best time|how often/.test(t))
    return on(`Let's get you on the schedule. Tap "Request service" below, or call or text ${phone}, 7 days a week, 6 AM to 6 PM.`);
  if (/\b(phone|call|text|contact|number|email|talk to|speak (to|with)|human|person|someone|owner)\b/.test(t))
    return on(`Call or text us at ${phone}, 7 days a week, 6 AM to 6 PM.`);
  if (/^\W*(thanks?|thank you|thx|ty|great|awesome|perfect|cool|ok(ay)?)\b/.test(t) && words(t).length < 4) return { text: "Any time! Stay warm." };
  if (/^\W*(hi|hey|hello|yo|howdy|sup|good (morning|afternoon|evening))\b/.test(t) && words(t).length < 3)
    return { text: "Hey there! Ask me about chimney sweeps, fireplace or stove trouble, new installs, or where we work." };

  const common = COMMON.find(([re]) => re.test(t));
  if (common) return { text: common[1], service: service ?? common[2] };

  if (/brands?|makes?\b|manufacturers?/.test(t) || brands.some((b) => t.includes(b.name.toLowerCase().replace(/ \(.*/, ""))))
    return on("We service most major brands, including Heat & Glo, Heatilator, Majestic, Monessen and Quadra-Fire. Have the make and model handy when you call or send a request, so we can bring the right parts.");

  // "Do you do sun tunnels?" A yes only when every word is about that service.
  const page = service && services.find((s) => s.slug === service);
  if (page) {
    const known = new Set([...words(`${page.navLabel} ${page.serviceType} ${page.eyebrow}`), ...GENERIC]);
    const asked = words(t);
    if (asked.length <= 6 && asked.every((w) => known.has(w))) return on(`Yes, we do that. ${firstSentences(page.intro)}`);
  }

  const best = bestEntry(t);
  if (best && best.score >= 0.55) return { text: best.e.text, service: service ?? best.e.service };
  if (town) return on(`Yes, we work in ${town}. We're based in Chino Valley and serve all of Arizona.`);
  return on(`I'm not sure about that one, and I don't want to guess. The crew can tell you: call or text ${phone}, 7 days a week, 6 AM to 6 PM.`, { unsure: true });
}

const GENERIC = words("service services offer offers do install installs installation replace replacement replacing repair repairs sweep maintenance new old home house help need someone sell put chimney fireplace fireplaces");
/** Two sentences at most, so answers stay short. */
const firstSentences = (text: string) => (text.match(/[^.!?]+[.!?]+/g) ?? [text]).slice(0, 2).join("").trim();
