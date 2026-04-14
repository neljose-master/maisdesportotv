import { useState } from "react";
import { FileText, Upload, Image } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AdminCreateArticle() {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Football");
  const [content, setContent] = useState("");

  return (
    <div className="max-w-2xl space-y-6">
      <div className="rounded-xl border border-border bg-card p-6 space-y-5">
        <h2 className="font-semibold text-foreground flex items-center gap-2">
          <FileText className="w-5 h-5 text-primary" />
          Criar Artigo de Notícia
        </h2>

        {/* Featured Image */}
        <div className="border-2 border-dashed border-border rounded-xl p-6 text-center hover:border-primary/30 transition-colors cursor-pointer">
          <Image className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
          <p className="text-sm font-semibold text-foreground">Carregar Imagem de Destaque</p>
          <p className="text-xs text-muted-foreground mt-1">JPG, PNG até 5MB</p>
        </div>

        {/* Title */}
        <div>
          <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Título</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Escreva um título apelativo..."
            className="w-full mt-1.5 h-10 px-3 rounded-lg bg-secondary border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>

        {/* Category */}
        <div>
          <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Categoria</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full mt-1.5 h-10 px-3 rounded-lg bg-secondary border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
          >
            <option>Futebol</option>
            <option>Basquetebol</option>
            <option>Selecção Nacional</option>
            <option>Transferências</option>
            <option>Atletismo</option>
          </select>
        </div>

        {/* Content */}
        <div>
          <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Conteúdo do Artigo</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Escreva o conteúdo do artigo aqui..."
            rows={8}
            className="w-full mt-1.5 px-3 py-2 rounded-lg bg-secondary border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
          />
        </div>

        {/* Author & Date */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Autor</label>
            <input
              type="text"
              defaultValue="MaisDesportoTV"
              className="w-full mt-1.5 h-10 px-3 rounded-lg bg-secondary border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Data de Publicação</label>
            <input
              type="date"
              className="w-full mt-1.5 h-10 px-3 rounded-lg bg-secondary border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>
        </div>

        {/* Submit */}
        <div className="flex gap-3 pt-2">
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
            <Upload className="w-4 h-4 mr-2" />
            Publicar Artigo
          </Button>
          <Button variant="outline" className="border-border text-muted-foreground">
            Guardar como Rascunho
          </Button>
        </div>
      </div>
    </div>
  );
}