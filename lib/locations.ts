export type Location = {
  slug: string;
  name: string;
  county: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  intro: string;
  notes: { title: string; body: string }[];
  popular: string[]; // service slugs
  nearby: string[];
};

export const locations: Location[] = [
  {
    slug: "prescott-az",
    name: "Prescott",
    county: "Yavapai County",
    seoTitle: "Chimney Sweep & Fireplace Repair in Prescott, AZ | Upper Edgee",
    seoDescription:
      "Chimney sweep, chimney inspection and fireplace repair in Prescott, AZ. Gas fireplace service, stove cleaning and gas inserts from a licensed local company. Call (928) 463-1826.",
    h1: "Chimney sweep & fireplace service in Prescott, AZ",
    intro:
      "Prescott sits at about 5,400 feet, with cold winter nights and a long burning season. From historic downtown homes with original masonry fireplaces to newer builds in the hills, Prescott chimneys work hard and need a yearly sweep and inspection.",
    notes: [
      { title: "Older masonry chimneys", body: "Many established Prescott homes have clay-tile flues and open fireplaces. We sweep and inspect them, and can convert them to gas with an insert and new liner." },
      { title: "Pine country creosote", body: "Burning ponderosa pine builds creosote fast. A yearly chimney sweep keeps it under control." },
      { title: "Wildfire-smart caps", body: "Chimney caps and spark arrestors checked and replaced to help keep embers in the chimney." },
    ],
    popular: ["chimney-sweep", "chimney-inspection", "gas-insert-installation", "fireplace-repair"],
    nearby: ["prescott-valley-az", "chino-valley-az", "dewey-humboldt-az"],
  },
  {
    slug: "prescott-valley-az",
    name: "Prescott Valley",
    county: "Yavapai County",
    seoTitle: "Chimney Sweep & Gas Fireplace Service in Prescott Valley, AZ | Upper Edgee",
    seoDescription:
      "Chimney sweeps, gas fireplace service and repair, and fireplace maintenance in Prescott Valley, AZ. Licensed, bonded and insured. Call or text (928) 463-1826.",
    h1: "Chimney sweep & gas fireplace service in Prescott Valley, AZ",
    intro:
      "Prescott Valley has thousands of homes with factory-built gas and wood fireplaces. Most of them haven't been cleaned or serviced in years. We sweep chimneys, tune up gas fireplaces and repair what's worn out, all over Prescott Valley.",
    notes: [
      { title: "Gas fireplace tune-ups", body: "Pilot, ignition and glass problems are the most common calls we get in Prescott Valley. An annual cleaning prevents most of them." },
      { title: "Factory-built fireplaces", body: "Metal chimneys and factory fireboxes need their own kind of care. We sweep, inspect and repair them to the manufacturer's specs." },
      { title: "Upgrades", body: "Ready for something new? Gas inserts and electric fireplaces are popular upgrades here." },
    ],
    popular: ["gas-fireplace-service", "chimney-sweep", "fireplace-maintenance", "electric-fireplaces"],
    nearby: ["prescott-az", "dewey-humboldt-az", "chino-valley-az"],
  },
  {
    slug: "chino-valley-az",
    name: "Chino Valley",
    county: "Yavapai County",
    seoTitle: "Chimney Sweep & Stove Service in Chino Valley, AZ | Upper Edgee",
    seoDescription:
      "Local chimney sweep in Chino Valley, AZ. Chimney cleaning, wood and pellet stove service, fireplace repair and gas fireplace service from Upper Edgee, based right here in Chino Valley.",
    h1: "Your hometown chimney sweep in Chino Valley, AZ",
    intro:
      "Chino Valley is home base. Ranch properties and rural homes here often heat with wood stoves, pellet stoves and propane fireplaces, and those work hard all winter. We sweep the chimneys, clean the stoves and keep them running.",
    notes: [
      { title: "Wood & pellet stoves", body: "When a stove is your main heat, it needs a yearly clean. We sweep the stove pipe and chimney and service the stove itself." },
      { title: "Propane fireplaces", body: "Many homes here run on propane. We service propane fireplaces, inserts and stoves." },
      { title: "Close by", body: "We're local, so we can usually get to Chino Valley, Paulden and Williamson Valley quickly." },
    ],
    popular: ["chimney-sweep", "wood-pellet-stove-service", "gas-fireplace-service", "fireplace-repair"],
    nearby: ["prescott-az", "prescott-valley-az", "dewey-humboldt-az"],
  },
  {
    slug: "dewey-humboldt-az",
    name: "Dewey-Humboldt",
    county: "Yavapai County",
    seoTitle: "Chimney Sweep & Fireplace Service in Dewey-Humboldt, AZ | Upper Edgee",
    seoDescription:
      "Chimney sweeping, chimney inspections, wood stove service and fireplace repair in Dewey-Humboldt and Mayer, AZ. Call or text (928) 463-1826.",
    h1: "Chimney sweep & fireplace service in Dewey-Humboldt, AZ",
    intro:
      "Dewey-Humboldt's larger lots and rural homes rely on wood stoves, wood fireplaces and propane. We keep those chimneys clean and those fireplaces running, from Dewey-Humboldt to Mayer and the Bradshaw foothills.",
    notes: [
      { title: "Wood heat", body: "Wood stoves and fireplaces are everywhere here. Annual chimney sweeps keep creosote and chimney fires in check." },
      { title: "Critters in the flue", body: "Rural chimneys attract birds and packrats. We clear nests and install caps to keep them out." },
      { title: "Propane service", body: "Propane fireplaces and stoves cleaned and serviced each year." },
    ],
    popular: ["chimney-sweep", "wood-pellet-stove-service", "chimney-inspection", "fireplace-repair"],
    nearby: ["prescott-valley-az", "prescott-az", "chino-valley-az"],
  },
  {
    slug: "flagstaff-az",
    name: "Flagstaff",
    county: "Coconino County",
    seoTitle: "Chimney Sweep & Fireplace Service in Flagstaff, AZ | Upper Edgee",
    seoDescription:
      "Chimney sweep, chimney inspection, wood stove and gas fireplace service in Flagstaff, AZ. Fireplace repair and gas inserts for high-country homes.",
    h1: "Chimney sweep & fireplace service in Flagstaff, AZ",
    intro:
      "At 7,000 feet, Flagstaff has one of the longest heating seasons in Arizona, and plenty of homes burn wood all winter. That means more creosote, more freeze–thaw wear on chimneys, and more reasons to get a sweep and inspection every year.",
    notes: [
      { title: "Heavy wood burning", body: "Long winters and pine firewood build creosote fast. Many Flagstaff homes need a sweep more than once a season." },
      { title: "Freeze–thaw damage", body: "Snow and ice crack chimney crowns and masonry. Our inspections catch it before water gets in." },
      { title: "High-altitude gas service", body: "Gas fireplaces and inserts serviced to the manufacturer's high-altitude settings." },
    ],
    popular: ["chimney-sweep", "chimney-inspection", "wood-pellet-stove-service", "gas-fireplace-service"],
    nearby: ["sedona-az"],
  },
  {
    slug: "sedona-az",
    name: "Sedona",
    county: "Coconino & Yavapai Counties",
    seoTitle: "Chimney Sweep & Gas Fireplace Service in Sedona, AZ | Upper Edgee",
    seoDescription:
      "Chimney sweeps, gas fireplace service and repair, chimney inspections and fireplace maintenance in Sedona, Village of Oak Creek and Cottonwood, AZ.",
    h1: "Chimney sweep & gas fireplace service in Sedona, AZ",
    intro:
      "From kiva fireplaces to modern linear gas fireplaces, Sedona homes have some of the most beautiful fireplaces in the state. We keep them clean, safe and working, including vacation homes and rentals that need to be ready for guests.",
    notes: [
      { title: "Kiva & masonry fireplaces", body: "Classic Southwest kiva fireplaces need sweeping and inspection like any other. We know them well." },
      { title: "Gas fireplace service", body: "Annual cleanings and repairs for gas fireplaces in homes, rentals and second homes." },
      { title: "Vacation rentals", body: "Fireplace checks scheduled between guests so the fire is ready when they arrive." },
    ],
    popular: ["gas-fireplace-service", "chimney-sweep", "fireplace-maintenance", "chimney-inspection"],
    nearby: ["flagstaff-az"],
  },
];

export const otherCommunities = [
  "Paulden", "Mayer", "Williamson Valley", "Village of Oak Creek", "Cottonwood", "Clarkdale", "Jerome", "Camp Verde", "Cornville",
  "Rimrock", "Lake Montezuma", "Munds Park", "Williams", "Ash Fork", "Seligman", "Winslow", "Payson", "Show Low", "Kingman", "Phoenix",
];

export const getLocation = (slug: string) => locations.find((l) => l.slug === slug);
