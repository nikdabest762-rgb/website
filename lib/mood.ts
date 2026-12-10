"use client";

import { useSyncExternalStore } from "react";

/**
 * Site-wide "cozy" mood. Lighting any fireplace turns it on: the room lights dim
 * and a night sky fades in at the top of the page. It lasts for the visit.
 */
const KEY = "ue-cozy";
const listeners = new Set<() => void>();
let cozy = false;
let loaded = false;

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    cozy = window.sessionStorage.getItem(KEY) === "1";
  } catch {}
}

export function getCozy() {
  load();
  return cozy;
}

export function setCozy(on: boolean) {
  load();
  if (on === cozy) return;
  cozy = on;
  try {
    window.sessionStorage.setItem(KEY, on ? "1" : "0");
  } catch {}
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

export function useCozy() {
  return useSyncExternalStore(subscribe, getCozy, () => false);
}

/** A short buzz on phones that support it. */
export function buzz(ms = 12) {
  try {
    navigator.vibrate?.(ms);
  } catch {}
}
