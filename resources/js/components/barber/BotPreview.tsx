interface Bubble {
  from: "bot" | "user";
  text: string;
}

interface Props {
  title: string;
  channel: string;
  bubbles: Bubble[];
}

/** Chat-style preview of an automated WhatsApp/Telegram bot flow. */
export function BotPreview({ title, channel, bubbles }: Props) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-luxury">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-serif text-lg">{title}</h3>
        <span className="rounded-full bg-primary/15 px-2.5 py-1 text-[10px] uppercase tracking-widest text-primary">
          {channel}
        </span>
      </div>
      <div className="space-y-2.5">
        {bubbles.map((b, i) => (
          <div
            key={i}
            className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-sm ${
              b.from === "bot"
                ? "rounded-tl-sm bg-secondary text-secondary-foreground"
                : "ml-auto rounded-tr-sm bg-primary text-primary-foreground"
            }`}
          >
            {b.text}
          </div>
        ))}
      </div>
    </div>
  );
}