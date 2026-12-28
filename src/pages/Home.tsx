import { Fragment } from "react";
import { Grid, Head, HomeTop, Row } from "../components/ui";
import { AREAS, BARS } from "../data/bars";
import { az, LISTS, tagged } from "../lib";

const start = BARS.filter(b => b.photos).filter((_, i) => i % 3 === 0).slice(0, 12);
const everyBar = [...BARS].sort(az);
const featured = LISTS.slice(0, 3).map(([tag, title]) => ({
  tag,
  title,
  bars: tagged(tag).filter(b => !start.includes(b)).sort((a, b) => Number(!!b.photos) - Number(!!a.photos)).slice(0, 12),
}));

export const Home = () => (
  <>
    <HomeTop current="" />
    <Head title="Start here" /><Row bars={start} />
    {featured.map(l => (
      <Fragment key={l.tag}><Head title={l.title}><a href={`#/list/${l.tag}`}>See all</a></Head><Row bars={l.bars} /></Fragment>
    ))}
    <Head title="By neighborhood" />
    <div className="chips">{Object.keys(AREAS).map(a => <a key={a} className="chip" href={`#/search/${encodeURIComponent(a)}`}>{a}</a>)}</div>
    <Head title="Every bar"><span>{BARS.length}</span></Head>
    <Grid bars={everyBar} />
    <p className="fine">Bar locations and most hours come from <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a>. Hours change, so check with the bar before you go.</p>
  </>
);
