import { useState } from "react";
import { CityMap } from "../components/CityMap";
import { Icon, type IconName } from "../components/Icon";
import { Drawn, Poster } from "../components/Poster";
import { Rater } from "../components/Rater";
import { Review } from "../components/Review";
import { useSheet } from "../components/Sheet";
import { Empty, Head, Histogram } from "../components/ui";
import { AREAS } from "../data/bars";
import { barById, host, LISTS, mine, quotes, scores, web } from "../lib";
import { goBack } from "../router";
import { rate, toggle, useStore } from "../store";
import type { Bar, Photo, Shelf } from "../types";
import { Missing } from "./Missing";

const Out = ({ href, children }: { href: string; children: string }) => <a href={href} target="_blank" rel="noopener">{children}</a>;

const Credit = ({ photo: p, end = "" }: { photo: Photo; end?: string }) => p.own
  ? <>Photo from <Out href={p.page}>{p.by}</Out>{end}</>
  : <>{`${p.cap}. Photo by `}<Out href={p.page}>{p.by}</Out>{`, ${p.lic}${end}`}</>;

const Link = ({ href, title, detail }: { href: string; title: string; detail: string }) => (
  <li><a href={href} target="_blank" rel="noopener">{title}<span>{detail}</span></a></li>
);

function Shot({ bar, photo: p, n }: { bar: Bar; photo: Photo; n: number }) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return (
    <figure>
      <img loading="lazy" src={p.src} alt={`${bar.name}, photo ${n}`} style={p.pos ? { objectPosition: p.pos } : undefined} onError={() => setFailed(true)} />
      <figcaption>{p.own ? <>From <Out href={p.page}>{host(p.page)}</Out></> : <Credit photo={p} />}</figcaption>
    </figure>
  );
}

export function BarPage({ id }: { id: string }) {
  const bar = barById.get(id);
  return bar ? <BarDetails bar={bar} /> : <Missing />;
}

function BarDetails({ bar: b }: { bar: Bar }) {
  const s = useStore();
  const setSheet = useSheet();
  const [coverFailed, setCoverFailed] = useState(false);
  const { id } = b;
  const photos = b.photos ?? [];
  const cover = photos[0] ?? AREAS[b.area];
  const rating = s.ratings[id] || 0;
  const logged = mine(s, id), shipped = quotes(id), count = logged.length + shipped.length;
  const where = encodeURIComponent(`${b.name} ${b.address || ""} Cambridge MA`), near = encodeURIComponent(`"${b.name}" Cambridge`);
  const act = (k: Shelf, on: string, off: string, icon: IconName) => {
    const has = s[k].includes(id);
    return <button data-k={k} aria-pressed={has} onClick={() => toggle(k, id)}><Icon name={icon} />{has ? on : off}</button>;
  };
  return (
    <>
      <div className="drop">
        <button className="back" aria-label="Back" onClick={goBack}><Icon name="back" /></button>
        {!coverFailed && <img src={cover.src} alt={cover.cap} onError={() => setCoverFailed(true)} />}
      </div>
      <div className="intro">
        <div><h1>{b.name}</h1><p>{b.kind}<br />{b.area === "East Cambridge" || b.area === "Alewife" ? b.area : `${b.area} Square`}</p></div>
        {photos.length ? <span className="poster"><Drawn bar={b} /></span> : <Poster bar={b} link={false} />}
      </div>
      <p className="blurb">{b.blurb}</p>
      {b.note && <p className="note">{b.note}</p>}
      <div className="panel">
        <div className="acts">{act("been", "Been", "Been", "pint")}{act("liked", "Liked", "Like", "heart")}{act("saved", "On barlist", "Barlist", "clock")}</div>
        <div className="ratebox">
          <p>{rating ? "Your rating" : "Rate"}</p>
          <Rater value={rating} onCommit={v => rate(id, v)} />
          <button className="clear" hidden={!rating} onClick={() => rate(id, 0)}>Clear</button>
        </div>
        <button className="btn" onClick={() => setSheet({ type: "log", bar: id })}>Review or log</button>
      </div>
      {photos.length > 1 && (
        <>
          <Head title="Photos"><span>{photos.length}</span></Head>
          <div className="shots" tabIndex={0} role="group" aria-label={`Photos of ${b.name}`}>{photos.map((p, i) => <Shot key={i} bar={b} photo={p} n={i + 1} />)}</div>
        </>
      )}
      <Head title="Ratings" /><Histogram ratings={scores(s, id)} />
      <Head title="Where to find it" /><CityMap bar={b} />
      <ul className="panel links" style={{ marginTop: 0 }}>
        {b.address && <li><div>Address<span>{b.address}</span></div></li>}
        {b.hours && <li><div>Hours<span>{b.hours}</span></div></li>}
        {web(b.site) && <Link href={web(b.site)} title="Website" detail={host(web(b.site))} />}
        {web(b.menu) && <Link href={web(b.menu)} title="Menu" detail={host(web(b.menu))} />}
        <Link href={`https://www.google.com/maps/search/?api=1&query=${where}`} title="Google Maps" detail="Directions and reviews" />
        <Link href={`https://www.reddit.com/search/?q=${near}`} title="Reddit" detail="What people say" />
      </ul>
      <Head title="Good for" />
      <div className="chips">
        {b.tags.map(t => LISTS.find(l => l[0] === t)).filter(l => l !== undefined).map(l => <a key={l[0]} className="chip" href={`#/list/${l[0]}`}>{l[1]}</a>)}
        <a className="chip" href={`#/search/${encodeURIComponent(b.area)}`}>{`More in ${b.area}`}</a>
      </div>
      <Head title="Reviews">{count > 0 && <span>{count}</span>}</Head>
      {logged.map(e => <Review key={e.id} review={e} />)}
      {shipped.map((r, i) => <Review key={`q${i}`} review={r} />)}
      {!count && <Empty title="No reviews yet" hint={`Been to ${b.name}? Say something about it.`} />}
      <p className="fine"><Credit photo={cover} end=". Map from " /><Out href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</Out>.</p>
    </>
  );
}
