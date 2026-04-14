import SectionHeader from "../shared/SectionHeader";
import NewsCard from "../shared/NewsCard";
import { latestNews } from "../../lib/mockData";

export default function LatestNewsSection() {
  return (
    <div>
      <SectionHeader title="Últimas Notícias" subtitle="Mantenha-se informado" linkTo="/news" linkText="Ver Todas" />
      <div className="space-y-4">
        <NewsCard article={latestNews[0]} featured />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {latestNews.slice(1).map((article) => (
            <NewsCard key={article.id} article={article} />
          ))}
        </div>
      </div>
    </div>
  );
}