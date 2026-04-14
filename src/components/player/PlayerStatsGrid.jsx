import { Target, Footprints, Clock, Shield } from "lucide-react";

const statCards = [
  { key: "goals", label: "Golos", icon: Target, color: "text-primary" },
  { key: "assists", label: "Assistências", icon: Footprints, color: "text-accent" },
  { key: "appearances", label: "Jogos", icon: Clock, color: "text-chart-3" },
  { key: "passAccuracy", label: "Passe %", icon: Shield, color: "text-chart-5" },
];

export default function PlayerStatsGrid({ stats }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {statCards.map(({ key, label, icon: Icon, color }) => (
        <div key={key} className="rounded-xl border border-border bg-card p-4 text-center hover:border-primary/20 transition-colors">
          <Icon className={`w-5 h-5 ${color} mx-auto mb-2`} />
          <p className="font-poppins font-black text-2xl text-foreground">
            {key === "passAccuracy" ? `${stats[key]}%` : stats[key]}
          </p>
          <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mt-1">{label}</p>
        </div>
      ))}
    </div>
  );
}