import { cn } from "@/lib/utils";

export default function LiveBadge({ className }) {
  return (
    <span className={cn(
      "inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-destructive/20 text-destructive",
      className
    )}>
      <span className="w-1.5 h-1.5 rounded-full bg-destructive animate-live-pulse" />
      LIVE
    </span>
  );
}