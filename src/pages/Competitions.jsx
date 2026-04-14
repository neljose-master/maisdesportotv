import { useState } from "react";
import { Trophy, Calendar, Filter } from "lucide-react";
import { cn } from "@/lib/utils";
import StandingsTable from "../components/competitions/StandingsTable";
import MatchSchedule from "../components/competitions/MatchSchedule";
import { standings, liveMatches } from "../lib/mockData";

const tabs = [
  { id: "standings", label: "Classificação", icon: Trophy },
  { id: "schedule", label: "Calendário", icon: Calendar },
];

const competitions = [
  { id: "mocambola", label: "Moçambola", country: "🇲🇿" },
  { id: "taca", label: "Taça de Moçambique", country: "🇲🇿" },
  { id: "afcon", label: "Qualificação CAN", country: "🌍" },
];

export default function Competitions() {
  const [activeTab, setActiveTab] = useState("standings");
  const [activeComp, setActiveComp] = useState("mocambola");

  return (
    <div className="px-4 lg:px-6 py-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="font-poppins font-bold text-2xl">Competições</h1>
        <p className="text-sm text-muted-foreground mt-1">Ligas, taças e torneios</p>
      </div>

      {/* Competition selector */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {competitions.map((comp) => (
          <button
            key={comp.id}
            onClick={() => setActiveComp(comp.id)}
            className={cn(
              "flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-all border",
              activeComp === comp.id
                ? "bg-primary/10 border-primary/30 text-primary"
                : "bg-card border-border text-muted-foreground hover:text-foreground"
            )}
          >
            <span>{comp.country}</span>
            {comp.label}
          </button>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-secondary rounded-lg w-fit">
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

      {/* Content */}
      {activeTab === "standings" ? (
        <StandingsTable standings={standings} />
      ) : (
        <MatchSchedule matches={liveMatches} />
      )}
    </div>
  );
}