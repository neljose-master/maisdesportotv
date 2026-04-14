import { Link } from "react-router-dom";
import { Play, Eye, Heart, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

export default function VideoCard({ video, layout = "grid" }) {
  return (
    <Link
      to={`/videos/${video.id}`}
      className={cn(
        "group block rounded-xl overflow-hidden bg-card border border-border hover:border-primary/30 transition-all duration-300",
        layout === "horizontal" && "flex gap-4"
      )}
    >
      {/* Thumbnail */}
      <div className={cn(
        "relative overflow-hidden",
        layout === "horizontal" ? "w-40 h-24 flex-shrink-0 rounded-lg" : "aspect-video"
      )}>
        <img
          src={video.thumbnail}
          alt={video.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-10 h-10 rounded-full bg-primary/90 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Play className="w-4 h-4 text-primary-foreground ml-0.5" fill="currentColor" />
          </div>
        </div>
        {video.duration && (
          <span className="absolute bottom-2 right-2 flex items-center gap-1 px-1.5 py-0.5 rounded bg-black/70 text-[10px] font-semibold text-white">
            <Clock className="w-2.5 h-2.5" />
            {video.duration}
          </span>
        )}
      </div>

      {/* Info */}
      <div className={cn("p-3", layout === "horizontal" && "flex-1 py-1 px-0")}>
        <span className="text-[10px] font-semibold text-primary uppercase tracking-wider">{video.category}</span>
        <h3 className="text-sm font-semibold text-foreground mt-1 line-clamp-2 group-hover:text-primary transition-colors">
          {video.title}
        </h3>
        <div className="flex items-center gap-3 mt-2 text-[10px] text-muted-foreground">
          <span className="flex items-center gap-1">
            <Eye className="w-3 h-3" /> {video.views}
          </span>
          <span className="flex items-center gap-1">
            <Heart className="w-3 h-3" /> {video.likes}
          </span>
        </div>
      </div>
    </Link>
  );
}