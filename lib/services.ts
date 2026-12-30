import type { VisualVariant } from "@/components/visuals/FireplaceVisual";

export type Faq = { q: string; a: string };

export type Service = {
  slug: string;
  navLabel: string;
  eyebrow: string;
  h1: string;
  seoTitle: string;
  seoDescription: string;
  intro: string;
  visual: VisualVariant;
  serviceType: string;
  highlights: { title: string; body: string }[];
  story: { title: string; paragraphs: string[] };
  options: { title: string; intro?: string; items: { name: string; body: string }[] };
  arizona: { title: string; points: { title: string; body: string }[] };
  process?: { title: string; body: string }[];
  faqs: Faq[];
  related: string[];
  brandCategory?: string;
  formVariant?: "estimate" | "builder" | "service";
  ctaTitle: string;
};

/** Service visit steps (chimney sweeps, inspections, repairs). */
export const defaultProcess = [
  { title: "Call, text or book online", body: "Tell us what you've got and what's going on. We're available 7 days a week, 6 AM to 6 PM." },
  { title: "We show up ready", body: "On time, with drop cloths, a HEPA vacuum and the brushes and tools your system needs." },
  { title: "Clean, inspect & explain", body: "We do the work, check the system from firebox to cap, and show you what we found — photos included when it helps." },
  { title: "Honest quote, no surprises", body: "If anything needs repair, you get a clear price before we touch it. No pressure, no upsell." },
  { title: "Left clean & on schedule", body: "Your home is left the way we found it, and we'll remind you when the next sweep is due. Every 5th cleaning is on us." },
];

/** Steps for install jobs (fireplaces, inserts, sun tunnels, windows). */
export const installProcess = [
  { title: "Free estimate", body: "We look at the space, the venting or framing and your goals, then give you an honest, itemized price." },
  { title: "Pick the right product", body: "We help you choose what fits the house and the way you live, not whatever's on the shelf." },
  { title: "Permits & prep", body: "Where a permit or inspection is required, we plan for it before install day." },
  { title: "Install day", body: "Installed to the manufacturer's instructions, with your home protected and cleaned up every day." },
  { title: "Walkthrough", body: "We test everything, show you how it works, and stay a phone call away." },
];

export const services: Service[] = [
  /* ------------------------------------------------------------------ CHIMNEY SWEEP */
  {
    slug: "chimney-sweep",
    navLabel: "Chimney Sweep",
    eyebrow: "Chimney sweep · Chimney cleaning",
    h1: "Chimney sweeps who leave the soot in the chimney, not your living room.",
    seoTitle: "Chimney Sweep in Prescott, Chino Valley & Northern AZ | Upper Edgee",
    seoDescription:
      "Licensed chimney sweep serving Prescott, Prescott Valley, Chino Valley, Flagstaff, Sedona and all of Arizona. Chimney cleaning, creosote removal and a safety check with every sweep. Call (928) 463-1826.",
    intro:
      "A clean chimney drafts better, burns safer and keeps smoke out of the house. Our chimney sweeps brush the flue top to bottom, remove creosote and debris, and check the whole system while we're there — with a HEPA vacuum and drop cloths so your home stays clean.",
    visual: "chimney",
    serviceType: "Chimney sweeping",
    formVariant: "service",
    highlights: [
      { title: "Creosote removal", body: "Rotary and hand brushing for masonry flues, stainless liners and factory-built chimneys." },
      { title: "Mess-free", body: "Drop cloths, sealed firebox and a HEPA vacuum. No soot on the carpet." },
      { title: "Safety check included", body: "Damper, smoke chamber, liner, cap and crown looked at on every sweep." },
      { title: "Every 5th cleaning free", body: "Our thank-you for keeping your chimney on a yearly schedule." },
    ],
    story: {
      title: "Why your chimney needs sweeping",
      paragraphs: [
        "Every wood fire leaves behind creosote, a tar-like by-product of smoke that sticks to the inside of the flue. It's highly flammable, and as it builds up it narrows the chimney, weakens the draft and can send smoke back into the room.",
        "The fire-safety standard NFPA 211 calls for chimneys, fireplaces and vents to be inspected every year and cleaned as needed. For most Arizona homes that burn wood through the winter, that means a sweep every year — more often if you burn a lot or burn pine.",
        "A sweep isn't only about creosote. Birds, packrats and wind-blown debris end up in high-desert chimneys all the time. Clearing them out is the difference between a fire that pulls clean and one that fills the house with smoke.",
      ],
    },
    options: {
      title: "Signs you're due for a sweep",
      items: [
        { name: "Smoke in the room", body: "Smoke drifts into the house when the fire is going, or the fire is hard to start and keep lit." },
        { name: "Campfire smell", body: "A strong smoky smell from the fireplace, especially on hot or humid days or when the AC is on." },
        { name: "Black, flaky soot", body: "Soot or a shiny, tar-like glaze on the damper, smoke shelf or firebox walls." },
        { name: "Debris or nesting", body: "Twigs, leaves, nesting material or animal sounds coming from the chimney." },
        { name: "It's been a year", body: "NFPA 211 recommends a chimney inspection every year, and cleaning whenever it's needed." },
      ],
    },
    arizona: {
      title: "Sweeping chimneys in Arizona high country",
      points: [
        { title: "Pine burns dirty", body: "Ponderosa and other softwoods common around Prescott and Flagstaff leave more creosote than seasoned hardwood, so flues need sweeping more often." },
        { title: "Wildfire country", body: "A clean flue and a working spark arrestor cap help keep embers in the chimney during fire season." },
        { title: "Critters & debris", body: "Birds, packrats and monsoon winds pack chimneys with debris over the summer. We clear it before you light the first fire." },
      ],
    },
    faqs: [
      { q: "How often should I get my chimney swept?", a: "NFPA 211 recommends an inspection every year and a cleaning whenever it's needed. If you burn wood regularly through the winter, plan on a yearly sweep. Heavy use or burning pine can mean more often." },
      { q: "How long does a chimney sweep take?", a: "Most standard sweeps take about an hour to an hour and a half, including the safety check. Heavily glazed creosote or a blocked flue can take longer." },
      { q: "Will it be messy?", a: "No. We cover the hearth and floor with drop cloths, seal off the fireplace opening and run a HEPA vacuum the whole time so soot stays out of your house." },
      { q: "Do you sweep wood stove and pellet stove chimneys?", a: "Yes. We clean the chimney or vent pipe for wood stoves, inserts and pellet stoves, along with the appliance itself. See our stove service page for details." },
      { q: "Do you offer any deals on chimney cleaning?", a: "Yes. Every 5th cleaning is free as our thank-you for keeping your chimney on schedule." },
      { q: "What areas do you serve?", a: "We're based in Chino Valley and sweep chimneys across Prescott, Prescott Valley, Dewey-Humboldt, Paulden, the Verde Valley, Sedona, Flagstaff and the rest of Arizona." },
    ],
    related: ["chimney-inspection", "fireplace-repair", "wood-pellet-stove-service", "fireplace-maintenance"],
    ctaTitle: "Book a chimney sweep",
  },

  /* ------------------------------------------------------------------ CHIMNEY INSPECTION */
  {
    slug: "chimney-inspection",
    navLabel: "Chimney Inspection",
    eyebrow: "Chimney inspection · Fireplace inspection",
    h1: "Chimney inspections that tell you exactly where you stand.",
    seoTitle: "Chimney Inspection in Prescott & Northern Arizona | Upper Edgee",
    seoDescription:
      "Chimney and fireplace inspections in Prescott, Prescott Valley, Chino Valley, Flagstaff and Sedona. Annual safety inspections, home-sale inspections and checks after a chimney fire. Call (928) 463-1826.",
    intro:
      "Buying a house, lighting a fireplace for the first time in years, or just doing the yearly check? We inspect the firebox, damper, smoke chamber, flue, liner, crown and cap, then walk you through what we found in plain English.",
    visual: "chimney",
    serviceType: "Chimney inspection",
    formVariant: "service",
    highlights: [
      { title: "Annual safety inspection", body: "The yearly check NFPA 211 recommends for every chimney and fireplace." },
      { title: "Home buyers & sellers", body: "Find out what you're getting before closing, not after the first fire." },
      { title: "After a chimney fire", body: "Loud roaring, puffy creosote or cracked tiles? Stop using it and call us." },
      { title: "Photos & plain answers", body: "We show you what we see and tell you what matters, without the scare tactics." },
    ],
    story: {
      title: "What a chimney inspection covers",
      paragraphs: [
        "Most chimney problems hide where you can't see them: cracked flue tiles, gaps in a liner, a rusted damper, a crown that lets water in, or a cap that's gone missing. A proper inspection looks at the whole system, from the firebox up to the top of the chimney.",
        "NFPA 211 describes three levels of inspection. A Level 1 inspection is the routine annual check of the readily accessible parts of the chimney. A Level 2 inspection goes further and is called for when a home is sold, after a chimney fire or other damage, or when you change the appliance or fuel. Level 3 is reserved for when there's a serious hidden problem that needs to be opened up. We'll tell you which one your situation calls for.",
      ],
    },
    options: {
      title: "When to book an inspection",
      items: [
        { name: "Every year", body: "Before the burning season, ideally in late summer or early fall." },
        { name: "Buying or selling a home", body: "A chimney is one of the most expensive surprises in a house. Get it checked before closing." },
        { name: "Switching fuel or appliance", body: "Adding a gas insert, a wood stove or a new liner? The flue needs to be checked first." },
        { name: "After a chimney fire or storm", body: "Lightning, high winds, earthquakes or a chimney fire can crack tiles and crowns you can't see from the ground." },
        { name: "Fireplace sat unused for years", body: "Nests, debris and deterioration add up. Check it before you light it." },
      ],
    },
    arizona: {
      title: "What we see in Arizona chimneys",
      points: [
        { title: "Freeze–thaw damage", body: "Above 5,000 feet, water that gets into masonry freezes and expands. Cracked crowns and spalling brick are common in Prescott and Flagstaff." },
        { title: "Missing caps", body: "Monsoon winds blow caps off, and an open flue invites rain, birds and packrats." },
        { title: "Older masonry fireplaces", body: "Many established homes have unlined or damaged clay-tile flues that need attention before they're safe to burn in." },
      ],
    },
    faqs: [
      { q: "How much does a chimney inspection cost?", a: "It depends on the type of inspection and the chimney. Call or text us at (928) 463-1826 and we'll give you an honest price up front. An inspection is included with every chimney sweep." },
      { q: "Is a home inspector's report enough?", a: "Most general home inspectors only look at what's visible from the firebox and the roof. A chimney inspection looks closer at the flue, liner, smoke chamber and connections." },
      { q: "Do I need a Level 2 inspection when buying a house?", a: "NFPA 211 calls for a Level 2 inspection when a property is sold or transferred. We'll explain what's involved and what we can check for your specific chimney." },
      { q: "What happens if you find a problem?", a: "We show you what we found, explain whether it's urgent, and give you a clear quote for the fix. There's never any pressure to book the repair with us." },
    ],
    related: ["chimney-sweep", "fireplace-repair", "gas-insert-installation", "fireplace-maintenance"],
    ctaTitle: "Book a chimney inspection",
  },

  /* ------------------------------------------------------------------ FIREPLACE REPAIR */
  {
    slug: "fireplace-repair",
    navLabel: "Fireplace Repair",
    eyebrow: "Fireplace repair · Fireplace service",
    h1: "Fireplace repair that fixes the problem, not just the symptom.",
    seoTitle: "Fireplace Repair in Prescott, Chino Valley & Northern AZ | Upper Edgee",
    seoDescription:
      "Fireplace repair and service in Prescott, Prescott Valley, Chino Valley, Flagstaff, Sedona and across Arizona. Smoky fireplaces, dampers, doors, firebrick, draft problems and more. Licensed AZ ROC 348790.",
    intro:
      "Smoke in the room, a damper that won't close, cracked firebrick, a fire that won't draw — we track down the cause and fix it right. Wood-burning fireplaces, gas fireplaces, inserts and stoves, all serviced by a licensed, bonded and insured Arizona contractor.",
    visual: "stone",
    serviceType: "Fireplace repair",
    formVariant: "service",
    highlights: [
      { title: "Smoky fireplace fixes", body: "Draft, damper and flue problems diagnosed and solved." },
      { title: "Dampers & doors", body: "Stuck, rusted or missing dampers and fireplace doors repaired or replaced." },
      { title: "Firebox repairs", body: "Cracked firebrick, refractory panels and gaps that let heat reach the framing." },
      { title: "Honest quote first", body: "You approve the price before we start. No surprises on the bill." },
    ],
    story: {
      title: "Most fireplace problems have a simple cause",
      paragraphs: [
        "A fireplace that smokes, smells or won't burn well almost always comes down to draft: the chimney's ability to pull smoke up and out. Creosote, a blocked cap, a damper that's partly closed, or a house that's too airtight can all stop that pull.",
        "We start with the whole system and work out what's actually wrong before we recommend anything. Sometimes it's a sweep. Sometimes it's a new damper or cap. Either way, you get a straight answer and a clear price.",
      ],
    },
    options: {
      title: "Fireplace repairs we handle",
      items: [
        { name: "Smoky or hard-to-start fires", body: "Draft testing, sweeping, cap and damper fixes to get smoke going up, not out." },
        { name: "Dampers", body: "Repair or replacement of stuck, warped or rusted throat dampers, plus top-sealing dampers." },
        { name: "Firebrick & refractory panels", body: "Replacing cracked or crumbling firebrick and factory-built firebox panels." },
        { name: "Glass doors & screens", body: "Fireplace door repairs, gaskets and replacement doors and screens." },
        { name: "Chimney caps", body: "Missing or damaged caps and spark arrestors replaced to keep rain, critters and embers in check." },
        { name: "Gas fireplaces & inserts", body: "Pilot, ignition and burner problems. See gas fireplace service for details." },
      ],
    },
    arizona: {
      title: "Before the first cold night",
      points: [
        { title: "Book before the rush", body: "Fall is busy. Scheduling fireplace repair in late summer means you're ready when the temperature drops." },
        { title: "Desert dust & critters", body: "Months of sitting idle let dust, spiders and nesting material into fireplaces and chimneys." },
        { title: "Carbon monoxide safety", body: "Every home with a fuel-burning fireplace should have working CO alarms. We'll remind you to test them." },
      ],
    },
    process: [
      { title: "Tell us what's happening", body: "Describe the problem and send a photo if you can. Make and model help for gas units and inserts." },
      { title: "Diagnose", body: "We inspect and test to find the real cause instead of guessing at parts." },
      { title: "Quote & repair", body: "You approve the repair before we start. Common parts are often on hand; others are ordered." },
      { title: "Test & explain", body: "We test it, show you what was done, and tell you how to keep it running well." },
    ],
    faqs: [
      { q: "Why does my fireplace smoke into the room?", a: "The most common causes are a dirty or blocked flue, a damper that isn't fully open, a missing or clogged cap, wet wood, or not enough air in a tight house. We'll find which one it is." },
      { q: "Do you repair fireplaces you didn't install?", a: "Yes. We repair and service most wood and gas fireplaces, inserts and stoves no matter who installed them." },
      { q: "Should I repair or replace my fireplace?", a: "If the firebox and chimney are sound, a repair is usually the better value. If the unit is worn out or unsafe, we'll explain the replacement options, including a gas insert, with honest pricing for both." },
      { q: "Are you licensed?", a: "Yes. Upper Edgee is licensed, bonded and insured, Arizona ROC 348790." },
    ],
    related: ["gas-fireplace-service", "chimney-sweep", "chimney-inspection", "gas-insert-installation"],
    ctaTitle: "Request fireplace repair",
  },

  /* ------------------------------------------------------------------ GAS FIREPLACE SERVICE */
  {
    slug: "gas-fireplace-service",
    navLabel: "Gas Fireplace Service",
    eyebrow: "Gas fireplace service & repair",
    h1: "Gas fireplace service and repair that gets the flame back.",
    seoTitle: "Gas Fireplace Service & Repair | Prescott & Northern AZ | Upper Edgee",
    seoDescription:
      "Gas fireplace repair, gas insert service and annual gas fireplace cleaning in Prescott, Prescott Valley, Chino Valley, Flagstaff and Sedona. Pilot lights, ignition, remotes, fans and sooty glass.",
    intro:
      "Pilot won't stay lit? Clicks but won't light? Glass going cloudy or black? We clean, diagnose and repair gas fireplaces, gas inserts and gas stoves, natural gas or propane, so they light every time and burn clean.",
    visual: "linear",
    serviceType: "Gas fireplace service and repair",
    formVariant: "service",
    brandCategory: "gas",
    highlights: [
      { title: "Annual cleaning & tune-up", body: "Burner, pilot, logs, glass and venting cleaned and checked." },
      { title: "Pilot & ignition repair", body: "Thermocouples, thermopiles, igniters, valves and modules." },
      { title: "Remotes, switches & fans", body: "Wall switches, remotes, receivers and blower fans diagnosed and fixed." },
      { title: "Natural gas or propane", body: "Set up and serviced to the manufacturer's specs for your fuel and elevation." },
    ],
    story: {
      title: "A yearly service keeps gas fireplaces reliable",
      paragraphs: [
        "Gas fireplaces are simple to use, but they're still combustion appliances. Over a summer of sitting idle, dust, spider webs and pet hair collect around the pilot and burner. Logs shift, glass films over and batteries die.",
        "Most manufacturers recommend an annual service by a qualified technician. We clean the burner and pilot, reset the logs or media, clean the glass, check the venting and test the ignition and controls so it fires up the first cold night you need it.",
      ],
    },
    options: {
      title: "Common gas fireplace problems we fix",
      items: [
        { name: "Pilot won't light or stay lit", body: "Usually a dirty pilot assembly, a weak thermocouple or thermopile, or a gas supply issue." },
        { name: "Clicks but won't ignite", body: "Igniter, spark gap, batteries, module or valve problems." },
        { name: "Sooty or cloudy glass", body: "Glass cleaned, and log placement and air mixture corrected so it doesn't come back." },
        { name: "Remote or switch not working", body: "Receivers, batteries, wall switches and wiring checked and repaired." },
        { name: "Noisy or dead blower fan", body: "Fans cleaned, tested and replaced." },
        { name: "Gas smell", body: "Leave the house and call your gas company or 911 from outside first. Then call us for the repair." },
      ],
    },
    arizona: {
      title: "Gas fireplaces in Northern Arizona",
      points: [
        { title: "High-altitude setup", body: "From Sedona to Flagstaff, gas appliances need to be set up to the manufacturer's high-altitude instructions to light reliably and burn clean." },
        { title: "Propane homes", body: "Many homes around Chino Valley, Paulden and Dewey-Humboldt run on propane. We service both fuels." },
        { title: "Monsoon dust", body: "Summer dust and debris find their way into vents and burners. A fall cleaning clears them out." },
      ],
    },
    process: [
      { title: "Tell us the symptoms", body: "What's it doing, and what's the make and model? A photo of the rating plate behind the lower grille helps." },
      { title: "Clean & diagnose", body: "We clean the burner and pilot and test each part of the ignition system." },
      { title: "Quote & repair", body: "You approve the repair first. Common parts are often on hand." },
      { title: "Test & walkthrough", body: "Lit, tested and explained, with tips to keep it running all winter." },
    ],
    faqs: [
      { q: "How often should a gas fireplace be serviced?", a: "Most manufacturers recommend an annual inspection and service by a qualified technician, ideally before the heating season." },
      { q: "Why does my gas fireplace pilot keep going out?", a: "The most common causes are a dirty pilot, a worn thermocouple or thermopile, a draft problem or low gas pressure. If you ever smell gas, leave the house and call your gas utility or 911 from outside." },
      { q: "Do you service gas inserts and gas logs too?", a: "Yes. We service gas fireplaces, gas inserts, gas stoves and vented gas log sets." },
      { q: "Do you work on all brands?", a: "We service most major brands, including Heat & Glo, Heatilator, Majestic, Monessen and Quadra-Fire. Share the make and model when you book so we can bring the right parts." },
    ],
    related: ["fireplace-maintenance", "fireplace-repair", "gas-insert-installation", "fireplace-installation"],
    ctaTitle: "Book gas fireplace service",
  },

  /* ------------------------------------------------------------------ STOVE SERVICE */
  {
    slug: "wood-pellet-stove-service",
    navLabel: "Wood & Pellet Stove Service",
    eyebrow: "Wood stove & pellet stove service",
    h1: "Wood and pellet stove service that keeps the heat coming.",
    seoTitle: "Wood & Pellet Stove Cleaning and Repair | Northern AZ | Upper Edgee",
    seoDescription:
      "Wood stove and pellet stove cleaning, service and repair in Prescott, Chino Valley, Prescott Valley, Flagstaff and Sedona. Stove pipe and chimney cleaning, gaskets, glass, igniters and fans.",
    intro:
      "If a stove is how you heat your home, it needs to work every day of winter. We clean and service wood stoves, wood inserts, pellet stoves and pellet inserts, including the vent pipe or chimney, so they burn hot, clean and safe.",
    visual: "stove",
    serviceType: "Wood and pellet stove service",
    formVariant: "service",
    brandCategory: "pellet",
    highlights: [
      { title: "Stove & chimney cleaning", body: "Firebox, baffles, heat exchangers and the whole flue or vent pipe." },
      { title: "Pellet stove repair", body: "Igniters, augers, combustion and convection fans, sensors and boards." },
      { title: "Gaskets & glass", body: "Door and glass gaskets replaced so the stove seals and burns properly." },
      { title: "Heating season ready", body: "Book before fall and you're ready for the first cold snap." },
    ],
    story: {
      title: "Stoves work hard. Give them a yearly check.",
      paragraphs: [
        "A wood stove burning every night all winter builds creosote in the stove pipe and chimney faster than an occasional fireplace. Pellet stoves build up fly ash in the burn pot, heat exchanger and vent, and an annual deep clean keeps them from shutting down mid-winter.",
        "We clean the appliance and its vent together, replace worn gaskets, check the baffles, firebrick and glass, and test the moving parts on pellet stoves. You get a stove that lights easier, runs hotter and uses less fuel.",
      ],
    },
    options: {
      title: "Stove services",
      items: [
        { name: "Wood stove cleaning", body: "Stove pipe and chimney swept, baffles and firebox cleaned, gaskets and firebrick checked." },
        { name: "Pellet stove deep clean", body: "Burn pot, heat exchanger, ash traps, fans and vent pipe cleaned." },
        { name: "Pellet stove repair", body: "Igniters, auger motors, fans, vacuum switches and control boards diagnosed and replaced." },
        { name: "Door & glass gaskets", body: "Fresh gaskets so the stove seals and the air controls work like they should." },
        { name: "Stove installation & replacement", body: "Old stove past its prime? We install new wood and pellet stoves with proper hearth protection and venting." },
      ],
    },
    arizona: {
      title: "Heating with a stove in Arizona",
      points: [
        { title: "Rural heat", body: "Around Chino Valley, Paulden and Williamson Valley, a wood or pellet stove is often the main heat source. Keep it clean so it's ready every night." },
        { title: "Burn seasoned wood", body: "Pine and green wood mean more creosote. Dry, seasoned hardwood burns hotter and cleaner." },
        { title: "Fire-safe venting", body: "Spark arrestors and clean stove pipes matter in pine country and during dry, windy months." },
      ],
    },
    faqs: [
      { q: "How often should a pellet stove be cleaned?", a: "You should empty ash and brush the burn pot regularly yourself, and have the stove and vent professionally deep cleaned at least once a year, more often if you burn a lot of pellets." },
      { q: "How often should a wood stove chimney be swept?", a: "At least once a year for most homes that heat with wood. Heavy burning, pine or wet wood can mean twice a season." },
      { q: "My pellet stove keeps shutting down. Why?", a: "Usually a dirty burn pot or vent, a blocked heat exchanger, a failing vacuum switch or igniter, or poor-quality pellets. A deep clean fixes many of these." },
      { q: "Do you install new stoves too?", a: "Yes. We install wood and pellet stoves, including hearth pads, stove pipe and chimney or vent systems." },
    ],
    related: ["chimney-sweep", "chimney-inspection", "fireplace-repair", "fireplace-maintenance"],
    ctaTitle: "Book stove service",
  },

  /* ------------------------------------------------------------------ MAINTENANCE */
  {
    slug: "fireplace-maintenance",
    navLabel: "Fireplace Maintenance",
    eyebrow: "Fireplace cleaning & maintenance",
    h1: "Yearly fireplace maintenance, so the first fire is easy.",
    seoTitle: "Fireplace Cleaning & Maintenance | Prescott & Northern AZ | Upper Edgee",
    seoDescription:
      "Annual fireplace cleaning and maintenance in Prescott, Prescott Valley, Chino Valley, Flagstaff, Sedona and across Arizona. Wood, gas and pellet fireplaces cleaned, checked and ready for winter. Every 5th cleaning free.",
    intro:
      "One visit a year keeps your fireplace safe, clean and ready. We clean the firebox or burner, sweep the chimney or vent, check the damper, cap, gaskets and controls, and tell you if anything needs attention, before the first cold night.",
    visual: "pellet",
    serviceType: "Fireplace maintenance",
    formVariant: "service",
    highlights: [
      { title: "One yearly visit", body: "Cleaning and a full safety check in a single appointment." },
      { title: "Wood, gas or pellet", body: "Fireplaces, inserts and stoves of every fuel type." },
      { title: "We remind you", body: "We'll reach out when your next cleaning is due, so it's never forgotten." },
      { title: "Every 5th cleaning free", body: "Stay on schedule with us and your fifth cleaning is on the house." },
    ],
    story: {
      title: "What's included in a maintenance visit",
      paragraphs: [
        "For wood-burning fireplaces, that means a chimney sweep, firebox cleaning and a check of the damper, smoke chamber, firebrick, cap and crown. For gas fireplaces and inserts, it means cleaning the burner, pilot, logs and glass and testing the ignition, controls and venting. For pellet stoves, it's a full deep clean of the stove and vent.",
        "Either way, you get a clean, working fireplace and a straight answer about its condition. If something needs repair, we'll show you and give you a price. You decide what happens next.",
      ],
    },
    options: {
      title: "Maintenance by fuel type",
      items: [
        { name: "Wood fireplaces", body: "Chimney sweep, firebox and smoke chamber cleaned, damper, firebrick, cap and crown checked." },
        { name: "Gas fireplaces & inserts", body: "Burner, pilot, logs and glass cleaned; ignition, remote, fan and venting tested." },
        { name: "Wood stoves & inserts", body: "Flue or liner swept, baffles and firebox cleaned, gaskets and glass checked." },
        { name: "Pellet stoves", body: "Burn pot, heat exchanger, fans and vent pipe deep cleaned and tested." },
      ],
    },
    arizona: {
      title: "The best time to book in Arizona",
      points: [
        { title: "Late summer is ideal", body: "August and September openings are easy to get. By the first freeze, everyone's calling." },
        { title: "After monsoon season", body: "Monsoon winds and rain push debris into chimneys and vents. A fall cleaning clears it out." },
        { title: "Before you sell", body: "A clean, documented fireplace is one less question on a buyer's inspection report." },
      ],
    },
    faqs: [
      { q: "How does 'every 5th cleaning free' work?", a: "Keep your fireplace or chimney on a cleaning schedule with us and your fifth cleaning is free. It's our way of saying thanks for sticking with us." },
      { q: "Is a maintenance visit the same as a chimney sweep?", a: "For wood-burning fireplaces, a chimney sweep is the main part of it. Maintenance also covers the firebox, damper and other parts, and for gas units it means a cleaning and tune-up rather than a sweep." },
      { q: "When should I schedule fireplace maintenance?", a: "Late summer or early fall is best, before the busy season and before you need the fireplace." },
    ],
    related: ["chimney-sweep", "gas-fireplace-service", "wood-pellet-stove-service", "chimney-inspection"],
    ctaTitle: "Schedule fireplace maintenance",
  },

  /* ------------------------------------------------------------------ FIREPLACE INSTALLATION */
  {
    slug: "fireplace-installation",
    navLabel: "Fireplace Installation",
    eyebrow: "Fireplace installation & replacement",
    h1: "New and replacement fireplaces, installed right.",
    seoTitle: "Fireplace Installation & Replacement in Northern Arizona | Upper Edgee",
    seoDescription:
      "Gas fireplace, wood and pellet stove and fireplace replacement installation in Prescott, Prescott Valley, Chino Valley, Flagstaff and Sedona. Licensed AZ ROC 348790. Free estimates.",
    intro:
      "Ready for a new focal point, or is the old fireplace past its prime? We install gas fireplaces, wood and pellet stoves, inserts and electric fireplaces, and replace worn-out units with something that looks better and heats better.",
    visual: "linear",
    serviceType: "Fireplace installation",
    formVariant: "estimate",
    brandCategory: "gas",
    highlights: [
      { title: "Gas fireplaces", body: "Direct-vent linear and traditional fireplaces, natural gas or propane." },
      { title: "Fireplace replacement", body: "Swap a tired or unsafe unit for a new, efficient one." },
      { title: "Wood & pellet stoves", body: "Freestanding stoves with proper hearth protection and venting." },
      { title: "Done to the manual", body: "Clearances, venting and gas connections to the manufacturer's listing." },
    ],
    story: {
      title: "Installation is what makes a fireplace work",
      paragraphs: [
        "Two identical fireplaces can perform very differently depending on how they're installed. Venting, gas line sizing, clearances and the way the surround is built decide how a fireplace looks, how much heat it delivers and how long it lasts.",
        "Because we also sweep, inspect and repair fireplaces every day, we know what goes wrong when corners get cut. We install every unit the way we'd want to find it on a service call years later.",
      ],
    },
    options: {
      title: "What we install",
      items: [
        { name: "Gas fireplaces", body: "Fire at the push of a button. Best for a new focal point or replacing an old fireplace." },
        { name: "Gas inserts", body: "Turn an existing wood-burning fireplace into easy, clean gas heat." },
        { name: "Electric fireplaces", body: "No chimney, vent or gas line. The simplest install." },
        { name: "Wood & pellet stoves", body: "Serious heat: a classic wood fire, or pellets fed automatically from a hopper." },
        { name: "Fireplace replacement", body: "Old factory-built fireplaces removed and replaced with a new listed system." },
      ],
    },
    arizona: {
      title: "Installing fireplaces in Arizona",
      points: [
        { title: "Elevation matters", body: "Gas appliances are set up to the manufacturer's high-altitude requirements so they burn clean from the Verde Valley to Flagstaff." },
        { title: "Natural gas or propane", body: "We confirm fuel type and supply before anything is ordered." },
        { title: "Permits", body: "Where a permit or inspection is required, we plan the install around it." },
      ],
    },
    process: installProcess,
    faqs: [
      { q: "How long does a fireplace installation take?", a: "Most straightforward installs take one to three days once the unit is on site. Jobs with new framing, gas line work or custom finishes take longer, and we'll give you a realistic schedule up front." },
      { q: "Which brands do you install?", a: "We install the Hearth & Home Technologies family, including Heat & Glo, Heatilator, Majestic, Quadra-Fire, Harman and Vermont Castings, plus SimpliFire, Monessen and Stellar." },
      { q: "Can you add a fireplace where there isn't one?", a: "Usually, yes. Direct-vent gas fireplaces can go in many walls that never had a fireplace, and electric fireplaces need no venting at all." },
      { q: "Do you offer free estimates?", a: "Yes. Call or text (928) 463-1826 or send the form and we'll get back to you with an honest price." },
    ],
    related: ["gas-insert-installation", "electric-fireplaces", "wood-pellet-stove-service", "chimney-inspection"],
    ctaTitle: "Get a fireplace installation estimate",
  },

  /* ------------------------------------------------------------------ INSTALLS FROM CACTUS FLAME */
  {
    slug: "gas-fireplace-installation",
    navLabel: "Gas Fireplaces",
    eyebrow: "Gas & propane fireplaces",
    h1: "Gas fireplace installation, from the gas line to the first flame.",
    seoTitle: "Gas Fireplace Installation in Prescott & Arizona | Upper Edgee",
    seoDescription:
      "Gas and propane fireplace installation across Prescott, Prescott Valley, Chino Valley, Flagstaff, Sedona and Arizona. Linear and traditional direct-vent fireplaces by a licensed AZ ROC 348790 contractor.",
    intro:
      "Push a button and the fire's on. We install direct-vent gas and propane fireplaces, from long modern linear units to classic log sets, and because we service fireplaces every day, we install them the way they should be serviced for years.",
    visual: "linear",
    formVariant: "estimate",
    serviceType: "Gas fireplace installation",
    brandCategory: "gas",
    highlights: [
      { title: "Direct-vent systems", body: "Sealed combustion draws outside air and exhausts outside — efficient, clean and safe for tight modern homes." },
      { title: "Natural gas or propane", body: "We confirm fuel type, line size and supply capacity, and coordinate any gas line work required." },
      { title: "Smart controls", body: "Remote, wall switch, thermostatic and app-controlled options, plus fans for better heat distribution." },
      { title: "Clean, modern finishes", body: "Framing designed for stone, tile, plaster or steel surrounds and TVs above, where the model allows." },
    ],
    story: {
      title: "The right gas fireplace for the room",
      paragraphs: [
        "Gas fireplaces aren't one product. A 60-inch linear unit in a great room, a compact traditional fireplace in a bedroom and a see-through model between a kitchen and living room all have different heat outputs, venting options and framing requirements.",
        "We start with how you want the room to feel and how much heat you actually need, then narrow the choices to models that fit your wall, your venting route and your budget. Every installation follows the manufacturer's listing for clearances, venting and gas connection.",
      ],
    },
    options: {
      title: "Gas fireplace styles",
      items: [
        { name: "Linear", body: "Long, low flame presentations with clean glass and media options — ideal for modern great rooms and media walls." },
        { name: "Traditional", body: "Classic log sets and proportions with a warm, familiar look for any architectural style." },
        { name: "See-through & multi-sided", body: "Two-sided, three-sided and peninsula units that divide spaces without blocking light." },
        { name: "Gas inserts", body: "Convert an existing wood-burning masonry fireplace into an efficient gas heater." },
        { name: "Gas stoves", body: "Freestanding gas stoves for cabins, additions and rooms without a fireplace." },
        { name: "Vent-free options", body: "Where permitted and appropriate, vent-free models offer flexible placement — we'll explain the trade-offs." },
      ],
    },
    arizona: {
      title: "Gas installation considerations in Northern Arizona",
      points: [
        { title: "High-altitude setup", body: "Gas appliances are configured per the manufacturer's instructions for elevation, so they ignite reliably and burn cleanly from Sedona to Flagstaff." },
        { title: "Propane homes", body: "Rural properties in Chino Valley, Dewey-Humboldt and beyond often run on propane. We verify tank and regulator capacity for the added load." },
        { title: "Venting routes", body: "Horizontal and vertical direct-vent terminations are planned around windows, doors, eaves and decks to meet listed clearances." },
      ],
    },
    process: installProcess,
    faqs: [
      { q: "Do I need an existing chimney for a gas fireplace?", a: "No. Most direct-vent gas fireplaces vent horizontally through an exterior wall or vertically through the roof with their own listed venting system." },
      { q: "Can I mount a TV above a gas fireplace?", a: "Many modern models are designed for it, with heat-management options and specified mantel and TV clearances. We'll help you choose a model whose manual allows the layout you want." },
      { q: "Will a gas fireplace actually heat the room?", a: "Heat output varies widely by model. If heat matters to you, tell us — we'll recommend units with appropriate output, efficiency and fan options rather than a purely decorative flame." },
      { q: "Can you convert my wood fireplace to gas?", a: "Yes, usually with a gas insert or a gas log set, depending on whether you want efficient heat or ambiance. See our fireplace insert page for details." },
    ],
    related: ["fireplace-insert-installation", "outdoor-fireplaces-firepits", "electric-fireplaces", "fireplace-repair"],
    ctaTitle: "Get a gas fireplace estimate",
  },
  {
    slug: "wood-fireplace-installation",
    navLabel: "Wood Fireplaces",
    eyebrow: "Wood-burning fireplaces",
    h1: "Wood-burning fireplaces that heat the room, not the sky.",
    seoTitle: "Wood Fireplace Installation in Arizona | Upper Edgee",
    seoDescription:
      "Wood-burning fireplace installation in Prescott, Chino Valley, Flagstaff, Sedona and across Arizona. High-efficiency zero-clearance fireplaces and complete chimney systems, swept and serviced by the same team.",
    intro:
      "Nothing beats the crackle and radiant heat of real wood. Modern wood fireplaces burn far cleaner and hotter than old open fireplaces, and we install the fireplace and chimney as one system, then keep it swept.",
    visual: "stone",
    formVariant: "estimate",
    serviceType: "Wood fireplace installation",
    brandCategory: "wood-fireplace",
    highlights: [
      { title: "High-efficiency fireboxes", body: "Modern wood fireplaces are designed to heat, not just to be looked at." },
      { title: "Clean-burning designs", body: "EPA-qualified models burn more completely, using less wood and producing less smoke." },
      { title: "Complete chimney systems", body: "Listed Class A chimney, chase and termination designed as one system." },
      { title: "Hearth & surround planning", body: "Proper hearth extensions and non-combustible surrounds built to the installation manual." },
    ],
    story: {
      title: "Wood fireplaces have changed",
      paragraphs: [
        "A traditional open masonry fireplace sends most of its heat up the chimney. Modern zero-clearance and high-efficiency wood fireplaces use insulated fireboxes, air-wash glass and controlled combustion air to put that heat into the room instead.",
        "Because a wood fireplace is a complete system, the chimney matters as much as the firebox. We design the flue height, chase and termination together so the fireplace drafts properly and meets the manufacturer's requirements.",
      ],
    },
    options: {
      title: "Wood fireplace options",
      items: [
        { name: "Zero-clearance wood fireplaces", body: "Factory-built fireplaces that can be framed into a wall with listed clearances — the most flexible way to add a real wood fire." },
        { name: "High-efficiency heating fireplaces", body: "Fireplaces engineered and tested to heat significant space, often with fan or ducting options." },
        { name: "Masonry & modular systems", body: "Modular masonry fireplace and chimney kits for a site-built look with engineered components." },
        { name: "Designer wood fireplaces", body: "Sculptural suspended and freestanding fireplaces for statement spaces." },
      ],
    },
    arizona: {
      title: "Wood-burning in Northern Arizona",
      points: [
        { title: "Local burn rules", body: "Some jurisdictions and HOAs regulate wood-burning appliances. We help you check what applies to your address before you commit." },
        { title: "Wildfire-aware terminations", body: "Spark arrestors and chimney caps are specified and maintained — important in pine country." },
        { title: "Snow & wind", body: "Chimney height and bracing are planned with roof pitch, snow and prevailing winds in mind, especially at higher elevations." },
      ],
    },
    process: installProcess,
    faqs: [
      { q: "Is a wood fireplace efficient enough to heat my home?", a: "A modern high-efficiency wood fireplace can be a serious heat source. Output depends on the model, the layout of your home and your firewood. We'll talk through realistic expectations during the estimate." },
      { q: "What kind of chimney does a wood fireplace need?", a: "Factory-built wood fireplaces use the specific listed chimney system the manufacturer requires, usually an insulated Class A chimney. Mixing components isn't allowed." },
      { q: "Can I put a wood fireplace in a home that doesn't have one?", a: "Often, yes — with a zero-clearance fireplace and a new chimney system, either through the roof or in an exterior chase." },
      { q: "How often should a wood fireplace be swept?", a: "Have it inspected at least annually and cleaned as needed based on how much you burn. Our service team can help." },
    ],
    related: ["wood-stove-installation", "fireplace-insert-installation", "outdoor-fireplaces-firepits", "fireplace-repair"],
    ctaTitle: "Plan your wood fireplace",
  },
  {
    slug: "pellet-stove-installation",
    navLabel: "Pellet Stoves",
    eyebrow: "Pellet stoves & inserts",
    h1: "Pellet stoves: set the thermostat and forget the woodpile.",
    seoTitle: "Pellet Stove Installation in Arizona | Upper Edgee",
    seoDescription:
      "Pellet stove and pellet insert installation in Prescott, Prescott Valley, Chino Valley, Flagstaff and Sedona. Thermostatic, automatic heat with venting done right.",
    intro:
      "Pour pellets in the hopper and the stove feeds itself, holding the room at the temperature you set. We install pellet stoves and inserts with the right venting, and service them every year so they don't quit mid-winter.",
    visual: "pellet",
    formVariant: "estimate",
    serviceType: "Pellet stove installation",
    brandCategory: "pellet",
    highlights: [
      { title: "Thermostatic control", body: "Set a temperature and let the stove adjust its burn rate automatically." },
      { title: "Long burn times", body: "Large hoppers can run for many hours between fills depending on the model and setting." },
      { title: "Flexible venting", body: "Pellet vent pipe can often run horizontally through a wall — no tall chimney required." },
      { title: "Freestanding or insert", body: "Choose a freestanding stove or convert an existing fireplace with a pellet insert." },
    ],
    story: {
      title: "Why homeowners choose pellet",
      paragraphs: [
        "Pellet stoves burn compressed wood pellets fed by an auger into a burn pot. A combustion fan and controller manage the fire, so heat output stays steady and the burn stays clean.",
        "Because they use electricity for the fans and auger, a good installation considers power supply and what happens in an outage. We also plan for outside combustion air, vent termination clearances and hearth protection so the stove is safe and quiet to live with.",
      ],
    },
    options: {
      title: "Pellet options",
      items: [
        { name: "Freestanding pellet stoves", body: "Place them in a living area, cabin or addition with a short vent run." },
        { name: "Pellet fireplace inserts", body: "Turn a drafty open fireplace into an efficient, thermostatic heater." },
        { name: "Multi-fuel & large-hopper models", body: "Options for longer burn times and bigger heating loads." },
      ],
    },
    arizona: {
      title: "Pellet heat in the high desert",
      points: [
        { title: "Steady overnight heat", body: "Thermostatic control keeps rooms comfortable through cold high-desert nights." },
        { title: "Power planning", body: "Pellet stoves need electricity. We'll discuss outlet location and backup options for rural properties." },
        { title: "Altitude & venting", body: "Vent configuration follows the manufacturer's guidance for your installation, including any elevation-related adjustments." },
      ],
    },
    process: installProcess,
    faqs: [
      { q: "Do pellet stoves need a chimney?", a: "Not usually. Most use a listed pellet vent pipe that can terminate horizontally through a wall or vertically through the roof, following the manufacturer's clearance rules." },
      { q: "Will a pellet stove work in a power outage?", a: "Pellet stoves need electricity for the auger and fans. Some models support battery backup systems — ask us about options for your home." },
      { q: "How much maintenance does a pellet stove need?", a: "Expect regular ash removal and burn-pot cleaning during the season, plus an annual professional cleaning and inspection." },
      { q: "Can a pellet insert go in my existing fireplace?", a: "Usually, if the firebox is the right size. The insert is vented with a liner up the existing chimney." },
    ],
    related: ["wood-stove-installation", "fireplace-insert-installation", "outdoor-fireplaces-firepits", "fireplace-repair"],
    ctaTitle: "Get a pellet stove estimate",
  },
  {
    slug: "wood-stove-installation",
    navLabel: "Wood Burning Stoves",
    eyebrow: "Wood burning stoves",
    h1: "Wood stove installation for serious Arizona heat.",
    seoTitle: "Wood Stove Installation in Prescott, Chino Valley & AZ | Upper Edgee",
    seoDescription:
      "EPA-certified wood burning stove installation with hearth pads and chimney or stove pipe in Prescott, Chino Valley, Paulden, Flagstaff and across Arizona.",
    intro:
      "For a lot of high-country homes, a wood stove is the heat. We install EPA-certified stoves with proper hearth protection and a chimney that drafts, and we're the same people who will sweep it every year.",
    visual: "stove",
    formVariant: "estimate",
    serviceType: "Wood stove installation",
    brandCategory: "wood-stove",
    highlights: [
      { title: "EPA-certified stoves", body: "Current-generation stoves burn cleaner and more efficiently than older models." },
      { title: "Complete chimney systems", body: "Connector pipe, Class A chimney, roof flashing, storm collar and cap — one listed system." },
      { title: "Hearth protection", body: "Non-combustible floor protection sized to the stove's ember and thermal requirements." },
      { title: "Clearance planning", body: "Rear and side clearances planned for the room, with listed heat shields where appropriate." },
    ],
    story: {
      title: "A stove is a system",
      paragraphs: [
        "Stove pipe, chimney height, the number of elbows and the size of the room all change how a wood stove drafts and how much heat it delivers. Getting those right is what separates a stove you love from one that smokes when you open the door.",
        "We help you pick a stove sized for the space, then design the chimney and hearth around it — following the manufacturer's manual and the requirements that apply where you live.",
      ],
    },
    options: {
      title: "Wood stove options",
      items: [
        { name: "Steel stoves", body: "Fast to heat and clean-lined — a great fit for modern and rustic interiors alike." },
        { name: "Cast-iron stoves", body: "Classic styling and enamel finishes with long-lasting radiant warmth." },
        { name: "Wood stove inserts", body: "Wood heat in an existing masonry fireplace, vented with a stainless liner." },
        { name: "Cabin & compact stoves", body: "Small-footprint models for casitas, studios, cabins and workshops." },
      ],
    },
    arizona: {
      title: "Wood stoves in Northern Arizona",
      points: [
        { title: "Cabins & ranch homes", body: "From Flagstaff cabins to Chino Valley ranch properties, wood stoves remain a favourite way to heat." },
        { title: "Spark arrestors", body: "Chimney caps with spark arrestors are specified for the termination — a must in pine country." },
        { title: "Burn rules", body: "We'll help you understand any wood-burning rules your jurisdiction or HOA applies." },
      ],
    },
    process: installProcess,
    faqs: [
      { q: "Can a wood stove be installed in a mobile or manufactured home?", a: "Only stoves specifically listed for manufactured-home installation can be used, with additional requirements like outside combustion air. Tell us about your home and we'll advise." },
      { q: "Can I reuse my existing chimney for a new stove?", a: "Sometimes. The existing chimney must be inspected and is often relined to suit the new stove. We'll evaluate it during the estimate." },
      { q: "How big a stove do I need?", a: "Bigger isn't better — an oversized stove gets run too low, which is dirty and inefficient. We size stoves to the area you want to heat and how your home is laid out." },
      { q: "What's the difference between a wood stove and a wood insert?", a: "A stove is freestanding; an insert is designed to slide into an existing masonry fireplace and be vented with a liner." },
    ],
    related: ["wood-fireplace-installation", "pellet-stove-installation", "fireplace-insert-installation", "fireplace-repair"],
    ctaTitle: "Plan your wood stove installation",
  },
  {
    slug: "wood-cookstoves",
    navLabel: "Wood Cookstoves",
    eyebrow: "Wood cooktop stoves",
    h1: "Wood cookstoves: heat the house, bake the bread.",
    seoTitle: "Wood Cookstove Installation in Prescott & Northern AZ | Upper Edgee",
    seoDescription:
      "Wood burning cookstoves with a cooktop and baking oven, installed with flue pipe in Prescott, Chino Valley, Flagstaff and across Arizona. Compare five brands.",
    intro:
      "One fire does it all: a hot cooktop for the skillet, a real oven for bread, and steady wood heat for the room. We help you pick the stove, then install it with the right flue pipe and hearth protection.",
    visual: "stove",
    formVariant: "estimate",
    serviceType: "Wood cookstove installation",
    highlights: [
      { title: "A full cooktop", body: "Simmer, fry and boil right on top. Slide the pan toward the fire for more heat, away for less." },
      { title: "A real baking oven", body: "Bread, pizza, roasts and pies, baked by the same fire that heats the room." },
      { title: "Heat for the house", body: "It warms the kitchen and nearby rooms like a wood stove does." },
      { title: "Vented with flue pipe", body: "Stove pipe inside, then a listed chimney system up and out through the roof." },
    ],
    story: {
      title: "The stove the whole house gathers around",
      paragraphs: [
        "A wood cookstove sends the fire's heat under the cooktop and around the oven before it goes up the pipe. You load wood on one side, set the air, and the oven comes up to temperature while the room warms up.",
        "They're heavy, and they need clearance, floor protection and a chimney that drafts well. We check all of that before you buy, so the stove you fall for is one that works in your kitchen.",
      ],
    },
    options: {
      title: "Cookstove styles",
      items: [
        { name: "Fire beside the oven", body: "The classic kitchen range layout, with the widest cooktop." },
        { name: "Fire above the oven", body: "A narrow, stacked stove that fits smaller kitchens and cabins." },
        { name: "Enamel finishes", body: "Colors that make the stove the centerpiece of the kitchen. Choices depend on the brand." },
        { name: "Soapstone sides", body: "Stone soaks up heat and gives it back slowly after the fire dies down." },
      ],
    },
    arizona: {
      title: "Cooking with wood in the high country",
      points: [
        { title: "Ready for power outages", body: "A wood cookstove without a blower doesn't need electricity, so you can still cook and stay warm." },
        { title: "Best in the cold months", body: "Using the oven heats the room too. Many homes keep a regular range for summer." },
        { title: "Spark arrestors", body: "Chimney caps with spark arrestors are specified for the termination, a must in pine country." },
      ],
    },
    process: installProcess,
    faqs: [
      { q: "Can you really bake bread in a wood cookstove?", a: "Yes. These stoves have an enclosed oven heated by the fire. It takes some practice to hold a steady temperature, and an oven thermometer makes it much easier." },
      { q: "Does a wood cookstove need a chimney?", a: "Yes. It connects to stove pipe and a listed chimney system. We can check whether an existing chimney will work or whether you need a new one." },
      { q: "Will a cookstove heat my whole house?", a: "It depends on the stove, the size of the home and how the rooms connect. Many heat the kitchen and living area well. Tell us about your layout and we'll help you size it." },
      { q: "Are wood cookstoves EPA certified?", a: "Some are. Federal rules treat true cookstoves as their own category, so many are sold as EPA exempt instead. If your area or HOA has wood burning rules, we'll help you check before you buy." },
    ],
    related: ["wood-stove-installation", "pellet-stove-installation", "wood-pellet-stove-service", "chimney-sweep"],
    ctaTitle: "Plan your wood cookstove",
  },
  {
    slug: "fireplace-insert-installation",
    navLabel: "Fireplace Inserts",
    eyebrow: "Fireplace inserts",
    h1: "Fireplace inserts: gas, wood or pellet, in the fireplace you already have.",
    seoTitle: "Fireplace Insert Installation (Gas, Wood & Pellet) | Upper Edgee AZ",
    seoDescription:
      "Gas, wood and pellet fireplace insert installation with a new chimney liner in Prescott, Prescott Valley, Chino Valley, Flagstaff and Sedona. Turn a drafty masonry fireplace into real heat.",
    intro:
      "An old masonry fireplace sends most of its heat up the chimney. An insert seals into the opening, gets a new liner up the flue, and turns it into a real heater. We sweep and inspect the chimney first, every time.",
    visual: "insert",
    formVariant: "estimate",
    serviceType: "Fireplace insert installation",
    brandCategory: "gas",
    highlights: [
      { title: "Gas, wood or pellet", body: "Choose the fuel that fits your lifestyle — all three can go into most existing fireplaces." },
      { title: "Full-length liners", body: "Inserts are vented through a correctly sized liner from the insert to the top of the chimney." },
      { title: "Clean surrounds", body: "Trim and surround panels sized to cover the opening for a finished, built-in look." },
      { title: "Inspection first", body: "We evaluate the existing firebox and chimney before recommending an insert." },
    ],
    story: {
      title: "The upgrade with the biggest payoff",
      paragraphs: [
        "If you have a masonry fireplace that rarely gets used because it's smoky, cold or messy, an insert is usually the most cost-effective upgrade in fireplace work.",
        "We measure the firebox carefully — width, height, depth and the shape of the back wall — and check the chimney's condition. Then we recommend inserts that actually fit, along with the liner and surround needed to finish the job properly.",
      ],
    },
    options: {
      title: "Insert types",
      items: [
        { name: "Gas inserts", body: "Instant flame and heat at the touch of a button, with traditional or modern fronts." },
        { name: "Wood inserts", body: "Real wood fire with dramatically better efficiency than an open hearth." },
        { name: "Pellet inserts", body: "Thermostatic, automated heat inside your existing fireplace." },
        { name: "Electric inserts", body: "A simple, no-venting refresh for a fireplace you no longer want to burn in." },
      ],
    },
    arizona: {
      title: "Inserts in Northern Arizona homes",
      points: [
        { title: "Older masonry fireplaces", body: "Many older homes in Prescott and Flagstaff have open fireplaces that are prime candidates for an insert." },
        { title: "Gas availability", body: "Natural gas or propane — we'll confirm supply and coordinate a gas line to the fireplace if needed." },
        { title: "Chimney condition", body: "Freeze-thaw cycles can damage masonry chimneys. We inspect crowns and flues before installing." },
      ],
    },
    process: installProcess,
    faqs: [
      { q: "Will an insert fit my fireplace?", a: "Most standard masonry fireplaces can take an insert, but sizes vary. We measure the firebox and recommend models that fit." },
      { q: "Do inserts need a chimney liner?", a: "Yes. Inserts are vented with a liner sized and listed for the appliance, running the full height of the chimney." },
      { q: "Can I install an insert in a prefabricated (factory-built) fireplace?", a: "Only if both the insert and the existing fireplace's listings allow it. Many factory-built fireplaces are better replaced. We'll explain the options." },
      { q: "How long does an insert installation take?", a: "Many insert installations are completed in a single day once the unit and liner are on site." },
    ],
    related: ["gas-fireplace-installation", "wood-stove-installation", "pellet-stove-installation", "fireplace-repair"],
    ctaTitle: "Upgrade your existing fireplace",
  },
  {
    slug: "outdoor-fireplaces-firepits",
    navLabel: "Outdoor Fireplaces & Firepits",
    eyebrow: "Outdoor fireplaces & firepits",
    h1: "Outdoor fireplaces and fire pits for Arizona nights.",
    seoTitle: "Outdoor Fireplace & Fire Pit Installation in Arizona | Upper Edgee",
    seoDescription:
      "Outdoor gas fireplaces, fire pits and fire tables installed in Prescott, Sedona, Chino Valley, Flagstaff and across Arizona. Gas lines, burners and wind-smart placement.",
    intro:
      "Big skies and cool desert nights are made for a fire outside. We install outdoor gas fireplaces, fire pits and fire tables, run the gas, and place them so the wind and the view work with you.",
    visual: "outdoor",
    formVariant: "estimate",
    serviceType: "Outdoor fireplace and fire pit installation",
    brandCategory: "outdoor",
    highlights: [
      { title: "Gas fire pits & tables", body: "Clean, instant flame with no smoke in your guests' eyes." },
      { title: "Outdoor fireplaces", body: "Gas and wood-burning outdoor fireplaces for patios and courtyards." },
      { title: "Custom burner systems", body: "Burners and pans for masonry fire pits built by your landscape contractor." },
      { title: "Wind & weather planning", body: "Placement, wind guards and drainage planned for real outdoor conditions." },
    ],
    story: {
      title: "Designed around the view",
      paragraphs: [
        "Outdoor fire is as much about layout as hardware. Seating distance, prevailing wind, overhead clearances, gas line routing and drainage all matter — and so does where the sun sets.",
        "We install pre-engineered outdoor fireplaces, fire tables and fire pits, and supply and connect burner systems for custom masonry features built by your hardscape team.",
      ],
    },
    options: {
      title: "Outdoor fire options",
      items: [
        { name: "Outdoor gas fireplaces", body: "Vented and vent-free outdoor-rated fireplaces for covered and open patios." },
        { name: "Fire pits & fire tables", body: "Round, linear and square fire features in concrete, GFRC, metal and stone." },
        { name: "Burner kits & pans", body: "Match-lit and electronic-ignition burner systems for custom builds." },
        { name: "Masonry outdoor fireplaces", body: "Modular masonry kits for a site-built outdoor fireplace." },
      ],
    },
    arizona: {
      title: "Outdoor fire in Northern Arizona",
      points: [
        { title: "Fire restrictions", body: "Seasonal fire restrictions can affect wood and open flames. Gas appliances are often treated differently — check current local rules." },
        { title: "Wind", body: "High-desert breezes are real. We plan placement and wind guards so the flame stays steady." },
        { title: "Red rock to ponderosa", body: "From Sedona courtyards to Flagstaff decks, finishes and materials are chosen to suit the setting." },
      ],
    },
    process: installProcess,
    faqs: [
      { q: "Can I use an outdoor gas fire pit during fire restrictions?", a: "It depends on the current restrictions in your area — rules change and differ by jurisdiction and land type. Always check the current local restrictions before using any outdoor fire." },
      { q: "Do outdoor fire pits need a gas line?", a: "Natural gas or a fixed propane line is ideal for permanent installations. Some fire tables use a hidden propane tank." },
      { q: "Can you install a burner in my existing masonry fire pit?", a: "Often, yes. We'll check the size, drainage and gas availability and recommend a suitable burner system." },
      { q: "Can an outdoor fireplace go under a covered patio?", a: "Some outdoor fireplaces are listed for covered installations with specific clearances. We'll match the model to your space." },
    ],
    related: ["gas-fireplace-installation", "chimney-inspection", "electric-fireplaces", "fireplace-repair"],
    ctaTitle: "Plan your outdoor fire feature",
  },
  /* ------------------------------------------------------------------ GAS INSERT */
  {
    slug: "gas-insert-installation",
    navLabel: "Gas Inserts",
    eyebrow: "Gas fireplace inserts",
    h1: "Keep your fireplace. Lose the smoke, soot and firewood.",
    seoTitle: "Gas Fireplace Insert Installation | Prescott & Northern AZ | Upper Edgee",
    seoDescription:
      "Gas fireplace insert installation in Prescott, Prescott Valley, Chino Valley, Flagstaff and Sedona. Convert a wood-burning fireplace to clean, efficient gas heat with a new chimney liner.",
    intro:
      "A gas insert slides into your existing wood-burning fireplace and turns it into clean, efficient heat at the push of a button. A new liner runs up the chimney to vent it safely, and the old smoky fireplace becomes the warmest spot in the house.",
    visual: "insert",
    serviceType: "Gas fireplace insert installation",
    formVariant: "estimate",
    brandCategory: "gas",
    highlights: [
      { title: "Fits your opening", body: "A sealed insert sized to your existing firebox." },
      { title: "New chimney liner", body: "A listed liner carries exhaust up and out safely." },
      { title: "Heat at a button", body: "Remote, wall switch or thermostat. No kindling, no ash." },
      { title: "Inspected first", body: "We check the chimney before the insert goes in." },
    ],
    story: {
      title: "How a gas insert works",
      paragraphs: [
        "An open masonry fireplace sends most of its heat straight up the chimney. A gas insert is a sealed firebox that fits inside the existing opening, draws combustion air from outside and pushes heat into the room instead.",
        "Two flexible liners run up the existing chimney, one for exhaust and one for fresh air, and a cap goes on top. Because we sweep and inspect chimneys every day, we make sure the flue is clean and sound before the insert goes in.",
      ],
    },
    options: {
      title: "The insert install, step by step",
      items: [
        { name: "Chimney sweep & inspection", body: "The flue is cleaned and checked so the new liner goes into a sound chimney." },
        { name: "Insert fits your opening", body: "We measure the firebox and help you choose a model and look that fits." },
        { name: "Liner up the chimney", body: "A listed liner kit vents the insert to the top of the chimney." },
        { name: "Gas & electrical", body: "Gas connection and power for the fan and ignition, done to code." },
        { name: "Surround & start-up", body: "Trim and surround installed, then lit, tested and explained." },
      ],
    },
    arizona: {
      title: "Gas inserts for Arizona homes",
      points: [
        { title: "Older Prescott fireplaces", body: "Many established homes have drafty masonry fireplaces that are ideal for an insert." },
        { title: "Propane or natural gas", body: "Inserts run on either. We confirm supply and line size first." },
        { title: "No more pine creosote", body: "Gas leaves no creosote behind, so chimney sweeps become a simple yearly service." },
      ],
    },
    process: installProcess,
    faqs: [
      { q: "Do I need a new liner for a gas insert?", a: "Yes. Gas inserts are vented through a listed liner that runs the full height of the chimney. It's part of every insert we install." },
      { q: "How long does a gas insert install take?", a: "Most inserts are installed in a day once the unit is on site, as long as gas and power are available near the fireplace." },
      { q: "Will a gas insert really heat my room?", a: "Yes. A properly sized insert is a real heater, often far more efficient than the open fireplace it replaces." },
      { q: "Can I still burn wood after?", a: "No. The insert takes over the fireplace. If you want to keep burning wood more efficiently, ask about a wood or pellet insert instead." },
    ],
    related: ["fireplace-installation", "chimney-inspection", "gas-fireplace-service", "electric-fireplaces"],
    ctaTitle: "Get a gas insert estimate",
  },

  /* ------------------------------------------------------------------ ELECTRIC */
  {
    slug: "electric-fireplaces",
    navLabel: "Electric Fireplaces",
    eyebrow: "Electric fireplaces",
    h1: "A fireplace anywhere, anytime.",
    seoTitle: "Electric Fireplace Installation | Prescott & Northern AZ | Upper Edgee",
    seoDescription:
      "Electric fireplace installation in Prescott, Prescott Valley, Chino Valley, Flagstaff and Sedona. Wall-mount, built-in and media-wall electric fireplaces. No chimney, vent or gas line needed.",
    intro:
      "No chimney, no vent and no gas line. An electric fireplace hangs on a wall, sits under the TV or sets into a wall in almost any room, and many models simply plug into a standard outlet.",
    visual: "electric",
    serviceType: "Electric fireplace installation",
    formVariant: "estimate",
    brandCategory: "electric",
    highlights: [
      { title: "Anywhere", body: "Living room, bedroom, office, or a wall that never had room for a fireplace." },
      { title: "Anytime", body: "Run the flames with the heat off and enjoy the glow, even in an Arizona summer." },
      { title: "Heat on demand", body: "A built-in heater takes the chill off cool desert nights." },
      { title: "Nothing to clean", body: "No ash, no soot and no chimney to sweep." },
    ],
    story: {
      title: "The simplest fireplace you can own",
      paragraphs: [
        "Electric fireplaces have come a long way. Today's models have layered, realistic flames, adjustable colors and heaters that warm a room on a cool night. Because there's no combustion, they go almost anywhere.",
        "We help you pick the size and style, plan the wall, and install it clean, from a simple wall-mount to a full built-in media wall with a TV above.",
      ],
    },
    options: {
      title: "Electric fireplace styles",
      items: [
        { name: "Wall-mount", body: "Hangs like a TV. The quickest, simplest install." },
        { name: "Built-in linear", body: "Recessed into a wall or media wall for a clean, modern look." },
        { name: "Inserts", body: "Slide into an existing fireplace opening you no longer want to burn in." },
      ],
    },
    arizona: {
      title: "Made for Arizona living",
      points: [
        { title: "Flames without heat", body: "Enjoy the look year-round, even in summer." },
        { title: "No venting rules", body: "Great for condos, HOAs and rooms with no chimney." },
        { title: "Low maintenance", body: "Nothing to sweep and nothing to service each year." },
      ],
    },
    process: installProcess,
    faqs: [
      { q: "Do electric fireplaces need a special outlet?", a: "Many smaller models plug into a standard outlet. Larger built-in units may need a dedicated circuit, and we'll tell you up front." },
      { q: "Can I mount a TV above an electric fireplace?", a: "Usually, yes. Electric fireplaces put out far less heat at the top than gas or wood, but always check the model's instructions." },
      { q: "Do electric fireplaces actually heat?", a: "Most have a built-in heater that warms a room. You can also run the flames with the heater off." },
    ],
    related: ["fireplace-installation", "gas-insert-installation", "fireplace-maintenance", "windows-doors"],
    ctaTitle: "Get an electric fireplace estimate",
  },

  /* ------------------------------------------------------------------ SUN TUNNELS */
  {
    slug: "sun-tunnels",
    navLabel: "Sun Tunnels",
    eyebrow: "Sun tunnels & skylights",
    h1: "Bring daylight into your darkest rooms.",
    seoTitle: "VELUX Sun Tunnel Installation | Prescott & Northern AZ | Upper Edgee",
    seoDescription:
      "VELUX sun tunnel installation and sun tunnel replacement in Prescott, Prescott Valley, Chino Valley and across Arizona. Natural light for hallways, closets and bathrooms with no major remodel.",
    intro:
      "A VELUX sun tunnel carries sunlight from your roof into hallways, closets and bathrooms with no major remodel. A dome catches the sun, a mirror-like tube carries it down through the attic, and a ceiling diffuser fills the room with soft, even daylight.",
    visual: "suntunnel",
    serviceType: "Sun tunnel installation",
    formVariant: "estimate",
    highlights: [
      { title: "Catches the sun", body: "A clear dome on the roof gathers daylight from morning to evening." },
      { title: "Carries it down", body: "A reflective tube bounces the light through the attic." },
      { title: "Spreads it out", body: "A ceiling diffuser fills the room with soft, even light." },
      { title: "Replacements too", body: "Old, leaking or yellowed tunnels swapped for new ones." },
    ],
    story: {
      title: "Daylight without the remodel",
      paragraphs: [
        "Interior hallways, closets and bathrooms often have no windows at all. A sun tunnel brings in natural light in a day, without the framing and drywall work a traditional skylight needs.",
        "Arizona gets plenty of sun, so even a small tunnel makes a big difference. We size it to the room, flash it properly to the roof so it stays watertight through monsoon season, and leave you with a clean ceiling diffuser.",
      ],
    },
    options: {
      title: "Sun tunnel services",
      items: [
        { name: "New sun tunnel installs", body: "Rigid and flexible VELUX sun tunnels for hallways, baths, closets and laundry rooms." },
        { name: "Sun tunnel replacement", body: "Old, cracked, leaking or yellowed domes and tubes replaced." },
      ],
    },
    arizona: {
      title: "Sun tunnels in Arizona",
      points: [
        { title: "Abundant sunshine", body: "Arizona's clear skies make sun tunnels especially bright." },
        { title: "Monsoon-ready flashing", body: "Properly flashed to the roof so heavy summer storms stay outside." },
        { title: "Light, not heat", body: "Sealed systems bring in daylight with far less heat gain than an old skylight." },
      ],
    },
    process: installProcess,
    faqs: [
      { q: "How long does a sun tunnel install take?", a: "Most single sun tunnels are installed in a few hours." },
      { q: "Will a sun tunnel leak?", a: "Not when it's flashed correctly. VELUX sun tunnels use flashing designed for the roof type, and we install them to the manufacturer's instructions." },
      { q: "Can you replace an old sun tunnel?", a: "Yes. We replace old, cracked or leaking sun tunnels and domes." },
    ],
    related: ["windows-doors", "fireplace-installation", "electric-fireplaces", "chimney-inspection"],
    ctaTitle: "Get a sun tunnel estimate",
  },

  /* ------------------------------------------------------------------ WINDOWS & DOORS */
  {
    slug: "windows-doors",
    navLabel: "Windows & Doors",
    eyebrow: "Windows & doors",
    h1: "Windows and doors, installed right.",
    seoTitle: "Window & Door Installation | Prescott & Northern AZ | Upper Edgee",
    seoDescription:
      "Replacement windows, window installation and door installation in Prescott, Prescott Valley, Chino Valley and across Arizona. Licensed AZ ROC 348790.",
    intro:
      "Replacement windows and new doors that look sharp, open smoothly and seal out high-desert wind, dust and heat. Installed square, sealed and trimmed by a licensed Arizona contractor.",
    visual: "window",
    serviceType: "Window and door installation",
    formVariant: "estimate",
    highlights: [
      { title: "Replacement windows", body: "Swap drafty, foggy or broken windows for efficient new ones." },
      { title: "Window installs", body: "New openings and full-frame installs done square and sealed." },
      { title: "Door installs", body: "Entry, patio and interior doors hung right." },
      { title: "Clean finish", body: "Trimmed, caulked and cleaned up when we leave." },
    ],
    story: {
      title: "Installation decides how a window performs",
      paragraphs: [
        "Even the best window leaks air and water if it isn't installed square and sealed properly. We take the time to flash, shim, insulate and trim every opening so it works the way the manufacturer intended.",
        "High-desert homes deal with big temperature swings, dust and wind. Good windows and doors, installed right, make your home quieter, more comfortable and easier to cool and heat.",
      ],
    },
    options: {
      title: "What we install",
      items: [
        { name: "Replacement windows", body: "Retrofit and full-frame replacement windows." },
        { name: "New window installs", body: "Windows for additions, remodels and new openings." },
        { name: "Door installs", body: "Entry, patio, sliding and interior doors." },
      ],
    },
    arizona: {
      title: "Built for the high desert",
      points: [
        { title: "Heat & UV", body: "Low-E glass helps keep summer heat and UV out." },
        { title: "Dust & wind", body: "Proper sealing keeps monsoon dust and wind outside." },
        { title: "Cold nights", body: "Better windows hold winter heat in, from Chino Valley to Flagstaff." },
      ],
    },
    process: installProcess,
    faqs: [
      { q: "Do you offer free window and door estimates?", a: "Yes. Call or text (928) 463-1826 or use the form and we'll set up a time to measure." },
      { q: "How long does window replacement take?", a: "Most homes are done in one to three days, depending on the number of windows." },
      { q: "Are you licensed?", a: "Yes. Upper Edgee is licensed, bonded and insured, Arizona ROC 348790." },
    ],
    related: ["sun-tunnels", "fireplace-installation", "electric-fireplaces", "gas-insert-installation"],
    ctaTitle: "Get a window or door estimate",
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
