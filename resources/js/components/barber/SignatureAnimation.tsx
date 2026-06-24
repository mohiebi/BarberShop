import { barber } from "@/lib/barber-data";

/** Animated SVG-stroke signature of the barber's name. */
export function SignatureAnimation() {
  return (
    <div className="flex flex-col items-center text-center">
      <svg
        viewBox="0 0 600 160"
        className="h-28 w-full max-w-lg sm:h-36"
        role="img"
        aria-label={barber.name}
      >
        <text
          x="50%"
          y="58%"
          textAnchor="middle"
          className="signature-text"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "90px",
            fontStyle: "italic",
            fontWeight: 600,
            fill: "transparent",
            stroke: "var(--gold)",
            strokeWidth: 1,
            strokeDasharray: 1400,
            strokeDashoffset: 1400,
            animation: "signature-draw 3s ease forwards 0.3s",
          }}
        >
          {barber.name}
        </text>
      </svg>
      <p className="mt-2 max-w-md text-muted-foreground">{barber.tagline}</p>
    </div>
  );
}