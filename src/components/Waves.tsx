// Luminous flowing wave ribbons with a fan of thin lines, like the Neon mockup.
const fan = (n: number) =>
  Array.from({ length: n }).map((_, i) => {
    const t = i / (n - 1);
    const a = 150 + t * 70;
    return `M-40 ${a + 30} C 260 ${60 + t * 90}, 520 ${300 - t * 60}, 820 ${190 + t * 40} S 1280 ${20 + t * 120}, 1500 ${110 + t * 60}`;
  });

const ribbons = [
  { d: "M-40 210 C 260 40, 540 330, 860 190 S 1300 70, 1500 150", w: 5, o: 0.95 },
  { d: "M-40 235 C 280 80, 560 340, 880 215 S 1310 100, 1500 175", w: 2.5, o: 0.8 },
  { d: "M-40 255 C 300 120, 580 330, 900 240 S 1320 130, 1500 200", w: 1.5, o: 0.6 },
];

const Waves = ({ className = "bottom-0", height = 240, id = "wv" }: { className?: string; height?: number; id?: string }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 1440 360"
    preserveAspectRatio="none"
    className={`absolute inset-x-0 w-full pointer-events-none z-[1] ${className}`}
    style={{
      height: height * 1.5,
      maskImage: "linear-gradient(to bottom, transparent 0%, #000 30%, #000 70%, transparent 100%)",
      WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, #000 30%, #000 70%, transparent 100%)",
      mixBlendMode: "screen",
    }}
  >
    <defs>
      <linearGradient id={id} x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stopColor="#00e5ff" stopOpacity="0.15" />
        <stop offset="0.3" stopColor="#1ea8ff" stopOpacity="1" />
        <stop offset="0.65" stopColor="#7c5cff" stopOpacity="1" />
        <stop offset="1" stopColor="#b44cff" stopOpacity="0.3" />
      </linearGradient>
      <filter id={`${id}g`} x="-5%" y="-50%" width="110%" height="200%"><feGaussianBlur stdDeviation="7" /></filter>
    </defs>
    {/* soft glow underlay */}
    <g filter={`url(#${id}g)`} opacity="0.85">
      {ribbons.slice(0, 2).map((r, i) => (
        <path key={i} d={r.d} fill="none" stroke={`url(#${id})`} strokeWidth={r.w * 3} />
      ))}
    </g>
    {/* thin fan lines */}
    {fan(16).map((d, i) => (
      <path key={i} d={d} fill="none" stroke={`url(#${id})`} strokeWidth={0.7} opacity={0.18 + (i % 4) * 0.08} />
    ))}
    {/* bright ribbons */}
    {ribbons.map((r, i) => (
      <path key={`r${i}`} d={r.d} fill="none" stroke={`url(#${id})`} strokeWidth={r.w} opacity={r.o} />
    ))}
  </svg>
);

export default Waves;
