const Waves = ({ className = "bottom-0", height = 240, id = "wv" }: { className?: string; height?: number; id?: string }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 1440 260"
    preserveAspectRatio="none"
    className={`absolute inset-x-0 w-full pointer-events-none z-[1] ${className}`}
    style={{ height, maskImage: "linear-gradient(to bottom, transparent 0%, #000 40%, #000 60%, transparent 100%)", WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, #000 40%, #000 60%, transparent 100%)" }}
  >
    <defs>
      <linearGradient id={id} x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stopColor="#00e5ff" stopOpacity="0" />
        <stop offset="0.25" stopColor="#00e5ff" stopOpacity="0.9" />
        <stop offset="0.65" stopColor="#8b5cf6" stopOpacity="0.9" />
        <stop offset="1" stopColor="#8b5cf6" stopOpacity="0.1" />
      </linearGradient>
    </defs>
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <path
        key={i}
        d={`M0 ${150 + i * 14} C 240 ${60 + i * 16}, 420 ${230 - i * 8}, 720 ${140 + i * 10} S 1200 ${40 + i * 18}, 1440 ${120 + i * 12}`}
        fill="none"
        stroke={`url(#${id})`}
        strokeWidth={i === 2 ? 1.6 : 0.9}
        opacity={0.75 - i * 0.09}
      />
    ))}
  </svg>
);

export default Waves;
