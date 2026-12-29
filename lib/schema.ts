import { site, absoluteUrl } from "./site";
import { locations, otherCommunities } from "./locations";

export const businessId = `${site.url}/#business`;

/** LocalBusiness schema. Contact fields are only emitted once real values exist. */
export function localBusinessSchema() {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": ["HomeAndConstructionBusiness", "LocalBusiness"],
    "@id": businessId,
    name: site.name,
    url: site.url,
    logo: absoluteUrl("/brand/logo-square.png"),
    alternateName: site.legalName,
    image: absoluteUrl("/og-logo-volcanic-stripes.jpg"),
    description: site.description,
    slogan: site.slogan,
    areaServed: [
      ...locations.map((l) => ({ "@type": "City", name: `${l.name}, AZ` })),
      ...otherCommunities.map((c) => ({ "@type": "City", name: `${c}, AZ` })),
      { "@type": "State", name: "Arizona" },
    ],
    knowsAbout: [
      "Chimney sweeping", "Chimney cleaning", "Chimney inspection", "Fireplace repair", "Gas fireplace service and repair",
      "Wood stove service", "Pellet stove service", "Fireplace maintenance", "Fireplace installation", "Gas fireplace inserts",
      "Electric fireplaces", "Sun tunnel installation", "Window and door installation",
    ],
  };
  if (site.phone) data.telephone = site.phone.tel;
  if (site.email) data.email = site.email;
  if (site.address)
    data.address = {
      "@type": "PostalAddress",
      ...(site.address.street ? { streetAddress: site.address.street } : {}),
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      ...(site.address.postalCode ? { postalCode: site.address.postalCode } : {}),
      addressCountry: "US",
    };
  data.openingHoursSpecification = [{ "@type": "OpeningHoursSpecification", dayOfWeek: site.openingHours.days, opens: site.openingHours.opens, closes: site.openingHours.closes }];
  const sameAs = Object.values(site.social).filter(Boolean);
  if (sameAs.length) data.sameAs = sameAs;
  return data;
}

export function serviceSchema(opts: { name: string; description: string; path: string; serviceType: string; area?: string[] }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    serviceType: opts.serviceType,
    description: opts.description,
    url: absoluteUrl(opts.path),
    provider: { "@id": businessId },
    areaServed: (opts.area ?? locations.map((l) => `${l.name}, AZ`)).map((n) => ({ "@type": "City", name: n })),
  };
}
