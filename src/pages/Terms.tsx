import { AppHeader } from "@/components/AppHeader";
import { Footer } from "@/components/Footer";

export default function Terms() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <AppHeader />
      <main className="flex-1 py-10">
        <div className="container max-w-3xl prose prose-neutral">
          <h1 className="text-3xl font-display font-black text-foreground">Termos de Uso</h1>
          <p className="text-sm text-muted-foreground">Última atualização: {new Date().toLocaleDateString("pt-BR")}</p>

          <h2 className="text-xl font-display font-bold text-foreground mt-8">1. Aceitação dos Termos</h2>
          <p className="text-muted-foreground">Ao acessar e utilizar a plataforma TaskPay, você concorda com estes Termos de Uso. Caso não concorde, não utilize nossos serviços.</p>

          <h2 className="text-xl font-display font-bold text-foreground mt-6">2. Descrição do Serviço</h2>
          <p className="text-muted-foreground">O TaskPay é uma plataforma educacional que fornece ideias e sugestões diárias de formas de gerar renda extra online. O conteúdo é meramente informativo e educacional.</p>

          <h2 className="text-xl font-display font-bold text-foreground mt-6">3. Cadastro e Conta</h2>
          <p className="text-muted-foreground">Para utilizar os serviços, é necessário criar uma conta fornecendo informações verdadeiras e completas. Você é responsável pela segurança de suas credenciais de acesso.</p>

          <h2 className="text-xl font-display font-bold text-foreground mt-6">4. Uso da Plataforma</h2>
          <p className="text-muted-foreground">O usuário se compromete a utilizar a plataforma de forma ética e legal, não reproduzindo, distribuindo ou comercializando o conteúdo sem autorização prévia.</p>

          <h2 className="text-xl font-display font-bold text-foreground mt-6">5. Assinatura e Pagamento</h2>
          <p className="text-muted-foreground">O acesso premium requer assinatura paga. Os valores e condições estão descritos na página de planos. O acesso é liberado após confirmação do pagamento.</p>

          <h2 className="text-xl font-display font-bold text-foreground mt-6">6. Cancelamento</h2>
          <p className="text-muted-foreground">O usuário pode cancelar sua assinatura a qualquer momento através das configurações da conta. O acesso premium permanecerá ativo até o fim do período pago.</p>

          <h2 className="text-xl font-display font-bold text-foreground mt-6">7. Limitação de Responsabilidade</h2>
          <p className="text-muted-foreground">O TaskPay não garante resultados financeiros. As sugestões são educacionais e os resultados dependem exclusivamente da ação e dedicação do usuário.</p>

          <h2 className="text-xl font-display font-bold text-foreground mt-6">8. Alterações nos Termos</h2>
          <p className="text-muted-foreground">Reservamo-nos o direito de alterar estes termos a qualquer momento, notificando os usuários sobre mudanças significativas.</p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
