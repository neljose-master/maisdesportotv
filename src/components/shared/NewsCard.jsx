import { Link } from "react-router-dom";
import { Clock } from "lucide-react";
import { cn } from "@/lib/utils";

export default function NewsCard({ article, featured = false }) {
  return (
    <Link
      to={`/news/${article.id}`}
      className={cn(
        "group block rounded-xl overflow-hidden bg-card border border-border hover:border-primary/30 transition-all duration-300",
        featured && "md:flex md:gap-0"
      )}
    >
      <div className={cn(
        "relative overflow-hidden",
        featured ? "md:w-1/2 aspect-video md:aspect-auto md:h-auto" : "aspect-video"
      )}>
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3">
          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-primary text-primary-foreground">
            {article.category}
          </span>
        </div>
      </div>
      <div className={cn("p-4", featured && "md:w-1/2 md:p-6 md:flex md:flex-col md:justify-center")}>
        <h3 className={cn(
          "font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2",
          featured ? "text-lg md:text-xl" : "text-sm"
        )}>
          {article.title}
        </h3>
        <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{article.excerpt}</p>
        <div className="flex items-center gap-2 mt-3 text-[10px] text-muted-foreground">
          <Clock className="w-3 h-3" />
          <span>{article.date}</span>
          <span>•</span>
          <span>{article.author}</span>
        </div>
      </div>
    </Link>
  );
}