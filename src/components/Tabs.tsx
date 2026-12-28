import { Icon, type IconName } from "./Icon";
import { useSheet } from "./Sheet";

const tabFor = (page: string) => {
  if (["reviews", "lists", "list", "bar", "home"].includes(page)) return "";
  if (["been", "barlist", "likes"].includes(page)) return "profile";
  return page;
};

export function Tabs({ page }: { page: string }) {
  const setSheet = useSheet();
  const on = tabFor(page);
  const tab = (h: string, label: string, icon: IconName) => (
    <a href={`#/${h}`} aria-current={on === h ? "page" : undefined}><Icon name={icon} />{label}</a>
  );
  return (
    <nav id="tabs" aria-label="Main">
      {tab("", "Bars", "grid")}
      {tab("search", "Search", "search")}
      <button aria-label="Log a bar" onClick={() => setSheet({ type: "pick", mode: "log" })}><span className="plus"><Icon name="plus" /></span></button>
      {tab("diary", "Diary", "diary")}
      {tab("profile", "Profile", "person")}
    </nav>
  );
}
