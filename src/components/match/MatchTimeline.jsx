import { cn } from "@/lib/utils";

const typeConfig = {
  goal: { icon: "⚽", color: "text-primary", bg: "bg-primary/10" },
  yellow: { icon: "🟨", color: "text-yellow-400", bg: "bg-yellow-400/10" },
  red: { icon: "🟥", color: "text-destructive", bg: "bg-destructive/10" },
  substitution: { icon: "🔄", color: "text-accent", bg: "bg-accent/10" },
};

export default function MatchTimeline({ timeline }) {
  return (
    <div className="max-w-lg mx-auto">
      <div className="relative">
        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-border -translate-x-1/2" />
        <div className="space-y-4">
          {timeline.map((event, i) => {
            const config = typeConfig[event.type];
            const isHome = event.team === "home";
            return (
              <div
                key={i}
                className={cn("flex items-center gap-3", isHome ? "flex-row" : "flex-row-reverse")}
              >
                <div className={cn("flex-1", isHome ? "text-right" : "text-left")}>
                  <p className="text-sm font-semibold text-foreground">{event.player}</p>
                  {event.assist && (
                    <p className="text-[10px] text-muted-foreground">Assistência: {event.assist}</p>
                  )}
                  {event.playerIn && (
                    <div className="text-[10px] text-muted-foreground">
                      <span className="text-primary">↑ {event.playerIn}</span> • <span className="text-destructive">↓ {event.playerOut}</span>
                    </div>
                  )}
                </div>
                <div className={cn("flex items-center justify-center w-10 h-10 rounded-full border-2 border-border z-10", config.bg)}>
                  <span className="text-sm">{config.icon}</span>
                </div>
                <div className="flex-1">
                  <span className={cn("text-sm font-bold", config.color)}>{event.minute}'</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}