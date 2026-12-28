import type { ReactNode } from "react";
import { plural } from "../lib";
import type { Bar } from "../types";
import { Poster } from "./Poster";
import { useSheet } from "./Sheet";

export const Head = ({ title, children }: { title: string; children?: ReactNode }) => (
  <div className="head"><h2>{title}</h2>{children}</div>
);

export const Row = ({ bars }: { bars: Bar[] }) => <div className="row">{bars.map(b => <Poster key={b.id} bar={b} />)}</div>;
export const Grid = ({ bars }: { bars: Bar[] }) => <div className="grid">{bars.map(b => <Poster key={b.id} bar={b} />)}</div>;

export function Empty({ title, hint, log, children }: { title: string; hint: string; log?: boolean; children?: ReactNode }) {
  const setSheet = useSheet();
  return (
    <div className="empty">
      <b>{title}</b>{hint}
      {log && <><br /><button className="btn" onClick={() => setSheet({ type: "pick", mode: "log" })}>Log a bar</button></>}
      {children && <><br />{children}</>}
    </div>
  );
}

export function HomeTop({ current }: { current: "" | "reviews" | "lists" }) {
  const links = [["", "Bars"], ["reviews", "Reviews"], ["lists", "Lists"]];
  return (
    <>
      <header className="top"><img src={`${import.meta.env.BASE_URL}icon.svg`} alt="" /><span className="word">Lagerboxd</span></header>
      <nav className="seg" aria-label="Browse">
        {links.map(([h, t]) => <a key={h} href={`#/${h}`} aria-current={h === current ? "page" : undefined}>{t}</a>)}
      </nav>
    </>
  );
}

export function Histogram({ ratings }: { ratings: number[] }) {
  const n = Array<number>(10).fill(0);
  ratings.forEach(r => n[Math.round(r * 2) - 1]++);
  const max = Math.max(1, ...n);
  const avg = ratings.length ? (ratings.reduce((a, b) => a + b, 0) / ratings.length).toFixed(1) : "–";
  const label = n.map((c, i) => (c ? `${(i + 1) / 2} stars: ${c}` : "")).filter(Boolean).join(", ") || "No ratings yet";
  return (
    <div className="histo">
      <div className="bars" role="img" aria-label={label}>{n.map((c, i) => <i key={i} style={{ height: `${(c / max) * 100}%` }} />)}</div>
      <div className="avg">{avg}<small>{ratings.length ? plural(ratings.length, "rating") : "No ratings yet"}</small></div>
    </div>
  );
}
