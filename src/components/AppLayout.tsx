import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard, Package, ClipboardList, AlertTriangle,
  FileBarChart, Settings, Menu, Bell, LogOut, CheckCircle2, Tags, X
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getDiasRestantes } from "@/data/products";
import { useProducts } from "@/contexts/ProductContext";
import { useAuth, logout } from "@/components/AuthGuard";
import { ThemeToggle } from "@/components/ThemeToggle";

const navItems = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  { title: "Cadastro", url: "/cadastro", icon: Package },
  { title: "Categorias", url: "/categorias", icon: Tags },
  { title: "Produtos", url: "/produtos", icon: ClipboardList },
  { title: "Alertas", url: "/alertas", icon: AlertTriangle },
  { title: "Relatórios", url: "/relatorios", icon: FileBarChart },
  { title: "Configurações", url: "/configuracoes", icon: Settings },
];

// Itens principais para a barra inferior mobile (acesso fácil com o polegar)
const mobileBottomNavItems = [
  { title: "Início", url: "/", icon: LayoutDashboard },
  { title: "Produtos", url: "/produtos", icon: ClipboardList },
  { title: "Cadastro", url: "/cadastro", icon: Package },
  { title: "Alertas", url: "/alertas", icon: AlertTriangle },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const user = useAuth();
  const { products } = useProducts();

  // Fecha a gaveta mobile ao trocar de rota
  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  const alertCount = (products || []).filter(p => getDiasRestantes(p.dataValidade) <= 15).length;

  return (
    <div className="min-h-screen flex flex-col bg-background selection:bg-primary selection:text-primary-foreground">
      {/* ── Topbar (Altura e padding adaptáveis de 320px a 430px+) ── */}
      <header className="h-14 bg-topbar text-topbar-foreground flex items-center px-3 sm:px-4 gap-2 sm:gap-4 shrink-0 z-30 sticky top-0 shadow-sm">
        <Button
          variant="ghost"
          size="icon"
          className="text-topbar-foreground hover:bg-white/10 shrink-0 h-9 w-9"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          aria-label={sidebarOpen ? "Fechar menu" : "Abrir menu"}
        >
          {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>

        <Link to="/" className="flex items-center gap-1.5 shrink-0">
          <CheckCircle2 className="h-5 w-5 sm:h-6 sm:w-6 text-accent" />
          <span className="font-bold text-base sm:text-lg tracking-tight">ValiDate</span>
        </Link>

        {/* Navegação de topo visível apenas em telas médias/grandes */}
        <nav className="hidden lg:flex items-center gap-1 ml-6">
          {navItems.slice(0, 4).map(item => (
            <Link
              key={item.url}
              to={item.url}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                location.pathname === item.url ? "bg-white/15" : "hover:bg-white/10"
              }`}
            >
              <item.icon className="h-4 w-4" />
              {item.title}
            </Link>
          ))}
        </nav>

        {/* Ações da direita */}
        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <ThemeToggle />

          <Link
            to="/alertas"
            className="relative p-1.5 rounded-md hover:bg-white/10 transition-colors text-topbar-foreground"
            title="Alertas de validade"
          >
            <Bell className="h-5 w-5" />
            {alertCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-accent text-accent-foreground text-[10px] font-bold rounded-full h-4 min-w-4 px-1 flex items-center justify-center animate-pulse">
                {alertCount}
              </span>
            )}
          </Link>

          <div className="flex items-center gap-1.5 text-xs sm:text-sm">
            <div className="h-7 w-7 sm:h-8 sm:w-8 rounded-full bg-white/20 flex items-center justify-center font-semibold text-[11px] sm:text-xs">
              {user?.name?.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase() || "??"}
            </div>
            <span className="hidden sm:inline font-medium max-w-[100px] truncate">
              {user?.name?.split(" ")[0] || "Usuário"}
            </span>
            <Button
              variant="ghost"
              size="icon"
              className="text-topbar-foreground hover:bg-white/10 h-7 w-7 sm:h-8 sm:w-8"
              onClick={logout}
              title="Sair do sistema"
            >
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      <div className="flex flex-1 relative overflow-hidden">
        {/* ── Overlay escuro para mobile quando menu lateral aberto ── */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs z-40 md:hidden transition-opacity"
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />
        )}

        {/* ── Menu Lateral (Off-canvas flutuante no mobile, fixo no desktop) ── */}
        <aside
          className={`
            fixed md:static inset-y-0 left-0 z-50 md:z-auto
            bg-primary text-primary-foreground transition-all duration-300 ease-in-out
            flex flex-col shadow-xl md:shadow-none
            ${sidebarOpen ? "translate-x-0 w-64 md:w-56" : "-translate-x-full md:translate-x-0 md:w-16 lg:w-56"}
          `}
        >
          {/* Header interno do menu lateral em mobile */}
          <div className="flex items-center justify-between p-3.5 border-b border-white/10 md:hidden">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-accent" />
              <span className="font-bold text-base">Menu Principal</span>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-primary-foreground hover:bg-white/10"
              onClick={() => setSidebarOpen(false)}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          <nav className="flex flex-col gap-1 p-2.5 sm:p-3 overflow-y-auto flex-1">
            {navItems.map(item => {
              const active = location.pathname === item.url;
              return (
                <Link
                  key={item.url}
                  to={item.url}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    active ? "bg-white/20 shadow-xs font-semibold" : "hover:bg-white/10"
                  }`}
                >
                  <item.icon className="h-5 w-5 shrink-0" />
                  <span className="md:hidden lg:inline">{item.title}</span>
                  {item.url === "/alertas" && alertCount > 0 && (
                    <Badge className="ml-auto bg-accent text-accent-foreground text-[10px] h-5 px-1.5 md:hidden lg:inline-flex">
                      {alertCount}
                    </Badge>
                  )}
                </Link>
              );
            })}
          </nav>
        </aside>

        {/* ── Conteúdo Principal (Centralizado em telas largas com foco mobile-friendly) ── */}
        <main className="flex-1 overflow-y-auto p-3.5 sm:p-5 md:p-6 pb-20 md:pb-6 w-full">
          <div className="max-w-5xl mx-auto w-full">
            {children}
          </div>
        </main>
      </div>

      {/* ── Barra de Navegação Inferior (Thumb-zone para mobile) ── */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 bg-card/95 backdrop-blur-md border-t border-border z-30 flex items-center justify-around px-2 py-1.5 shadow-lg"
        style={{ paddingBottom: "max(0.375rem, env(safe-area-inset-bottom))" }}
      >
        {mobileBottomNavItems.map(item => {
          const active = location.pathname === item.url;
          return (
            <Link
              key={item.url}
              to={item.url}
              className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-md min-w-[56px] text-[11px] font-medium transition-colors relative ${
                active ? "text-primary font-bold" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <div className="relative">
                <item.icon className={`h-5 w-5 mb-0.5 ${active ? "stroke-[2.5]" : "stroke-[1.75]"}`} />
                {item.url === "/alertas" && alertCount > 0 && (
                  <span className="absolute -top-1 -right-2 bg-accent text-accent-foreground text-[9px] font-bold rounded-full h-3.5 min-w-3.5 px-0.5 flex items-center justify-center">
                    {alertCount}
                  </span>
                )}
              </div>
              <span>{item.title}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
