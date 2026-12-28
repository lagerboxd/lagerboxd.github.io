import { Stars } from "../components/Icon";
import { Poster } from "../components/Poster";
import { Empty } from "../components/ui";
import { getBar } from "../lib";
import { useStore } from "../store";
import type { Shelf } from "../types";

export function ShelfPage({ title, shelf, hint }: { title: string; shelf: Shelf; hint: string }) {
  const s = useStore();
  const ids = [...s[shelf]].reverse();
  return (
    <>
      <h1 className="page-title">{title}</h1>
      {ids.length
        ? <div className="grid">{ids.map(id => <div key={id}><Poster bar={getBar(id)} /><div className="under"><Stars n={s.ratings[id]} dim /></div></div>)}</div>
        : <Empty title="Nothing here yet" hint={hint}><a className="btn" href="#/search">Find a bar</a></Empty>}
    </>
  );
}
