"use client";
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid } from "recharts";
import { serieMensuelle } from "@/lib/data/alertes";
import { formatEurCompact } from "@/lib/utils";

const data = serieMensuelle.slice(-12).map((m) => {
  const [year, month] = m.mois.split("-");
  const monthNames = ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin", "Juil", "Aoû", "Sep", "Oct", "Nov", "Déc"];
  return {
    label: `${monthNames[parseInt(month) - 1]} ${year.slice(2)}`,
    commissions: m.commissions,
  };
});

export function CommissionsMensuellesChart() {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <LineChart data={data} margin={{ top: 10, right: 6, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
        <XAxis dataKey="label" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
        <YAxis
          tickFormatter={(v) => formatEurCompact(v)}
          tick={{ fontSize: 11 }}
          tickLine={false}
          axisLine={false}
          width={50}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: "hsl(var(--popover))",
            border: "1px solid hsl(var(--border))",
            borderRadius: "0.5rem",
            fontSize: "12px",
          }}
          formatter={(v) => [formatEurCompact(Number(v)), "Commissions"]}
        />
        <Line
          type="monotone"
          dataKey="commissions"
          stroke="hsl(var(--chart-1))"
          strokeWidth={2.5}
          dot={{ r: 3, fill: "hsl(var(--chart-1))", strokeWidth: 0 }}
          activeDot={{ r: 5 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
