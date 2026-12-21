"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * There is no backend, so the demo keeps its state in localStorage: what the creator typed
 * while signing up, their bookings and their availability all survive a reload.
 *
 * Built on useSyncExternalStore: the server render (and the first client render) can't see
 * localStorage, so they use the seed value; the stored value takes over right after, without
 * a hydration mismatch. `loaded` says which one you have: wait for it before redirecting or
 * before copying the value into local state.
 */
const PREFIX = "creators-app:";
const ISO_DATE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/;

/** What the server render returns: localStorage hasn't been read yet. */
const NOT_LOADED = Symbol("not loaded");

const cache = new Map<string, unknown>();
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((listener) => listener());

function subscribe(listener: () => void) {
  listeners.add(listener);
  // Another tab changed the demo: drop the cached copies and re-read.
  const onStorage = (e: StorageEvent) => {
    if (e.key === null || e.key.startsWith(PREFIX)) {
      cache.clear();
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

/** JSON turns dates into strings; turn them back so the stored calls keep working. */
const revive = (_key: string, value: unknown) =>
  typeof value === "string" && ISO_DATE.test(value) ? new Date(value) : value;

function read<T>(key: string, fallback: T): T {
  if (cache.has(key)) return cache.get(key) as T;
  let value = fallback;
  try {
    const raw = window.localStorage.getItem(PREFIX + key);
    if (raw !== null) value = JSON.parse(raw, revive) as T;
  } catch {
    // Storage blocked or a stale value that no longer parses: start from the seed.
  }
  cache.set(key, value);
  return value;
}

function write<T>(key: string, value: T) {
  cache.set(key, value);
  try {
    window.localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    // Full or blocked storage: keep the value for this visit only.
  }
  emit();
}

type SetValue<T> = (next: T | ((previous: T) => T)) => void;

/**
 * Like useState, but kept in localStorage under `key`. `initial` must be a stable value
 * (a module constant), as it is the dependency of the setter.
 */
export function usePersistedState<T>(
  key: string,
  initial: T,
): [value: T, setValue: SetValue<T>, loaded: boolean] {
  const stored = useSyncExternalStore<T | typeof NOT_LOADED>(
    subscribe,
    () => read(key, initial),
    () => NOT_LOADED,
  );
  const loaded = stored !== NOT_LOADED;
  const set = useCallback<SetValue<T>>(
    (next) => {
      const previous = read(key, initial);
      write(key, typeof next === "function" ? (next as (p: T) => T)(previous) : next);
    },
    [key, initial],
  );
  return [loaded ? stored : initial, set, loaded];
}

/** Clears everything the demo stored, so it starts again from the seed data. */
export function resetDemo() {
  try {
    Object.keys(window.localStorage)
      .filter((key) => key.startsWith(PREFIX))
      .forEach((key) => window.localStorage.removeItem(key));
  } catch {
    // Nothing stored.
  }
  cache.clear();
  emit();
}
