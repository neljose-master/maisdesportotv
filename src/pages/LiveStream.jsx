import { useState } from "react";
import { Send, Users, Heart, Share2, Maximize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import LiveBadge from "../components/shared/LiveBadge";
import { matchDetail } from "../lib/mockData";

const chatMessages = [
  { user: "João M.", text: "GOLAÇO do Genito! 🔥🔥🔥", time: "58'" },
  { user: "Ana S.", text: "Costa do Sol está a jogar muito bem hoje!", time: "56'" },
  { user: "Carlos R.", text: "Que jogo incrível!! 💚", time: "55'" },
  { user: "Maria L.", text: "O Reinildo está em grande forma", time: "52'" },
  { user: "Pedro A.", text: "Força Costa do Sol! 🇲🇿", time: "50'" },
  { user: "Fatima N.", text: "Vamos ganhar esta!", time: "48'" },
  { user: "Luis D.", text: "Melhor jogo da temporada sem dúvida", time: "45'" },
  { user: "Sofia M.", text: "Estádio do Zimpeto em festa! 🎉", time: "43'" },
];

export default function LiveStream() {
  const [message, setMessage] = useState("");
  const match = matchDetail;

  return (
    <div className="flex flex-col lg:flex-row h-[calc(100vh-64px)]">
      {/* Main player */}
      <div className="flex-1 flex flex-col">
        <div className="relative aspect-video lg:aspect-auto lg:flex-1 bg-black">
          <img
            src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1200&h=600&fit=crop"
            alt="Live stream"
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-black/30" />

          {/* Play overlay */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 rounded-full bg-primary/90 flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
              <svg className="w-8 h-8 text-primary-foreground ml-1" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>

          {/* Top bar */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
            <LiveBadge />
            <div className="flex items-center gap-2 text-white text-xs">
              <Users className="w-3.5 h-3.5" />
              <span className="font-semibold">12.4K watching</span>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white font-semibold text-sm">
                  {match.homeTeam} {match.homeScore} - {match.awayScore} {match.awayTeam}
                </p>
                <p className="text-white/60 text-xs">{match.competition} • {match.minute}'</p>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors">
                  <Heart className="w-4 h-4" />
                </button>
                <button className="p-2 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors">
                  <Share2 className="w-4 h-4" />
                </button>
                <button className="p-2 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors">
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Match info strip */}
        <div className="bg-card border-t border-border px-4 py-3 lg:hidden">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold">{match.homeTeam} vs {match.awayTeam}</p>
              <p className="text-xs text-muted-foreground">{match.venue}</p>
            </div>
            <LiveBadge />
          </div>
        </div>
      </div>

      {/* Chat sidebar */}
      <div className="w-full lg:w-[340px] border-l border-border bg-card flex flex-col h-[300px] lg:h-auto">
        <div className="px-4 py-3 border-b border-border flex items-center justify-between">
          <h3 className="text-sm font-semibold">Live Chat</h3>
          <span className="text-[10px] text-muted-foreground flex items-center gap-1">
            <Users className="w-3 h-3" />
            1.2K online
          </span>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
          {chatMessages.map((msg, i) => (
            <div key={i} className="group">
              <div className="flex items-start gap-2">
                <div className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-[8px] font-bold text-muted-foreground">{msg.user.substring(0, 2)}</span>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-foreground">{msg.user}</span>
                    <span className="text-[10px] text-muted-foreground">{msg.time}</span>
                  </div>
                  <p className="text-xs text-foreground/80">{msg.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="px-4 py-3 border-t border-border">
          <div className="flex gap-2">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type a message..."
              className="flex-1 h-9 px-3 rounded-lg bg-secondary border-0 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
            <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}