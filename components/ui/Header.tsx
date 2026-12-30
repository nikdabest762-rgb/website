"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Logo from "./Logo";
import { CozyToggle } from "../mood/CozyMood";
import { serviceNav, installNav, site, type NavItem } from "@/lib/site";

const primary = [
  { label: "Showcase", href: "/showcase" },
  { label: "Service Areas", href: "/service-areas" },
  { label: "About", href: "/about" },
];

const menus: { id: string; label: string; items: NavItem[]; foot: [string, string, string] }[] = [
  { id: "service", label: "Chimney & Fireplace Service", items: serviceNav, foot: ["Smoke in the room? Pilot won't light?", "/contact?service=fireplace-repair#estimate", "Book a service call →"] },
  { id: "install", label: "Installs", items: installNav, foot: ["Thinking about an upgrade?", "/contact#estimate", "Get a free estimate →"] },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState<string | null>(null);
  const [drawer, setDrawer] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  // Menu that hovering just opened. The click or tap that follows must not close it again.
  const hoverOpened = useRef<string | null>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    setMenu(null);
    setDrawer(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenu(null);
        setDrawer(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenu(null);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onClick);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
  }, [drawer]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || drawer ? "border-b border-white/[0.06] bg-ink/80 backdrop-blur-xl" : "bg-gradient-to-b from-ink/70 to-transparent"
      }`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded focus:bg-cream focus:px-3 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <div className="container-x flex h-[76px] items-center lg:h-[88px] justify-between gap-6">
        <Logo variant="header" />

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          <div ref={menuRef} className="flex items-center gap-1">
            {menus.map((m) => {
              const open = menu === m.id;
              const active = m.items.some((n) => isActive(n.href));
              return (
                <div key={m.id} className="relative">
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`${m.id}-menu`}
                    onClick={() => {
                      const keepOpen = hoverOpened.current === m.id;
                      hoverOpened.current = null;
                      setMenu(open && !keepOpen ? null : m.id);
                    }}
                    onMouseEnter={() => {
                      if (!open) hoverOpened.current = m.id;
                      setMenu(m.id);
                    }}
                    className={`flex items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-2 text-[13.5px] font-medium transition hover:text-flame xl:px-4 ${active ? "text-flame" : "text-cream/90"}`}
                  >
                    {m.label}
                    <svg viewBox="0 0 12 12" className={`h-3 w-3 transition ${open ? "rotate-180" : ""}`} aria-hidden="true">
                      <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" />
                    </svg>
                  </button>
                  <AnimatePresence>
                    {open && (
                      <motion.div
                        id={`${m.id}-menu`}
                        onMouseLeave={() => setMenu(null)}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.2 }}
                        className="absolute left-1/2 top-full mt-3 w-[600px] -translate-x-1/2 rounded-2xl border border-white/10 bg-coal/95 p-3 shadow-2xl shadow-black/60 backdrop-blur-xl"
                      >
                        <ul className="grid grid-cols-2 gap-1">
                          {m.items.map((n) => (
                            <li key={n.href}>
                              <Link
                                href={n.href}
                                className={`block rounded-xl px-4 py-3 transition hover:bg-white/[0.05] ${isActive(n.href) ? "bg-white/[0.04]" : ""}`}
                              >
                                <span className="block font-display text-lg font-bold leading-tight text-cream">{n.label}</span>
                                {n.description && <span className="mt-0.5 block text-xs text-stone">{n.description}</span>}
                              </Link>
                            </li>
                          ))}
                        </ul>
                        <div className="mt-2 flex items-center justify-between rounded-xl bg-gradient-to-r from-ember/15 to-transparent px-4 py-3">
                          <span className="text-xs text-stone-light">{m.foot[0]}</span>
                          <Link href={m.foot[1]} className="text-xs font-semibold text-flame hover:underline">
                            {m.foot[2]}
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
          {primary.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={isActive(n.href) ? "page" : undefined}
              className={`whitespace-nowrap rounded-full px-2 py-2 text-[13.5px] font-medium transition hover:text-flame xl:px-4 ${isActive(n.href) ? "text-flame" : "text-cream/90"}`}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <CozyToggle />
          {site.phone && (
            <a href={`tel:${site.phone.tel}`} className="hidden text-[13.5px] font-semibold text-cream/90 transition hover:text-flame xl:inline">
              {site.phone.display}
            </a>
          )}
          <Link href="/contact#estimate" className="btn-primary hidden whitespace-nowrap !px-5 !py-2.5 sm:inline-flex">
            Book a Service
          </Link>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-white/15 lg:hidden"
            aria-label={drawer ? "Close menu" : "Open menu"}
            aria-expanded={drawer}
            aria-controls="mobile-nav"
            onClick={() => setDrawer((d) => !d)}
          >
            <span className="relative block h-3 w-5">
              <span className={`absolute left-0 h-px w-5 bg-cream transition ${drawer ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 top-1.5 h-px w-5 bg-cream transition ${drawer ? "opacity-0" : ""}`} />
              <span className={`absolute left-0 h-px w-5 bg-cream transition ${drawer ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {drawer && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "calc(100dvh - 76px)" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-y-auto border-t border-white/5 bg-ink lg:hidden"
          >
            <div className="container-x py-6">
              <ul className="divide-y divide-white/[0.08]">
                {installNav.map((n) => (
                  <li key={n.href}>
                    <Link href={n.href} aria-current={isActive(n.href) ? "page" : undefined} className="flex items-center justify-between gap-4 py-4 transition hover:text-flame">
                      <span>
                        <span className={`block font-display text-2xl font-bold leading-tight ${isActive(n.href) ? "text-flame" : "text-cream"}`}>{n.label}</span>
                        <span className="mt-1 block text-sm text-stone-light">{n.description}</span>
                      </span>
                      <span aria-hidden="true" className="text-xl text-flame">→</span>
                    </Link>
                  </li>
                ))}
                <li>
                  <details className="group [&_summary::-webkit-details-marker]:hidden">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4">
                      <span>
                        <span className="block font-display text-2xl font-bold leading-tight text-cream">Chimney Sweep &amp; Repair</span>
                        <span className="mt-1 block text-sm text-stone-light">Cleaning, inspections &amp; service</span>
                      </span>
                      <span aria-hidden="true" className="text-2xl leading-none text-flame transition group-open:rotate-45">+</span>
                    </summary>
                    <ul className="pb-3">
                      {serviceNav.map((n) => (
                        <li key={n.href}>
                          <Link href={n.href} className="block rounded-lg px-3 py-3 text-base text-cream hover:bg-white/5">{n.label}</Link>
                        </li>
                      ))}
                    </ul>
                  </details>
                </li>
              </ul>
              <div className="hairline my-4" />
              <ul className="flex flex-wrap gap-x-2">
                {[...primary, { label: "Contact", href: "/contact" }].map((n) => (
                  <li key={n.href}>
                    <Link href={n.href} className="block rounded-lg px-3 py-3 text-base text-stone-light hover:text-cream">{n.label}</Link>
                  </li>
                ))}
              </ul>
              <Link href="/contact#estimate" className="btn-primary mt-6 w-full">
                Book a Service Today
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
