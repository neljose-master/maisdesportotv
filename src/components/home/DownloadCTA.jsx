import { Smartphone, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function DownloadCTA() {
  return (
    <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-primary/20 via-card to-accent/10 border border-primary/20 p-6 md:p-10">
      <div className="absolute top-4 right-4 opacity-10">
        <Zap className="w-32 h-32 text-primary" />
      </div>
      <div className="relative">
        <span className="text-xs font-bold text-primary uppercase tracking-wider">Em Breve</span>
        <h3 className="font-poppins font-bold text-xl md:text-2xl text-foreground mt-2">
          Descarregue a App MaisDesportoTV
        </h3>
        <p className="text-sm text-muted-foreground mt-2 max-w-md">
          Resultados em directo, conteúdo exclusivo e notificações em tempo real directamente no seu telefónico. Disponível para iOS e Android.
        </p>
        <div className="flex flex-wrap gap-3 mt-5">
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold gap-2">
            <Smartphone className="w-4 h-4" />
            App Store
          </Button>
          <Button variant="outline" className="border-primary/30 text-primary hover:bg-primary/10 gap-2">
            <Smartphone className="w-4 h-4" />
            Google Play
          </Button>
        </div>
      </div>
    </div>
  );
}