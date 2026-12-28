import { day, getBar, initial, web } from "../lib";
import { useStore } from "../store";
import type { Entry, Quote } from "../types";
import { Icon, Stars } from "./Icon";
import { Poster } from "./Poster";
import { useSheet } from "./Sheet";

export function Review({ review: r, withBar }: { review: Entry | Quote; withBar?: boolean }) {
  const { name } = useStore();
  const setSheet = useSheet();
  const bar = getBar(r.bar);
  const entry = "id" in r ? r : null;
  const quote = "id" in r ? null : r;
  const who = quote ? quote.author : name;
  return (
    <article className={withBar ? "rev with" : "rev"}>
      {withBar ? <Poster bar={bar} /> : <span className="ava" aria-hidden="true">{initial(who)}</span>}
      <div>
        {withBar && <h3><a href={`#/bar/${bar.id}`}>{bar.name}</a></h3>}
        <div className="by">
          <span>{entry ? "Logged" : "Review"} by <b>{who}</b></span>
          <Stars n={r.rating} />
          {entry?.like && <Icon name="heart" className="heart" />}
          {quote?.sample && <span className="badge">Sample</span>}
          {quote?.estimated && <span className="badge">Rating estimated from comment</span>}
        </div>
        {r.text && <p className="text">{r.text}</p>}
        <div className="more">
          {entry && <><span>{day(entry.date)}</span><button onClick={() => setSheet({ type: "log", bar: entry.bar, entry })}>Edit</button></>}
          {quote && web(quote.url) && <a href={web(quote.url)} target="_blank" rel="noopener">{`Read it on ${quote.source || "the original site"}`}</a>}
        </div>
      </div>
    </article>
  );
}
