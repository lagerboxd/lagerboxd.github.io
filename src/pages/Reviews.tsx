import { Review } from "../components/Review";
import { Empty, HomeTop } from "../components/ui";
import { newestFirst, quotes } from "../lib";
import { useStore } from "../store";

export function Reviews() {
  const { entries } = useStore();
  const logged = newestFirst(entries.filter(e => e.text));
  const shipped = quotes();
  return (
    <>
      <HomeTop current="reviews" />
      {logged.map(e => <Review key={e.id} review={e} withBar />)}
      {shipped.map((r, i) => <Review key={`q${i}`} review={r} withBar />)}
      {!logged.length && !shipped.length && <Empty title="No reviews yet" hint="Log a bar and write a line about it." log />}
    </>
  );
}
