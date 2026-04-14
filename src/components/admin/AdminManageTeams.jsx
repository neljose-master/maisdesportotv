import { useState } from "react";
import { Plus, Pencil, Trash2, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const teamsData = [
  { id: 1, name: "Costa do Sol", city: "Maputo", players: 28, founded: 1917 },
  { id: 2, name: "Black Bulls", city: "Maputo", players: 26, founded: 2010 },
  { id: 3, name: "Ferroviário", city: "Maputo", players: 25, founded: 1924 },
  { id: 4, name: "Desportivo", city: "Maputo", players: 24, founded: 1921 },
  { id: 5, name: "UD Songo", city: "Tete", players: 23, founded: 1977 },
  { id: 6, name: "Maxaquene", city: "Maputo", players: 22, founded: 1962 },
  { id: 7, name: "Liga Muçulmana", city: "Maputo", players: 24, founded: 1931 },
  { id: 8, name: "ENH", city: "Vilankulo", players: 21, founded: 2006 },
];

export default function AdminManageTeams() {
  const [search, setSearch] = useState("");

  const filtered = teamsData.filter(t =>
    t.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Pesquisar equipas..."
            className="w-full h-9 pl-10 pr-4 rounded-lg bg-secondary border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>
        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold gap-2">
          <Plus className="w-4 h-4" />
          Adicionar Equipa
        </Button>
      </div>

      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left text-[10px] font-semibold text-muted-foreground uppercase tracking-wider px-4 py-3">Equipa</th>
                <th className="text-left text-[10px] font-semibold text-muted-foreground uppercase tracking-wider px-4 py-3">Cidade</th>
                <th className="text-center text-[10px] font-semibold text-muted-foreground uppercase tracking-wider px-4 py-3">Jogadores</th>
                <th className="text-center text-[10px] font-semibold text-muted-foreground uppercase tracking-wider px-4 py-3">Fundação</th>
                <th className="text-right text-[10px] font-semibold text-muted-foreground uppercase tracking-wider px-4 py-3">Acções</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((team) => (
                <tr key={team.id} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center">
                        <span className="text-[9px] font-bold text-muted-foreground">{team.name.substring(0, 3).toUpperCase()}</span>
                      </div>
                      <span className="text-sm font-semibold text-foreground">{team.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-muted-foreground">{team.city}</td>
                  <td className="px-4 py-3 text-sm text-center text-muted-foreground">{team.players}</td>
                  <td className="px-4 py-3 text-sm text-center text-muted-foreground">{team.founded}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <button className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors">
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button className="p-1.5 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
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