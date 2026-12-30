/**
 * Wood cookstove makers shown on /wood-cookstoves.
 * Shown as "ask us about", not as brands we carry or deal for. Change the wording
 * once supplier accounts are confirmed.
 * Specs are for the one model named, from the maker's or a retailer's page (checked
 * 2026-12-30). Check them against the current manual before quoting a job.
 */
export type CookstoveArtStyle = {
  layout: "side" | "stacked";
  body: string;
  bodyDark: string;
  trim: string;
  /** Raised shelf along the back of the cooktop. */
  shelf?: boolean;
  stone?: boolean;
};

export type CookstoveBrand = {
  slug: string;
  name: string;
  from: string;
  summary: string;
  model: string;
  specs: { label: string; value: string }[];
  art: CookstoveArtStyle;
};

export const cookstoveBrands: CookstoveBrand[] = [
  {
    slug: "la-nordica",
    name: "La Nordica",
    from: "Italy",
    summary: "Italian kitchen stoves in steel, stone and colored enamel, with a version built for the U.S. and Canada.",
    model: "Rosa L",
    specs: [
      { label: "Oven", value: "14.6 gallons" },
      { label: "Flue pipe", value: '6"' },
      { label: "Safety test", value: "UL 1482" },
    ],
    art: { layout: "side", body: "#7d2323", bodyDark: "#3f0f10", trim: "#d8c9a8" },
  },
  {
    slug: "ja-roby",
    name: "J.A. Roby",
    from: "Quebec, Canada",
    summary: "Full-size farmhouse cookstoves, including models listed as EPA 2020 certified.",
    model: "Cuistot",
    specs: [
      { label: "Oven", value: '17½" W × 12½" H × 18¾" D' },
      { label: "Flue pipe", value: '6"' },
      { label: "Emissions", value: "Listed as EPA 2020 certified" },
    ],
    art: { layout: "side", body: "#2c2b2a", bodyDark: "#0e0e0e", trim: "#c9ced4", shelf: true },
  },
  {
    slug: "esse",
    name: "ESSE",
    from: "England",
    summary: "The classic British range cooker: a big view of the fire on one side and a baking oven on the other.",
    model: "Ironheart",
    specs: [
      { label: "Oven", value: '13" W × 13" H × 17" D' },
      { label: "Flue pipe", value: '6"' },
      { label: "Safety test", value: "UL 1482" },
    ],
    art: { layout: "side", body: "#27405a", bodyDark: "#101d2b", trim: "#c9ced4" },
  },
  {
    slug: "hearthstone",
    name: "HearthStone",
    from: "U.S. brand, cast iron from Spain",
    summary: "A cast-iron cookstove with a smooth glass cooktop and an oven the maker says fits a 20 lb turkey.",
    model: "Deva 100",
    specs: [
      { label: "Oven", value: "2.47 cu ft" },
      { label: "Flue pipe", value: '6", top or rear' },
      { label: "Heat output", value: "Up to 46,000 BTU/hr" },
    ],
    art: { layout: "side", body: "#232322", bodyDark: "#0b0b0b", trim: "#a98a5c" },
  },
  {
    slug: "vermont-bun-baker",
    name: "Vermont Bun Baker",
    from: "Australia, sold by a U.S. dealer",
    summary: "The bread baker's stove. The oven sits right under the fire, and soapstone sides hold the heat.",
    model: "XL 950",
    specs: [
      { label: "Oven", value: '19" W × 11" H × 12½" D' },
      { label: "Flue pipe", value: '6"' },
      { label: "Style", value: "Soapstone, oven below the fire" },
    ],
    art: { layout: "stacked", body: "#6d7370", bodyDark: "#3b403e", trim: "#1a1a1a", stone: true },
  },
];
