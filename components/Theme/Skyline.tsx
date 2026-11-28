import { seeded } from "./random";

const W = 1440;
const H = 240;

type Building = { x: number; w: number; h: number; tower: boolean; antenna: boolean };

function row(rand: () => number, min: number, max: number, wMin: number, wMax: number): Building[] {
  const buildings: Building[] = [];
  for (let x = -20; x < W; ) {
    const w = Math.round(wMin + rand() * (wMax - wMin));
    buildings.push({
      x,
      w,
      h: Math.round(min + rand() * (max - min)),
      tower: rand() < 0.18,
      antenna: rand() < 0.22,
    });
    x += w + Math.round(rand() * 6);
  }
  return buildings;
}

/**
 * A city skyline along the bottom of the screen (Spider-Man): a far row and
 * a near row of buildings, water towers and antennas on some roofs, and,
 * at night, a few lit windows. Static, painted once.
 */
export default function Skyline({ seed = 1, className = "" }: { seed?: number; className?: string }) {
  const rand = seeded(seed);
  const far = row(rand, 70, 190, 46, 96);
  const near = row(rand, 34, 130, 56, 118);

  const shape = (b: Building) => {
    const top = H - b.h;
    let d = `M${b.x} ${H}V${top}H${b.x + b.w}V${H}Z`;
    if (b.tower) {
      // A water tower: legs, a tank and a pointed roof.
      const cx = b.x + b.w * (0.3 + rand() * 0.4);
      d += `M${cx - 8} ${top}V${top - 8}H${cx + 8}V${top}ZM${cx - 10} ${top - 8}V${top - 22}H${cx + 10}V${top - 8}Z`;
      d += `M${cx - 11} ${top - 22}L${cx} ${top - 30}L${cx + 11} ${top - 22}Z`;
    }
    if (b.antenna) {
      const ax = b.x + Math.round(b.w * (0.2 + rand() * 0.6));
      d += `M${ax - 1} ${top}V${top - 18 - Math.round(rand() * 16)}H${ax + 1}V${top}Z`;
    }
    return d;
  };

  let windows = "";
  for (const b of near) {
    for (let y = H - b.h + 8; y < H - 8; y += 12) {
      for (let x = b.x + 6; x < b.x + b.w - 6; x += 9) {
        if (rand() < 0.16) windows += `M${x} ${y}h3v4h-3Z`;
      }
    }
  }

  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMax slice"
      className={`skyline ${className}`}
      fill="currentColor"
    >
      <path d={far.map(shape).join("")} opacity="0.55" />
      <path d={near.map(shape).join("")} />
      <path d={windows} className="skyline-windows" />
    </svg>
  );
}
