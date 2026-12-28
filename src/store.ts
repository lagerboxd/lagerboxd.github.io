import { useSyncExternalStore } from "react";
import { barById, mine } from "./lib";
import { toast } from "./toast";
import type { Entry, Shelf, State } from "./types";

/* Saved data. It lives in this browser only. */
const KEY = "lagerboxd";
const SHELVES: Shelf[] = ["been", "liked", "saved", "favs"];

function load(): State {
  let s: State = { name: "You", entries: [], ratings: {}, been: [], liked: [], saved: [], favs: [] };
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? "null");
    if (raw && typeof raw === "object") s = { ...s, ...raw };
  } catch { /* unreadable storage: start fresh */ }
  for (const k of SHELVES) s[k] = s[k].filter(id => barById.has(id));
  s.entries = s.entries.filter(e => barById.has(e.bar));
  return s;
}

let state = load();
const listeners = new Set<() => void>();
const subscribe = (fn: () => void) => {
  listeners.add(fn);
  return () => { listeners.delete(fn); };
};
export const useStore = () => useSyncExternalStore(subscribe, () => state);

/** Applies a change and saves it. Returns false if the browser refused to store it. */
function update(change: (s: State) => State): boolean {
  state = change(state);
  listeners.forEach(fn => fn());
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
    return true;
  } catch {
    toast("Couldn't save. This browser is blocking storage.");
    return false;
  }
}

const add = (s: State, k: Shelf, id: string): State => (s[k].includes(id) ? s : { ...s, [k]: [...s[k], id] });
const drop = (s: State, k: Shelf, id: string): State => ({ ...s, [k]: s[k].filter(x => x !== id) });
const withoutRating = (s: State, id: string): State => {
  const ratings = { ...s.ratings };
  delete ratings[id];
  return { ...s, ratings };
};
const withRating = (s: State, id: string, v: number): State => ({ ...s, ratings: { ...s.ratings, [id]: v } });

export const toggle = (k: Shelf, id: string) => update(s => (s[k].includes(id) ? drop(s, k, id) : add(s, k, id)));
export const rate = (id: string, v: number) => update(s => (v ? add(withRating(s, id, v), "been", id) : withoutRating(s, id)));
export const addFavorite = (id: string) => update(s => (s.favs.length < 4 ? add(s, "favs", id) : s));
export const removeFavorite = (id: string) => update(s => drop(s, "favs", id));
export const rename = (name: string) => update(s => ({ ...s, name }));
export const deleteEntry = (id: number) => update(s => ({ ...s, entries: s.entries.filter(e => e.id !== id) }));

export const saveEntry = (data: Omit<Entry, "id">, editing?: number) => update(s => {
  const { bar } = data;
  const entries = editing === undefined
    ? [...s.entries, { id: Date.now(), ...data }]
    : s.entries.map(e => (e.id === editing ? { ...e, ...data } : e));
  let next = add({ ...s, entries }, "been", bar);
  // The newest visit decides your current rating and like for the bar.
  const newest = mine(next, bar)[0];
  if (newest.rating) next = withRating(next, bar, newest.rating);
  else if (editing !== undefined) next = withoutRating(next, bar);
  return newest.like ? add(next, "liked", bar) : drop(next, "liked", bar);
});
