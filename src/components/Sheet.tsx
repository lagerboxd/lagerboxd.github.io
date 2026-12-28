import { createContext, use, useLayoutEffect, useRef, useState, type FormEvent } from "react";
import { getBar, localToday, match } from "../lib";
import { addFavorite, deleteEntry, rename, saveEntry, useStore } from "../store";
import { toast } from "../toast";
import type { Entry } from "../types";
import { Icon } from "./Icon";
import { Poster } from "./Poster";
import { Rater } from "./Rater";
import { Empty } from "./ui";

export type SheetContent =
  | { type: "log"; bar: string; entry?: Entry }
  | { type: "pick"; mode: "log" | "fav" }
  | { type: "name" };

export const SheetContext = createContext<(s: SheetContent | null) => void>(() => {});
/** Returns a function that opens a sheet, or closes it when given null. */
export const useSheet = () => use(SheetContext);

export function Sheet({ content, onClose }: { content: SheetContent | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const el = ref.current!;
    if (!content) { if (el.open) el.close(); return; }
    if (!el.open) el.showModal();
    el.scrollTop = 0;
  }, [content]);
  return (
    <dialog id="sheet" ref={ref} onClose={onClose} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      {content?.type === "log" && <LogSheet bar={content.bar} entry={content.entry} onClose={onClose} />}
      {content?.type === "pick" && <PickSheet mode={content.mode} onClose={onClose} />}
      {content?.type === "name" && <NameSheet onClose={onClose} />}
    </dialog>
  );
}

function LogSheet({ bar: id, entry, onClose }: { bar: string; entry?: Entry; onClose: () => void }) {
  const s = useStore();
  const bar = getBar(id);
  const [rating, setRating] = useState(entry ? entry.rating : s.ratings[id] || 0);
  const [like, setLike] = useState(entry ? !!entry.like : s.liked.includes(id));
  const [confirming, setConfirming] = useState(false);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const ok = saveEntry({ bar: id, date: String(f.get("date")), rating, like, text: String(f.get("text")).trim() }, entry?.id);
    onClose();
    if (ok) toast(entry ? "Entry saved" : `${bar.name} logged`);
  };
  const remove = () => {
    if (!confirming) return setConfirming(true);
    deleteEntry(entry!.id);
    onClose();
    toast("Entry deleted");
  };

  return (
    <form onSubmit={submit}>
      <div className="bar"><button type="button" onClick={onClose}>Cancel</button><h2>{entry ? "Edit entry" : "I went to…"}</h2><button className="go">Save</button></div>
      <div className="form">
        <div className="what"><Poster bar={bar} link={false} /><div><h3>{bar.name}</h3>{bar.kind}</div></div>
        <label>Date<input type="date" name="date" required max={localToday()} defaultValue={entry ? entry.date : localToday()} /></label>
        <div className="rl">
          <div><Rater value={rating} onCommit={setRating} /><button type="button" className="clear" hidden={!rating} onClick={() => setRating(0)}>Clear</button></div>
          <button type="button" className="like" aria-pressed={like} aria-label="Like" onClick={() => setLike(!like)}><Icon name="heart" /></button>
        </div>
        <textarea name="text" maxLength={5000} placeholder="Add a review…" aria-label="Review" defaultValue={entry?.text} />
        {entry && <button type="button" className="danger" onClick={remove}>{confirming ? "Tap again to delete for good" : "Delete this entry"}</button>}
      </div>
    </form>
  );
}

function PickSheet({ mode, onClose }: { mode: "log" | "fav"; onClose: () => void }) {
  const setSheet = useSheet();
  const [q, setQ] = useState("");
  const found = match(q);
  const pick = (id: string) => {
    if (mode === "log") return setSheet({ type: "log", bar: id });
    addFavorite(id);
    onClose();
  };
  return (
    <>
      <div className="bar"><button onClick={onClose}>Cancel</button><h2>{mode === "log" ? "Log a bar" : "Pick a favorite"}</h2><span style={{ minWidth: 52 }} /></div>
      <div className="form" style={{ paddingBottom: 12 }}>
        <input className="field" type="search" style={{ background: "#14181c" }} placeholder="Name of bar" aria-label="Find a bar" autoComplete="off" value={q} onChange={e => setQ(e.target.value)} />
      </div>
      <div className="pick">
        {found.map(b => (
          <button key={b.id} onClick={() => pick(b.id)}><Poster bar={b} link={false} /><span><b>{b.name}</b>{`${b.kind}, ${b.area}`}</span></button>
        ))}
        {!found.length && <Empty title="No bars match" hint="Try a shorter name." />}
      </div>
    </>
  );
}

function NameSheet({ onClose }: { onClose: () => void }) {
  const { name } = useStore();
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const n = String(new FormData(e.currentTarget).get("name")).trim();
    if (!n) return;
    rename(n);
    onClose();
  };
  return (
    <form onSubmit={submit}>
      <div className="bar"><button type="button" onClick={onClose}>Cancel</button><h2>Your name</h2><button className="go">Save</button></div>
      <div className="form"><input className="field" style={{ background: "#14181c" }} name="name" maxLength={30} required aria-label="Your name" defaultValue={name === "You" ? "" : name} /></div>
    </form>
  );
}
