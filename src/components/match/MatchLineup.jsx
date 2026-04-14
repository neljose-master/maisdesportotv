import { cn } from "@/lib/utils";

export default function MatchLineup({ home, away, homeTeam, awayTeam }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <LineupCard team={homeTeam} players={home} />
      <LineupCard team={awayTeam} players={away} />
    </div>
  );
}

function LineupCard({ team, players }) {
  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden">
      <div className="px-4 py-3 border-b border-border bg-secondary/50">
        <h3 className="text-sm font-semibold text-foreground">{team}</h3>
      </div>
      <div className="divide-y divide-border/50">
        {players.map((player) => (
          <div key={player.number} className="flex items-center gap-3 px-4 py-2.5 hover:bg-secondary/30 transition-colors">
            <span className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center text-[10px] font-bold text-muted-foreground flex-shrink-0">
              {player.number}
            </span>
            <span className="text-sm text-foreground flex-1">{player.name}</span>
            <span className={cn(
              "text-[10px] font-semibold px-2 py-0.5 rounded-full",
              player.position === "GK" ? "bg-accent/10 text-accent" :
              player.position === "ST" ? "bg-destructive/10 text-destructive" :
              "bg-secondary text-muted-foreground"
            )}>
              {player.position}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}