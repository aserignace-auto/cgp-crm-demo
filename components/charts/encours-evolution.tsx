"use client";
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid } from "recharts";
import { serieMensuelle } from "@/lib/data/alertes";
import { formatEurCompact } from "@/lib/utils";

const data = serieMensuelle.map((m) => {
  const [year, month] = m.mois.split("-");
  const monthNames = ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin", "Juil", "Aoû", "Sep", "Oct", "Nov", "Déc"];
  return {
    label: `${monthNames[parseInt(month) - 1]} ${year.slice(2)}`,
    encours: m.encours_total,
  };
});

export function EncoursEvolutionChart() {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <AreaChart data={data} margin={{ top: 10, right: 6, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="encoursGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="hsl(var(--gold))" stopOpacity={0.4} />
            <stop offset="100%" stopColor="hsl(var(--gold))" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
        <XAxis
          dataKey="label"
          tick={{ fontSize: 11 }}
          tickLine={false}
          axisLine={false}
          interval={2}
        />
        <YAxis
          tickFormatter={(v) => formatEurCompact(v)}
          tick={{ fontSize: 11 }}
          tickLine={false}
          axisLine={false}
          width={60}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: "hsl(var(--popover))",
            border: "1px solid hsl(var(--border))",
            borderRadius: "0.5rem",
            fontSize: "12px",
          }}
          labelStyle={{ color: "hsl(var(--muted-foreground))", marginBottom: 4, fontSize: "11px" }}
          formatter={(value) => [formatEurCompact(Number(value)), "Encours"]}
        />
        <Area
          type="monotone"
          dataKey="encours"
          stroke="hsl(var(--gold))"
          strokeWidth={2}
          fill="url(#encoursGradient)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
