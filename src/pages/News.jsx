import { useState } from "react";
import { cn } from "@/lib/utils";
import { ArrowLeft, Clock, Share2 } from "lucide-react";
import { Link } from "react-router-dom";
import NewsCard from "../components/shared/NewsCard";
import { latestNews } from "../lib/mockData";

const categories = ["Todos", "Futebol", "Basquetebol", "Selecção Nacional", "Transferências"];

export default function News() {
  const [category, setCategory] = useState("Todos");
  const articleId = window.location.pathname.split("/news/")[1];

  if (articleId) {
    const article = latestNews.find(a => a.id === articleId) || latestNews[0];
    return <ArticleView article={article} />;
  }

  const filtered = category === "Todos"
    ? latestNews
    : latestNews.filter(a => a.category === category);

  return (
    <div className="px-4 lg:px-6 py-6 space-y-6 pb-12">
      <div>
        <h1 className="font-poppins font-bold text-2xl">Notícias Desportivas</h1>
        <p className="text-sm text-muted-foreground mt-1">As últimas histórias e análises</p>
      </div>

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

      <div className="space-y-4">
        {filtered.length > 0 && <NewsCard article={filtered[0]} featured />}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.slice(1).map((article) => (
            <NewsCard key={article.id} article={article} />
          ))}
        </div>
      </div>
    </div>
  );
}

function ArticleView({ article }) {
  return (
    <div className="max-w-3xl mx-auto px-4 lg:px-6 py-6 space-y-6 pb-12">
      <Link to="/news" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
        <ArrowLeft className="w-4 h-4" />
        Voltar às Notícias
      </Link>

      <div className="relative aspect-video rounded-2xl overflow-hidden">
        <img src={article.image} alt={article.title} className="w-full h-full object-cover" />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 rounded-full text-xs font-bold uppercase bg-primary text-primary-foreground">
            {article.category}
          </span>
        </div>
      </div>

      <div>
        <h1 className="font-poppins font-bold text-2xl md:text-3xl text-foreground">{article.title}</h1>
        <div className="flex items-center gap-4 mt-3 text-sm text-muted-foreground">
          <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{article.date}</span>
          <span>•</span>
          <span>{article.author}</span>
          <button className="ml-auto flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-primary/80">
            <Share2 className="w-3.5 h-3.5" />
            Partilhar
          </button>
        </div>
      </div>

      <div className="prose prose-sm prose-invert max-w-none">
        <p className="text-base text-foreground/80 leading-relaxed">{article.excerpt}</p>
        <p className="text-base text-foreground/80 leading-relaxed mt-4">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed euismod, nisl vel ultricies lacinia, nunc nisl aliquam nisl, eu aliquam nisl nisl sit amet nisl. Nunc sagittis, libero eget maximus tincidunt, odio nunc volutpat nunc, nec aliquet nisl nisl sit amet nisl.
        </p>
        <p className="text-base text-foreground/80 leading-relaxed mt-4">
          Proin at vulputate risus. Vivamus sodales ligula eget finibus facilisis. Curabitur lacinia est sit amet velit finibus, a facilisis leo scelerisque. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae.
        </p>
      </div>
    </div>
  );
}