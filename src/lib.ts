import { BARS } from "./data/bars";
import { REVIEWS } from "./data/reviews";
import type { Bar, Entry, State } from "./types";

export const barById = new Map(BARS.map(b => [b.id, b]));
/** For ids already known to exist (saved ids are filtered on load). */
export const getBar = (id: string): Bar => barById.get(id)!;

export const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
export const web = (u?: string) => (/^https?:\/\//.test(u || "") ? u! : "");
export const host = (u: string) => new URL(u).hostname.replace(/^www\./, "");
export const initial = (name: string) => [...(name || "?")][0].toUpperCase();

/* ---------- dates ---------- */
const noon = (d: string) => new Date(d + "T12:00:00");
export const day = (d: string) => noon(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
export const month = (d: string) => noon(d).toLocaleDateString("en-US", { month: "long", year: "numeric" });
export const localToday = () => {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
};

/* ---------- reviews and ratings ---------- */
export const newestFirst = (entries: Entry[]) => [...entries].sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id);
export const mine = (s: State, bar: string) => newestFirst(s.entries.filter(e => e.bar === bar));
export const quotes = (bar?: string) => REVIEWS.filter(r => barById.has(r.bar) && (!bar || r.bar === bar));
export const scores = (s: State, bar: string): number[] => [
  ...quotes(bar).flatMap(r => (!r.sample && r.rating ? [r.rating] : [])),
  ...(s.ratings[bar] ? [s.ratings[bar]] : []),
];

/* ---------- lists ---------- */
export const LISTS: [tag: string, title: string, description: string][] = [
  ["music", "Somewhere with a stage", "Folk basements, jazz rooms and loud back rooms."],
  ["pub", "Proper pubs", "Pints, regulars, no reservations."],
  ["cocktails", "Someone's stirring", "When the drink is the point."],
  ["late", "Still open", "Places listed as serving until 1 or 2 AM."],
  ["dive", "Dives and dive-adjacent", "Low light, low stakes."],
  ["beer", "Straight from the tank", "Taprooms, beer gardens and long draft lists."],
  ["wine", "By the glass", "Wine bars, and restaurants that act like them."],
  ["club", "Dance floors", "For after the bar."],
  ["patio", "Sit outside", "Patios, roofs and gardens for the good months."],
  ["games", "Something to do with your hands", "Pool, pinball and arcade cabinets."]
];
export const tagged = (t: string) => BARS.filter(b => b.tags.includes(t));

/* ---------- search ---------- */
export const az = (a: Bar, b: Bar) => a.name.replace(/^The /, "").localeCompare(b.name.replace(/^The /, ""));
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[’']/g, "");
export const match = (q: string) => {
  const words = norm(q).split(/\s+/).filter(Boolean);
  return BARS.filter(b => {
    const h = norm([b.name, b.kind, b.area, b.address, ...b.tags].join(" "));
    return words.every(w => h.includes(w));
  }).sort(az);
};
