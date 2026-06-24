import { Scissors, Wind, Sparkles, Droplet, Zap } from "lucide-react";

const tools = [
  { Icon: Scissors, className: "left-[6%] top-[18%]", delay: "0s", size: 38, rot: "-12deg" },
  { Icon: Wind, className: "right-[8%] top-[24%]", delay: "1.2s", size: 44, rot: "8deg" },
  { Icon: Sparkles, className: "left-[12%] bottom-[16%]", delay: "0.6s", size: 30, rot: "6deg" },
  { Icon: Droplet, className: "right-[14%] bottom-[22%]", delay: "1.8s", size: 34, rot: "-8deg" },
  { Icon: Zap, className: "left-[46%] top-[8%]", delay: "2.4s", size: 26, rot: "4deg" },
];

/** Subtle floating barber-tool icons used as a premium background accent. */
export function FloatingTools() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {tools.map(({ Icon, className, delay, size, rot }, i) => (
        <div
          key={i}
          className={`absolute animate-float-slow ${className}`}
          style={{ animationDelay: delay, ["--tw-rotate" as string]: rot }}
        >
          <div
            className="grid place-items-center rounded-2xl border border-primary/15 bg-card/40 backdrop-blur-sm shadow-luxury"
            style={{ width: size + 26, height: size + 26, transform: `rotate(${rot})` }}
          >
            <Icon className="text-primary/50" style={{ width: size, height: size }} />
          </div>
        </div>
      ))}
    </div>
  );
}