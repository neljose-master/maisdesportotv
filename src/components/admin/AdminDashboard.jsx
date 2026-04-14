import { Eye, Video, Newspaper, Users, TrendingUp, DollarSign } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";

const stats = [
  { label: "Total de Visualizações", value: "1.2M", change: "+18%", icon: Eye, color: "text-primary" },
  { label: "Vídeos", value: "342", change: "+12", icon: Video, color: "text-accent" },
  { label: "Artigos", value: "89", change: "+5", icon: Newspaper, color: "text-chart-3" },
  { label: "Utilizadores Activos", value: "45.2K", change: "+22%", icon: Users, color: "text-chart-5" },
  { label: "Receita", value: "$8.4K", change: "+35%", icon: DollarSign, color: "text-primary" },
  { label: "Crescimento", value: "156%", change: "AnoAno", icon: TrendingUp, color: "text-accent" },
];

const viewsData = [
  { month: "Jan", views: 45000 },
  { month: "Feb", views: 62000 },
  { month: "Mar", views: 78000 },
  { month: "Apr", views: 95000 },
  { month: "May", views: 120000 },
  { month: "Jun", views: 145000 },
];

const revenueData = [
  { month: "Jan", ads: 800, subs: 400, sponsor: 200 },
  { month: "Feb", ads: 1000, subs: 600, sponsor: 300 },
  { month: "Mar", ads: 1200, subs: 800, sponsor: 500 },
  { month: "Apr", ads: 1500, subs: 1000, sponsor: 600 },
  { month: "May", ads: 1800, subs: 1200, sponsor: 800 },
  { month: "Jun", ads: 2200, subs: 1500, sponsor: 1000 },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      {/* Stats grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {stats.map(({ label, value, change, icon: Icon, color }) => (
          <div key={label} className="rounded-xl border border-border bg-card p-4">
            <Icon className={`w-5 h-5 ${color} mb-2`} />
            <p className="font-poppins font-black text-xl text-foreground">{value}</p>
            <p className="text-[10px] text-muted-foreground mt-1">{label}</p>
            <span className="text-[10px] font-semibold text-primary">{change}</span>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-xl border border-border bg-card p-5">
          <h3 className="text-sm font-semibold text-foreground mb-4">Visualizações da Plataforma</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={viewsData}>
              <XAxis dataKey="month" tick={{ fill: "hsl(215 20% 55%)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "hsl(215 20% 55%)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{
                  background: "hsl(222 44% 9%)",
                  border: "1px solid hsl(217 33% 17%)",
                  borderRadius: "8px",
                  color: "hsl(210 40% 98%)",
                  fontSize: 12,
                }}
              />
              <Line type="monotone" dataKey="views" stroke="hsl(142 71% 45%)" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <h3 className="text-sm font-semibold text-foreground mb-4">Distribuição de Receita</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={revenueData}>
              <XAxis dataKey="month" tick={{ fill: "hsl(215 20% 55%)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "hsl(215 20% 55%)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{
                  background: "hsl(222 44% 9%)",
                  border: "1px solid hsl(217 33% 17%)",
                  borderRadius: "8px",
                  color: "hsl(210 40% 98%)",
                  fontSize: 12,
                }}
              />
              <Bar dataKey="ads" stackId="a" fill="hsl(142 71% 45%)" radius={[0, 0, 0, 0]} />
              <Bar dataKey="subs" stackId="a" fill="hsl(199 89% 48%)" />
              <Bar dataKey="sponsor" stackId="a" fill="hsl(262 83% 58%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}