/** Stoves shown with a starting price on the service pages. Prices come from the owner. */
export type FeaturedStove = {
  id: string;
  /** Service page the stove appears on. */
  service: string;
  name: string;
  model: string;
  summary: string;
  startingAt: number;
  /** File in public/photos/, e.g. "/photos/ds-stoves-hc520.jpg". The card shows without a picture until this is set. */
  photo?: string;
  specs: { label: string; value: string }[];
};

export const featuredStoves: FeaturedStove[] = [
  {
    id: "ds-stoves-hc520",
    service: "wood-stove-installation",
    name: "DS Stoves 520 Elite Series Cookstove",
    model: "HC520-3PT",
    summary:
      "Heat the house and cook dinner on the same fire. A full-size wood and coal cookstove with a three-panel stovetop, a real oven and a black porcelain enamel finish.",
    startingAt: 5500,
    specs: [
      { label: "Fuel", value: "Wood or anthracite coal" },
      { label: "Heat output", value: "Up to 90,000 BTU" },
      { label: "Heating area", value: "About 2,500 sq ft" },
      { label: "Size", value: '51½" W × 62½" H × 33¼" D' },
      { label: "Oven", value: '18" W × 13" H × 21" D' },
      { label: "Chimney", value: '7" inside diameter' },
      { label: "Listing", value: "UL listed; not EPA certified" },
    ],
  },
];
