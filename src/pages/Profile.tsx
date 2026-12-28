import { Stars } from "../components/Icon";
import { Poster } from "../components/Poster";
import { useSheet } from "../components/Sheet";
import { Head, Histogram } from "../components/ui";
import { getBar, initial, newestFirst } from "../lib";
import { removeFavorite, useStore } from "../store";

export function Profile() {
  const s = useStore();
  const setSheet = useSheet();
  const recent = newestFirst(s.entries).slice(0, 4);
  const stat = (n: number, label: string, page: string) => <a href={`#/${page}`}><b>{n}</b>{label}</a>;
  return (
    <>
      <header className="me">
        <span className="ava" aria-hidden="true">{initial(s.name)}</span>
        <div><h1>{s.name}</h1><button onClick={() => setSheet({ type: "name" })}>Change name</button></div>
      </header>
      <div className="stats">
        {stat(s.been.length, "Bars", "been")}{stat(s.entries.length, "Diary", "diary")}{stat(s.saved.length, "Barlist", "barlist")}{stat(s.liked.length, "Likes", "likes")}
      </div>
      <Head title="Favorite bars" />
      <div className="four">
        {[0, 1, 2, 3].map(i => {
          const id = s.favs[i];
          if (!id) return <button key={i} className="slot" aria-label="Add a favorite bar" onClick={() => setSheet({ type: "pick", mode: "fav" })}>+</button>;
          const bar = getBar(id);
          return <div key={id}><Poster bar={bar} /><button className="clear" aria-label={`Remove ${bar.name} from favorites`} onClick={() => removeFavorite(id)}>Remove</button></div>;
        })}
      </div>
      {recent.length > 0 && (
        <>
          <Head title="Recent activity"><a href="#/diary">Diary</a></Head>
          <div className="four">{recent.map(e => <div key={e.id}><Poster bar={getBar(e.bar)} /><div className="under"><Stars n={e.rating} dim /></div></div>)}</div>
        </>
      )}
      <Head title="Your ratings" />
      <Histogram ratings={Object.values(s.ratings)} />
      <p className="fine">Your diary, ratings and lists are saved in this browser only. Clearing your browser data erases them.</p>
    </>
  );
}
