import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card py-8 mt-auto">
      <div className="container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-lg">💰</span>
            <span className="font-display font-bold text-sm text-foreground">TaskPay</span>
          </div>
          <nav className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
            <Link to="/terms" className="hover:text-foreground transition-colors">Termos de Uso</Link>
            <Link to="/privacy" className="hover:text-foreground transition-colors">Privacidade</Link>
            <Link to="/refund" className="hover:text-foreground transition-colors">Reembolso</Link>
            <Link to="/disclaimer" className="hover:text-foreground transition-colors">Aviso Legal</Link>
          </nav>
        </div>
        <p className="mt-4 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} TaskPay. Todos os direitos reservados.
        </p>
        <p className="mt-1 text-center text-xs text-muted-foreground">
          CNPJ: 64.585.218/0001-38
        </p>
      </div>
    </footer>
  );
}
