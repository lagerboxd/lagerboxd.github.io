import { useState } from "react";
import { Empty, Grid } from "../components/ui";
import { AREAS } from "../data/bars";
import { match, plural } from "../lib";

// Remembered while you browse away from the page and back.
let last = { q: "", area: "" };

export function Search({ area }: { area: string }) {
  const [filter, setFilter] = useState(() => (Object.hasOwn(AREAS, area) ? (last = { ...last, area }) : last));
  const change = (next: Partial<typeof last>) => setFilter((last = { ...last, ...next }));
  const pickArea = (a: string) => {
    change({ area: a });
    history.replaceState(history.state, "", "#/search");
  };
  const found = match(filter.q).filter(b => !filter.area || b.area === filter.area);
  return (
    <>
      <h1 className="page-title">Search</h1>
      <div className="find"><input className="field" type="search" placeholder="Name, street or type of bar" aria-label="Search bars" autoComplete="off" value={filter.q} onChange={e => change({ q: e.target.value })} /></div>
      <div className="chips scroll">
        {["", ...Object.keys(AREAS)].map(a => <button key={a} className="chip" aria-pressed={filter.area === a} onClick={() => pickArea(a)}>{a || "All"}</button>)}
      </div>
      <div>
        {found.length
          ? <><p className="count" role="status">{plural(found.length, "bar")}</p><Grid bars={found} /></>
          : <Empty title="No bars match" hint="Try a shorter name or a different neighborhood." />}
      </div>
    </>
  );
}
