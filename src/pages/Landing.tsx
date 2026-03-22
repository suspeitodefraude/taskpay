import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Zap, Target, TrendingUp, Star, ArrowRight } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { Footer } from "@/components/Footer";

const benefits = [
  { icon: Target, text: "Ideias práticas todos os dias" },
  { icon: Zap, text: "Sem experiência necessária" },
  { icon: CheckCircle2, text: "Execução simples e rápida" },
  { icon: TrendingUp, text: "Resultados reais e mensuráveis" },
];

const testimonials = [
  { name: "Ana S.", role: "CLT, 28 anos", text: "Em 2 semanas já consegui minha primeira renda extra! As missões são super práticas.", rating: 5 },
  { name: "Carlos M.", role: "Estudante, 22 anos", text: "Finalmente algo que funciona de verdade. Simples, direto e sem enrolação.", rating: 5 },
  { name: "Juliana R.", role: "Mãe, 35 anos", text: "Consigo fazer as missões no meu tempo livre. Já estou ganhando R$800/mês extra!", rating: 5 },
];

export default function Landing() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <AppHeader />

      {/* Hero */}
      <section className="relative overflow-hidden py-20 md:py-32">
        <div className="absolute inset-0 bg-gradient-hero opacity-5" />
        <div className="container relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-3xl text-center"
          >
            <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-bold text-primary mb-6">
              🔥 +2.000 pessoas já estão lucrando
            </span>
            <h1 className="text-4xl md:text-6xl font-display font-black leading-tight text-foreground">
              Receba todos os dias uma forma real de{" "}
              <span className="text-gradient-hero">ganhar dinheiro online</span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Mesmo começando do zero. Missões práticas, simples e acionáveis entregues diariamente para você.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/signup">
                <Button className="bg-gradient-hero text-primary-foreground font-display font-black text-lg px-10 py-7 shadow-button hover:opacity-90 transition-opacity animate-pulse-glow">
                  Começar agora <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/login">
                <Button variant="outline" className="font-display font-bold text-base px-8 py-6 border-2">
                  Já tenho conta
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-muted/30">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-display font-black text-center text-foreground mb-12">
            Por que o <span className="text-gradient-hero">TaskPay</span> funciona?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((b, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-lg border border-border bg-card p-6 shadow-card text-center"
              >
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                  <b.icon className="h-7 w-7 text-primary" />
                </div>
                <p className="font-display font-bold text-foreground">{b.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20">
        <div className="container max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-display font-black text-center text-foreground mb-12">
            Como funciona?
          </h2>
          <div className="space-y-8">
            {[
              { num: "1", title: "Crie sua conta grátis", desc: "Cadastro rápido, sem cartão de crédito." },
              { num: "2", title: "Receba sua missão diária", desc: "Todo dia uma nova oportunidade prática de ganhar dinheiro." },
              { num: "3", title: "Execute e ganhe", desc: "Siga o passo a passo e comece a ver resultados." },
            ].map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="flex items-start gap-5"
              >
                <div className="flex-shrink-0 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-hero text-primary-foreground font-display font-black text-xl">
                  {step.num}
                </div>
                <div>
                  <h3 className="text-xl font-display font-bold text-foreground">{step.title}</h3>
                  <p className="mt-1 text-muted-foreground">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-muted/30">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-display font-black text-center text-foreground mb-12">
            O que nossos membros dizem
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-lg border border-border bg-card p-6 shadow-card"
              >
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-secondary text-secondary" />
                  ))}
                </div>
                <p className="text-foreground italic">"{t.text}"</p>
                <div className="mt-4">
                  <p className="font-display font-bold text-foreground">{t.name}</p>
                  <p className="text-sm text-muted-foreground">{t.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="mx-auto max-w-2xl rounded-2xl bg-gradient-hero p-10 text-center shadow-button"
          >
            <h2 className="text-3xl md:text-4xl font-display font-black text-primary-foreground">
              Comece a ganhar dinheiro hoje
            </h2>
            <p className="mt-4 text-primary-foreground/80 text-lg">
              Sua primeira missão está esperando. Não perca mais tempo.
            </p>
            <Link to="/signup">
              <Button className="mt-8 bg-card text-foreground font-display font-black text-lg px-10 py-7 hover:bg-card/90 transition-colors">
                Começar agora — é grátis <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
