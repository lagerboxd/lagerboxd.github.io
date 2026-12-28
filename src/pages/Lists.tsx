import { Poster } from "../components/Poster";
import { Grid, HomeTop } from "../components/ui";
import { LISTS, plural, tagged } from "../lib";
import { Missing } from "./Missing";

export const Lists = () => (
  <>
    <HomeTop current="lists" />
    {LISTS.map(([tag, title]) => {
      const bars = tagged(tag);
      return (
        <a key={tag} className="list" href={`#/list/${tag}`}>
          <span className="stack">{bars.slice(0, 4).map(b => <Poster key={b.id} bar={b} link={false} />)}</span>
          <span><h3>{title}</h3>{plural(bars.length, "bar")}</span>
        </a>
      );
    })}
  </>
);

export function ListPage({ tag }: { tag: string }) {
  const list = LISTS.find(l => l[0] === tag);
  if (!list) return <Missing />;
  const bars = tagged(tag);
  return (
    <>
      <h1 className="page-title">{list[1]}</h1>
      <p className="pad">{list[2]}</p>
      <p className="count">{plural(bars.length, "bar")}</p>
      <Grid bars={bars} />
    </>
  );
}
