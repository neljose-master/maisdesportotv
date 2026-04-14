import { useState } from "react";
import { cn } from "@/lib/utils";
import VideoCard from "../components/shared/VideoCard";
import { trendingVideos } from "../lib/mockData";

const categories = ["Todos", "Destaques", "Entrevistas", "Análise", "Bastidores", "Jogos Completos"];

export default function Videos() {
  const [category, setCategory] = useState("Todos");
  const urlParams = new URLSearchParams(window.location.search);
  const videoId = window.location.pathname.split("/videos/")[1];

  if (videoId) {
    const video = trendingVideos.find(v => v.id === videoId) || trendingVideos[0];
    return <VideoPlayerView video={video} />;
  }

  const filtered = category === "Todos"
    ? trendingVideos
    : trendingVideos.filter(v => v.category === category);

  return (
    <div className="px-4 lg:px-6 py-6 space-y-6 pb-12">
      <div>
        <h1 className="font-poppins font-bold text-2xl">TV</h1>
        <p className="text-sm text-muted-foreground mt-1">Destaques, entrevistas e conteúdo exclusivo</p>
      </div>

      {/* Category filter */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={cn(
              "px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all",
              category === cat
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-muted-foreground hover:text-foreground"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>
    </div>
  );
}

function VideoPlayerView({ video }) {
  return (
    <div className="px-4 lg:px-6 py-6 space-y-6 pb-12">
      {/* Player */}
      <div className="relative aspect-video rounded-2xl overflow-hidden bg-black">
        <iframe
          src={video.videoUrl}
          title={video.title}
          className="w-full h-full"
          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
          allowFullScreen
          scrolling="no"
          frameBorder="0"
          allowTransparency={true}
        />
      </div>

      {/* Info */}
      <div>
        <span className="text-xs font-semibold text-primary uppercase tracking-wider">{video.category}</span>
        <h1 className="font-poppins font-bold text-xl md:text-2xl text-foreground mt-1">{video.title}</h1>
        <div className="flex items-center gap-4 mt-3 text-sm text-muted-foreground">
          <span>{video.views} visualizações</span>
          <span>•</span>
          <span>{video.likes} gostos</span>
          <button className="ml-auto px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold hover:bg-primary/20 transition-colors">
            Partilhar
          </button>
        </div>
      </div>

      {/* Related */}
      <div>
        <h2 className="font-poppins font-bold text-lg mb-4">Vídeos Relacionados</h2>
        <div className="space-y-3">
          {trendingVideos.filter(v => v.id !== video.id).slice(0, 4).map((v) => (
            <VideoCard key={v.id} video={v} layout="horizontal" />
          ))}
        </div>
      </div>
    </div>
  );
}