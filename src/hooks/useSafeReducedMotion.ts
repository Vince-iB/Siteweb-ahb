"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(callback: () => void) {
  const query = window.matchMedia(QUERY);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function getSnapshot() {
  return window.matchMedia(QUERY).matches;
}

function getServerSnapshot() {
  return false;
}

/**
 * Same intent as motion's `useReducedMotion`, but SSR-safe: the server
 * snapshot is always `false`, so the first client render matches the
 * server-rendered HTML exactly. motion's own hook reads `matchMedia`
 * synchronously during render, which causes a hydration mismatch when
 * the OS has "reduce motion" enabled.
 */
export function useSafeReducedMotion() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
