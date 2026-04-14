import { Search, Bell, Globe, Menu, Zap, Crown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Link } from "react-router-dom";
import MobileNav from "./MobileNav";

export default function TopBar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [lang, setLang] = useState("PT");

  return (
    <>
      <header className="sticky top-0 z-40 h-16 border-b border-border bg-background/80 backdrop-blur-xl flex items-center px-4 lg:px-6 gap-4">
        {/* Mobile menu */}
        <button
          onClick={() => setMobileOpen(true)}
          className="lg:hidden text-muted-foreground hover:text-foreground"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Mobile logo */}
        <Link to="/" className="lg:hidden flex items-center gap-2">
          <img src="https://media.base44.com/images/public/69cb9b226a78e904eaffdbbe/bea089335_LOGOTIPO1.png" alt="MaisDesportoTV" className="h-8 w-auto" />
        </Link>

        {/* Search */}
        <div className="hidden md:flex flex-1 max-w-md">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Pesquisar jogos, equipas, jogadores..."
              className="w-full h-9 pl-10 pr-4 rounded-lg bg-secondary border-0 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>
        </div>

        <div className="flex-1 md:hidden" />

        {/* Right actions */}
        <div className="flex items-center gap-2">
          {/* Language toggle */}
          <button
            onClick={() => setLang(lang === "PT" ? "EN" : "PT")}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
          >
            <Globe className="w-3.5 h-3.5" />
            {lang}
          </button>

          {/* Notifications */}
          <button className="relative p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-destructive" />
          </button>

          {/* Premium CTA */}
          <Button size="sm" className="hidden sm:flex gap-1.5 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-xs">
            <Crown className="w-3.5 h-3.5" />
            Premium
          </Button>
        </div>
      </header>

      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}