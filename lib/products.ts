/**
 * Brands and popular models on the main category pages (gas, wood, electric, pellet, outdoor).
 * Each model is [name, short note, photo file name in public/products/ without ".webp"].
 *
 * WORDING: the pages say "ask us about". No dealer status, prices or sales rankings are claimed.
 * Makers don't publish sales figures, so these are "popular models", picked from the makers' and
 * big dealers' line-ups (checked 2026-12-30). Change them to what Upper Edgee actually sells most.
 *
 * PHOTOS are the makers' own product photos and belong to them. nik asked for real product photos
 * on 2026-12-30. Get each maker's or distributor's OK before these pages go live.
 */
export type Model = [name: string, note: string, photo: string];
export type ProductBrand = { name: string; tag: string; body: string; models: Model[] };
export type ProductLine = { title: string; brands: ProductBrand[]; more: { label: string; href: string }[] };

export const productLines: Record<string, ProductLine> = {
  "gas-fireplace-installation": {
    title: "Gas fireplaces and inserts",
    more: [
      { label: "Gas inserts", href: "/gas-insert-installation" },
      { label: "All fireplace inserts", href: "/fireplace-insert-installation" },
      { label: "Gas fireplace service", href: "/gas-fireplace-service" },
    ],
    brands: [
      { name: "Heat & Glo", tag: "Traditional and modern", body: "A big name in gas fireplaces, from classic log fires to long, modern ribbons of flame.", models: [
        ["6K Series", "Traditional log fire, a Heat & Glo best-seller", "heat-glo-6k"],
        ["SlimLine", "About 16 inches deep, for tighter walls", "heat-glo-slimline"],
        ["Mezzo", "Long, modern linear flame", "heat-glo-mezzo"],
      ] },
      { name: "Majestic", tag: "Classic log fires", body: "Straightforward gas fireplaces and inserts with a traditional look.", models: [
        ["Meridian 36", "Log fire, up to 30,000 BTU", "majestic-meridian"],
        ["Quartz 36", "Traditional, up to 25,000 BTU", "majestic-quartz"],
        ["Amber", "Gas insert for an existing fireplace", "majestic-amber"],
      ] },
      { name: "Napoleon", tag: "Traditional to linear", body: "Canadian-made fireplaces with lots of panel, log and glass choices.", models: [
        ["Ascent 36", "Traditional, fits smaller rooms", "napoleon-ascent"],
        ["Vector 50", "Wide linear flame behind glass", "napoleon-vector"],
        ["Luxuria 62", "Extra-wide statement fireplace", "napoleon-luxuria"],
      ] },
      { name: "Superior", tag: "Fireplaces and inserts", body: "Direct vent fireplaces in traditional and linear shapes, plus an insert for older fireplaces.", models: [
        ["DRT3500", "Traditional with a wide view of the fire", "superior-drt3500"],
        ["DRL3500", "Linear, with driftwood or glass", "superior-drl3500"],
        ["DRI2000", "Gas insert with a built-in blower", "superior-dri2027"],
      ] },
      { name: "Heatilator", tag: "Simple and dependable", body: "Clean, no-fuss gas fireplaces from the same family as Heat & Glo.", models: [
        ["Novus", "Traditional, in several sizes", "heatilator-novus"],
        ["Novus nXt", "A step up in logs and flame", "heatilator-novus-nxt"],
      ] },
    ],
  },
  "wood-fireplace-installation": {
    title: "Wood stoves, inserts and fireplaces",
    more: [
      { label: "Wood burning stoves", href: "/wood-stove-installation" },
      { label: "Wood cookstoves", href: "/wood-cookstoves" },
      { label: "Fireplace inserts", href: "/fireplace-insert-installation" },
      { label: "Chimney sweep", href: "/chimney-sweep" },
    ],
    brands: [
      { name: "Vermont Castings", tag: "Cast-iron classics", body: "The traditional cast-iron stove look, with double doors and a big view of the fire.", models: [
        ["Encore", "Top-loading, heats up to 2,200 sq ft", "vc-encore"],
        ["Defiant", "The big one, for larger homes", "vc-defiant"],
        ["Dauntless", "Griddle top for cooking", "vc-dauntless"],
      ] },
      { name: "Quadra-Fire", tag: "Everyday heaters", body: "Hard-working stoves with automatic air control, so they're easy to light and run.", models: [
        ["Discovery III", "Built-in wood storage below", "quadra-discovery"],
        ["4300 Millennium", "Simple steel stove on a pedestal", "quadra-millennium"],
        ["5700 Step Top", "Large stove with a cooktop step", "quadra-5700"],
      ] },
      { name: "HearthStone", tag: "Soapstone heat", body: "Vermont-based maker known for soapstone, which soaks up heat and gives it back slowly.", models: [
        ["Heritage", "Soapstone and cast iron, about 2,000 sq ft", "hearthstone-heritage"],
        ["Mansfield", "Larger, about 2,500 sq ft", "hearthstone-mansfield"],
        ["Green Mountain 60", "Cast iron, about 2,000 sq ft", "hearthstone-gm60"],
      ] },
      { name: "Drolet", tag: "Good value", body: "Plain, solid steel stoves and inserts that are easier on the budget.", models: [
        ["HT-3000", "Heats up to 2,700 sq ft", "drolet-ht3000"],
        ["Deco II", "Modern shape, up to 1,800 sq ft", "drolet-deco-ii"],
        ["Escape 1800-I", "Insert for an existing fireplace", "drolet-escape-1800-insert"],
      ] },
      { name: "Heat & Glo", tag: "Built-in fireplaces", body: "Real wood fireplaces that are framed into the wall, no masonry needed.", models: [
        ["Northstar", "Heating fireplace, up to 10 hours a load", "heat-glo-northstar"],
        ["Royal Hearth", "Open fire, 36 or 42 inches", "heat-glo-royal-hearth"],
        ["Exclaim", "Open fire, up to 50 inches wide", "heat-glo-exclaim"],
      ] },
    ],
  },
  "electric-fireplaces": {
    title: "Electric fireplaces",
    more: [
      { label: "Fireplace inserts", href: "/fireplace-insert-installation" },
      { label: "All fireplace installs", href: "/fireplace-installation" },
    ],
    brands: [
      { name: "Dimplex", tag: "Realistic flames", body: "One of the best-known electric fireplace makers, with log-style and linear models.", models: [
        ["Revillusion", "Looks like a real brick firebox", "dimplex-revillusion"],
        ["IgniteXL Bold", "Large linear fireplace", "dimplex-ignitexl-bold"],
        ["Ignite Evolve", "Linear, for a modern wall", "dimplex-ignite-evolve"],
      ] },
      { name: "SimpliFire", tag: "Media walls and inserts", body: "The electric line from the Heat & Glo family, made for simple installs.", models: [
        ["Allusion Platinum", "Linear, 50, 60 or 72 inches", "simplifire-allusion-platinum"],
        ["Inception 36", "Traditional firebox look", "simplifire-inception"],
        ["Electric Insert", "Fits an old fireplace, 25 to 35 inches", "simplifire-insert"],
      ] },
      { name: "Modern Flames", tag: "Sleek and wide", body: "Lifelike flames in slim, multi-sided and traditional styles.", models: [
        ["Orion Slim", "Slim linear, 52 to 100 inches wide", "modern-flames-orion-slim"],
        ["Orion Multi", "Glass on one, two or three sides", "modern-flames-orion-multi"],
        ["Orion Traditional", "Classic fireplace shape", "modern-flames-orion-traditional"],
      ] },
      { name: "Napoleon", tag: "Wall-mount and built-in", body: "From easy wall-mounts to built-ins with a log-fire look.", models: [
        ["Entice", "Slim frame, hangs on the wall", "napoleon-entice"],
        ["Astound", "Built-in linear", "napoleon-astound"],
        ["Elevation", "Traditional built-in with logs", "napoleon-elevation-electric"],
      ] },
      { name: "Amantii", tag: "Design-led", body: "Clean-lined fireplaces, including three-sided glass.", models: [
        ["Panorama Deep", "Built-in linear", "amantii-panorama"],
        ["Symmetry", "Linear, with crackling-fire sound", "amantii-symmetry"],
        ["Tru View Slim", "Glass on three sides", "amantii-tru-view"],
      ] },
    ],
  },
  "pellet-stove-installation": {
    title: "Pellet stoves",
    more: [
      { label: "Pellet stove service", href: "/wood-pellet-stove-service" },
      { label: "Fireplace inserts", href: "/fireplace-insert-installation" },
    ],
    brands: [
      { name: "Harman", tag: "Premium heat", body: "Known for steady, sensor-controlled heat.", models: [
        ["P43", "Compact and proven", "harman-p43"],
        ["Absolute43", "Cast iron look, smart controls", "harman-absolute43"],
        ["Allure50", "Tall, modern shape", "harman-allure50"],
      ] },
      { name: "Quadra-Fire", tag: "Easy to live with", body: "Dependable pellet stoves that are simple to clean.", models: [
        ["Trekker", "80 lb hopper", "quadra-trekker"],
        ["Classic Bay 1200", "Bay window view of the fire", "quadra-classic-bay"],
        ["Santa Fe", "Smaller, for tighter rooms", "quadra-santa-fe"],
      ] },
      { name: "ComfortBilt", tag: "Lots of heat for the money", body: "Big hoppers and simple controls at a friendlier price.", models: [
        ["HP22N", "Up to 2,800 sq ft, 80 lb hopper", "comfortbilt-hp22n"],
        ["HP50S", "Up to 2,200 sq ft, slimmer", "comfortbilt-hp50s"],
        ["HP61", "Up to 3,000 sq ft", "comfortbilt-hp61"],
      ] },
      { name: "PelPro", tag: "Big hoppers", body: "No-frills stoves that run a long time between fills.", models: [
        ["PP130", "Up to 2,500 sq ft, 130 lb hopper", "pelpro-pp130"],
        ["PP70", "Up to 2,000 sq ft, 70 lb hopper", "pelpro-pp70"],
        ["TSC90", "Cast iron, up to 2,200 sq ft", "pelpro-tsc90"],
      ] },
      { name: "Drolet", tag: "Good value", body: "The same practical approach as Drolet's wood stoves.", models: [
        ["Eco-55", "Up to 2,000 sq ft, 60 lb hopper", "drolet-eco-55"],
        ["Eco-55 ST", "Same heat, 80 lb hopper", "drolet-eco-55-st"],
      ] },
    ],
  },
  "outdoor-fireplaces-firepits": {
    title: "Fire pits, fire tables and outdoor fireplaces",
    more: [{ label: "Gas fireplaces", href: "/gas-fireplace-installation" }],
    brands: [
      { name: "The Outdoor GreatRoom Company", tag: "Fire tables", body: "Gas fire tables with room for plates and drinks around the flame.", models: [
        ["Monte Carlo", "Long and low, black glass top", "ogc-monte-carlo"],
        ["Brooks", "Rectangular, wood-look finish", "ogc-brooks"],
        ["Stonefire", "Round table", "ogc-stonefire"],
      ] },
      { name: "American Fyre Designs", tag: "Cast concrete", body: "Sculpted fire tables, hand-finished in California.", models: [
        ["Cosmo", "Rectangular fire table", "afd-cosmo"],
        ["Contempo", "Low and round", "afd-contempo-round"],
        ["Voro", "Square, textured base", "afd-voro"],
      ] },
      { name: "HPC Fire", tag: "Hammered copper bowls", body: "Fire bowls that look great beside a pool or on a patio wall.", models: [
        ["Sedona", "Square copper bowl", "hpc-sedona-std"],
        ["Tempe", "Round copper bowl", "hpc-tempe"],
        ["Mesa", "Round copper bowl", "hpc-mesa"],
      ] },
      { name: "The Outdoor Plus", tag: "Statement pieces", body: "Concrete and copper fire pits, some with water.", models: [
        ["Sedona Fire Pit", "48-inch concrete with a wide ledge", "top-sedona"],
        ["Maya Fire & Water Bowl", "Copper, with a spill of water", "top-maya"],
        ["Remi Fire Bowl", "31-inch hammered copper", "top-remi"],
      ] },
      { name: "Napoleon", tag: "Outdoor fireplaces", body: "Stainless steel fireplaces and torches made to live outside.", models: [
        ["GSS42", "Stainless gas fireplace, no vent needed", "napoleon-gss42"],
        ["GSST8 Torch", "Wall torch for patios", "napoleon-gsst8"],
      ] },
    ],
  },
};
