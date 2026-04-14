import { cn } from "@/lib/utils";

const sports = [
  { id: "all", label: "Todos", emoji: "🏆" },
  { id: "football", label: "Futebol", emoji: "⚽" },
  { id: "basketball", label: "Basquetebol", emoji: "🏀" },
  { id: "athletics", label: "Atletismo", emoji: "🏃" },
  { id: "volleyball", label: "Voleibol", emoji: "🏐" },
  { id: "handball", label: "Andebol", emoji: "🤾" },
];

export default function SportFilter({ selected, onSelect }) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
      {sports.map((sport) => (
        <button
          key={sport.id}
          onClick={() => onSelect(sport.id)}
          className={cn(
            "flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200",
            selected === sport.id
              ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
              : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80"
          )}
        >
          <span>{sport.emoji}</span>
          {sport.label}
        </button>
      ))}
    </div>
  );
}