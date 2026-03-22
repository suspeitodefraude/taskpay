import { AppHeader } from "@/components/AppHeader";
import { Footer } from "@/components/Footer";

export default function Privacy() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <AppHeader />
      <main className="flex-1 py-10">
        <div className="container max-w-3xl prose prose-neutral">
          <h1 className="text-3xl font-display font-black text-foreground">Política de Privacidade</h1>
          <p className="text-sm text-muted-foreground">Última atualização: {new Date().toLocaleDateString("pt-BR")}</p>

          <h2 className="text-xl font-display font-bold text-foreground mt-8">1. Dados Coletados</h2>
          <p className="text-muted-foreground">Coletamos as seguintes informações: nome, endereço de email, dados de uso da plataforma e informações de pagamento (processadas por terceiros).</p>

          <h2 className="text-xl font-display font-bold text-foreground mt-6">2. Uso dos Dados</h2>
          <p className="text-muted-foreground">Utilizamos seus dados para: fornecer e melhorar nossos serviços, personalizar sua experiência, enviar comunicações relevantes e processar pagamentos.</p>

          <h2 className="text-xl font-display font-bold text-foreground mt-6">3. Proteção de Dados (LGPD)</h2>
          <p className="text-muted-foreground">Em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018), garantimos: o direito de acesso, correção, exclusão e portabilidade dos seus dados pessoais. Para exercer seus direitos, entre em contato conosco.</p>

          <h2 className="text-xl font-display font-bold text-foreground mt-6">4. Compartilhamento</h2>
          <p className="text-muted-foreground">Não vendemos ou compartilhamos seus dados pessoais com terceiros, exceto quando necessário para processamento de pagamentos ou por exigência legal.</p>

          <h2 className="text-xl font-display font-bold text-foreground mt-6">5. Cookies</h2>
          <p className="text-muted-foreground">Utilizamos cookies para melhorar sua experiência de navegação. Você pode configurar seu navegador para recusar cookies.</p>

          <h2 className="text-xl font-display font-bold text-foreground mt-6">6. Segurança</h2>
          <p className="text-muted-foreground">Adotamos medidas técnicas e organizacionais para proteger seus dados contra acesso não autorizado, alteração ou destruição.</p>

          <h2 className="text-xl font-display font-bold text-foreground mt-6">7. Retenção de Dados</h2>
          <p className="text-muted-foreground">Seus dados são mantidos enquanto sua conta estiver ativa. Após exclusão da conta, os dados são removidos em até 30 dias.</p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
