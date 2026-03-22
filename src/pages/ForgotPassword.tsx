import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AppHeader } from "@/components/AppHeader";
import { Footer } from "@/components/Footer";
import { toast } from "sonner";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) { toast.error("Digite seu email"); return; }
    setSent(true);
    toast.success("Email de recuperação enviado!");
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <AppHeader />
      <div className="flex flex-1 items-center justify-center p-4">
        <div className="w-full max-w-md rounded-lg border border-border bg-card p-8 shadow-card">
          <div className="text-center mb-8">
            <span className="text-4xl">🔑</span>
            <h1 className="mt-4 text-2xl font-display font-black text-foreground">Recuperar senha</h1>
            <p className="mt-2 text-muted-foreground">Enviaremos um link para redefinir sua senha</p>
          </div>
          {sent ? (
            <div className="text-center space-y-4">
              <p className="text-primary font-semibold">Email enviado com sucesso! ✉️</p>
              <p className="text-sm text-muted-foreground">Verifique sua caixa de entrada e siga as instruções.</p>
              <Link to="/login"><Button variant="outline" className="mt-4">Voltar ao login</Button></Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="seu@email.com" className="mt-1" />
              </div>
              <Button type="submit" className="w-full bg-gradient-hero text-primary-foreground font-display font-bold py-6">
                Enviar link de recuperação
              </Button>
              <Link to="/login" className="block text-center text-sm text-muted-foreground hover:text-foreground">
                Voltar ao login
              </Link>
            </form>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}
