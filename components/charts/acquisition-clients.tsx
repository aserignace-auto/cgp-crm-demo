"use client";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid, Cell } from "recharts";
import { serieMensuelle } from "@/lib/data/alertes";

const data = serieMensuelle.slice(-12).map((m) => {
  const [year, month] = m.mois.split("-");
  const monthNames = ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin", "Juil", "Aoû", "Sep", "Oct", "Nov", "Déc"];
  return {
    label: `${monthNames[parseInt(month) - 1]} ${year.slice(2)}`,
    nouveaux: m.nouveaux_clients,
    rdv: m.rdv_realises,
  };
});

export function AcquisitionClientsChart() {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data} margin={{ top: 10, right: 6, left: -6, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
        <XAxis dataKey="label" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
        <YAxis tick={{ fontSize: 11 }} tickLine={false} axisLine={false} width={28} />
        <Tooltip
          contentStyle={{
            backgroundColor: "hsl(var(--popover))",
            border: "1px solid hsl(var(--border))",
            borderRadius: "0.5rem",
            fontSize: "12px",
          }}
          cursor={{ fill: "hsl(var(--muted) / 0.5)" }}
        />
        <Bar dataKey="rdv" name="RDV réalisés" fill="hsl(var(--chart-3))" radius={[4, 4, 0, 0]} />
        <Bar dataKey="nouveaux" name="Nouveaux clients" fill="hsl(var(--gold))" radius={[4, 4, 0, 0]}>
          {data.map((_, i) => (
            <Cell key={i} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
