import { useState, type ReactNode } from "react";
import type { Bar, Motif } from "../types";

/* ---------- drawn posters ---------- */
const INK: [string, string, string][] = [["#c8452f","#f6e3b8","#2a1512"],["#e8b23a","#2b2118","#fff4d6"],["#1f6f5c","#f3d9a0","#0c2a24"],["#26407a","#f2b8a0","#0f1a36"],["#7b2d43","#f4c9b5","#2c0e18"],["#d9d2bd","#23303a","#b5442c"],["#e07a3f","#1f2a3d","#ffe6c2"],["#3d3a5c","#f0c75e","#191730"]];
const MOTIF: Record<Motif, (a: string, b: string) => ReactNode> = {
  pint: (a, b) => <><path d="M58 62h84l-12 128H70z" fill={a}/><path d="M52 62a16 16 0 0 1 18-22 20 20 0 0 1 34-8 22 22 0 0 1 34 10 14 14 0 0 1 10 20z" fill={b}/></>,
  coupe: (a, b) => <><path d="M34 56h132c0 38-28 62-66 62S34 94 34 56z" fill={a}/><path d="M96 116h8v66h28v8H68v-8h28z" fill={a}/><circle cx="142" cy="50" r="17" fill={b}/></>,
  wine: (a, b) => <><path d="M62 34h76c10 52-8 84-38 84S52 86 62 34z" fill={a}/><path d="M58 68h84c-2 30-18 46-42 46S60 98 58 68z" fill={b}/><path d="M96 116h8v66h30v8H66v-8h30z" fill={a}/></>,
  tiki: (a, b) => <><path d="M60 40h80l-6 150H66z" fill={a}/><path d="M70 70h24l-4 20H74zM106 70h24l-4 20h-16zM76 128h48v32H76z" fill={b}/><path d="M96 90h8v26h-8z" fill={b}/><path d="M120 40l26-32 8 6-22 26z" fill={b}/></>,
  mic: (a, b) => <><rect x="72" y="24" width="56" height="92" rx="28" fill={a}/><path d="M72 52h56v8H72zM72 72h56v8H72z" fill={b}/><path d="M54 84h10c0 26 14 40 36 40s36-14 36-40h10c0 30-16 46-41 49v41h31v10H64v-10h31v-41c-25-3-41-19-41-49z" fill={a}/></>,
  record: (a, b) => <><circle cx="100" cy="106" r="80" fill={a}/><circle cx="100" cy="106" r="60" fill="none" stroke={b} strokeWidth="1.500"/><circle cx="100" cy="106" r="47" fill="none" stroke={b} strokeWidth="1.500"/><circle cx="100" cy="106" r="27" fill={b}/><circle cx="100" cy="106" r="5" fill={a}/></>,
  disco: (a, b) => <><path d="M98 0h4v36h-4z" fill={a}/><circle cx="100" cy="108" r="74" fill={a}/><g fill="none" stroke={b} strokeWidth="4"><ellipse cx="100" cy="108" rx="26" ry="74"/><ellipse cx="100" cy="108" rx="54" ry="74"/><path d="M26 108h148M36 72h128M36 144h128M100 34v148"/></g></>,
  arcade: (a, b) => <><path d="M40 90h28V62h24V34h16v28h24v28h28v56h-24v28h-24v-28H88v28H64v-28H40z" fill={a}/><path d="M70 94h20v22H70zM110 94h20v22h-20z" fill={b}/></>,
  eight: (a, b) => <><circle cx="100" cy="106" r="78" fill={b}/><circle cx="100" cy="90" r="36" fill={a}/><circle cx="100" cy="79" r="8" fill="none" stroke={b} strokeWidth="6"/><circle cx="100" cy="99" r="11" fill="none" stroke={b} strokeWidth="6"/></>,
  whiskey: (a, b) => <><path d="M46 60h108l-10 126H56z" fill={a}/><path d="M52 122h96l-4 54H57z" fill={b}/><path d="M78 92l34-8 10 34-34 8z" fill={b} opacity=".550"/></>
};
const FACE: Partial<Record<Motif, [string, number]>> = { mic: ["Bungee", .74], disco: ["Bungee", .74], arcade: ["Bungee", .74], eight: ["Bungee", .74], coupe: ["Limelight", .64], wine: ["Limelight", .64], record: ["Limelight", .64] };

export function Drawn({ bar }: { bar: Bar }) {
  let h = 0;
  for (const c of bar.id) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const [bg, fg, alt] = INK[h % INK.length];
  const [face, adv] = FACE[bar.motif] ?? ["Alfa Slab One", 0.68];
  const lines: string[] = [];
  for (const w of bar.name.split(" ")) {
    const last = lines.length - 1;
    if (last >= 0 && (lines[last] + " " + w).length <= 10) lines[last] += " " + w;
    else lines.push(w);
  }
  const size = Math.min(34, 176 / (Math.max(...lines.map(l => l.length)) * adv), 84 / lines.length);
  return (
    <svg viewBox="0 0 200 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <path fill={bg} d="M0 0h200v300H0z" />
      {MOTIF[bar.motif](fg, alt)}
      <text fill={fg} fontFamily={`'${face}',serif`} fontSize={size.toFixed(1)}>
        {lines.map((l, i) => <tspan key={i} x="12" y={288 - (lines.length - 1 - i) * size * 1.02}>{l}</tspan>)}
      </text>
    </svg>
  );
}

// Ask image hosts that can resize for a poster-sized copy.
const small = (u: string) => u.replace(/format=\d+w/, "format=500w").replace(/([?&])w=1200&/, "$1w=640&").replace("&h=600", "&h=960").replace("w_1200,h_800", "w_500,h_750");

function Art({ bar }: { bar: Bar }) {
  // If a photo can't load, fall back to the drawn poster.
  const [failed, setFailed] = useState(false);
  const photo = bar.photos?.[0];
  if (!photo || failed) return <Drawn bar={bar} />;
  return (
    <>
      <img loading="lazy" src={small(photo.src)} alt="" onError={() => setFailed(true)} />
      <span className="shade" />
      <span className="cap">{bar.name}</span>
    </>
  );
}

export function Poster({ bar, link = true }: { bar: Bar; link?: boolean }) {
  return link
    ? <a className="poster" href={`#/bar/${bar.id}`} aria-label={bar.name}><Art bar={bar} /></a>
    : <span className="poster"><Art bar={bar} /></span>;
}
