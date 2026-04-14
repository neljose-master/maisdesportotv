import { Link } from "react-router-dom";
import LiveBadge from "./LiveBadge";
import { cn } from "@/lib/utils";
import { Clock } from "lucide-react";

export default function MatchCard({ match, compact = false }) {
  const isLive = match.status === "live";
  const isUpcoming = match.status === "upcoming";

  return (
    <Link
      to={`/match/${match.id}`}
      className={cn(
        "block rounded-xl border border-border bg-card p-4 hover:border-primary/30 transition-all duration-300 group",
        isLive && "border-destructive/30 bg-destructive/5"
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">
          {match.competition}
        </span>
        {isLive ? (
          <LiveBadge />
        ) : isUpcoming ? (
          <span className="flex items-center gap-1 text-[10px] font-semibold text-accent">
            <Clock className="w-3 h-3" />
            {match.time}
          </span>
        ) : (
          <span className="text-[10px] font-semibold text-muted-foreground">FT</span>
        )}
      </div>

      {/* Teams */}
      <div className="space-y-2">
        <TeamRow name={match.homeTeam} score={match.homeScore} logo={match.homeLogo} isWinner={match.homeScore > match.awayScore} />
        <TeamRow name={match.awayTeam} score={match.awayScore} logo={match.awayLogo} isWinner={match.awayScore > match.homeScore} />
      </div>

      {/* Live minute */}
      {isLive && match.minute && (
        <div className="mt-3 text-center">
          <span className="text-[10px] font-bold text-destructive animate-live-pulse">{match.minute}'</span>
        </div>
      )}
    </Link>
  );
}

function TeamRow({ name, score, logo, isWinner }) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center overflow-hidden flex-shrink-0">
        {logo ? (
          <img src={logo} alt={name} className="w-5 h-5 object-contain" />
        ) : (
          <span className="text-[8px] font-bold text-muted-foreground">{name?.substring(0, 2)}</span>
        )}
      </div>
      <span className={cn("flex-1 text-sm", isWinner ? "font-semibold text-foreground" : "text-muted-foreground")}>
        {name}
      </span>
      {score !== undefined && (
        <span className={cn("text-sm font-bold tabular-nums", isWinner ? "text-foreground" : "text-muted-foreground")}>
          {score}
        </span>
      )}
    </div>
  );
}