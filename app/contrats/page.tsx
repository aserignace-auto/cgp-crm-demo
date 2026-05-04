"use client";
import * as React from "react";
import Link from "next/link";
import { Search, ChevronDown } from "lucide-react";
import { contrats } from "@/lib/data/contrats";
import { clients } from "@/lib/data/clients";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { formatEur, formatEurCompact, formatDateShort } from "@/lib/utils";

export default function ContratsPage() {
  const [search, setSearch] = React.useState("");
  const [typeFilter, setTypeFilter] = React.useState("Tous");
  const [compFilter, setCompFilter] = React.useState("Toutes");

  const types = ["Tous", ...Array.from(new Set(contrats.map((c) => c.type)))];
  const comps: string[] = ["Toutes", ...Array.from(new Set(contrats.map((c) => c.compagnie).filter((x): x is NonNullable<typeof x> => Boolean(x))))];

  const filtered = contrats.filter((c) => {
    const cli = clients.find((cl) => cl.id === c.client_id);
    const matchSearch =
      !search ||
      `${c.produit_nom} ${c.compagnie ?? ""} ${cli?.prenom ?? ""} ${cli?.nom ?? ""}`
        .toLowerCase()
        .includes(search.toLowerCase());
    const matchType = typeFilter === "Tous" || c.type === typeFilter;
    const matchComp = compFilter === "Toutes" || c.compagnie === compFilter;
    return matchSearch && matchType && matchComp;
  });

  const totalEncours = filtered.reduce((s, c) => s + c.encours_actuel, 0);
  const totalRetro = filtered.reduce((s, c) => s + (c.encours_actuel * c.retrocession_cgp_annuelle) / 100, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-3">
        <div>
          <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-1">
            Sous gestion
          </div>
          <h1 className="text-2xl lg:text-3xl font-semibold tracking-tight">Contrats</h1>
          <p className="text-sm text-muted-foreground mt-1">
            {filtered.length} contrats · Encours {formatEur(totalEncours)} · Rétro/an {formatEur(Math.round(totalRetro))}
          </p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Produit, compagnie, client…"
            className="pl-9"
          />
        </div>
        <FilterSelect label="Type" options={types} value={typeFilter} onChange={setTypeFilter} />
        <FilterSelect label="Compagnie" options={comps} value={compFilter} onChange={setCompFilter} />
      </div>

      <div className="rounded-lg border border-border bg-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-secondary/40 border-b border-border text-xs uppercase tracking-wider text-muted-foreground font-semibold">
              <tr>
                <th className="text-left px-4 py-3">Contrat</th>
                <th className="text-left px-4 py-3 hidden md:table-cell">Type</th>
                <th className="text-left px-4 py-3 hidden lg:table-cell">Client</th>
                <th className="text-right px-4 py-3 hidden lg:table-cell">Souscription</th>
                <th className="text-right px-4 py-3">Encours</th>
                <th className="text-right px-4 py-3 hidden xl:table-cell">Frais gestion</th>
                <th className="text-right px-4 py-3">Perf YTD</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((ctr) => {
                const c = clients.find((cl) => cl.id === ctr.client_id);
                return (
                  <tr key={ctr.id} className="hover:bg-secondary/30 transition-colors">
                    <td className="px-4 py-3 max-w-[280px]">
                      <div className="font-medium truncate">{ctr.produit_nom}</div>
                      <div className="text-xs text-muted-foreground truncate">
                        {ctr.compagnie ?? "—"}
                      </div>
                    </td>
                    <td className="px-4 py-3 hidden md:table-cell">
                      <Badge variant="outline" className="text-[10px]">
                        {ctr.type}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 hidden lg:table-cell">
                      {c && (
                        <Link
                          href={`/clients/${c.id}`}
                          className="text-xs hover:text-foreground"
                        >
                          {c.prenom} {c.nom}
                        </Link>
                      )}
                    </td>
                    <td className="px-4 py-3 text-right text-xs text-muted-foreground hidden lg:table-cell tabular-nums">
                      {formatDateShort(ctr.date_souscription)}
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums font-semibold">
                      {formatEurCompact(ctr.encours_actuel)}
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums hidden xl:table-cell text-xs text-muted-foreground">
                      {ctr.frais_gestion.toFixed(2)} %
                    </td>
                    <td
                      className={`px-4 py-3 text-right tabular-nums text-sm font-semibold ${
                        (ctr.performance_ytd ?? 0) >= 0
                          ? "text-emerald-600 dark:text-emerald-400"
                          : "text-red-600"
                      }`}
                    >
                      {ctr.performance_ytd !== undefined &&
                        `${ctr.performance_ytd >= 0 ? "+" : ""}${ctr.performance_ytd.toFixed(1)} %`}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function FilterSelect({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="appearance-none h-9 pl-3 pr-9 rounded-md border border-input bg-background text-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring min-w-[160px]"
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {label} : {o}
          </option>
        ))}
      </select>
      <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground pointer-events-none" />
    </div>
  );
}
