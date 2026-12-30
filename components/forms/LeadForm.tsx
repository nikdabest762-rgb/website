"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { fuelTypes, leadSchema, projectTypes, quoteSubject, timelines, type FormKind } from "@/lib/lead";
import { gnomePromo } from "@/lib/promo";

const serviceToProject: Record<string, (typeof projectTypes)[number]> = {
  "chimney-sweep": "Chimney sweep / cleaning",
  "chimney-inspection": "Chimney inspection",
  "fireplace-repair": "Fireplace repair",
  "gas-fireplace-service": "Gas fireplace service or repair",
  "wood-pellet-stove-service": "Wood or pellet stove service",
  "fireplace-maintenance": "Yearly fireplace maintenance",
  "fireplace-installation": "Fireplace install or replacement",
  "gas-insert-installation": "Gas insert",
  "electric-fireplaces": "Electric fireplace",
  "gas-fireplace-installation": "Fireplace install or replacement",
  "wood-fireplace-installation": "Fireplace install or replacement",
  "fireplace-insert-installation": "Fireplace insert (wood or pellet)",
  "wood-stove-installation": "Wood or pellet stove install",
  "wood-cookstoves": "Wood cookstove install",
  "pellet-stove-installation": "Wood or pellet stove install",
  "outdoor-fireplaces-firepits": "Outdoor fireplace or fire pit",
  "sun-tunnels": "Sun tunnel",
  "windows-doors": "Windows or doors",
  saunas: "Sauna or custom sauna",
  "custom-saunas": "Sauna or custom sauna",
  "sauna-stoves": "Sauna stove or heater",
};
const serviceToFuel: Record<string, (typeof fuelTypes)[number]> = {
  "chimney-sweep": "Wood",
  "wood-cookstoves": "Wood",
  "gas-fireplace-service": "Natural gas",
  "gas-insert-installation": "Natural gas",
  "electric-fireplaces": "Electric",
};

const TURNSTILE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

declare global {
  interface Window {
    turnstile?: { render: (el: HTMLElement, o: Record<string, unknown>) => string; reset: (id?: string) => void };
  }
}

type Errors = Record<string, string>;

function Field({
  name, uid, label, errors, children, className = "", hint,
}: { name: string; uid: string; label: string; errors: Errors; children: ReactNode; className?: string; hint?: string }) {
  const fid = `${uid}-${name}`;
  return (
    <div className={className}>
      <label htmlFor={fid} className="label">{label}</label>
      {children}
      {hint && !errors[name] && <p className="mt-1 text-xs text-stone">{hint}</p>}
      {errors[name] && (
        <p id={`${fid}-err`} role="alert" className="mt-1.5 text-xs font-medium text-red-300">{errors[name]}</p>
      )}
    </div>
  );
}

export default function LeadForm({
  kind = "estimate",
  title,
  compact = false,
  submitLabel,
  service,
}: {
  service?: string;
  kind?: FormKind;
  title?: string;
  compact?: boolean;
  submitLabel?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const id = (n: string) => `${uid}-${n}`;
  const formRef = useRef<HTMLFormElement>(null);
  const startedAt = useRef(Date.now());
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState("");
  const [prefill, setPrefill] = useState<{ project?: string; fuel?: string; brand?: string }>({});
  const [promo, setPromo] = useState("");
  /** Product the visitor tapped "Inquire" on in the showcase. */
  const [product, setProduct] = useState("");
  const doneRef = useRef<HTMLDivElement>(null);

  // The form is much taller than the thank-you message, so without this the page
  // jumps and the customer never sees that the request went through.
  useEffect(() => {
    if (status !== "done") return;
    doneRef.current?.focus({ preventScroll: true });
    doneRef.current?.scrollIntoView({ block: "center" });
  }, [status]);
  const tsRef = useRef<HTMLDivElement>(null);
  const tsToken = useRef("");
  const tsId = useRef<string | undefined>(undefined);

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const svc = p.get("service") ?? service ?? "";
    const asked = p.get("product")?.trim().slice(0, 100) ?? "";
    setProduct(asked);
    setPrefill({ project: serviceToProject[svc] ?? (asked ? "Not sure yet" : undefined), fuel: serviceToFuel[svc], brand: p.get("brand") ?? undefined });
    let code = p.get("promo")?.toUpperCase().slice(0, 40) ?? "";
    try {
      if (code === gnomePromo.code) localStorage.setItem(gnomePromo.storageKey, code);
      else code = localStorage.getItem(gnomePromo.storageKey) ?? "";
    } catch {}
    if (code === gnomePromo.code) setPromo(code);
    const onClaim = () => setPromo(gnomePromo.code);
    window.addEventListener("cf-promo-claimed", onClaim);
    return () => window.removeEventListener("cf-promo-claimed", onClaim);
  }, [service]);

  useEffect(() => {
    if (!TURNSTILE_KEY || !tsRef.current) return;
    const render = () => {
      if (window.turnstile && tsRef.current && !tsId.current)
        tsId.current = window.turnstile.render(tsRef.current, {
          sitekey: TURNSTILE_KEY,
          theme: "dark",
          callback: (t: string) => (tsToken.current = t),
        });
    };
    if (window.turnstile) return render();
    const s = document.createElement("script");
    s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    s.async = true;
    s.onload = render;
    document.head.appendChild(s);
  }, []);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data: Record<string, unknown> = Object.fromEntries(fd.entries());
    data.kind = kind;
    data.startedAt = startedAt.current;
    data.page = window.location.pathname;
    data.turnstileToken = tsToken.current;
    if (kind !== "showroom") data.consent = fd.get("consent") === "on";

    const parsed = leadSchema.safeParse(data);
    if (!parsed.success) {
      const errs: Errors = {};
      for (const i of parsed.error.issues) {
        const k = String(i.path[0]);
        if (k !== "startedAt" && k !== "website") errs[k] ??= i.message;
      }
      setErrors(errs);
      const first = Object.keys(errs)[0];
      if (first) (formRef.current?.querySelector(`[name="${first}"]`) as HTMLElement | null)?.focus();
      return;
    }
    setErrors({});
    if (process.env.NEXT_PUBLIC_DEMO) {
      setStatus("done");
      return;
    }
    setStatus("sending");
    // 1) Netlify Forms: the same "estimate" form the old upperedgee.com used, so its
    //    email notifications keep working with no setup. Off Netlify this POST fails
    //    and we fall through to the site's own /api/lead email sender.
    try {
      const v = (k: string) => (data[k] == null ? "" : String(data[k]));
      const extra = [
        v("fuel") && `Fuel: ${v("fuel")}`,
        v("timeline") && `Timeline: ${v("timeline")}`,
        v("brand") && `Brand/model: ${v("brand")}`,
        v("promo") && `Promo code: ${v("promo")}`,
        `Sent from page: ${v("page")}`,
      ].filter(Boolean).join("\n");
      const nf = new URLSearchParams({
        "form-name": "estimate",
        "bot-field": v("website"),
        subject: quoteSubject(v("projectType") || v("appliance"), v("city"), v("brand")),
        name: v("name"),
        phone: v("phone"),
        email: v("email"),
        town: v("city"),
        service: v("projectType") || v("appliance"),
        message: [v("message"), extra].filter(Boolean).join("\n\n"),
      });
      const nr = await fetch("/__forms.html", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: nf.toString() });
      if (nr.ok) {
        // Netlify has the request. Also email both inboxes and send the customer the
        // automatic reply; the customer doesn't wait for this and never sees it fail.
        void fetch("/api/lead", { method: "POST", keepalive: true, headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) }).catch(() => {});
        setStatus("done");
        return;
      }
    } catch {}
    // 2) Fallback: the site's own email sender.
    try {
      const r = await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.ok) {
        if (j.fieldErrors) setErrors(j.fieldErrors);
        setMessage(j.error ?? "Something went wrong. Please try again.");
        setStatus("error");
        if (tsId.current) window.turnstile?.reset(tsId.current);
        return;
      }
      setStatus("done");
    } catch {
      setMessage("We couldn't reach the server. Check your connection and try again.");
      setStatus("error");
    }
  };

  const inputProps = (n: string) => ({
    id: id(n),
    name: n,
    "aria-invalid": errors[n] ? true : undefined,
    "aria-describedby": errors[n] ? `${id(n)}-err` : undefined,
    className: "field",
  });


  if (status === "done") {
    return (
      <motion.div ref={doneRef} tabIndex={-1} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-copper/30 bg-gradient-to-b from-ember/10 to-transparent p-8 text-center" role="status">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-ember/20 text-2xl">🔥</div>
        <h3 className="mt-4 font-display font-bold text-2xl">{kind === "showroom" ? "You're on the list." : "Thanks — we've got it."}</h3>
        <p className="mx-auto mt-2 max-w-md text-stone-light">
          {kind === "showroom"
            ? "We'll email you when we have showroom news to share. No spam, ever."
            : "Your request is in. We'll be in touch to talk through your project and schedule next steps."}
        </p>
        {process.env.NEXT_PUBLIC_DEMO && <p className="mt-4 text-xs text-stone">Preview mode: nothing was sent. On the live site, this request is emailed to both Upper Edgee inboxes.</p>}
      </motion.div>
    );
  }

  const twoCol = compact ? "" : "sm:grid-cols-2";

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="relative" aria-describedby={title ? undefined : undefined}>
      {title && <h3 className="mb-6 font-display text-2xl font-bold">{title}</h3>}

      {promo && kind !== "showroom" && (
        <div className="mb-6 flex items-center gap-3 rounded-2xl border border-ember/40 bg-ember/10 px-4 py-3">
          <span aria-hidden="true" className="text-xl">🔥</span>
          <p className="text-sm text-cream">
            <span className="font-bold text-flame">{promo}</span> applied: {gnomePromo.percent}% off your service. It&apos;s sent with your request. <span className="text-stone-light">{gnomePromo.terms}</span>
          </p>
          <input type="hidden" name="promo" value={promo} />
        </div>
      )}

      {product && kind === "estimate" && (
        <div className="mb-6 flex items-center justify-between gap-4 rounded-2xl border border-copper/50 bg-white/[0.04] px-5 py-4">
          <p>
            <span className="block text-sm text-stone-light">You&apos;re asking about</span>
            <span className="block font-display text-xl font-bold text-cream">{product}</span>
          </p>
          <button type="button" onClick={() => setProduct("")} className="min-h-11 shrink-0 text-sm font-semibold text-stone-light underline underline-offset-4 transition hover:text-flame">Remove</button>
          <input type="hidden" name="brand" value={product} />
        </div>
      )}

      {/* honeypot — hidden from people, tempting to bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor={id("website")}>Website</label>
        <input id={id("website")} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {kind === "showroom" ? (
        <div className="grid gap-3 sm:grid-cols-[1fr_1.4fr_auto] sm:items-start">
          <div>
            <label htmlFor={id("name")} className="sr-only">First name (optional)</label>
            <input {...inputProps("name")} placeholder="First name (optional)" autoComplete="given-name" />
          </div>
          <div>
            <label htmlFor={id("email")} className="sr-only">Email address</label>
            <input {...inputProps("email")} type="email" required placeholder="Email address" autoComplete="email" />
            {errors.email && <p id={`${id("email")}-err`} role="alert" className="mt-1.5 text-xs font-medium text-red-300">{errors.email}</p>}
          </div>
          <button type="submit" className="btn-primary h-[50px] whitespace-nowrap" disabled={status === "sending"}>
            {status === "sending" ? "Joining…" : submitLabel ?? "Notify me"}
          </button>
        </div>
      ) : (
        <div className={`grid gap-5 ${twoCol}`}>
          {kind === "builder" && (
            <Field uid={uid} errors={errors} name="company" label="Company">
              <input {...inputProps("company")} autoComplete="organization" />
            </Field>
          )}
          <Field uid={uid} errors={errors} name="name" label={kind === "builder" ? "Contact name" : "Full name"}>
            <input {...inputProps("name")} autoComplete="name" />
          </Field>
          <Field uid={uid} errors={errors} name="phone" label="Phone">
            <input {...inputProps("phone")} type="tel" inputMode="tel" autoComplete="tel" />
          </Field>
          <Field uid={uid} errors={errors} name="email" label={kind === "estimate" ? "Email (optional)" : "Email"}>
            <input {...inputProps("email")} type="email" autoComplete="email" />
          </Field>
          {kind === "builder" ? (
            <>
              <Field uid={uid} errors={errors} name="location" label="Project location">
                <input {...inputProps("location")} placeholder="City, subdivision or address" />
              </Field>
              <Field uid={uid} errors={errors} name="stage" label="Project stage">
                <select {...inputProps("stage")} defaultValue="">
                  <option value="" disabled>Select…</option>
                  {["Design / plans", "Permitting", "Framing soon", "Under construction", "Ongoing / multiple projects"].map((s) => <option key={s}>{s}</option>)}
                </select>
              </Field>
              <Field uid={uid} errors={errors} name="units" label="Number of fireplaces / homes">
                <input {...inputProps("units")} placeholder="e.g. 3 fireplaces, or 12 homes" />
              </Field>
            </>
          ) : (
            <Field uid={uid} errors={errors} name="city" label="City or ZIP">
              <input {...inputProps("city")} autoComplete="address-level2" placeholder="e.g. Prescott" />
            </Field>
          )}

          {kind === "estimate" && (
            <>
              <Field uid={uid} errors={errors} name="projectType" label="What do you need?">
                <select {...inputProps("projectType")} key={prefill.project ?? "none"} defaultValue={prefill.project ?? ""}>
                  <option value="" disabled>Select…</option>
                  {projectTypes.map((p) => <option key={p}>{p}</option>)}
                </select>
              </Field>
              <Field uid={uid} errors={errors} name="fuel" label="Fuel type (optional)">
                <select {...inputProps("fuel")} key={prefill.fuel ?? "none"} defaultValue={prefill.fuel ?? ""}>
                  <option value="">Select…</option>
                  {fuelTypes.map((p) => <option key={p}>{p}</option>)}
                </select>
              </Field>
              <Field uid={uid} errors={errors} name="timeline" label="Timeline (optional)">
                <select {...inputProps("timeline")} defaultValue="">
                  <option value="">Select…</option>
                  {timelines.map((p) => <option key={p}>{p}</option>)}
                </select>
              </Field>
              {!product && (
                <Field uid={uid} errors={errors} name="brand" label="Brand or model (optional)">
                  <input {...inputProps("brand")} key={prefill.brand ?? "none"} defaultValue={prefill.brand ?? ""} placeholder="If you know it" />
                </Field>
              )}
            </>
          )}

          {kind === "service" && (
            <Field uid={uid} errors={errors} name="appliance" label="What needs service?" className={compact ? "" : "sm:col-span-2"}>
              <input {...inputProps("appliance")} placeholder="e.g. Gas fireplace — brand/model if known" />
            </Field>
          )}

          <Field uid={uid} errors={errors}
            name="message"
            label={kind === "service" ? "Describe the issue" : "Anything else we should know? (optional)"}
            className={compact ? "" : "sm:col-span-2"}
          >
            <textarea {...inputProps("message")} rows={4} placeholder={kind === "builder" ? "Plans, schedule, models specified…" : kind === "service" ? "What's happening, and when did it start?" : "What's going on, when it was last cleaned, best time to reach you…"} />
          </Field>

          <div className={compact ? "" : "sm:col-span-2"}>
            <label className="flex items-start gap-3 text-sm text-stone-light">
              <input
                type="checkbox"
                name="consent"
                id={id("consent")}
                aria-invalid={errors.consent ? true : undefined}
                className="mt-0.5 h-5 w-5 shrink-0 rounded border-white/20 bg-ink accent-[#ff6a1f]"
              />
              <span>
                I agree to be contacted about my request by phone or email. See our <Link href="/privacy" className="text-copper-light underline underline-offset-2">privacy policy</Link>.
              </span>
            </label>
            {errors.consent && <p role="alert" className="mt-1.5 text-xs font-medium text-red-300">{errors.consent}</p>}
          </div>

          {TURNSTILE_KEY && <div ref={tsRef} className={compact ? "" : "sm:col-span-2"} />}

          <div className={`flex flex-wrap items-center gap-4 ${compact ? "" : "sm:col-span-2"}`}>
            <button type="submit" className="btn-primary" disabled={status === "sending"}>
              {status === "sending" ? "Sending…" : submitLabel ?? (kind === "builder" ? "Send project inquiry" : kind === "service" ? "Request service" : "Send my request")}
            </button>
            <p className="text-xs text-stone">No obligation. We never sell your information.</p>
          </div>
        </div>
      )}

      <AnimatePresence>
        {status === "error" && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="alert" className="mt-4 rounded-lg border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
            {message}
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  );
}
