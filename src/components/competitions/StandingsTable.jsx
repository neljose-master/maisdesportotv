import { cn } from "@/lib/utils";

export default function StandingsTable({ standings }) {
  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left text-[10px] font-semibold text-muted-foreground uppercase tracking-wider px-4 py-3">#</th>
              <th className="text-left text-[10px] font-semibold text-muted-foreground uppercase tracking-wider px-4 py-3">Equipa</th>
              <th className="text-center text-[10px] font-semibold text-muted-foreground uppercase tracking-wider px-2 py-3">P</th>
              <th className="text-center text-[10px] font-semibold text-muted-foreground uppercase tracking-wider px-2 py-3">W</th>
              <th className="text-center text-[10px] font-semibold text-muted-foreground uppercase tracking-wider px-2 py-3">D</th>
              <th className="text-center text-[10px] font-semibold text-muted-foreground uppercase tracking-wider px-2 py-3">L</th>
              <th className="hidden sm:table-cell text-center text-[10px] font-semibold text-muted-foreground uppercase tracking-wider px-2 py-3">GF</th>
              <th className="hidden sm:table-cell text-center text-[10px] font-semibold text-muted-foreground uppercase tracking-wider px-2 py-3">GA</th>
              <th className="text-center text-[10px] font-semibold text-muted-foreground uppercase tracking-wider px-2 py-3">GD</th>
              <th className="text-center text-[10px] font-semibold text-muted-foreground uppercase tracking-wider px-4 py-3">Pts</th>
            </tr>
          </thead>
          <tbody>
            {standings.map((row) => (
              <tr
                key={row.pos}
                className={cn(
                  "border-b border-border/50 hover:bg-secondary/50 transition-colors",
                  row.pos <= 2 && "bg-primary/5",
                  row.pos >= 11 && "bg-destructive/5"
                )}
              >
                <td className="px-4 py-3">
                  <span className={cn(
                    "inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold",
                    row.pos <= 2 ? "bg-primary/20 text-primary" : row.pos >= 11 ? "bg-destructive/20 text-destructive" : "text-muted-foreground"
                  )}>
                    {row.pos}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                      <span className="text-[8px] font-bold text-muted-foreground">{row.team.substring(0, 2)}</span>
                    </div>
                    <span className="text-sm font-semibold text-foreground whitespace-nowrap">{row.team}</span>
                  </div>
                </td>
                <td className="text-center text-sm text-muted-foreground px-2 py-3">{row.played}</td>
                <td className="text-center text-sm text-muted-foreground px-2 py-3">{row.won}</td>
                <td className="text-center text-sm text-muted-foreground px-2 py-3">{row.drawn}</td>
                <td className="text-center text-sm text-muted-foreground px-2 py-3">{row.lost}</td>
                <td className="hidden sm:table-cell text-center text-sm text-muted-foreground px-2 py-3">{row.gf}</td>
                <td className="hidden sm:table-cell text-center text-sm text-muted-foreground px-2 py-3">{row.ga}</td>
                <td className="text-center text-sm text-muted-foreground px-2 py-3">{row.gf - row.ga > 0 ? "+" : ""}{row.gf - row.ga}</td>
                <td className="text-center text-sm font-bold text-foreground px-4 py-3">{row.points}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}