import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { LogOut, Settings, Crown, Menu, X } from "lucide-react";
import { useState } from "react";

export function AppHeader() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card/80 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between">
        <Link to={user ? "/dashboard" : "/"} className="flex items-center gap-2">
          <span className="text-2xl">💰</span>
          <span className="font-display font-black text-lg text-foreground">TaskPay</span>
        </Link>

        {/* Desktop */}
        <nav className="hidden md:flex items-center gap-3">
          {user ? (
            <>
              <Link to="/dashboard">
                <Button variant="ghost" size="sm">Dashboard</Button>
              </Link>
              <Link to="/premium">
                <Button variant="ghost" size="sm" className="text-accent">
                  <Crown className="mr-1 h-4 w-4" /> Premium
                </Button>
              </Link>
              <Link to="/settings">
                <Button variant="ghost" size="sm"><Settings className="h-4 w-4" /></Button>
              </Link>
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4" />
              </Button>
            </>
          ) : (
            <>
              <Link to="/login"><Button variant="ghost" size="sm">Entrar</Button></Link>
              <Link to="/signup">
                <Button size="sm" className="bg-gradient-hero text-primary-foreground font-bold shadow-button">
                  Começar grátis
                </Button>
              </Link>
            </>
          )}
        </nav>

        {/* Mobile toggle */}
        <button className="md:hidden p-2" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-border bg-card p-4 space-y-2">
          {user ? (
            <>
              <Link to="/dashboard" onClick={() => setMenuOpen(false)} className="block py-2 font-medium">Dashboard</Link>
              <Link to="/premium" onClick={() => setMenuOpen(false)} className="block py-2 font-medium text-accent">Premium</Link>
              <Link to="/settings" onClick={() => setMenuOpen(false)} className="block py-2 font-medium">Configurações</Link>
              <button onClick={() => { handleLogout(); setMenuOpen(false); }} className="block py-2 font-medium text-destructive">Sair</button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setMenuOpen(false)} className="block py-2 font-medium">Entrar</Link>
              <Link to="/signup" onClick={() => setMenuOpen(false)} className="block py-2 font-medium text-primary">Começar grátis</Link>
            </>
          )}
        </div>
      )}
    </header>
  );
}
