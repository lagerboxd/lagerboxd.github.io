import { MAP } from "../data/map";
import type { Bar } from "../types";

const STAR = Array.from({ length: 10 }, (_, i) => {
  const r = i % 2 ? 4.6 : 11, a = Math.PI * (i / 5 - 0.5);
  return `${(r * Math.cos(a)).toFixed(1)},${(r * Math.sin(a)).toFixed(1)}`;
}).join(" ");

export function CityMap({ bar }: { bar: Bar }) {
  if (!bar.lat || !bar.lon) return null;
  const x = MAP.pad + (Number(bar.lon) - MAP.lon) * MAP.kx, y = MAP.pad + (MAP.lat - Number(bar.lat)) * MAP.ky;
  // Keep the name inside the frame, and above the star when the star is near the bottom.
  const half = bar.name.length * 6.6 + 8;
  const tx = Math.min(Math.max(x, half), MAP.w - half), ty = y > MAP.h - 50 ? y - 25 : y + 38;
  return (
    <svg className="map" viewBox={`0 0 ${MAP.w} ${MAP.h}`} role="img" aria-label={`Map of Cambridge with a star at ${bar.name}`}>
      <clipPath id="city"><path d={MAP.land} /></clipPath>
      <path className="land" d={MAP.land} />
      <g clipPath="url(#city)">
        <path className="street" d={MAP.streets} /><path className="main" d={MAP.main} /><path className="water" d={MAP.water} />
      </g>
      <polygon className="star" points={STAR} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(1.6)`} />
      <text x={tx.toFixed(1)} y={ty.toFixed(1)}>{bar.name}</text>
    </svg>
  );
}
