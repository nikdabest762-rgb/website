import type { Metadata } from "next";

export function pageMeta({ title, description, path, image }: { title: string; description: string; path: string; image?: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, images: [{ url: image ?? "/og-logo-volcanic-stripes.jpg", width: 1200, height: 630 }] },
    twitter: { title, description },
  };
}
