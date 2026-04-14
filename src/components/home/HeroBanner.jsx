import { Play, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import LiveBadge from "../shared/LiveBadge";

export default function HeroBanner() {
  return (
    <div className="relative h-[280px] md:h-[380px] overflow-hidden">
      {/* Background */}
      <img
        src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1200&h=600&fit=crop"
        alt="Featured match"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />

      {/* Content */}
      <div className="relative h-full flex flex-col justify-end px-4 lg:px-6 pb-6">
        <LiveBadge className="mb-3 w-fit" />
        <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-1">
          Moçambola • Jornada 12
        </p>
        <h1 className="font-poppins font-bold text-2xl md:text-4xl text-white mb-2">
          Costa do Sol <span className="text-primary">2</span> - <span className="text-muted-foreground">1</span> Ferroviário
        </h1>
        <p className="text-sm text-white/70 mb-4 max-w-lg">
          Acompanhe em directo o grande clássico do futebol moçambicano. Costa do Sol lidera após golaço de Genito Manuel.
        </p>
        <div className="flex gap-3">
          <Link to="/match/1">
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold gap-2">
              <Play className="w-4 h-4" fill="currentColor" />
              Ver em Directo
            </Button>
          </Link>
          <Link to="/competitions">
            <Button variant="outline" className="border-white/20 text-white hover:bg-white/10 gap-2">
              Tabela <ChevronRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}