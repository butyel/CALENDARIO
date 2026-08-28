"use client";

import { useCallback, useSyncExternalStore } from "react";

const listeners = new Set<() => void>();

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function readValue(key: string): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function useStoredState<T>(
  key: string,
  initial: T,
  parse: (raw: string | null) => T,
): [T, (value: T) => void] {
  const raw = useSyncExternalStore(
    subscribe,
    () => readValue(key),
    () => null,
  );

  const value = raw === null ? initial : parse(raw);

  const set = useCallback(
    (v: T) => {
      try {
        window.localStorage.setItem(key, JSON.stringify(v));
      } catch {}
      for (const l of listeners) l();
    },
    [key],
  );

  return [value, set];
}