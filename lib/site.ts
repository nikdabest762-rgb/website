/**
 * Central business configuration for Upper Edgee (upperedgee.com).
 * Change contact details, hours and licence info here and the whole site updates.
 */
export const site = {
  name: "Upper Edgee",
  shortName: "Upper Edgee",
  legalName: "Upper Edgee Property Services",
  url: "https://upperedgee.com",
  tagline: "Chimney sweeps & fireplace service in Arizona",
  slogan: "Warmth and light, done right.",
  description:
    "Upper Edgee is a licensed Arizona chimney sweep and fireplace service company based in Chino Valley. Chimney sweeping, chimney inspections, fireplace and gas fireplace repair, stove service, gas inserts, sun tunnels, windows and doors across Prescott, Prescott Valley, Flagstaff, Sedona and all of Arizona.",

  phone: { display: "(928) 463-1826", tel: "+19284631826" } as null | { display: string; tel: string },
  /** Public contact email. */
  email: "upperedge1@yahoo.com" as null | string,
  /** Service-area business: city only, no street address shown. */
  address: { city: "Chino Valley", region: "AZ" } as null | {
    street?: string;
    city: string;
    region: string;
    postalCode?: string;
  },
  hours: "Call or text 7 days a week, 6 AM – 6 PM" as null | string,
  openingHours: { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "06:00", closes: "18:00" },
  rocLicense: "AZ ROC 348790 · Licensed, bonded & insured" as null | string,
  reviews: {
    rating: "5.0",
    count: 20,
    /** Google reviews panel, and the "write a review" form. */
    url: "https://www.google.com/search?q=Upper+Edgee+AZ#lrd=0x2403dd4517574503:0xae0b4e1da97020d5,1,,,,",
    writeUrl: "https://www.google.com/search?q=Upper+Edgee+AZ#lrd=0x2403dd4517574503:0xae0b4e1da97020d5,3,,,,",
  },
  sister: { name: "Cactus Flame Fireplace Co.", url: "https://cactusflameaz.com" },
  social: {
    facebook: null as null | string,
    instagram: null as null | string,
    google: null as null | string,
  },

  serviceRegion: "Arizona",
  mascot: { name: "Gilly", fullName: "Gilly the Kid" },
} as const;

export const placeholders = {
  phone: "Phone number — to be provided",
  email: "Email address — to be provided",
  address: "Address — to be provided",
  hours: "Business hours — to be provided",
  roc: "AZ ROC license # — to be provided",
};

export type NavItem = { label: string; href: string; description?: string };

/** Chimney & fireplace service pages (the main menu). */
export const serviceNav: NavItem[] = [
  { label: "Chimney Sweep", href: "/chimney-sweep", description: "Chimney cleaning & creosote removal" },
  { label: "Chimney Inspection", href: "/chimney-inspection", description: "Annual, real-estate & camera inspections" },
  { label: "Fireplace Repair", href: "/fireplace-repair", description: "Wood fireplaces, dampers, doors & draft" },
  { label: "Gas Fireplace Service", href: "/gas-fireplace-service", description: "Pilot, ignition & annual tune-ups" },
  { label: "Wood & Pellet Stove Service", href: "/wood-pellet-stove-service", description: "Cleaning, gaskets & repairs" },
  { label: "Fireplace Maintenance", href: "/fireplace-maintenance", description: "Yearly cleaning & safety check" },
];

/** Main categories, in the owner's order: the Installs menu and the big entries in the phone menu. Each opens one full page. */
export const installNav: NavItem[] = [
  { label: "Fireplaces", href: "/gas-fireplace-installation", description: "Gas fireplaces & inserts" },
  { label: "Wood Burning Stoves", href: "/wood-fireplace-installation", description: "Stoves, inserts & wood fireplaces" },
  { label: "Cooktop Stoves", href: "/wood-cookstoves", description: "Cook, bake bread & heat with wood" },
  { label: "Pellet Stoves", href: "/pellet-stove-installation", description: "Steady, automatic heat" },
  { label: "Electric Fireplaces", href: "/electric-fireplaces", description: "No chimney or gas line" },
  { label: "Saunas", href: "/saunas", description: "Barrel, cabin & custom" },
  { label: "Sun Tunnels", href: "/sun-tunnels", description: "Daylight for dark rooms" },
  { label: "Outdoor Fireplaces & Fire Pits", href: "/outdoor-fireplaces-firepits", description: "Patios & courtyards" },
  { label: "Windows & Doors", href: "/windows-doors", description: "Replacements & installs" },
];

/** Every install page, for the footer (keeps all pages linked for visitors and Google). */
export const installPages: NavItem[] = [
  { label: "Fireplace Installation", href: "/fireplace-installation", description: "New & replacement fireplaces" },
  { label: "Gas Fireplaces", href: "/gas-fireplace-installation", description: "Linear, traditional & see-through" },
  { label: "Wood Fireplaces", href: "/wood-fireplace-installation", description: "Real wood fire, high efficiency" },
  { label: "Fireplace Inserts", href: "/fireplace-insert-installation", description: "Gas, wood & pellet inserts" },
  { label: "Gas Inserts", href: "/gas-insert-installation", description: "Turn a wood fireplace into gas heat" },
  { label: "Wood Burning Stoves", href: "/wood-stove-installation", description: "EPA-certified freestanding stoves" },
  { label: "Wood Cookstoves", href: "/wood-cookstoves", description: "Cook, bake bread & heat with wood" },
  { label: "Pellet Stoves", href: "/pellet-stove-installation", description: "Thermostatic, automated heat" },
  { label: "Electric Fireplaces", href: "/electric-fireplaces", description: "No chimney, vent or gas line" },
  { label: "Outdoor Fireplaces & Fire Pits", href: "/outdoor-fireplaces-firepits", description: "Patios, courtyards & fire features" },
  { label: "Sun Tunnels", href: "/sun-tunnels", description: "VELUX daylight for dark rooms" },
  { label: "Windows & Doors", href: "/windows-doors", description: "Replacement windows & door installs" },
  { label: "Stove & Grill Showcase", href: "/showcase", description: "Unique stoves, grills & saunas" },
];

export const absoluteUrl = (path = "/") => new URL(path, site.url).toString();
