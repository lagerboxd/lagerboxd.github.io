const I = {
  star: "M12 1.8l3.1 6.6 7.2.9-5.3 5 1.4 7.1L12 17.9l-6.4 3.5L7 14.3l-5.3-5 7.2-.9z",
  heart: "M12 21S2.5 15.2 2.5 8.6A5.1 5.1 0 0 1 12 6a5.1 5.1 0 0 1 9.500 2.600C21.500 15.200 12 21 12 21z",
  pint: "M5.500 3h13l-1.700 18H7.200z",
  clock: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1.200 10.700L8 15.800l-1-1.700 4-2.400V6h2.200z",
  grid: "M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z",
  search: "M10 2a8 8 0 1 0 4.900 14.300l5.400 5.400 1.400-1.400-5.400-5.400A8 8 0 0 0 10 2zm0 2a6 6 0 1 1 0 12 6 6 0 0 1 0-12z",
  plus: "M10.500 4h3v6.500H20v3h-6.500V20h-3v-6.500H4v-3h6.500z",
  diary: "M5 2h14v20H5zM8 6v2h8V6zm0 5v2h8v-2z",
  person: "M12 2a5 5 0 1 1 0 10 5 5 0 0 1 0-10zM2.500 22c0-5 4-8 9.500-8s9.500 3 9.500 8z",
  back: "M15.500 3.500L7 12l8.500 8.500 1.800-1.800L10.600 12l6.700-6.700z"
};
export type IconName = keyof typeof I;

export const Icon = ({ name, className }: { name: IconName; className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={I[name]} /></svg>
);

export const FiveStars = () => <>{[0, 1, 2, 3, 4].map(i => <Icon key={i} name="star" />)}</>;

export function Stars({ n, dim }: { n?: number; dim?: boolean }) {
  if (!n) return null;
  return (
    <span className={dim ? "stars dim" : "stars"} role="img" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: Math.floor(n) }, (_, i) => <Icon key={i} name="star" />)}
      {n % 1 ? <svg viewBox="0 0 12 24" style={{ width: 6.5 }} fill="currentColor" aria-hidden="true"><path d={I.star} /></svg> : null}
    </span>
  );
}
