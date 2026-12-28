import { MASCOT_ARM, MASCOT_BODY, MASCOT_EYES, MASCOT_MOUTH, WORDMARK } from "./paths";

type Props = {
  variant?: "color" | "reverse";
  className?: string;
  title?: string;
};

export function Logo({ variant = "color", className, title = "Tumbi" }: Props) {
  const body = variant === "reverse" ? "#F5EDDF" : "#812D40";
  const face = variant === "reverse" ? "#812D40" : "#F5EDDF";
  return (
    <svg viewBox="0 0 2400 950" className={className} role="img" aria-label={title}>
      <g transform="translate(110 90) scale(0.87)" className="group/logo">
        <g className="origin-[50%_90%] transition-transform duration-500 [transform-box:fill-box] group-hover/logo:-rotate-6">
          <path d={MASCOT_BODY} fill={body} />
          <path d={MASCOT_ARM} fill="#E9BDB9" />
          <g className="animate-blink [transform-box:fill-box] origin-center">
            {MASCOT_EYES.map((e) => (
              <circle key={e.cx} cx={e.cx} cy={e.cy} r={20} fill={face} />
            ))}
          </g>
          <path d={MASCOT_MOUTH} fill={face} />
        </g>
      </g>
      <g transform="translate(830 305) scale(0.97)" fill={body} fillRule="evenodd">
        {WORDMARK.map((l) => (
          <path key={l.x} transform={`translate(${l.x} 0)`} d={l.d} />
        ))}
      </g>
    </svg>
  );
}
