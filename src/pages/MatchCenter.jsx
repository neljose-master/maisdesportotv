import { useState } from "react";
import { cn } from "@/lib/utils";
import { BarChart3, Users, Clock } from "lucide-react";
import LiveBadge from "../components/shared/LiveBadge";
import MatchStats from "../components/match/MatchStats";
import MatchTimeline from "../components/match/MatchTimeline";
import MatchLineup from "../components/match/MatchLineup";
import { matchDetail } from "../lib/mockData";

const tabs = [
  { id: "stats", label: "Estatísticas", icon: BarChart3 },
  { id: "timeline", label: "Cronologia", icon: Clock },
  { id: "lineups", label: "Escalações", icon: Users },
];

export default function MatchCenter() {
  const [activeTab, setActiveTab] = useState("stats");
  const match = matchDetail;

  return (
    <div className="pb-12">
      {/* Score Header */}
      <div className="relative bg-gradient-to-b from-secondary to-background px-4 lg:px-6 py-8">
        <div className="text-center mb-2">
          <span className="text-xs font-semibold text-muted-foreground">{match.competition}</span>
        </div>
        <div className="flex items-center justify-center gap-6 md:gap-12">
          {/* Home */}
          <div className="flex flex-col items-center gap-2">
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-card border border-border flex items-center justify-center">
              <span className="text-lg md:text-xl font-bold text-muted-foreground">{match.homeTeam.substring(0, 3).toUpperCase()}</span>
            </div>
            <span className="text-sm font-semibold text-foreground">{match.homeTeam}</span>
          </div>

          {/* Score */}
          <div className="text-center">
            <div className="flex items-center gap-3">
              <span className="font-poppins text-4xl md:text-5xl font-black text-foreground">{match.homeScore}</span>
              <span className="text-xl text-muted-foreground">-</span>
              <span className="font-poppins text-4xl md:text-5xl font-black text-foreground">{match.awayScore}</span>
            </div>
            <div className="mt-2">
              <LiveBadge />
            </div>
            <span className="text-sm font-bold text-destructive animate-live-pulse mt-1 block">{match.minute}'</span>
          </div>

          {/* Away */}
          <div className="flex flex-col items-center gap-2">
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-card border border-border flex items-center justify-center">
              <span className="text-lg md:text-xl font-bold text-muted-foreground">{match.awayTeam.substring(0, 3).toUpperCase()}</span>
            </div>
            <span className="text-sm font-semibold text-foreground">{match.awayTeam}</span>
          </div>
        </div>
        <div className="text-center mt-4">
          <p className="text-xs text-muted-foreground">{match.venue}</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-4 lg:px-6">
        <div className="flex gap-1 p-1 bg-secondary rounded-lg w-fit mx-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-md text-sm font-semibold transition-all",
                activeTab === tab.id
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="px-4 lg:px-6 mt-6">
        {activeTab === "stats" && <MatchStats stats={match.stats} />}
        {activeTab === "timeline" && <MatchTimeline timeline={match.timeline} />}
        {activeTab === "lineups" && <MatchLineup home={match.homeLineup} away={match.awayLineup} homeTeam={match.homeTeam} awayTeam={match.awayTeam} />}
      </div>
    </div>
  );
}