/** Fixed background for the Breaking Bad skin: drifting lab smoke and a faint molecule. */
export default function ChemBackdrop() {
  // Three fused hexagons with a short side chain, drawn as a skeletal formula.
  const r = 34;
  const hex = (cx: number, cy: number) =>
    Array.from({ length: 6 }, (_, i) => {
      const a = (Math.PI / 3) * i + Math.PI / 6;
      return `${Math.round((cx + r * Math.cos(a)) * 10) / 10},${Math.round((cy + r * Math.sin(a)) * 10) / 10}`;
    }).join(" ");
  const w = r * Math.sqrt(3);

  return (
    <div aria-hidden="true" className="skin-chem">
      <div
        className="chem-smoke"
        style={{ top: "-12vh", right: "-8vw", width: "55vw", height: "50vh", background: "radial-gradient(circle, var(--chem-green), transparent 70%)" }}
      />
      <div
        className="chem-smoke"
        style={{ bottom: "-15vh", left: "-10vw", width: "50vw", height: "45vh", background: "radial-gradient(circle, var(--crystal), transparent 70%)", animationDelay: "-9s" }}
      />
      <svg
        className="molecule-watermark pointer-events-none fixed bottom-6 left-4 -z-10 w-[min(36vw,380px)]"
        viewBox="0 0 260 170"
        style={{ color: "var(--accent)" }}
      >
        <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round">
          <polygon points={hex(60, 90)} />
          <polygon points={hex(60 + w, 90)} />
          <polygon points={hex(60 + w * 1.5, 90 - r * 1.5)} />
          <circle cx={60} cy={90} r={r * 0.55} />
          <path d={`M${60 + w * 1.5 + w / 2} ${90 - r * 1.5 - r / 2} l30 -18 l30 18`} />
          <path d={`M${60 - w / 2} ${90 + r / 2} l-26 16`} />
        </g>
        <g fill="currentColor">
          <circle cx={60 + w * 1.5 + w / 2 + 60} cy={90 - r * 1.5 - r / 2} r="5" />
          <circle cx={60 - w / 2 - 26} cy={90 + r / 2 + 16} r="5" />
        </g>
      </svg>
    </div>
  );
}
