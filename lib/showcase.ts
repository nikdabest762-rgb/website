/**
 * Products on /showcase. To change a price, edit `base` (the maker's list price, or the
 * store price when the maker publishes none). The page shows base + 25%, to the nearest dollar.
 * `base` and `source` stay on the server and are never sent to visitors.
 *
 * `hold`: shown on previews only, never on the live site. Wood heaters without an EPA
 * certificate can't be advertised for sale in the US (40 CFR 60.538), and cook stoves are
 * only exempt if they meet the EPA's definition. Remove `hold` once the maker's paperwork is in.
 *
 * `photo`: a path under /public, only with the maker's permission. Without it, our own drawing is shown.
 */
export const MARKUP = 0.25;

export const showcaseGroups = [
  { id: "unique", label: "Unique wood burners" },
  { id: "cook", label: "Cookstoves" },
  { id: "outdoor", label: "Grills & outdoor" },
  { id: "gas", label: "Gas" },
  { id: "pellet", label: "Pellet" },
  { id: "sauna", label: "Saunas" },
] as const;
export type ShowcaseGroup = (typeof showcaseGroups)[number]["id"];

export type ArtKind =
  | "cookstove" | "cabin-cooker" | "bench-stove" | "hanging" | "cast-stove" | "grill-island" | "masonry-grill"
  | "gas-stove" | "gas-insert" | "pellet-stove" | "pellet-grill" | "gas-grill" | "barrel" | "cube" | "sauna-stove";

type Product = {
  id: string;
  group: ShowcaseGroup;
  brand: string;
  name: string;
  fuel: string;
  blurb: string;
  specs: string[];
  art: ArtKind;
  base: number;
  source: string;
  /** Picks the kind of quote on the contact form. */
  service: string;
  photo?: string;
  hold?: boolean;
};

const products: Product[] = [
  // Unique wood burners
  { id: "dorako-ariana", group: "unique", brand: "Dorako", name: "Ariana 3-Sided Glass Stove", fuel: "Wood", blurb: "Fire you can see from three sides, on a low bench with room for logs.", specs: ["About 39,200 BTU/hr", "Glass on 3 sides", "Bench included"], art: "bench-stove", base: 4866.78, source: "smokeymountainfireplaces.com regular price, 2026-12-30", service: "wood-stove-installation", hold: true },
  { id: "master-sphere", group: "unique", brand: "Master", name: "Hanging Sphere Fireplace", fuel: "Wood", blurb: "A steel globe that hangs from the ceiling with an open fire inside.", specs: ["Hangs from the ceiling", "Open-front fire", "Modern centerpiece"], art: "hanging", base: 7599, source: "Google Shopping price in owner's screenshot, 2026-12-29", service: "wood-fireplace-installation", hold: true },
  { id: "vc-encore", group: "unique", brand: "Vermont Castings", name: "Encore Wood Stove", fuel: "Wood", blurb: "The classic cast-iron stove. Loads from the top and comes in four finishes.", specs: ["48,000 BTU/hr", "Heats up to 2,200 sq ft", "1.1 g/hr emissions"], art: "cast-stove", base: 4169, source: "forgenflame.com starting price", service: "wood-stove-installation" },

  // Cookstoves
  { id: "ds-520", group: "cook", brand: "DS Stoves", name: "520 Elite Cookstove", fuel: "Wood or coal", blurb: "A full kitchen range that runs on a fire: big cooktop, baking oven and warming shelf.", specs: ["Up to 90,000 BTU", "Three-panel cooktop", "UL listed"], art: "cookstove", base: 5169.99, source: "efireplacestore.com list price (on sale at $4,203.95)", service: "wood-stove-installation" },
  { id: "alp-range", group: "cook", brand: "Alp Soba", name: "Cast Iron Range with Oven", fuel: "Wood", blurb: "Glass-front firebox beside a glass-front oven, on curved cast-iron legs.", specs: ["Oven 17 x 18 x 8 in", "33 in wide", "280 lb cast iron"], art: "cookstove", base: 2480, source: "Etsy, alpstovemarket", service: "wood-stove-installation", hold: true },
  { id: "alp-cabin", group: "cook", brand: "Alp Soba", name: "Cabin Cooker with Oven", fuel: "Wood", blurb: "Small and tall, with the oven stacked above the fire. Made for cabins and tiny homes.", specs: ["Oven above the firebox", "Flat top for a kettle", "Small footprint"], art: "cabin-cooker", base: 3204.68, source: "Etsy price in owner's screenshot, 2026-12-29", service: "wood-stove-installation", hold: true },

  // Grills & outdoor
  { id: "timber-rock", group: "outdoor", brand: "Backyard Discovery", name: "Timber Rock Argentine Grill Island", fuel: "Wood or charcoal", blurb: "A covered cook station with a crank-up Argentine grill and quartz counters.", specs: ["723 sq in grill", "Grates raise 2 to 24 in", "Cedar posts, quartz top"], art: "grill-island", base: 3999, source: "backyarddiscovery.com", service: "outdoor-fireplaces-firepits" },
  { id: "wellington", group: "outdoor", brand: "Bighorn Prime", name: "Wellington Outdoor Fireplace & Grill", fuel: "Wood or charcoal", blurb: "Outdoor fireplace and barbecue in one, with its own chimney and log storage.", specs: ["Nearly 7 ft tall", "4 cooking heights", "Made in Germany"], art: "masonry-grill", base: 1799.99, source: "homedepot.com", service: "outdoor-fireplaces-firepits" },
  { id: "traeger-woodridge-pro", group: "outdoor", brand: "Traeger", name: "Woodridge Pro Pellet Grill", fuel: "Wood pellet", blurb: "Set the temperature, add pellets and check on dinner from your phone.", specs: ["970 sq in of cooking space", "Up to 500°F", "Wi-Fi app control"], art: "pellet-grill", base: 1149.99, source: "traeger.com", service: "outdoor-fireplaces-firepits" },
  { id: "napoleon-rogue-525", group: "outdoor", brand: "Napoleon", name: "Rogue 525 Gas Grill", fuel: "Gas", blurb: "A straightforward stainless gas grill for everyday cooking.", specs: ["4 main burners", "48,000 BTU", "711 sq in total"], art: "gas-grill", base: 999, source: "napoleon.com MSRP", service: "outdoor-fireplaces-firepits" },

  // Gas
  { id: "vc-radiance", group: "gas", brand: "Vermont Castings", name: "Radiance Gas Stove", fuel: "Gas", blurb: "Cast-iron looks with doors that open, and heat at the touch of a remote.", specs: ["Up to 38,000 BTU/hr", "Heats up to 1,700 sq ft", "Touchscreen remote"], art: "gas-stove", base: 3899, source: "forgenflame.com starting price", service: "gas-fireplace-installation" },
  { id: "napoleon-arlington", group: "gas", brand: "Napoleon", name: "Arlington Gas Stove", fuel: "Gas", blurb: "A slim cast-iron stove for smaller rooms. It works without electricity.", specs: ["Up to 20,000 BTU", "19 in wide", "No electricity needed"], art: "gas-stove", base: 3039, source: "napoleon.com starting price", service: "gas-fireplace-installation" },
  { id: "hng-escape", group: "gas", brand: "Heat & Glo", name: "Escape Gas Insert", fuel: "Gas", blurb: "Slides into an existing fireplace. Hand-painted logs behind low-glare glass.", specs: ["36,000 to 40,000 BTU/hr", "Fan included", "Touchscreen remote"], art: "gas-insert", base: 5656, source: "heatnglo.com starting price", service: "gas-insert-installation" },

  // Pellet
  { id: "harman-absolute43", group: "pellet", brand: "Harman", name: "Absolute43 Pellet Stove", fuel: "Wood pellet", blurb: "Harman's flagship pellet stove for steady, even heat.", specs: ["Up to 44,200 BTU/hr", "Heats up to 2,400 sq ft", "0.99 g/hr emissions"], art: "pellet-stove", base: 5499, source: "forgenflame.com starting price", service: "pellet-stove-installation" },
  { id: "quadra-fire-trekker", group: "pellet", brand: "Quadra-Fire", name: "Trekker Pellet Stove", fuel: "Wood pellet", blurb: "Big hopper, programmable control and a firepot that's easy to clean.", specs: ["Up to 51,000 BTU/hr", "Heats up to 2,900 sq ft", "EPA certified"], art: "pellet-stove", base: 5329, source: "forgenflame.com starting price", service: "pellet-stove-installation" },

  // Saunas
  { id: "saunalife-e6", group: "sauna", brand: "SaunaLife", name: "E6 Barrel Sauna", fuel: "Heater sold separately", blurb: "A black barrel sauna kit for the backyard, with a glass door.", specs: ["Seats 3", "Thermo-spruce walls", "Heater not included"], art: "barrel", base: 4390, source: "thesaunaheater.com", service: "saunas" },
  { id: "saunalife-cl4g", group: "sauna", brand: "SaunaLife", name: "CL4G Cube Sauna", fuel: "Heater sold separately", blurb: "Square and modern, with a full glass front.", specs: ["Seats 3", "Full glass front", "Heater not included"], art: "cube", base: 4990, source: "saunakits.com", service: "saunas" },
  { id: "almost-heaven-nitro", group: "sauna", brand: "Almost Heaven", name: "Nitro Cube Sauna", fuel: "Ask about heater options", blurb: "A larger rounded cube in warm wood with a glass front.", specs: ["Seats 4 to 6", "Glass front", "Outdoor cube"], art: "cube", base: 13456, source: "Google Shopping price in owner's screenshot, 2026-12-29", service: "saunas" },
  { id: "burneek-basalt", group: "sauna", brand: "Burneek", name: "Basalt Barrel Sauna", fuel: "Ask about heater options", blurb: "An all-black outdoor barrel with room for the family.", specs: ["Seats 6", "Outdoor barrel", "Black finish"], art: "barrel", base: 7299, source: "Google Shopping price in owner's screenshot, 2026-12-29", service: "saunas" },
  { id: "harvia-m3", group: "sauna", brand: "Harvia", name: "M3 Wood Sauna Stove", fuel: "Wood", blurb: "A simple Finnish wood-burning sauna stove with a glass door.", specs: ["212 to 459 cu ft rooms", "Holds 66 lb of stones", "Made in Finland"], art: "sauna-stove", base: 969, source: "saunamarketplace.com", service: "sauna-stoves" },
  { id: "harvia-cilindro-20", group: "sauna", brand: "Harvia", name: "Cilindro 20 Wood Sauna Stove", fuel: "Wood", blurb: "A tall column of stones wrapped around the fire.", specs: ["283 to 706 cu ft rooms", "Holds 264 lb of stones", "Large glass door"], art: "sauna-stove", base: 1560, source: "wcsaunas.com (screenshot showed $1,404 at another store)", service: "sauna-stoves" },
  { id: "iki-original-plus", group: "sauna", brand: "IKI", name: "Original Plus Sauna Stove", fuel: "Wood", blurb: "A round glass fire door set in a basket of stones.", specs: ["Wood burning", "Stone-wrapped body", "Round glass door"], art: "sauna-stove", base: 3680, source: "Google Shopping price in owner's screenshot, 2026-12-29", service: "sauna-stoves" },
];

export type ShowcaseSlide = Omit<Product, "base" | "source"> & { price: string };

/** What the page may show. Held products appear on Netlify previews and in local development only. */
export function showcaseSlides(): ShowcaseSlide[] {
  const draft = process.env.CONTEXT === "deploy-preview" || process.env.NODE_ENV === "development";
  return products
    .filter((p) => draft || !p.hold)
    .map(({ base, source: _source, ...p }) => ({ ...p, price: `$${Math.round(base * (1 + MARKUP)).toLocaleString("en-US")}` }));
}
