import { useEffect, useState } from "react";

/* Hash router that remembers scroll position and in-app depth in history.state. */
export interface Route { key: string; arg: string; /** Goes up by one on every navigation. */ visit: number }

function parse(visit: number): Route {
  const [page, ...rest] = location.hash.replace(/^#\/?/, "").split("/");
  let arg = rest.join("/");
  try { arg = decodeURIComponent(arg); } catch { /* keep raw */ }
  return { key: page || "home", arg, visit };
}

let depth: number = history.state?.d || 0;
history.scrollRestoration = "manual";
if (!history.state) history.replaceState({ d: 0, y: 0 }, "");

export function goBack() {
  if (depth > 0) history.back();
  else location.hash = "#/";
}

export function useRoute(): Route {
  const [route, setRoute] = useState(() => parse(0));
  useEffect(() => {
    let timer: number | undefined;
    const onScroll = () => {
      clearTimeout(timer);
      const h = location.hash;
      timer = window.setTimeout(() => {
        if (h === location.hash) history.replaceState({ d: depth, y: scrollY }, "");
      }, 120);
    };
    const onHash = () => {
      clearTimeout(timer);
      if (history.state) depth = history.state.d || 0;
      else history.replaceState({ d: ++depth, y: 0 }, "");
      setRoute(r => parse(r.visit + 1));
    };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("hashchange", onHash);
    return () => {
      clearTimeout(timer);
      removeEventListener("scroll", onScroll);
      removeEventListener("hashchange", onHash);
    };
  }, []);
  return route;
}
