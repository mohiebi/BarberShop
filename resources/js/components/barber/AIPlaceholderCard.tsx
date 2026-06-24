import { Sparkles } from "lucide-react";

interface Props {
  title: string;
  description: string;
  preview: string;
}

/** Polished "coming soon" placeholder for future AI features. */
export function AIPlaceholderCard({ title, description, preview }: Props) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-primary/20 bg-card p-6">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2 text-primary">
          <Sparkles className="h-5 w-5" />
          <h3 className="font-serif text-xl text-foreground">{title}</h3>
        </div>
        <span className="rounded-full border border-primary/30 px-2.5 py-1 text-[10px] uppercase tracking-widest text-primary">
          Demnächst
        </span>
      </div>
      <p className="text-sm text-muted-foreground">{description}</p>
      <div className="mt-4 rounded-xl border border-dashed border-border bg-background/50 p-4">
        <p className="text-sm italic text-foreground/70">{preview}</p>
      </div>
    </div>
  );
}