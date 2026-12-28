type P = { className?: string; color?: string };

export const Star = ({ className, color = "#F4C95D" }: P) => (
  <svg viewBox="0 0 100 100" className={className} aria-hidden>
    <path
      d="M50 6 C55 30 62 40 94 46 C64 54 56 62 50 94 C44 62 36 54 6 46 C38 40 45 30 50 6 Z"
      fill={color}
    />
  </svg>
);

export const FatStar = ({ className, color = "#F4C95D" }: P) => (
  <svg viewBox="0 0 100 100" className={className} aria-hidden>
    <path
      d="M50 8 L61 36 L92 38 L68 58 L76 89 L50 72 L24 89 L32 58 L8 38 L39 36 Z"
      fill={color}
      stroke="#3A1720"
      strokeWidth="4"
      strokeLinejoin="round"
    />
    <circle cx="42" cy="52" r="3.5" fill="#3A1720" />
    <circle cx="58" cy="52" r="3.5" fill="#3A1720" />
    <path d="M45 60 Q50 65 55 60" stroke="#3A1720" strokeWidth="3" fill="none" strokeLinecap="round" />
  </svg>
);

export const Cloud = ({ className, color = "#FFFFFF" }: P) => (
  <svg viewBox="0 0 160 100" className={className} aria-hidden>
    <path
      d="M30 86 C10 86 4 62 22 54 C18 32 44 20 60 34 C66 12 104 8 112 34 C134 26 156 44 146 64 C158 76 148 90 132 86 Z"
      fill={color}
    />
  </svg>
);

export const SmileCloud = ({ className, color = "#B9D4E8" }: P) => (
  <svg viewBox="0 0 160 100" className={className} aria-hidden>
    <path
      d="M30 86 C10 86 4 62 22 54 C18 32 44 20 60 34 C66 12 104 8 112 34 C134 26 156 44 146 64 C158 76 148 90 132 86 Z"
      fill={color}
    />
    <circle cx="66" cy="60" r="4.5" fill="#3A1720" />
    <circle cx="94" cy="60" r="4.5" fill="#3A1720" />
    <path d="M72 70 Q80 78 88 70" stroke="#3A1720" strokeWidth="3.5" fill="none" strokeLinecap="round" />
    <ellipse cx="56" cy="70" rx="6" ry="3.5" fill="#F2A3A0" />
    <ellipse cx="104" cy="70" rx="6" ry="3.5" fill="#F2A3A0" />
  </svg>
);

export const Heart = ({ className, color = "#E9BDB9" }: P) => (
  <svg viewBox="0 0 100 100" className={className} aria-hidden>
    <path
      d="M50 88 C20 66 6 50 8 32 C10 14 32 8 50 28 C68 8 90 14 92 32 C94 50 80 66 50 88 Z"
      fill={color}
    />
  </svg>
);

export const Sun = ({ className, color = "#F4C95D" }: P) => (
  <svg viewBox="0 0 120 120" className={className} aria-hidden>
    <g stroke={color} strokeWidth="7" strokeLinecap="round">
      {Array.from({ length: 10 }).map((_, i) => {
        const a = (i / 10) * Math.PI * 2;
        return (
          <line
            key={i}
            x1={60 + Math.cos(a) * 38}
            y1={60 + Math.sin(a) * 38}
            x2={60 + Math.cos(a) * 52}
            y2={60 + Math.sin(a) * 52}
          />
        );
      })}
    </g>
    <circle cx="60" cy="60" r="28" fill={color} />
  </svg>
);

export const Swirl = ({ className, color = "#812D40" }: P) => (
  <svg viewBox="0 0 120 60" className={className} aria-hidden>
    <path
      d="M4 40 C20 10 40 10 40 30 C40 48 20 48 24 32 C30 12 62 8 70 30 C76 48 96 50 116 20"
      stroke={color}
      strokeWidth="5"
      fill="none"
      strokeLinecap="round"
    />
  </svg>
);

export const Rainbow = ({ className }: P) => (
  <svg viewBox="0 0 200 110" className={className} aria-hidden>
    {[
      ["#E9BDB9", 90],
      ["#F4C95D", 72],
      ["#9DBE9A", 54],
      ["#B9D4E8", 36],
    ].map(([c, r]) => (
      <path
        key={c}
        d={`M${100 - Number(r)} 104 A${r} ${r} 0 0 1 ${100 + Number(r)} 104`}
        stroke={String(c)}
        strokeWidth="16"
        fill="none"
        strokeLinecap="round"
      />
    ))}
  </svg>
);

export const Squiggle = ({ className, color = "#E9BDB9" }: P) => (
  <svg viewBox="0 0 200 20" className={className} preserveAspectRatio="none" aria-hidden>
    <path
      d="M2 10 Q14 0 26 10 T50 10 T74 10 T98 10 T122 10 T146 10 T170 10 T194 10"
      stroke={color}
      strokeWidth="5"
      fill="none"
      strokeLinecap="round"
    />
  </svg>
);

export const Button = ({ className, color = "#F4C95D" }: P) => (
  <svg viewBox="0 0 100 100" className={className} aria-hidden>
    <circle cx="50" cy="50" r="44" fill={color} />
    <circle cx="50" cy="50" r="32" fill="none" stroke="#3A1720" strokeOpacity=".15" strokeWidth="3" />
    {[
      [40, 40],
      [60, 40],
      [40, 60],
      [60, 60],
    ].map(([x, y]) => (
      <circle key={`${x}${y}`} cx={x} cy={y} r="5" fill="#3A1720" fillOpacity=".35" />
    ))}
  </svg>
);
