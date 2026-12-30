import type { MetadataRoute } from "next";
export const dynamic = "force-static";
import { absoluteUrl } from "@/lib/site";
import { services } from "@/lib/services";
import { locations } from "@/lib/locations";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entry = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly" = "monthly") => ({
    url: absoluteUrl(path),
    lastModified: now,
    changeFrequency,
    priority,
  });
  return [
    entry("/", 1, "weekly"),
    ...services.map((s) => entry(`/${s.slug}`, s.formVariant === "service" ? 0.9 : 0.7)),
    ...["/saunas", "/saunas/custom", "/saunas/stoves"].map((p) => entry(p, 0.7)),
    entry("/service-areas", 0.7),
    ...locations.map((l) => entry(`/service-areas/${l.slug}`, l.slug === "prescott-az" ? 0.9 : 0.8)),
    entry("/about", 0.5),
    entry("/contact", 0.8),
    entry("/showcase", 0.7),
    entry("/privacy", 0.2, "yearly"),
  ];
}
