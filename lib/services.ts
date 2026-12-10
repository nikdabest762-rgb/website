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
