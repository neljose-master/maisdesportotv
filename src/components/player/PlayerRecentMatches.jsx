import SectionHeader from "../shared/SectionHeader";
import { cn } from "@/lib/utils";

export default function PlayerRecentMatches({ matches }) {
  return (
    <div>
      <SectionHeader title="Jogos Recentes" />
      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left text-[10px] font-semibold text-muted-foreground uppercase tracking-wider px-4 py-3">Adversário</th>
                <th className="text-center text-[10px] font-semibold text-muted-foreground uppercase tracking-wider px-3 py-3">Resultado</th>
                <th className="text-center text-[10px] font-semibold text-muted-foreground uppercase tracking-wider px-3 py-3">Golos</th>
                <th className="text-center text-[10px] font-semibold text-muted-foreground uppercase tracking-wider px-3 py-3">Assist.</th>
                <th className="text-center text-[10px] font-semibold text-muted-foreground uppercase tracking-wider px-4 py-3">Nota</th>
              </tr>
            </thead>
            <tbody>
              {matches.map((m, i) => (
                <tr key={i} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
                  <td className="px-4 py-3 text-sm font-semibold text-foreground">{m.opponent}</td>
                  <td className="px-3 py-3 text-center text-sm text-muted-foreground">{m.result}</td>
                  <td className="px-3 py-3 text-center text-sm font-bold text-primary">{m.goals}</td>
                  <td className="px-3 py-3 text-center text-sm text-accent">{m.assists}</td>
                  <td className="px-4 py-3 text-center">
                    <span className={cn(
                      "text-sm font-bold px-2 py-0.5 rounded-full",
                      m.rating >= 8 ? "bg-primary/10 text-primary" :
                      m.rating >= 7 ? "bg-accent/10 text-accent" :
                      "bg-secondary text-muted-foreground"
                    )}>
                      {m.rating}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}