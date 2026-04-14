import { Link, useLocation } from "react-router-dom";
import { Home, Trophy, Target, User, Video, Newspaper, Radio, Settings, ChevronLeft, ChevronRight, Zap } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const navItems = [
  { icon: Home, label: "Início", path: "/" },
  { icon: Trophy, label: "Competições", path: "/competitions" },
  { icon: Target, label: "Centro de Jogos", path: "/match/1" },
  { icon: Video, label: "TV", path: "/videos" },
  { icon: Newspaper, label: "Notícias", path: "/news" },
  { icon: Radio, label: "Em Directo", path: "/live" },
  { icon: User, label: "Jogadores", path: "/player/1" },
  { icon: Settings, label: "Administração", path: "/admin" },
];

export default function Sidebar() {
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside className={cn(
      "hidden lg:flex flex-col h-screen sticky top-0 border-r border-border bg-sidebar transition-all duration-300 z-50",
      collapsed ? "w-[72px]" : "w-[220px]"
    )}>
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 h-16 border-b border-border">
        {collapsed ? (
          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
            <span className="text-primary font-black text-xs">+D</span>
          </div>
        ) : (
          <img src="https://media.base44.com/images/public/69cb9b226a78e904eaffdbbe/bea089335_LOGOTIPO1.png" alt="MaisDesportoTV" className="h-9 w-auto" />
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path || 
            (item.path !== "/" && location.pathname.startsWith(item.path.split("/")[1] ? `/${item.path.split("/")[1]}` : item.path));
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 group",
                isActive
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              )}
            >
              <item.icon className={cn("w-5 h-5 flex-shrink-0", isActive && "text-primary")} />
              {!collapsed && <span>{item.label}</span>}
              {isActive && !collapsed && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="flex items-center justify-center h-12 border-t border-border text-muted-foreground hover:text-foreground transition-colors"
      >
        {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
      </button>
    </aside>
  );
}