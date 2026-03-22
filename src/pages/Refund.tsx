import { AppHeader } from "@/components/AppHeader";
import { Footer } from "@/components/Footer";

export default function Refund() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <AppHeader />
      <main className="flex-1 py-10">
        <div className="container max-w-3xl prose prose-neutral">
          <h1 className="text-3xl font-display font-black text-foreground">Política de Reembolso</h1>
          <p className="text-sm text-muted-foreground">Última atualização: {new Date().toLocaleDateString("pt-BR")}</p>

          <h2 className="text-xl font-display font-bold text-foreground mt-8">1. Direito ao Reembolso</h2>
          <p className="text-muted-foreground">Conforme o Código de Defesa do Consumidor, você tem direito ao reembolso integral em até 7 (sete) dias após a contratação do plano premium, sem necessidade de justificativa.</p>

          <h2 className="text-xl font-display font-bold text-foreground mt-6">2. Como Solicitar</h2>
          <p className="text-muted-foreground">Para solicitar o reembolso, acesse as configurações da sua conta ou entre em contato conosco por email. O processamento ocorrerá em até 7 dias úteis.</p>

          <h2 className="text-xl font-display font-bold text-foreground mt-6">3. Após o Período de 7 Dias</h2>
          <p className="text-muted-foreground">Após o período de garantia, o cancelamento pode ser realizado a qualquer momento, mas não haverá reembolso proporcional do período restante.</p>

          <h2 className="text-xl font-display font-bold text-foreground mt-6">4. Forma de Reembolso</h2>
          <p className="text-muted-foreground">O reembolso será efetuado na mesma forma de pagamento utilizada na compra, no prazo de até 7 dias úteis após aprovação.</p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
