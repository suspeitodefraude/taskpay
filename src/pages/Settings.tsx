import { useAuth } from "@/contexts/AuthContext";
import { Navigate } from "react-router-dom";
import { AppHeader } from "@/components/AppHeader";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { useState } from "react";

export default function Settings() {
  const { user, logout } = useAuth();
  const [name, setName] = useState(user?.name || "");

  if (!user) return <Navigate to="/login" />;

  const handleSave = () => {
    toast.success("Perfil atualizado! ✅");
  };

  const handleCancel = () => {
    toast.info("Para cancelar a assinatura, o gateway de pagamento será integrado em breve.");
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <AppHeader />
      <main className="flex-1 py-10">
        <div className="container max-w-lg">
          <h1 className="text-2xl font-display font-black text-foreground mb-8">⚙️ Configurações</h1>

          <div className="space-y-6">
            <div className="rounded-lg border border-border bg-card p-6 shadow-card">
              <h2 className="font-display font-bold text-foreground mb-4">Perfil</h2>
              <div className="space-y-4">
                <div>
                  <Label>Nome</Label>
                  <Input value={name} onChange={e => setName(e.target.value)} className="mt-1" />
                </div>
                <div>
                  <Label>Email</Label>
                  <Input value={user.email} disabled className="mt-1 bg-muted" />
                </div>
                <Button onClick={handleSave} className="bg-gradient-hero text-primary-foreground font-bold">
                  Salvar alterações
                </Button>
              </div>
            </div>

            <div className="rounded-lg border border-border bg-card p-6 shadow-card">
              <h2 className="font-display font-bold text-foreground mb-4">Assinatura</h2>
              <p className="text-sm text-muted-foreground mb-4">
                Status: <span className={user.isPremium ? "text-primary font-bold" : "text-muted-foreground"}>
                  {user.isPremium ? "Premium ativo ✅" : "Plano gratuito"}
                </span>
              </p>
              {user.isPremium ? (
                <Button variant="outline" onClick={handleCancel} className="border-destructive text-destructive hover:bg-destructive/10">
                  Cancelar assinatura
                </Button>
              ) : (
                <Button className="bg-gradient-gold text-secondary-foreground font-bold shadow-gold" onClick={() => window.location.href = "/premium"}>
                  Assinar Premium
                </Button>
              )}
            </div>

            <div className="rounded-lg border border-border bg-card p-6 shadow-card">
              <h2 className="font-display font-bold text-foreground mb-4">Histórico de Acesso</h2>
              <p className="text-sm text-muted-foreground">
                Membro desde: {new Date(user.joinedAt).toLocaleDateString("pt-BR")}
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                Missões concluídas: {user.completedMissions.length}
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                Streak atual: {user.streak} dias
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
