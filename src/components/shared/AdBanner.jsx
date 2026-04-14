export default function AdBanner() {
  return (
    <div className="rounded-xl border border-dashed border-border bg-secondary/30 p-4 flex items-center justify-center">
      <div className="text-center">
        <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Patrocinado</p>
        <p className="text-sm text-muted-foreground mt-1">Espaço Publicitário Premium — <span className="text-primary font-semibold">Anuncie Aqui</span></p>
      </div>
    </div>
  );
}