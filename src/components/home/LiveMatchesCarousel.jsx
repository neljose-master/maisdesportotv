import SectionHeader from "../shared/SectionHeader";
import MatchCard from "../shared/MatchCard";
import { liveMatches } from "../../lib/mockData";

export default function LiveMatchesCarousel() {
  return (
    <div>
      <SectionHeader title="Em Directo e Próximos Jogos" subtitle="Jogos de hoje" linkTo="/competitions" linkText="Ver Todos" />
      <div className="flex gap-3 overflow-x-auto pb-2 -mx-1 px-1">
        {liveMatches.map((match) => (
          <div key={match.id} className="min-w-[240px] max-w-[280px] flex-shrink-0">
            <MatchCard match={match} />
          </div>
        ))}
      </div>
    </div>
  );
}