import { AppHeader } from "@/components/AppHeader";
import { Footer } from "@/components/Footer";

export default function Disclaimer() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <AppHeader />
      <main className="flex-1 py-10">
        <div className="container max-w-3xl prose prose-neutral">
          <h1 className="text-3xl font-display font-black text-foreground">Aviso Legal (Disclaimer)</h1>
          <p className="text-sm text-muted-foreground">Última atualização: {new Date().toLocaleDateString("pt-BR")}</p>

          <h2 className="text-xl font-display font-bold text-foreground mt-8">1. Natureza do Conteúdo</h2>
          <p className="text-muted-foreground">O conteúdo disponibilizado no TaskPay é exclusivamente educacional e informativo. Não constitui aconselhamento financeiro, jurídico ou profissional.</p>

          <h2 className="text-xl font-display font-bold text-foreground mt-6">2. Não Garantia de Resultados</h2>
          <p className="text-muted-foreground">Não garantimos qualquer resultado financeiro específico. Os resultados obtidos dependem exclusivamente do esforço, dedicação, habilidades e circunstâncias individuais de cada usuário.</p>

          <h2 className="text-xl font-display font-bold text-foreground mt-6">3. Responsabilidade do Usuário</h2>
          <p className="text-muted-foreground">O usuário é o único responsável pelas decisões tomadas com base no conteúdo da plataforma. Recomendamos pesquisar e validar qualquer oportunidade antes de investir tempo ou recursos.</p>

          <h2 className="text-xl font-display font-bold text-foreground mt-6">4. Links Externos</h2>
          <p className="text-muted-foreground">A plataforma pode conter links para sites de terceiros. Não nos responsabilizamos pelo conteúdo, políticas de privacidade ou práticas desses sites.</p>

          <h2 className="text-xl font-display font-bold text-foreground mt-6">5. Depoimentos</h2>
          <p className="text-muted-foreground">Depoimentos apresentados na plataforma representam experiências individuais e não garantem resultados similares para outros usuários.</p>

          <h2 className="text-xl font-display font-bold text-foreground mt-6">6. Isenção de Responsabilidade</h2>
          <p className="text-muted-foreground">Na máxima extensão permitida por lei, o TaskPay e seus criadores se isentam de qualquer responsabilidade por danos diretos, indiretos ou consequentes decorrentes do uso da plataforma.</p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
