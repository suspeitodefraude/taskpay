import { Flame } from "lucide-react";

interface StreakCounterProps {
  streak: number;
}

export function StreakCounter({ streak }: StreakCounterProps) {
  return (
    <div className="flex items-center gap-2 rounded-lg bg-secondary/10 px-4 py-2">
      <Flame className={`h-6 w-6 text-secondary ${streak > 0 ? "animate-streak-fire" : ""}`} />
      <div>
        <p className="text-2xl font-display font-black text-secondary-foreground">{streak}</p>
        <p className="text-xs text-muted-foreground font-medium">dias seguidos</p>
      </div>
    </div>
  );
}
