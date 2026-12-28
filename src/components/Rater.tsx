import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { FiveStars } from "./Icon";

const at = (el: Element, x: number) => {
  const r = el.getBoundingClientRect();
  return Math.min(5, Math.max(0.5, Math.ceil(((x - r.left) / r.width) * 10) / 2));
};

/** Star input. Shows the value while dragging and reports it on release. */
export function Rater({ value, onCommit }: { value: number; onCommit: (v: number) => void }) {
  const [draft, setDraft] = useState<number | null>(null);
  const stop = useRef<(() => void) | null>(null);
  const commit = useRef(onCommit);
  useEffect(() => { commit.current = onCommit; });
  useEffect(() => () => stop.current?.(), []);

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    stop.current?.();
    const el = e.currentTarget;
    let v = at(el, e.clientX);
    setDraft(v);
    // Listen on the document so the drag can leave the stars.
    const events = new AbortController();
    const end = () => { events.abort(); stop.current = null; };
    stop.current = end;
    const { signal } = events;
    document.addEventListener("pointermove", m => { v = at(el, m.clientX); setDraft(v); }, { signal });
    document.addEventListener("pointerup", () => { end(); setDraft(null); commit.current(v); }, { signal });
    document.addEventListener("pointercancel", () => { end(); setDraft(null); }, { signal });
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const steps: Record<string, number> = { ArrowRight: value + 0.5, ArrowUp: value + 0.5, ArrowLeft: value - 0.5, ArrowDown: value - 0.5, Home: 0, End: 5 };
    const n = steps[e.key];
    if (n === undefined) return;
    e.preventDefault();
    onCommit(Math.min(5, Math.max(0, n)));
  };

  const v = draft ?? value;
  return (
    <div className="rate" role="slider" tabIndex={0} aria-label="Rating" aria-valuemin={0} aria-valuemax={5} aria-valuenow={v}
      aria-valuetext={v ? `${v} stars` : "Not rated"} onPointerDown={onPointerDown} onKeyDown={onKeyDown}>
      <FiveStars /><span className="on" style={{ width: `${v * 20}%` }}><FiveStars /></span>
    </div>
  );
}
