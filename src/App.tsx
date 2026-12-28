import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { Sheet, SheetContext, type SheetContent } from "./components/Sheet";
import { Tabs } from "./components/Tabs";
import { barById } from "./lib";
import { BarPage } from "./pages/BarPage";
import { Diary } from "./pages/Diary";
import { Home } from "./pages/Home";
import { ListPage, Lists } from "./pages/Lists";
import { Missing } from "./pages/Missing";
import { Profile } from "./pages/Profile";
import { Reviews } from "./pages/Reviews";
import { Search } from "./pages/Search";
import { ShelfPage } from "./pages/ShelfPage";
import { useRoute, type Route } from "./router";
import { useToast } from "./toast";

function Page({ route: { key, arg } }: { route: Route }) {
  switch (key) {
    case "home": return <Home />;
    case "reviews": return <Reviews />;
    case "lists": return <Lists />;
    case "list": return <ListPage tag={arg} />;
    case "search": return <Search area={arg} />;
    case "bar": return <BarPage id={arg} />;
    case "diary": return <Diary />;
    case "profile": return <Profile />;
    case "been": return <ShelfPage title="Bars you've been to" shelf="been" hint="Mark a bar as Been and it lands here." />;
    case "barlist": return <ShelfPage title="Barlist" shelf="saved" hint="Save the bars you want to try next." />;
    case "likes": return <ShelfPage title="Likes" shelf="liked" hint="Tap the heart on a bar you like." />;
    default: return <Missing />;
  }
}

function Toast() {
  const { text, show } = useToast();
  return <div id="toast" role="status" className={show ? "show" : undefined}>{text}</div>;
}

export function App() {
  const route = useRoute();
  const [sheet, setSheet] = useState<SheetContent | null>(null);
  const closeSheet = useCallback(() => setSheet(null), []);
  const main = useRef<HTMLElement>(null);
  const visited = useRef(route.visit);

  useLayoutEffect(() => {
    const bar = route.key === "bar" && barById.get(route.arg);
    document.title = (bar ? bar.name + " on " : "") + "Lagerboxd";
    scrollTo(0, history.state?.y || 0);
    if (visited.current === route.visit) return;
    visited.current = route.visit;
    setSheet(null);
    main.current?.focus({ preventScroll: true });
  }, [route]);

  return (
    <SheetContext value={setSheet}>
      <main id="app" tabIndex={-1} ref={main}><Page key={route.visit} route={route} /></main>
      <Tabs page={route.key} />
      <Sheet content={sheet} onClose={closeSheet} />
      <Toast />
    </SheetContext>
  );
}
