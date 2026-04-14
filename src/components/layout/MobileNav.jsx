import { Link, useLocation } from "react-router-dom";
import { Home, Trophy, Target, User, Video, Newspaper, Radio, Settings, X, Zap } from "lucide-react";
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

export default function MobileNav({ open, onClose }) {
  const location = useLocation();

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="absolute left-0 top-0 bottom-0 w-[260px] bg-background border-r border-border flex flex-col animate-in slide-in-from-left duration-300">
        <div className="flex items-center justify-between px-4 h-16 border-b border-border">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center">
              <Zap className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-poppins font-bold text-sm">
              MaisDesporto<span className="text-primary">TV</span>
            </span>
          </div>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 py-4 px-3 space-y-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all",
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                )}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}