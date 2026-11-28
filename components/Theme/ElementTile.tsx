type Props = {
  symbol: string;
  number: number | string;
  name?: string;
  /** Edge length in px. */
  size?: number;
  rotate?: number;
  className?: string;
};

/** A periodic-table style tile: atomic number, symbol and element name. */
export default function ElementTile({ symbol, number, name, size = 72, rotate = 0, className = "" }: Props) {
  return (
    <div
      aria-hidden="true"
      className={`element-tile ${className}`}
      style={{ width: size, transform: rotate ? `rotate(${rotate}deg)` : undefined }}
    >
      <span className="absolute font-semibold tabular" style={{ top: size * 0.08, left: size * 0.1, fontSize: size * 0.15 }}>
        {number}
      </span>
      <span className="font-bold tracking-tight" style={{ fontSize: size * 0.46, marginTop: size * 0.04 }}>
        {symbol}
      </span>
      {name && (
        <span className="font-medium opacity-85" style={{ fontSize: size * 0.12, marginTop: size * 0.05 }}>
          {name}
        </span>
      )}
    </div>
  );
}
