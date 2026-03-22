import { AppHeader } from "@/components/AppHeader";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Crown, Check, Zap, Lock } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";

const features = [
  "Todas as missões desbloqueadas",
  "Histórico completo de missões",
  "Missões exclusivas premium",
  "Dicas avançadas de monetização",
  "Suporte prioritário",
  "Novas missões toda semana",
];

export default function Premium() {
  const handleSubscribe = (plan: string) => {
    toast.info(`💳 Integração de pagamento para o plano ${plan} será ativada em breve!`);
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <AppHeader />
      <main className="flex-1 py-12 md:py-20">
        <div className="container max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
            <Crown className="mx-auto h-12 w-12 text-secondary mb-4" />
            <h1 className="text-3xl md:text-5xl font-display font-black text-foreground">
              Acesso <span className="text-gradient-gold">Premium</span>
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto">
              Desbloqueie todo o potencial do TaskPay e acelere seus resultados.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {/* Daily Plan */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="rounded-2xl border-2 border-border bg-card p-8 shadow-card"
            >
              <h3 className="font-display font-bold text-foreground">Diário</h3>
              <div className="mt-4">
                <span className="text-4xl font-display font-black text-foreground">R$29,98</span>
                <span className="text-muted-foreground">/dia</span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">Cancele quando quiser</p>
              <ul className="mt-6 space-y-3">
                {features.slice(0, 4).map((f, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-foreground">
                    <Check className="h-4 w-4 text-primary flex-shrink-0" /> {f}
                  </li>
                ))}
              </ul>
              <Button
                onClick={() => handleSubscribe("Diário")}
                className="w-full mt-8 bg-gradient-hero text-primary-foreground font-display font-bold py-6 shadow-button"
              >
                Assinar agora
              </Button>
            </motion.div>

            {/* Weekly Plan */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="relative rounded-2xl border-2 border-secondary bg-card p-8 shadow-card"
            >
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-gold px-4 py-1 text-xs font-bold text-secondary-foreground">
                ⭐ MAIS POPULAR
              </div>
              <h3 className="font-display font-bold text-foreground">Semanal</h3>
              <div className="mt-4">
                <span className="text-4xl font-display font-black text-foreground">R$209,86</span>
                <span className="text-muted-foreground">/semana</span>
              </div>
              <p className="mt-2 text-sm text-primary font-semibold">Economize 29%!</p>
              <ul className="mt-6 space-y-3">
                {features.map((f, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-foreground">
                    <Check className="h-4 w-4 text-primary flex-shrink-0" /> {f}
                  </li>
                ))}
              </ul>
              <Button
                onClick={() => handleSubscribe("Semanal")}
                className="w-full mt-8 bg-gradient-gold text-secondary-foreground font-display font-bold py-6 shadow-gold"
              >
                Assinar agora
              </Button>
            </motion.div>
          </div>

          <div className="rounded-lg bg-muted p-6 text-center">
            <Lock className="mx-auto h-6 w-6 text-muted-foreground mb-2" />
            <p className="text-sm text-muted-foreground">
              O acesso premium é liberado após confirmação do pagamento. Pagamento processado de forma segura.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
