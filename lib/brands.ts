/**
 * Manufacturer directory.
 *
 * Source: the brand list on the Light My Fireplace reference site, plus the
 * Hearth & Home Technologies brand family (hearthnhome.com/brands).
 *
 * IMPORTANT: Cactus Flame does NOT claim authorized-dealer status for any of
 * these brands. Copy on the site says "brands we install & service". Set
 * `dealer: true` on a brand ONLY after the dealer agreement is verified — the
 * UI will then show an "Authorized dealer" badge.
 *
 * No manufacturer logos are used. Each brand is shown as a typographic card.
 * Logos can be added later under /public/brands/<slug>.svg once permission is
 * confirmed (set `logo` to the path).
 */

export type BrandCategory =
  | "gas"
  | "wood-fireplace"
  | "wood-stove"
  | "pellet"
  | "electric"
  | "outdoor"
  | "logs-accessories";

export const brandCategories: { id: BrandCategory; label: string; blurb: string }[] = [
  { id: "gas", label: "Gas fireplaces", blurb: "Direct-vent fireplaces, inserts and stoves for natural gas and propane." },
  { id: "wood-fireplace", label: "Wood-burning fireplaces", blurb: "High-efficiency, zero-clearance, masonry and designer wood fireplaces." },
  { id: "wood-stove", label: "Wood stoves", blurb: "EPA-certified freestanding stoves and wood inserts." },
  { id: "pellet", label: "Pellet stoves", blurb: "Thermostatic pellet stoves and pellet inserts." },
  { id: "electric", label: "Electric fireplaces", blurb: "Built-in, linear and media-wall electric fireplaces." },
  { id: "outdoor", label: "Outdoor fireplaces", blurb: "Outdoor fireplaces, fire pits, fire tables and burner systems." },
  { id: "logs-accessories", label: "Gas logs & accessories", blurb: "Gas log sets, fireplace doors, screens and hearth accessories." },
];

export type Brand = {
  slug: string;
  name: string;
  family?: "HHT" | "Forge & Flame";
  categories: BrandCategory[];
  summary: string;
  monogram: string;
  dealer?: boolean;
  logo?: string;
};

export const brands: Brand[] = [
  // --- Hearth & Home Technologies family ---------------------------------
  { slug: "heat-and-glo", name: "Heat & Glo", family: "HHT", monogram: "H&G", categories: ["gas", "wood-fireplace", "electric", "outdoor"], summary: "Design-forward gas fireplaces with an emphasis on modern linear and see-through styles, plus wood, electric and outdoor models." },
  { slug: "heatilator", name: "Heatilator", family: "HHT", monogram: "Ht", categories: ["gas", "wood-fireplace", "electric"], summary: "Long-established fireplace brand known for dependable value — a popular choice for builders and remodels." },
  { slug: "majestic", name: "Majestic", family: "HHT", monogram: "Mj", categories: ["gas", "wood-fireplace", "outdoor"], summary: "Gas and wood-burning fireplaces and inserts with a long track record of durability, including outdoor models." },
  { slug: "monessen", name: "Monessen", family: "HHT", monogram: "Mo", categories: ["gas", "outdoor", "logs-accessories"], summary: "Vent-free gas fireplaces, log sets and outdoor fire features with clean, flexible designs." },
  { slug: "simplifire", name: "SimpliFire", family: "HHT", monogram: "Sf", categories: ["electric"], summary: "Electric fireplaces designed for straightforward installation and contemporary media walls." },
  { slug: "stellar", name: "Stellar", family: "HHT", monogram: "St", categories: ["gas"], summary: "Custom luxury gas fireplaces for large-scale, architect-designed spaces." },
  { slug: "quadra-fire", name: "Quadra-Fire", family: "Forge & Flame", monogram: "Qf", categories: ["wood-stove", "pellet", "gas", "wood-fireplace"], summary: "Wood, pellet and gas stoves, inserts and fireplaces with a reputation for heating performance." },
  { slug: "harman", name: "Harman", family: "Forge & Flame", monogram: "Hm", categories: ["pellet", "wood-stove"], summary: "Pellet and wood heating appliances recognised for engineering and consistent heat." },
  { slug: "vermont-castings", name: "Vermont Castings", family: "Forge & Flame", monogram: "VC", categories: ["wood-stove", "gas"], summary: "Classic cast-iron wood and gas stoves with enamel finishes and heritage styling." },

  // --- Other manufacturers -------------------------------------------------
  { slug: "napoleon", name: "Napoleon", monogram: "Np", categories: ["gas", "wood-fireplace", "wood-stove", "electric", "outdoor"], summary: "Broad range of gas, wood and electric fireplaces and stoves, plus outdoor fire products." },
  { slug: "ambiance", name: "Ambiance", monogram: "Am", categories: ["gas", "wood-fireplace", "wood-stove", "electric"], summary: "Modern gas, wood and electric fireplaces and stoves with clean, European-influenced design." },
  { slug: "jc-bordelet", name: "JC Bordelet", monogram: "JB", categories: ["wood-fireplace"], summary: "Sculptural suspended and freestanding designer wood fireplaces from France." },
  { slug: "isokern", name: "Isokern (EarthCore)", monogram: "Ik", categories: ["wood-fireplace", "outdoor"], summary: "Modular pumice-based masonry fireplace and chimney systems for indoor and outdoor builds." },
  { slug: "pacific-energy", name: "Pacific Energy", monogram: "PE", categories: ["wood-stove"], summary: "EPA-certified wood stoves and inserts known for clean, efficient burns." },
  { slug: "osburn", name: "Osburn", monogram: "Ob", categories: ["wood-stove", "wood-fireplace"], summary: "Wood stoves, inserts and wood fireplaces built for serious heating." },
  { slug: "supreme", name: "Supreme", monogram: "Su", categories: ["wood-fireplace"], summary: "Zero-clearance wood-burning fireplaces in traditional and contemporary styles." },
  { slug: "enviro", name: "Enviro", monogram: "En", categories: ["pellet", "gas"], summary: "Pellet and gas stoves, inserts and fireplaces with a focus on efficiency." },
  { slug: "country-stoves", name: "Country Stoves", monogram: "CS", categories: ["wood-stove", "pellet"], summary: "Wood and pellet heaters for practical, everyday home heating." },
  { slug: "kingsman", name: "Kingsman Fireplaces", monogram: "Ks", categories: ["gas", "outdoor"], summary: "Gas fireplaces, inserts, stoves and outdoor units in modern and traditional styles." },
  { slug: "modern-flames", name: "Modern Flames", monogram: "MF", categories: ["electric"], summary: "Built-in and linear electric fireplaces for media walls and modern interiors." },
  { slug: "hpc-fire", name: "HPC Fire Inspired", monogram: "HP", categories: ["outdoor", "logs-accessories"], summary: "Fire pit burners, pans, fire tables and outdoor fire feature components." },
  { slug: "american-fyre-designs", name: "American Fyre Designs", monogram: "AF", categories: ["outdoor"], summary: "Luxury GFRC outdoor fire pits, fire tables and outdoor fireplaces." },
  { slug: "hargrove", name: "Hargrove Gas Logs", monogram: "Hg", categories: ["logs-accessories", "gas"], summary: "Realistic hand-detailed gas log sets for existing fireplaces." },
  { slug: "grand-canyon-gas-logs", name: "Grand Canyon Gas Logs", monogram: "GC", categories: ["logs-accessories", "gas", "outdoor"], summary: "Handcrafted gas log sets and burners for indoor and outdoor fireplaces." },
  { slug: "design-specialties", name: "Design Specialties", monogram: "DS", categories: ["logs-accessories"], summary: "Custom fireplace doors, screens and finishing products." },
  { slug: "lexington-hearth", name: "Lexington Hearth", monogram: "Lx", categories: ["logs-accessories"], summary: "Hearth products and fireplace accessories." },
];

export const hhtBrands = brands.filter((b) => b.family);
export const brandsIn = (c: BrandCategory) => brands.filter((b) => b.categories.includes(c));

/**
 * Window and door makers customers ask for. Shown as "ask us about", not as brands
 * we carry or deal for. Change the wording on /windows-doors once supplier accounts
 * are confirmed and the showroom opens.
 */
export const windowBrands = ["Andersen", "Pella", "Milgard", "Marvin", "JELD-WEN", "Simonton", "Ply Gem", "Anlin"];
export const doorBrands = ["Andersen", "Pella", "Milgard", "Marvin", "JELD-WEN", "Therma-Tru", "Masonite", "ProVia"];
