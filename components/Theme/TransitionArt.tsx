import type { CSSProperties } from "react";

import Config from "@/yigit433.config";
import type { Skin } from "./SkinProvider";
import Portal from "./Portal";
import { dripPath, seeded } from "./random";

/** Viewport size, where the transition started and a seed for its shapes. */
export type ArtProps = { vw: number; vh: number; x: number; y: number; seed: number };

const cssVars = (vars: Record<string, string | number>) => vars as CSSProperties;

/** Classic: an accent sheet, then a panel with the wordmark, slide up over the page. */
function ClassicArt() {
  return (
    <>
      <div className="rt-layer rt-classic-accent" />
      <div className="rt-layer rt-classic-panel">
        <div className="rt-hold flex flex-col items-center gap-5">
          <span className="display text-3xl md:text-4xl text-accent-gradient">{Config.siteName}</span>
          <span className="rt-bar" />
        </div>
      </div>
    </>
  );
}

/** Dexter: blood pours down over the page, drips leading the way. */
function BloodArt({ vw, vh, seed }: ArtProps) {
  const rand = seeded(seed);
  const count = Math.max(8, Math.round(vw / 46));
  const drips = Array.from({ length: count }, (_, i) => {
    const slot = 100 / count;
    const w = Math.round(12 + rand() * 18);
    return {
      left: slot * i + slot * (0.15 + rand() * 0.7),
      w,
      l: Math.round(Math.max(w * 2, vh * (0.05 + rand() * 0.2))),
    };
  });

  return (
    <div className="rt-blood">
      <div className="rt-blood-body">
        <span className="rt-hold hand text-4xl md:text-5xl text-[#f7efe9]/85">{Config.siteName}</span>
      </div>
      <div className="rt-blood-drips">
        {drips.map((d, i) => (
          <svg
            key={i}
            className="absolute top-0 overflow-visible"
            style={{ left: `${d.left}%`, marginLeft: -d.w / 2 }}
            width={d.w}
            height={d.l}
            viewBox={`0 0 ${d.w} ${d.l}`}
          >
            <path d={dripPath(d.w, d.l)} fill="var(--blood)" />
          </svg>
        ))}
      </div>
    </div>
  );
}

/** The Mentalist: a red smiley brush-painted onto cream paper. */
function MentalistArt() {
  const stroke = { fill: "none", stroke: "var(--smiley)", strokeLinecap: "round" as const, pathLength: 1 };
  return (
    <div className="rt-mentalist">
      <svg viewBox="0 0 200 230" className="rt-smiley w-[min(56vmin,300px)]">
        <path {...stroke} className="rt-paint rt-paint-ring" strokeWidth="12" d="M62 46.2 A76 76 0 1 1 138 177.8 A76 76 0 1 1 62 46.2" />
        <path {...stroke} className="rt-paint rt-paint-ring" strokeWidth="3" strokeOpacity="0.45" d="M59.7 54 A72 72 0 1 1 142.3 172 A72 72 0 1 1 59.7 54" />
        <path {...stroke} className="rt-paint rt-paint-eye" strokeWidth="13" d="M76 74 v16" />
        <path {...stroke} className="rt-paint rt-paint-eye rt-paint-eye-r" strokeWidth="13" d="M126 72 v16" />
        <path {...stroke} className="rt-paint rt-paint-mouth" strokeWidth="11" d="M54 120 Q100 172 148 118" />
        <path {...stroke} className="rt-paint rt-paint-drip" strokeWidth="6" d="M88 187 v28" />
        <path {...stroke} className="rt-paint rt-paint-drip rt-paint-drip-2" strokeWidth="5" d="M118 185 v18" />
      </svg>
    </div>
  );
}

const ELEMENTS =
  "H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr".split(" ");

/** Breaking Bad: a wall of periodic tiles flips in diagonally; "Loadium" glows in the middle. */
function ChemArt({ vw, vh }: ArtProps) {
  const size = vw < 640 ? 92 : 118;
  const cols = Math.ceil(vw / size);
  const rows = Math.ceil(vh / size);
  const step = 300 / (cols + rows);
  const centre = { r: Math.floor(rows / 2), c: Math.floor(cols / 2) };
  const tileSize = Math.min(vw / cols, vh / rows);

  return (
    <div
      className="rt-chem"
      style={{ gridTemplateColumns: `repeat(${cols}, 1fr)`, gridTemplateRows: `repeat(${rows}, 1fr)` }}
    >
      {Array.from({ length: rows * cols }, (_, i) => {
        const r = Math.floor(i / cols);
        const c = i % cols;
        const hot = r === centre.r && c === centre.c;
        return (
          <div
            key={i}
            className={`rt-tile${hot ? " rt-tile-hot" : ""}`}
            style={cssVars({ "--d": `${Math.round((r + c) * step)}ms`, fontSize: tileSize * 0.34 })}
          >
            <span className="rt-tile-n">{hot ? 433 : (i % ELEMENTS.length) + 1}</span>
            <span className="font-bold tracking-tight">{hot ? "Ld" : ELEMENTS[i % ELEMENTS.length]}</span>
            {hot && <span className="rt-tile-name">Loadium</span>}
          </div>
        );
      })}
    </div>
  );
}

/** Rick and Morty: a portal opens where you clicked and swallows the screen. */
function PortalArt({ vw, vh, x, y, seed }: ArtProps) {
  // The portal's body is ~36% of its width (minus rim wobble); size it so the
  // body reaches the farthest corner from the click.
  const reach = Math.hypot(Math.max(x, vw - x), Math.max(y, vh - y));
  const size = Math.ceil(reach * 2.96);

  return (
    <div className="rt-portal" style={{ left: x, top: y, width: size, height: size, marginLeft: -size / 2, marginTop: -size / 2 }}>
      <div className="rt-portal-spin h-full w-full">
        <Portal seed={seed} arms={7} animated={false} className="h-full w-full" />
      </div>
    </div>
  );
}

export default function TransitionArt({ skin, ...props }: ArtProps & { skin: Skin }) {
  switch (skin) {
    case "blood":
      return <BloodArt {...props} />;
    case "mentalist":
      return <MentalistArt />;
    case "chem":
      return <ChemArt {...props} />;
    case "portal":
      return <PortalArt {...props} />;
    default:
      return <ClassicArt />;
  }
}
