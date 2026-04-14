import { cn } from "@/lib/utils";

const statLabels = {
  possession: "Posse de Bola",
  shots: "Remates",
  shotsOnTarget: "Remates à Baliza",
  corners: "Cantos",
  fouls: "Faltas",
  yellowCards: "Cartões Amarelos",
  redCards: "Cartões Vermelhos",
};

export default function MatchStats({ stats }) {
  return (
    <div className="max-w-lg mx-auto space-y-4">
      {Object.entries(statLabels).map(([key, label]) => {
        const [home, away] = stats[key];
        const total = home + away || 1;
        const homeWidth = (home / total) * 100;
        const isPercent = key === "possession";

        return (
          <div key={key} className="space-y-1.5">
            <div className="flex items-center justify-between text-sm">
              <span className={cn("font-bold tabular-nums", home > away ? "text-primary" : "text-foreground")}>
                {isPercent ? `${home}%` : home}
              </span>
              <span className="text-xs text-muted-foreground font-medium">{label}</span>
              <span className={cn("font-bold tabular-nums", away > home ? "text-primary" : "text-foreground")}>
                {isPercent ? `${away}%` : away}
              </span>
            </div>
            <div className="flex gap-1 h-1.5 rounded-full overflow-hidden bg-secondary">
              <div
                className={cn("rounded-full transition-all duration-700", home > away ? "bg-primary" : "bg-muted-foreground/40")}
                style={{ width: `${homeWidth}%` }}
              />
              <div
                className={cn("rounded-full transition-all duration-700", away > home ? "bg-primary" : "bg-muted-foreground/40")}
                style={{ width: `${100 - homeWidth}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}