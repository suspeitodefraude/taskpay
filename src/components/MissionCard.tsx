import { motion } from "framer-motion";
import { CheckCircle2, Lock, Lightbulb, Sparkles } from "lucide-react";
import { Mission } from "@/data/missions";
import { Button } from "@/components/ui/button";

interface MissionCardProps {
  mission: Mission;
  isCompleted: boolean;
  isLocked: boolean;
  onComplete: () => void;
}

export function MissionCard({ mission, isCompleted, isLocked, onComplete }: MissionCardProps) {
  if (isLocked) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-lg border border-border bg-card p-6 shadow-card"
      >
        <div className="absolute inset-0 flex items-center justify-center bg-card/80 backdrop-blur-sm z-10">
          <div className="text-center">
            <Lock className="mx-auto mb-2 h-8 w-8 text-accent" />
            <p className="font-display font-bold text-foreground">Conteúdo Premium</p>
            <p className="text-sm text-muted-foreground">Assine para desbloquear</p>
          </div>
        </div>
        <h3 className="text-lg font-display font-bold text-foreground/30">{mission.title}</h3>
        <p className="mt-2 text-muted-foreground/30">{mission.description}</p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`rounded-lg border-2 ${isCompleted ? "border-primary bg-primary/5" : "border-border bg-card"} p-6 shadow-card`}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold uppercase tracking-wider text-primary">Dia {mission.day}</span>
            {mission.isPremium && <Sparkles className="h-4 w-4 text-secondary" />}
          </div>
          <h3 className="text-xl font-display font-bold text-foreground">{mission.title}</h3>
          <p className="mt-2 text-muted-foreground">{mission.description}</p>
        </div>
        {isCompleted && <CheckCircle2 className="h-8 w-8 text-primary flex-shrink-0" />}
      </div>

      <div className="mt-4 space-y-2">
        <p className="text-sm font-semibold text-foreground">Passo a passo:</p>
        <ol className="space-y-1.5">
          {mission.steps.map((step, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
              <span className="flex-shrink-0 flex items-center justify-center w-5 h-5 rounded-full bg-primary/10 text-primary text-xs font-bold">{i + 1}</span>
              {step}
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-4 rounded-md bg-secondary/10 p-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-secondary-foreground">
          <Lightbulb className="h-4 w-4 text-secondary" />
          Sugestão
        </div>
        <p className="mt-1 text-sm text-muted-foreground">{mission.suggestion}</p>
      </div>

      <div className="mt-3 rounded-md bg-primary/5 p-3">
        <p className="text-sm font-semibold text-primary">💡 Dica extra</p>
        <p className="mt-1 text-sm text-muted-foreground">{mission.tip}</p>
      </div>

      {!isCompleted && (
        <Button
          onClick={onComplete}
          className="mt-5 w-full bg-gradient-hero text-primary-foreground font-display font-bold text-base py-6 shadow-button hover:opacity-90 transition-opacity animate-pulse-glow"
        >
          ✅ Concluir missão
        </Button>
      )}

      {isCompleted && (
        <div className="mt-5 w-full text-center py-3 rounded-lg bg-primary/10 text-primary font-display font-bold">
          Missão concluída! 🎉
        </div>
      )}
    </motion.div>
  );
}
