"use client";
import * as React from "react";
import Link from "next/link";
import { Search, Filter, ChevronDown } from "lucide-react";
import { clients } from "@/lib/data/clients";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ageFromBirthdate, formatEur, formatEurCompact, initials } from "@/lib/utils";
import type { Client } from "@/lib/types";

const segmentBadge = (segment: Client["segment"]) => {
  switch (segment) {
    case "Ultra High Net Worth":
      return "navy";
    case "High Net Worth":
      return "gold";
    case "Premium":
      return "default";
    case "Mass affluent":
      return "secondary";
    case "En constitution":
      return "outline";
    default:
      return "outline";
  }
};

const profilColor = (profil: Client["profil_risque"]) => {
  switch (profil) {
    case "Prudent":
      return "text-blue-700 dark:text-blue-400 bg-blue-500/10";
    case "Équilibré":
      return "text-emerald-700 dark:text-emerald-400 bg-emerald-500/10";
    case "Dynamique":
      return "text-amber-700 dark:text-amber-400 bg-amber-500/10";
    case "Offensif":
      return "text-red-700 dark:text-red-400 bg-red-500/10";
  }
};

export default function ClientsPage() {
  const [search, setSearch] = React.useState("");
  const [segmentFilter, setSegmentFilter] = React.useState<string>("Tous");
  const [conseillerFilter, setConseillerFilter] = React.useState<string>("Tous");

  const filtered = clients.filter((c) => {
    const matchSearch =
      !search ||
      `${c.prenom} ${c.nom} ${c.email} ${c.adresse.ville} ${c.profession}`
        .toLowerCase()
        .includes(search.toLowerCase());
    const matchSegment = segmentFilter === "Tous" || c.segment === segmentFilter;
    const matchConseiller = conseillerFilter === "Tous" || c.conseiller_assigne === conseillerFilter;
    return matchSearch && matchSegment && matchConseiller;
  });

  const totalEncours = filtered.reduce((s, c) => s + c.encours_total, 0);
  const conseillers = Array.from(new Set(clients.map((c) => c.conseiller_assigne)));
  const segments = ["Tous", "Ultra High Net Worth", "High Net Worth", "Premium", "En constitution"];

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-3">
        <div>
          <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-1">
            Portefeuille clients
          </div>
          <h1 className="text-2xl lg:text-3xl font-semibold tracking-tight">Clients du cabinet</h1>
          <p className="text-sm text-muted-foreground mt-1">
            {clients.length} clients actifs · Encours total {formatEur(totalEncours)}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Filter className="h-3.5 w-3.5" />
            Exporter
          </Button>
          <Button variant="default" className="gap-2">
            + Nouveau client
          </Button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Nom, email, ville, profession…"
            className="pl-9"
          />
        </div>
        <FilterSelect
          label="Segment"
          options={segments}
          value={segmentFilter}
          onChange={setSegmentFilter}
        />
        <FilterSelect
          label="Conseiller"
          options={["Tous", ...conseillers]}
          value={conseillerFilter}
          onChange={setConseillerFilter}
        />
      </div>

      <div className="rounded-lg border border-border bg-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-secondary/40 border-b border-border text-xs uppercase tracking-wider text-muted-foreground font-semibold">
              <tr>
                <th className="text-left px-4 py-3">Client</th>
                <th className="text-left px-4 py-3 hidden md:table-cell">Profession</th>
                <th className="text-left px-4 py-3 hidden lg:table-cell">Segment</th>
                <th className="text-left px-4 py-3 hidden lg:table-cell">Profil</th>
                <th className="text-right px-4 py-3">Encours</th>
                <th className="text-right px-4 py-3 hidden xl:table-cell">Rétro/an</th>
                <th className="text-left px-4 py-3 hidden xl:table-cell">Conseiller</th>
                <th className="text-left px-4 py-3 hidden md:table-cell">Conformité</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((c) => {
                const opps = c.opportunites?.length ?? 0;
                return (
                  <tr key={c.id} className="hover:bg-secondary/30 transition-colors group">
                    <td className="px-4 py-3">
                      <Link href={`/clients/${c.id}`} className="flex items-center gap-3">
                        <Avatar className="h-9 w-9">
                          <AvatarFallback className="text-[10px] bg-secondary">
                            {initials(`${c.prenom} ${c.nom}`)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="min-w-0">
                          <div className="font-medium truncate flex items-center gap-1.5">
                            {c.civilite} {c.prenom} {c.nom}
                            {opps > 0 && (
                              <Badge variant="gold" className="text-[9px] py-0 h-4 px-1.5">
                                ✨ {opps} oppt
                              </Badge>
                            )}
                          </div>
                          <div className="text-xs text-muted-foreground truncate">
                            {ageFromBirthdate(c.date_naissance)} ans · {c.adresse.ville}
                          </div>
                        </div>
                      </Link>
                    </td>
                    <td className="px-4 py-3 hidden md:table-cell">
                      <div className="text-xs">{c.profession}</div>
                      <div className="text-[10px] text-muted-foreground">{c.csp}</div>
                    </td>
                    <td className="px-4 py-3 hidden lg:table-cell">
                      <Badge variant={segmentBadge(c.segment) as never} className="text-[10px]">
                        {c.segment}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 hidden lg:table-cell">
                      <span className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-medium ${profilColor(c.profil_risque)}`}>
                        {c.profil_risque}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums font-semibold">
                      {formatEurCompact(c.encours_total)}
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums hidden xl:table-cell text-muted-foreground">
                      {formatEur(c.retrocessions_annuelles)}
                    </td>
                    <td className="px-4 py-3 text-xs hidden xl:table-cell">{c.conseiller_assigne}</td>
                    <td className="px-4 py-3 hidden md:table-cell">
                      <ConformityDot kyc={c.conformite.kyc_statut} der={c.conformite.der_statut} ppe={c.conformite.ppe} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="text-center py-12 text-sm text-muted-foreground">
            Aucun client ne correspond aux filtres.
          </div>
        )}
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

function ConformityDot({ kyc, der, ppe }: { kyc: string; der: string; ppe: boolean }) {
  const ok = kyc === "Valide" && der === "Signé" && !ppe;
  const warn = kyc === "À renouveler" || ppe;
  const bad = kyc === "Expiré";
  const color = bad ? "bg-red-500" : warn ? "bg-amber-500" : ok ? "bg-emerald-500" : "bg-muted";
  const label = bad ? "Action requise" : warn ? "Vigilance" : "Conforme";
  return (
    <div className="flex items-center gap-2">
      <span className={`h-2 w-2 rounded-full ${color}`} />
      <span className="text-xs text-muted-foreground">{label}</span>
    </div>
  );
}
