import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import SectionHeader from "../shared/SectionHeader";

export default function PlayerChart({ data }) {
  return (
    <div>
      <SectionHeader title="Golos por Mês" subtitle="Época 2025" />
      <div className="rounded-xl border border-border bg-card p-4">
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={data}>
            <XAxis
              dataKey="month"
              tick={{ fill: "hsl(215 20% 55%)", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: "hsl(215 20% 55%)", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              allowDecimals={false}
            />
            <Tooltip
              contentStyle={{
                background: "hsl(222 44% 9%)",
                border: "1px solid hsl(217 33% 17%)",
                borderRadius: "8px",
                color: "hsl(210 40% 98%)",
                fontSize: 12,
              }}
            />
            <Bar dataKey="goals" fill="hsl(142 71% 45%)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}