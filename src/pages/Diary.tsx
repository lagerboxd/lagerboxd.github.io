import { Fragment } from "react";
import { Icon, Stars } from "../components/Icon";
import { Poster } from "../components/Poster";
import { useSheet } from "../components/Sheet";
import { Empty } from "../components/ui";
import { getBar, month, newestFirst } from "../lib";
import { useStore } from "../store";

export function Diary() {
  const entries = newestFirst(useStore().entries);
  const setSheet = useSheet();
  return (
    <>
      <h1 className="page-title">Diary</h1>
      {entries.map((e, i) => {
        const bar = getBar(e.bar), m = month(e.date);
        return (
          <Fragment key={e.id}>
            {(i === 0 || month(entries[i - 1].date) !== m) && <h2 className="month">{m}</h2>}
            <button className="day" onClick={() => setSheet({ type: "log", bar: e.bar, entry: e })}>
              <span className="n">{Number(e.date.slice(8))}</span>
              <Poster bar={bar} link={false} />
              <span><h3>{bar.name}</h3><span className="by"><Stars n={e.rating} />{e.like && <Icon name="heart" className="heart" />}{e.text && <span>Reviewed</span>}</span></span>
            </button>
          </Fragment>
        );
      })}
      {!entries.length && <Empty title="Nothing logged yet" hint="Every bar you log shows up here by date." log />}
    </>
  );
}
