import { useState, useEffect, useRef, type TouchEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard, Package, Users, ShoppingCart, Factory,
  Warehouse, ClipboardList, UserCog, BarChart3, FileUp, DollarSign, Monitor,
  ShoppingBag, Database, LogOut, Shield, Brain, MapPin, Map, Target,
  HardDrive, UserCheck, Crown, MessageCircle, Settings, CalendarDays,
  ChevronDown, ChevronRight, Menu, X, PanelLeftClose, PanelLeftOpen, Wallet, History, TrendingUp, Home
  , UserX, Route as RouteIcon, Camera, ClipboardCheck, AlertTriangle, Award, Truck, Send, CupSoda
} from "lucide-react";
import PaymentBanner from "@/components/PaymentBanner";
import { FloatingCentralButton } from "@/components/inteligencia/FloatingCentralButton";
import { cn } from "@/lib/utils";
import { useAuth } from "@/contexts/AuthContext";
import { isRouteAllowed } from "@/components/ProtectedRoute";
import useKeyboardShortcuts from "@/hooks/useKeyboardShortcuts";

const ERA_DOS_SABORES_ID = "00000000-0000-0000-0000-000000000001";

interface MenuItem {
  path: string;
  label: string;
  icon: any;
  children?: MenuItem[];
}

interface MenuGroup {
  label: string;
  items: MenuItem[];
}

const menuGroups: MenuGroup[] = [
  {
    label: "Vendedor",
    items: [
      { path: "/painel/vendedor", label: "Painel do Vendedor", icon: LayoutDashboard },
      { path: "/painel/vendedor/clientes", label: "Meus Clientes", icon: Users },
      { path: "/painel/vendedor/novo-pedido", label: "Novo Pedido", icon: ShoppingCart },
      { path: "/painel/vendedor/estoque", label: "Estoque Disponível", icon: Warehouse },
      { path: "/painel/vendedor/comissoes", label: "Minhas Comissões", icon: Wallet },
      { path: "/painel/vendedor/historico", label: "Histórico de Vendas", icon: History },
    ],
  },
  {
    label: "Principal",
    items: [
      { path: "/painel/operacao-externa", label: "Meu Painel", icon: LayoutDashboard },
      { path: "/painel/painel-vendas", label: "Painel de Vendas", icon: BarChart3 },
      { path: "/painel/inteligencia", label: "Central de Inteligência", icon: Brain },
    ],
  },
  {
    label: "Produção",
    items: [
      {
        path: "/painel/plano-producao", label: "Plano de Produção", icon: CalendarDays, children: [
          { path: "/painel/plano-producao", label: "Plano Diário", icon: Factory },
          { path: "/painel/plano-semanal", label: "Plano Semanal", icon: CalendarDays },
        ]
      },
      { path: "/painel/vendas-por-sabor", label: "Vendas por Sabor", icon: BarChart3 },
      { path: "/painel/producao", label: "Produção", icon: Factory },
      { path: "/painel/monitor-producao", label: "Monitor", icon: Monitor },
      { path: "/painel/presenca", label: "Presença", icon: UserCheck },
    ],
  },
  {
    label: "Comercial",
    items: [
      { path: "/painel/vendas", label: "Vendas", icon: ShoppingCart },
      { path: "/painel/faturamento", label: "Faturamento", icon: TrendingUp },
      { path: "/painel/vendedores", label: "Vendedores", icon: UserCog },
      { path: "/painel/a-receber", label: "A Receber", icon: DollarSign },
      { path: "/painel/cobranca", label: "Cobrança em Massa", icon: Send },
      { path: "/painel/contas-a-pagar", label: "Contas a Pagar", icon: ClipboardList },
      { path: "/painel/compras", label: "Compras", icon: ShoppingBag },
      { path: "/painel/prospeccao", label: "Prospecção", icon: Target },
    ],
  },
  {
    label: "Cadastros",
    items: [
      { path: "/painel/clientes", label: "Clientes", icon: Users },
      { path: "/painel/clientes-sem-compra", label: "Clientes sem Compra", icon: UserX },
      { path: "/painel/funcionarios", label: "Colaboradores", icon: UserCog },
      { path: "/painel/sabores", label: "Sabores", icon: Package },
      { path: "/painel/bebidas", label: "Bebidas", icon: CupSoda },
    ],
  },
  {
    label: "Mapas",
    items: [
      { path: "/painel/mapa-entregas", label: "Mapa Entregas", icon: MapPin },
      { path: "/painel/pedidos-producao", label: "Histórico Pedidos", icon: ShoppingBag },
      { path: "/painel/mapa-clientes", label: "Mapa Clientes", icon: Map },
    ],
  },
  {
    label: "Sistema",
    items: [
      { path: "/painel/configurar", label: "Configurações", icon: Settings },
      { path: "/painel/relatorios", label: "Relatórios", icon: BarChart3 },
      { path: "/painel/auditoria", label: "Auditoria", icon: ClipboardList },
      { path: "/painel/usuarios", label: "Usuários", icon: Shield },
      { path: "/painel/backup", label: "Backup", icon: HardDrive },
      { path: "/painel/suporte", label: "Suporte", icon: MessageCircle },
    ],
  },
];

menuGroups.splice(menuGroups.length, 0, {
  label: "Operação Externa",
  items: [
    { path: "/painel/operacao-externa", label: "Meu Painel", icon: LayoutDashboard },
    { path: "/painel/operacao-externa/minha-rota", label: "Minha Rota", icon: RouteIcon },
    { path: "/painel/operacao-externa/atendimento", label: "Novo Atendimento", icon: Camera },
    { path: "/painel/operacao-externa/prospeccao", label: "Prospecção", icon: Target },
    { path: "/painel/operacao-externa/ocorrencias", label: "Ocorrências", icon: AlertTriangle },
    { path: "/painel/operacao-externa/historico", label: "Histórico", icon: History },
    { path: "/painel/operacao-externa/desempenho", label: "Meu Desempenho", icon: Award },
    { path: "/painel/operacao-externa/admin", label: "Visão Admin", icon: Truck },
  ],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({});
  const lastTouchToggleAtRef = useRef(0);
  const location = useLocation();
  const navigate = useNavigate();
  const { role, roles, signOut, factoryName, factoryId, branding, impersonatingFactory, clearImpersonation } = useAuth();
  useKeyboardShortcuts();

  // Breadcrumb resolution from menuGroups
  const breadcrumb = (() => {
    const path = location.pathname;
    for (const g of menuGroups) {
      for (const it of g.items) {
        if (it.path === path) return { group: g.label, label: it.label };
        if (it.children) {
          const c = it.children.find((c) => c.path === path);
          if (c) return { group: g.label, parent: it.label, label: c.label };
        }
      }
    }
    if (path === "/super-admin") return { group: "Sistema", label: "Super Admin" };
    return null;
  })();

  // Apply factory theme
  useEffect(() => {
    if (branding?.theme) {
      const root = document.documentElement;
      if (branding.theme.primary) {
        root.style.setProperty('--primary', branding.theme.primary);
        root.style.setProperty('--ring', branding.theme.primary);
      }
      if (branding.theme.secondary) root.style.setProperty('--secondary', branding.theme.secondary);
      if (branding.theme.accent) root.style.setProperty('--accent', branding.theme.accent);
      return () => {
        root.style.removeProperty('--primary');
        root.style.removeProperty('--ring');
        root.style.removeProperty('--secondary');
        root.style.removeProperty('--accent');
      };
    }
  }, [branding?.theme]);

  // Auto-open parent when child is active
  useEffect(() => {
    for (const group of menuGroups) {
      for (const item of group.items) {
        if (item.children?.some((c) => location.pathname === c.path)) {
          setOpenMenus((prev) => ({ ...prev, [item.label]: true }));
        }
      }
    }
  }, [location.pathname]);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  // Keep the portrait mobile drawer touchable and stable on mobile browsers.
  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);

  const toggleMenu = (label: string) => {
    setOpenMenus((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  const filteredGroups = menuGroups
    .filter((g) => {
      const isVendedor = roles.includes("vendedor");
      const somenteVendedor = isVendedor && roles.length === 1;
      // Grupo "Vendedor" só aparece para quem tem o perfil de vendas
      if (g.label === "Vendedor") return isVendedor;
      // Quem é APENAS vendedor não vê os demais grupos
      return !somenteVendedor;
    })
    .map((g) => ({
      ...g,
      items: g.items.filter((item) => {
        if (item.path === "/painel/vendedores" && role !== "super_admin" && factoryId !== ERA_DOS_SABORES_ID) return false;
        return isRouteAllowed(item.path, roles.length > 0 ? roles : role);
      }),
    }))
    .filter((g) => g.items.length > 0);

  const handleLogout = async () => {
    await signOut();
    navigate("/login");
  };

  const toggleMobileMenu = () => {
    setMobileOpen((current) => !current);
  };

  const handleMobileMenuTouchStart = (event: TouchEvent<HTMLButtonElement>) => {
    event.preventDefault();
    lastTouchToggleAtRef.current = Date.now();
    toggleMobileMenu();
  };

  const handleMobileMenuClick = () => {
    if (Date.now() - lastTouchToggleAtRef.current < 500) return;
    toggleMobileMenu();
  };

  const renderMenuItem = (item: MenuItem, isCollapsed = false) => {
    if (item.children) {
      const childActive = item.children.some((c) => location.pathname === c.path);
      const isOpen = openMenus[item.label] ?? false;

      if (isCollapsed) {
        // In collapsed mode, show only icon with tooltip-like behavior
        return (
          <div key={item.label} className="relative group">
            <div
              className={cn(
                "flex items-center justify-center p-2.5 rounded-lg transition-all duration-150",
                childActive
                  ? "bg-sidebar-primary/15 text-sidebar-primary"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
              )}
            >
              <item.icon className="h-[18px] w-[18px]" />
            </div>
            {/* Flyout on hover */}
            <div className="absolute left-full top-0 ml-2 hidden group-hover:block z-50">
              <div className="bg-popover border border-border rounded-lg shadow-lg p-2 min-w-[180px]">
                <p className="px-2 py-1 text-xs font-semibold text-muted-foreground">{item.label}</p>
                {item.children.map((child) => {
                  const active = location.pathname === child.path;
                  return (
                    <Link
                      key={child.path}
                      to={child.path}
                      className={cn(
                        "flex items-center gap-2 px-2 py-1.5 rounded-md text-xs font-medium transition-colors",
                        active
                          ? "bg-primary text-primary-foreground"
                          : "text-foreground hover:bg-muted"
                      )}
                    >
                      <child.icon className="h-3.5 w-3.5 shrink-0" />
                      <span>{child.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        );
      }

      return (
        <div key={item.label}>
          <button
            onClick={() => toggleMenu(item.label)}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150",
              childActive
                ? "bg-sidebar-primary/15 text-sidebar-primary"
                : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
            )}
          >
            <item.icon className="h-[18px] w-[18px] shrink-0" />
            <span className="flex-1 text-left">{item.label}</span>
            <ChevronDown
              className={cn(
                "h-4 w-4 shrink-0 transition-transform duration-200",
                isOpen && "rotate-180"
              )}
            />
          </button>
          <div
            className={cn(
              "overflow-hidden transition-all duration-200 ease-in-out",
              isOpen ? "max-h-40 mt-1" : "max-h-0"
            )}
          >
            <div className="ml-3 pl-3 border-l-2 border-sidebar-border space-y-0.5">
              {item.children.map((child) => {
                const active = location.pathname === child.path;
                return (
                  <Link
                    key={child.path}
                    to={child.path}
                    className={cn(
                      "flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-all duration-150",
                      active
                        ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-sm"
                        : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
                    )}
                  >
                    <child.icon className="h-4 w-4 shrink-0" />
                    <span>{child.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      );
    }

    const active = location.pathname === item.path;

    if (isCollapsed) {
      return (
        <div key={item.path} className="relative group">
          <Link
            to={item.path}
            className={cn(
              "flex items-center justify-center p-2.5 rounded-lg transition-all duration-150",
              active
                ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-sm"
                : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
            )}
          >
            <item.icon className="h-[18px] w-[18px]" />
          </Link>
          <div className="absolute left-full top-1/2 -translate-y-1/2 ml-2 hidden group-hover:block z-50">
            <div className="bg-popover border border-border rounded-md shadow-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap">
              {item.label}
            </div>
          </div>
        </div>
      );
    }

    return (
      <Link
        key={item.path}
        to={item.path}
        className={cn(
          "relative flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150",
          active
            ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-sm before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:h-6 before:w-1 before:rounded-r-full before:bg-primary-foreground/80"
            : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
        )}
      >
        <item.icon className="h-[18px] w-[18px] shrink-0" />
        <span>{item.label}</span>
        {active && <span aria-hidden className="ml-auto h-1.5 w-1.5 rounded-full bg-primary-foreground/80" />}
      </Link>
    );
  };

  const renderSidebarNav = (isCollapsedMode: boolean) => (
    <nav className={cn("flex-1 min-h-0 overflow-y-auto py-4 space-y-6", isCollapsedMode ? "px-2" : "px-3")}>
      {filteredGroups.map((group) => (
        <div key={group.label}>
          {!isCollapsedMode && (
            <p className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-widest text-sidebar-foreground/40">
              {group.label}
            </p>
          )}
          {isCollapsedMode && <div className="h-px bg-sidebar-border mx-1 mb-2" />}
          <div className="space-y-0.5">
            {group.items.map((item) => renderMenuItem(item, isCollapsedMode))}
          </div>
        </div>
      ))}
      {role === "super_admin" && (
        <div>
          <div className={cn("h-px bg-sidebar-border mb-3", isCollapsedMode ? "mx-1" : "mx-3")} />
          {isCollapsedMode ? (
            <div className="relative group">
              <Link
                to="/super-admin"
                className={cn(
                  "flex items-center justify-center p-2.5 rounded-lg transition-all duration-150",
                  location.pathname === "/super-admin"
                    ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-sm"
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
                )}
              >
                <Crown className="h-[18px] w-[18px]" />
              </Link>
              <div className="absolute left-full top-1/2 -translate-y-1/2 ml-2 hidden group-hover:block z-50">
                <div className="bg-popover border border-border rounded-md shadow-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap">
                  Super Admin
                </div>
              </div>
            </div>
          ) : (
            <Link
              to="/super-admin"
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150",
                location.pathname === "/super-admin"
                  ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-sm"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
              )}
            >
              <Crown className="h-[18px] w-[18px] shrink-0" />
              <span>Super Admin</span>
            </Link>
          )}
        </div>
      )}
    </nav>
  );

  return (
    <div className="fixed inset-0 flex h-screen min-h-screen h-[100dvh] min-h-[100dvh] w-full overflow-hidden bg-background">
      {/* ─── MOBILE HEADER ─── */}
      <div className="fixed left-0 right-0 top-0 z-[100] flex min-h-14 w-full items-center gap-3 border-b border-sidebar-border bg-sidebar px-3 pb-2 pt-[max(0.5rem,env(safe-area-inset-top))] text-sidebar-foreground shadow-sm md:hidden">
        <button
          type="button"
          aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-sidebar-menu"
          onTouchStart={handleMobileMenuTouchStart}
          onClick={handleMobileMenuClick}
          className="relative z-[110] inline-flex h-11 w-11 shrink-0 touch-manipulation items-center justify-center rounded-lg bg-sidebar-accent/40 text-sidebar-foreground transition-colors hover:bg-sidebar-accent active:bg-sidebar-accent"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
        <div className="flex items-center gap-2 min-w-0">
          {branding?.logoUrl ? (
            <img src={branding.logoUrl} alt={factoryName || "Logo"} className="h-8 w-8 rounded-lg object-cover"  loading="lazy" decoding="async" />
          ) : (
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <Factory className="h-4 w-4 text-primary-foreground" />
            </div>
          )}
          <span className="font-semibold text-sm truncate">{factoryName || "D'PRAIA ICE"}</span>
        </div>
      </div>

      {/* ─── MOBILE OVERLAY ─── */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[120] h-screen h-[100dvh] w-full md:hidden">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <aside id="mobile-sidebar-menu" className="absolute left-0 top-0 z-[130] flex h-screen h-[100dvh] w-[min(18rem,86vw)] flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground shadow-2xl animate-in slide-in-from-left duration-200">
            <div className="flex min-h-14 shrink-0 items-center gap-3 border-b border-sidebar-border px-4 pb-2 pt-[max(0.5rem,env(safe-area-inset-top))]">
              {branding?.logoUrl ? (
                <img src={branding.logoUrl} alt={factoryName || "Logo"} className="h-9 w-9 rounded-lg object-cover"  loading="lazy" decoding="async" />
              ) : (
                <div className="h-9 w-9 rounded-lg bg-primary flex items-center justify-center">
                  <Factory className="h-5 w-5 text-primary-foreground" />
                </div>
              )}
              <div className="flex flex-col min-w-0">
                <span className="font-bold text-sm truncate">{factoryName || "D'PRAIA ICE"}</span>
                <span className="text-[10px] text-sidebar-foreground/50">Sistema de Gestão</span>
              </div>
            </div>

            {renderSidebarNav(false)}

            <div className="shrink-0 border-t border-sidebar-border p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-sidebar-foreground/70 hover:bg-destructive/10 hover:text-destructive transition-all duration-150"
              >
                <LogOut className="h-[18px] w-[18px] shrink-0" />
                <span>Sair</span>
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* ─── DESKTOP SIDEBAR ─── */}
      <aside
        onMouseEnter={() => setCollapsed(false)}
        onMouseLeave={() => setCollapsed(true)}
        className={cn(
          "hidden md:flex flex-col bg-sidebar border-r border-sidebar-border shrink-0 transition-all duration-300 ease-in-out text-sidebar-foreground",
          collapsed ? "w-[68px]" : "w-64"
        )}
      >
        {/* Header */}
        <div className={cn(
          "flex items-center h-16 border-b border-sidebar-border shrink-0",
          collapsed ? "justify-center px-2" : "gap-3 px-4"
        )}>
          {branding?.logoUrl ? (
            <img src={branding.logoUrl} alt={factoryName || "Logo"} className={cn("rounded-xl object-cover shrink-0", collapsed ? "h-9 w-9" : "h-10 w-10")}  loading="lazy" decoding="async" />
          ) : (
            <div className={cn(
              "rounded-xl bg-sidebar-primary flex items-center justify-center shadow-sm shrink-0",
              collapsed ? "h-9 w-9" : "h-10 w-10"
            )}>
              <Factory className="h-5 w-5 text-sidebar-primary-foreground" />
            </div>
          )}
          {!collapsed && (
            <div className="flex flex-col min-w-0">
              <span className="font-bold text-sm truncate">{factoryName || "D'PRAIA ICE"}</span>
              <span className="text-[10px] text-muted-foreground">Sistema de Gestão</span>
            </div>
          )}
        </div>

        {renderSidebarNav(collapsed)}

        {/* Footer */}
        <div className={cn("shrink-0 border-t border-sidebar-border space-y-1", collapsed ? "p-2" : "p-3")}>
          <button
            onClick={handleLogout}
            className={cn(
              "flex items-center rounded-lg text-sm font-medium text-sidebar-foreground/70 hover:bg-destructive/10 hover:text-destructive transition-all duration-150",
              collapsed ? "justify-center p-2.5 w-full" : "gap-3 px-3 py-2.5 w-full"
            )}
          >
            <LogOut className="h-[18px] w-[18px] shrink-0" />
            {!collapsed && <span>Sair</span>}
          </button>
        </div>
      </aside>

      {/* ─── MAIN CONTENT ─── */}
      <main className="flex-1 overflow-y-auto overflow-x-hidden flex flex-col min-w-0 w-full relative pb-24 md:pb-28">
        <PaymentBanner />
        {impersonatingFactory && (
          <div className="bg-primary text-primary-foreground px-4 py-2 flex items-center justify-between text-sm font-medium">
            <span>🏭 Visualizando fábrica: <strong>{factoryName}</strong></span>
            <button
              className="px-3 py-1 rounded-md bg-primary-foreground/20 text-xs font-medium hover:bg-primary-foreground/30 transition-colors"
              onClick={() => { clearImpersonation(); navigate("/super-admin"); }}
            >
              Sair da Fábrica
            </button>
          </div>
        )}
        <div className="w-full max-w-full flex-1 overflow-x-hidden p-4 pt-[calc(4.5rem+env(safe-area-inset-top))] md:p-6 md:pt-6">
          {breadcrumb && (
            <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 text-xs text-muted-foreground overflow-x-auto whitespace-nowrap">
              <Link to="/painel" className="inline-flex items-center gap-1 hover:text-foreground transition-colors">
                <Home className="h-3.5 w-3.5" />
                <span>Painel</span>
              </Link>
              <ChevronRight className="h-3.5 w-3.5 opacity-50" />
              <span>{breadcrumb.group}</span>
              {breadcrumb.parent && (
                <>
                  <ChevronRight className="h-3.5 w-3.5 opacity-50" />
                  <span>{breadcrumb.parent}</span>
                </>
              )}
              <ChevronRight className="h-3.5 w-3.5 opacity-50" />
              <span className="font-semibold text-foreground">{breadcrumb.label}</span>
            </nav>
          )}
          {children}
        </div>
      </main>
      {isRouteAllowed("/painel/inteligencia", roles.length > 0 ? roles : role) && (
        <FloatingCentralButton pageLabel={breadcrumb?.label ?? "Painel"} />
      )}
    </div>
  );
}
