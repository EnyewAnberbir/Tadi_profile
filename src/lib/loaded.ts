"use client";

import { useSyncExternalStore } from "react";

// Set once the preloader has finished, so entrance animations wait for it.
let loaded = false;
const listeners = new Set<() => void>();

export function markLoaded() {
  if (loaded) return;
  loaded = true;
  document.documentElement.classList.remove("is-loading");
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

export function useLoaded() {
  return useSyncExternalStore(
    subscribe,
    () => loaded,
    () => false,
  );
}
