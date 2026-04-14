import SectionHeader from "../shared/SectionHeader";
import VideoCard from "../shared/VideoCard";
import { trendingVideos } from "../../lib/mockData";

export default function TrendingVideos() {
  return (
    <div>
      <SectionHeader title="Vídeos em Destaque" subtitle="Os mais vistos desta semana" linkTo="/videos" linkText="Ver Todos" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {trendingVideos.slice(0, 3).map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>
    </div>
  );
}