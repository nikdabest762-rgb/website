import type { Faq } from "./services";

/**
 * Sauna division: brands, models, woods, extras and FAQs for /saunas, /saunas/custom and /saunas/stoves.
 *
 * Model names and facts come from the makers' own sites (almostheaven.com, finnleo.com, leisurecraft.com,
 * harvia.com, huum.eu), checked 2026-12-30. No dealer status is claimed for any brand, so the pages say
 * "ask us about". Change that wording only once a dealer account is confirmed. No prices are shown.
 *
 * PHOTOS (public/saunas/) are the makers' own product photos and belong to them. nik asked for them on 2026-12-30.
 * Get each maker's or distributor's OK before these pages go live.
 */
export type SaunaBrand = { name: string; tag: string; body: string; models: { name: string; note: string; photo: string }[] };

export const saunaBrands: SaunaBrand[] = [
  {
    name: "Almost Heaven",
    tag: "Barrel and cube saunas",
    body: "Handcrafted in West Virginia since 1977 and part of the Harvia family, so they come with Harvia heat.",
    models: [
      { name: "Salem", note: "2-person barrel", photo: "almost-heaven-salem" },
      { name: "Pinnacle", note: "4-person barrel", photo: "almost-heaven-pinnacle" },
      { name: "Huntington", note: "4 to 6-person canopy barrel", photo: "almost-heaven-huntington" },
      { name: "Blackwater", note: "Cube, in small and 4-person sizes", photo: "almost-heaven-blackwater" },
    ],
  },
  {
    name: "Finnleo",
    tag: "Indoor and custom-cut rooms",
    body: "Finnish-style rooms from Minnesota-based Sauna360, from ready-made sizes to rooms cut to your own plan.",
    models: [
      { name: "Hallmark", note: "Free-standing indoor, three sizes", photo: "finnleo-hallmark" },
      { name: "NorthStar", note: "Indoor, three standard sizes", photo: "finnleo-northstar" },
      { name: "Centurion", note: "Architectural, premium materials", photo: "finnleo-centurion" },
      { name: "Custom Cut", note: "Made to fit your framed room", photo: "finnleo-custom-cut" },
    ],
  },
  {
    name: "Dundalk LeisureCraft",
    tag: "Cedar outdoor saunas",
    body: "Built in Ontario, Canada from Western red cedar and Eastern white cedar, with barrels, pods and cabins.",
    models: [
      { name: "Serenity, Harmony & Tranquility", note: "4 to 6-seat barrels", photo: "leisurecraft-barrel" },
      { name: "Luna", note: "Rounded cabin profile", photo: "leisurecraft-luna" },
      { name: "MiniPOD", note: "Raindrop-shaped pod", photo: "leisurecraft-minipod" },
      { name: "Georgian", note: "Cabin with a steel shingle roof", photo: "leisurecraft-georgian" },
    ],
  },
];

export const stoveBrands: SaunaBrand[] = [
  {
    name: "Harvia",
    tag: "Electric and wood-burning",
    body: "The Finnish name behind more than 200,000 heaters a year, with a stove for almost any sauna.",
    models: [
      { name: "KIP", note: "Electric, wall-mounted, simple controls", photo: "harvia-kip" },
      { name: "Spirit", note: "Electric, compact, with app control options", photo: "harvia-spirit" },
      { name: "Cilindro", note: "Pillar style, wrapped in stones", photo: "harvia-cilindro" },
      { name: "M3", note: "Wood-burning, with a glass door", photo: "harvia-m3" },
    ],
  },
  {
    name: "HUUM",
    tag: "Design-led, lots of stone",
    body: "Sculptural stoves from Estonia. More stone means softer steam, and they look like art in the room.",
    models: [
      { name: "DROP", note: "Electric, rounded, wall-mounted", photo: "huum-drop" },
      { name: "HIVE Mini", note: "Electric, floor-standing", photo: "huum-hive-mini" },
      { name: "HIVE", note: "Electric, for big rooms", photo: "huum-hive" },
      { name: "HIVE Wood", note: "Wood-burning", photo: "huum-hive-wood" },
    ],
  },
  {
    name: "Finnleo",
    tag: "Electric, matched to the room",
    body: "Heaters made to go with Finnleo rooms, with SaunaLogic control at the wall or on your phone.",
    models: [
      { name: "Designer", note: "Small to mid-size home saunas", photo: "finnleo-designer" },
      { name: "Himalaya", note: "Floor-standing rock tower", photo: "finnleo-himalaya" },
      { name: "Laava", note: "Extra-large home saunas", photo: "finnleo-laava" },
    ],
  },
];

export const saunaTypes = [
  { title: "Custom saunas", body: "A spare corner, a bathroom, a garage bay or a backyard room, planned around your space.", href: "/saunas/custom" },
  { title: "Barrel saunas", body: "The classic round cedar look. The curved shape leaves less empty air to heat.", href: "#brands" },
  { title: "Cabin, cube & pod saunas", body: "More headroom and flat walls, with room for a big window and a view.", href: "#brands" },
  { title: "Sauna stoves", body: "Electric or wood-burning, for a new sauna or to replace a tired heater.", href: "/saunas/stoves" },
];

export const saunaWoods = [
  { name: "Western red cedar", color: "linear-gradient(100deg,#8f4f2c,#b87345 45%,#8a4a29)", best: "Indoors or outdoors", body: "Warm color and that classic sauna scent. Its natural oils resist moisture and decay." },
  { name: "Eastern white cedar", color: "linear-gradient(100deg,#c9a878,#e0c498 45%,#c3a070)", best: "Indoors or outdoors", body: "Lighter in color with a milder scent, and usually easier on the budget than red cedar." },
  { name: "Hemlock", color: "linear-gradient(100deg,#c79f74,#dcb88e 45%,#c0966a)", best: "Indoors", body: "Pale and fine-grained with almost no scent. A good pick if strong smells bother you." },
  { name: "Heat-treated wood", color: "linear-gradient(100deg,#54341f,#7a4e31 45%,#4e301d)", best: "Ask us about your spot", body: "Often called thermowood. Baked, not chemically treated, for a rich brown color and very little movement." },
];

export type ExtraIcon = "hat" | "bucket" | "gauge" | "timer" | "light" | "backrest" | "scent" | "stones" | "towel";
export const saunaExtras: { icon: ExtraIcon; name: string; body: string }[] = [
  { icon: "hat", name: "Sauna hats", body: "Thick wool or felt keeps your head cooler, so you can enjoy the heat longer." },
  { icon: "bucket", name: "Bucket & ladle", body: "For pouring water on the hot stones. That burst of steam is called löyly." },
  { icon: "gauge", name: "Thermometer & humidity gauge", body: "See the heat and humidity at a glance." },
  { icon: "timer", name: "Sand timer", body: "Keeps track of your round without bringing a phone in." },
  { icon: "backrest", name: "Backrests & headrests", body: "Shaped wood that makes the top bench a lot more comfortable." },
  { icon: "light", name: "Mood lighting", body: "Soft light under the benches or behind the backrest." },
  { icon: "scent", name: "Sauna scents", body: "Eucalyptus, birch and pine, made to be diluted in the water bucket." },
  { icon: "stones", name: "Sauna stones", body: "Fresh stones when the old ones start to crack and crumble." },
  { icon: "towel", name: "Bench towels & seat covers", body: "Easier on the skin, and easier on the wood." },
];

export const saunaProcess = [
  { title: "Tell us about the spot", body: "Indoors or outdoors, how many people, and a few photos if you have them." },
  { title: "Pick the look and the heat", body: "We go through sizes, woods and stoves with you, and what suits your space." },
  { title: "Clear written quote", body: "You see the price before anything is ordered. No surprises." },
  { title: "Install and first heat", body: "We set it up, test it, and show you how to run it and look after it." },
];

export const saunaFaqs: Faq[] = [
  { q: "What size sauna do I need?", a: "Plan on about two feet of bench for each person sitting. If you like to lie down, you'll want one bench around six feet long." },
  { q: "Does a sauna need special power?", a: "Most full-size electric sauna heaters need their own 240-volt circuit. We go over what your heater needs before anything is ordered. Wood-burning stoves need no power for heat, but they do need a proper chimney." },
  { q: "Do I need a permit?", a: "It depends on your city or county, the size, and whether power or a chimney is being added. Check your HOA rules too. We'll talk it through before install day." },
  { q: "Can I get a sauna for a small space?", a: "Yes. There are 1 to 2-person sizes, and a custom room can fit a corner you aren't using." },
  { q: "Can I use a sauna if I have a health condition?", a: "Ask your doctor first, especially if you're pregnant, have heart or blood pressure problems, or take medication." },
];

export const customFaqs: Faq[] = [
  { q: "Where can a custom sauna go?", a: "Common spots are a spare bathroom, a closet, a basement, a garage corner, a home gym, or a room out back. It needs a level floor, ventilation, and power or a chimney." },
  { q: "How tall should the ceiling be?", a: "Finnleo suggests a ceiling between 75 and 96 inches. Heat rises, so a very high ceiling only wastes it." },
  { q: "Which wood is best?", a: "Cedar is the all-round favorite because it handles moisture well and smells great. Hemlock is a good indoor choice if you'd like almost no scent." },
  { q: "Can you match a style I like?", a: "Send us a picture. We'll go over what works with your space, the wood and the stove." },
];

export const stoveFaqs: Faq[] = [
  { q: "Electric or wood-burning?", a: "Electric is the easy one: set it and it heats. Wood gives you a real fire and needs no power for heat, but it needs a chimney, safe clearances and regular sweeping." },
  { q: "Can I replace just the heater in my sauna?", a: "Often, yes. The new one has to match the room size, the power that's there and the safe distance to the walls and benches. Send us a photo of the old heater's label." },
  { q: "Can I pour water on any sauna heater?", a: "Only on one made for it, and only on the stones. Check the manual first, because some heaters are made to run dry." },
  { q: "Does a wood sauna stove need a chimney sweep?", a: "Yes. It makes soot and creosote like any wood stove. Chimneys are what we do, so we can keep it on a yearly schedule." },
];

/** Rough heater size: about 1 kW for every 45 to 50 cubic feet, for a well-insulated room. */
export function heaterSize(l: number, w: number, h: number) {
  const volume = l * w * h;
  return { volume: Math.round(volume), low: volume / 50, high: volume / 45 };
}
