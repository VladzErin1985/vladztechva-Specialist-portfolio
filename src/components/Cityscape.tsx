// Holographic city skyline for the hero background (Neon mockup look).
// Deterministic, so server/client output is identical.
const rng = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};

type B = { x: number; w: number; h: number; spire: boolean };

const makeLayer = (seed: number, count: number, minH: number, maxH: number): B[] => {
  const r = rng(seed);
  const out: B[] = [];
  let x = -20;
  for (let i = 0; i < count; i++) {
    const w = 26 + r() * 54;
    out.push({ x, w, h: minH + r() * (maxH - minH), spire: r() > 0.72 });
    x += w + 4 + r() * 10;
  }
  return out;
};

const Layer = ({ items, base, id, stroke, fillOp, windows }: { items: B[]; base: number; id: string; stroke: number; fillOp: number; windows: boolean }) => (
  <g>
    {items.map((b, i) => {
      const top = base - b.h;
      return (
        <g key={i}>
          <rect x={b.x} y={top} width={b.w} height={b.h} fill={`url(#${id}f)`} fillOpacity={fillOp} stroke={`url(#${id}s)`} strokeWidth={stroke} />
          {b.spire && <line x1={b.x + b.w / 2} y1={top} x2={b.x + b.w / 2} y2={top - 34} stroke="#38e8ff" strokeWidth={stroke} opacity={0.8} />}
          {windows &&
            Array.from({ length: Math.floor(b.h / 16) }).map((_, k) => (
              <line key={k} x1={b.x + 4} x2={b.x + b.w - 4} y1={top + 10 + k * 16} y2={top + 10 + k * 16} stroke="#38e8ff" strokeWidth={0.5} opacity={0.22 + ((i * 7 + k * 3) % 5) * 0.06} strokeDasharray={`${2 + ((i + k) % 4)} ${3 + ((i * k) % 3)}`} />
            ))}
        </g>
      );
    })}
  </g>
);

const Cityscape = ({ className = "" }: { className?: string }) => {
  const back = makeLayer(11, 34, 140, 360);
  const mid = makeLayer(29, 26, 90, 280);
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1500 520"
      preserveAspectRatio="xMidYMax slice"
      className={`pointer-events-none ${className}`}
    >
      <defs>
        {["cb", "cm"].map((id) => (
          <g key={id}>
            <linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#38e8ff" stopOpacity="0.95" />
              <stop offset="1" stopColor="#6d5cff" stopOpacity="0.05" />
            </linearGradient>
            <linearGradient id={`${id}f`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#1fb6ff" stopOpacity="0.55" />
              <stop offset="1" stopColor="#1fb6ff" stopOpacity="0" />
            </linearGradient>
          </g>
        ))}
        <filter id="cblur"><feGaussianBlur stdDeviation="2.5" /></filter>
        <filter id="cglow"><feGaussianBlur stdDeviation="5" /></filter>
      </defs>
      <g filter="url(#cblur)" opacity="0.55">
        <Layer items={back} base={520} id="cb" stroke={1} fillOp={0.35} windows={false} />
      </g>
      <g opacity="0.85">
        <Layer items={mid} base={520} id="cm" stroke={1.1} fillOp={0.3} windows />
      </g>
      <g filter="url(#cglow)" opacity="0.4">
        <Layer items={mid} base={520} id="cm" stroke={2} fillOp={0} windows={false} />
      </g>
    </svg>
  );
};

export default Cityscape;
