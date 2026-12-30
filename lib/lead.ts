import { z } from "zod";

export const formKinds = ["estimate", "builder", "service", "showroom"] as const;
export type FormKind = (typeof formKinds)[number];

export const projectTypes = [
  "Chimney sweep / cleaning",
  "Chimney inspection",
  "Fireplace repair",
  "Gas fireplace service or repair",
  "Wood or pellet stove service",
  "Yearly fireplace maintenance",
  "Fireplace install or replacement",
  "Gas insert",
  "Fireplace insert (wood or pellet)",
  "Wood or pellet stove install",
  "Wood cookstove install",
  "Electric fireplace",
  "Outdoor fireplace or fire pit",
  "Sun tunnel",
  "Windows or doors",
  "Sauna or custom sauna",
  "Sauna stove or heater",
  "Not sure yet",
] as const;

export const fuelTypes = ["Natural gas", "Propane", "Wood", "Pellet", "Electric", "Not sure"] as const;
export const timelines = ["As soon as possible", "This week", "Within a month", "Before winter", "Just getting a price"] as const;

const phoneRe = /^[+()\-.\s\d]{7,20}$/;
const opt = (max: number) => z.string().trim().max(max).optional().or(z.literal(""));

const base = {
  kind: z.enum(formKinds),
  // spam protection
  website: z.string().max(0, "Spam detected").optional().or(z.literal("")), // honeypot
  startedAt: z.coerce.number(),
  turnstileToken: opt(4096),
  page: opt(300),
  promo: opt(40),
};

export const leadSchema = z.discriminatedUnion("kind", [
  z.object({
    ...base,
    kind: z.literal("estimate"),
    name: z.string().trim().min(2, "Please enter your name").max(100),
    phone: z.string().trim().regex(phoneRe, "Please enter a valid phone number"),
    email: z.string().trim().email("Please enter a valid email, or leave it blank").optional().or(z.literal("")),
    city: z.string().trim().min(2, "Please enter your city or ZIP").max(100),
    projectType: z.enum(projectTypes, { message: "Choose a project type" }),
    fuel: z.enum(fuelTypes).optional().or(z.literal("")),
    timeline: z.enum(timelines).optional().or(z.literal("")),
    brand: opt(100),
    message: opt(3000),
    consent: z.literal(true, { message: "Please agree so we can contact you" }),
  }),
  z.object({
    ...base,
    kind: z.literal("service"),
    name: z.string().trim().min(2, "Please enter your name").max(100),
    phone: z.string().trim().regex(phoneRe, "Please enter a valid phone number"),
    email: z.string().trim().email("Please enter a valid email"),
    city: z.string().trim().min(2, "Please enter your city or ZIP").max(100),
    appliance: z.string().trim().min(2, "What needs service?").max(150),
    message: z.string().trim().min(10, "Please describe the issue (10+ characters)").max(3000),
    consent: z.literal(true, { message: "Please agree so we can contact you" }),
  }),
  z.object({
    ...base,
    kind: z.literal("builder"),
    company: z.string().trim().min(2, "Please enter your company").max(120),
    name: z.string().trim().min(2, "Please enter a contact name").max(100),
    phone: z.string().trim().regex(phoneRe, "Please enter a valid phone number"),
    email: z.string().trim().email("Please enter a valid email"),
    location: z.string().trim().min(2, "Where is the project?").max(150),
    units: opt(40),
    stage: z.enum(["Design / plans", "Permitting", "Framing soon", "Under construction", "Ongoing / multiple projects"], { message: "Choose a project stage" }),
    message: opt(3000),
    consent: z.literal(true, { message: "Please agree so we can contact you" }),
  }),
  z.object({
    ...base,
    kind: z.literal("showroom"),
    email: z.string().trim().email("Please enter a valid email"),
    name: opt(100),
  }),
]);

export type Lead = z.infer<typeof leadSchema>;
/** Email subject line, so each lead shows what kind of quote it is. */
export const quoteSubject = (type: string, city: string, product?: string) =>
  `Quote request: ${product ? `${product}, ` : ""}${type || "General"}${city ? ` (${city})` : ""}`;

export const MIN_FILL_MS = 2500;
