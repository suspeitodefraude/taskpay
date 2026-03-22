import { useAuth } from "@/contexts/AuthContext";
import { Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { AppHeader } from "@/components/AppHeader";
import { Footer } from "@/components/Footer";
import { MissionCard } from "@/components/MissionCard";
import { StreakCounter } from "@/components/StreakCounter";
import { getTodayMission, getTodayQuote, missions } from "@/data/missions";
import { Progress } from "@/components/ui/progress";
import { Bell, Crown, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { useState } from "react";

export default function Dashboard() {
  const { user, completeMission } = useAuth();
  const [showNotif, setShowNotif] = useState(true);

  if (!user) return <Navigate to="/login" />;

  const todayMission = getTodayMission();
  const quote = getTodayQuote();
  const isCompleted = user.completedMissions.includes(todayMission.id);
  const progressPercent = (user.completedMissions.length / missions.length) * 100;

  const handleComplete = () => {
    completeMission(todayMission.id);
    toast.success("Missão concluída! Continue assim! 🔥");
  };

  const pastMissions = missions.filter(m => m.id !== todayMission.id);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <AppHeader />

      <main className="flex-1 py-6 md:py-10">
        <div className="container max-w-2xl">
          {/* Notification */}
          {showNotif && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 flex items-center justify-between rounded-lg bg-primary/10 px-4 py-3"
            >
              <div className="flex items-center gap-2 text-sm text-primary font-medium">
                <Bell className="h-4 w-4" /> 🎯 Nova missão disponível hoje!
              </div>
              <button onClick={() => setShowNotif(false)} className="text-primary/60 hover:text-primary text-sm">✕</button>
            </motion.div>
          )}

          {/* Greeting */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-2xl md:text-3xl font-display font-black text-foreground">
              Olá, {user.name}! 👋
            </h1>
            <p className="mt-2 text-muted-foreground italic">"{quote}"</p>
          </motion.div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <StreakCounter streak={user.streak} />
            <div className="rounded-lg bg-accent/10 px-4 py-2">
              <p className="text-2xl font-display font-black text-foreground">{user.completedMissions.length}</p>
              <p className="text-xs text-muted-foreground font-medium">missões concluídas</p>
            </div>
          </div>

          {/* Progress */}
          <div className="mb-8">
            <div className="flex justify-between text-sm mb-2">
              <span className="font-semibold text-foreground">Progresso geral</span>
              <span className="text-muted-foreground">{Math.round(progressPercent)}%</span>
            </div>
            <Progress value={progressPercent} className="h-3" />
          </div>

          {/* Today's Mission */}
          <div className="mb-10">
            <h2 className="text-xl font-display font-black text-foreground mb-4 flex items-center gap-2">
              🎯 Missão do Dia
            </h2>
            <MissionCard
              mission={todayMission}
              isCompleted={isCompleted}
              isLocked={todayMission.isPremium && !user.isPremium}
              onComplete={handleComplete}
            />
          </div>

          {/* History */}
          <div>
            <h2 className="text-xl font-display font-black text-foreground mb-4">📅 Missões Anteriores</h2>
            <div className="space-y-4">
              {pastMissions.map(m => (
                <MissionCard
                  key={m.id}
                  mission={m}
                  isCompleted={user.completedMissions.includes(m.id)}
                  isLocked={m.isPremium && !user.isPremium}
                  onComplete={() => {
                    completeMission(m.id);
                    toast.success("Missão concluída! 🎉");
                  }}
                />
              ))}
            </div>
          </div>

          {/* Premium upsell */}
          {!user.isPremium && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-10 rounded-2xl bg-gradient-premium p-8 text-center"
            >
              <Crown className="mx-auto h-10 w-10 text-secondary mb-3" />
              <h3 className="text-2xl font-display font-black text-accent-foreground">
                Desbloqueie todas as missões
              </h3>
              <p className="mt-2 text-accent-foreground/80">
                Acesse o conteúdo completo e acelere seus resultados.
              </p>
              <Link to="/premium">
                <Button className="mt-6 bg-card text-foreground font-display font-bold text-base px-8 py-6 hover:bg-card/90">
                  Ver planos Premium
                </Button>
              </Link>
            </motion.div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
