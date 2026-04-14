import { useState } from "react";
import { Upload, Film, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AdminUploadVideo() {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Highlights");
  const [description, setDescription] = useState("");

  return (
    <div className="max-w-2xl space-y-6">
      <div className="rounded-xl border border-border bg-card p-6 space-y-5">
        <h2 className="font-semibold text-foreground flex items-center gap-2">
          <Film className="w-5 h-5 text-primary" />
          Carregar Vídeo
        </h2>

        {/* Drop zone */}
        <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-primary/30 transition-colors cursor-pointer">
          <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-3" />
          <p className="text-sm font-semibold text-foreground">Arraste o ficheiro de vídeo aqui</p>
          <p className="text-xs text-muted-foreground mt-1">MP4, MOV até 2GB</p>
        </div>

        {/* Title */}
        <div>
          <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Título</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Introduza o título do vídeo..."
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
            <option>Destaques</option>
            <option>Entrevistas</option>
            <option>Análise</option>
            <option>Jogos Completos</option>
            <option>Bastidores</option>
          </select>
        </div>

        {/* Description */}
        <div>
          <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Descrição</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Descreva o conteúdo do vídeo..."
            rows={4}
            className="w-full mt-1.5 px-3 py-2 rounded-lg bg-secondary border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
          />
        </div>

        {/* Tags */}
        <div>
          <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Etiquetas</label>
          <div className="flex flex-wrap gap-2 mt-1.5">
            {["Futebol", "Moçambola", "Golos"].map((tag) => (
              <span key={tag} className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary/10 text-xs font-semibold text-primary">
                {tag}
                <X className="w-3 h-3 cursor-pointer hover:text-primary/60" />
              </span>
            ))}
          </div>
        </div>

        {/* Submit */}
        <div className="flex gap-3 pt-2">
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
            <Upload className="w-4 h-4 mr-2" />
            Publicar Vídeo
          </Button>
          <Button variant="outline" className="border-border text-muted-foreground">
            Guardar como Rascunho
          </Button>
        </div>
      </div>
    </div>
  );
}