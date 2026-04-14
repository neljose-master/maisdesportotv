import { MapPin, Calendar, Ruler, Star } from "lucide-react";

export default function PlayerHeader({ player }) {
  return (
    <div className="flex flex-col md:flex-row gap-6 items-start">
      {/* Photo */}
      <div className="relative">
        <div className="w-32 h-32 md:w-40 md:h-40 rounded-2xl overflow-hidden border-2 border-primary/30">
          <img src={player.photo} alt={player.name} className="w-full h-full object-cover" />
        </div>
        <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
          <span className="font-poppins font-black text-primary-foreground text-lg">{player.number}</span>
        </div>
      </div>

      {/* Info */}
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-primary uppercase tracking-wider">{player.position}</span>
          <span className="flex items-center gap-1 text-xs font-bold text-yellow-400">
            <Star className="w-3 h-3" fill="currentColor" />
            {player.stats.rating}
          </span>
        </div>
        <h1 className="font-poppins font-bold text-2xl md:text-3xl text-foreground mt-1">{player.name}</h1>
        <p className="text-sm text-muted-foreground mt-1">{player.team}</p>

        <div className="flex flex-wrap gap-4 mt-4">
          <InfoChip icon={MapPin} label={player.nationality} />
          <InfoChip icon={Calendar} label={`${player.age} anos`} />
          <InfoChip icon={Ruler} label={`${player.height} / ${player.weight}`} />
        </div>
      </div>
    </div>
  );
}

function InfoChip({ icon: Icon, label }) {
  return (
    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
      <Icon className="w-3.5 h-3.5" />
      <span>{label}</span>
    </div>
  );
}