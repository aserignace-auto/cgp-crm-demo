import { Wallet, Building2, Users, TrendingUp } from "lucide-react";
import Link from "next/link";
import { KpiCard } from "@/components/kpi-card";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { contrats } from "@/lib/data/contrats";
import { clients } from "@/lib/data/clients";
import { formatEur, formatEurCompact } from "@/lib/utils";
import { RepartitionClassesChart } from "@/components/charts/repartition-classes";

export default function PatrimoinePage() {
  const totalEncours = contrats.reduce((s, c) => s + c.encours_actuel, 0);

  const parClasse = contrats.reduce<Record<string, number>>((acc, c) => {
    acc[c.type] = (acc[c.type] ?? 0) + c.encours_actuel;
    return acc;
  }, {});

  const parCompagnie = contrats.reduce<Record<string, number>>((acc, c) => {
    if (c.compagnie) acc[c.compagnie] = (acc[c.compagnie] ?? 0) + c.encours_actuel;
    return acc;
  }, {});

  const topClients = [...clients].sort((a, b) => b.encours_total - a.encours_total).slice(0, 10);

  const totalUC = contrats.reduce((s, c) => {
    const ucPct = c.allocation
      .filter((a) => a.type === "UC" || a.type === "ETF")
      .reduce((sum, a) => sum + a.pourcentage, 0);
    return s + (c.encours_actuel * ucPct) / 100;
  }, 0);
  const partUCGlobal = (totalUC / totalEncours) * 100;

  const perfCabinet =
    contrats.reduce((s, c) => s + (c.performance_ytd ?? 0) * c.encours_actuel, 0) / totalEncours;

  return (
    <div className="space-y-6">
      <div>
        <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-1">
          Patrimoine consolidé
        </div>
        <h1 className="text-2xl lg:text-3xl font-semibold tracking-tight">Vue patrimoine cabinet</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Agrégation de tous les encours par classe d'actifs, compagnie, segment.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
        <KpiCard
          label="Encours global"
          value={formatEurCompact(totalEncours)}
          icon={Wallet}
          accent="gold"
        />
        <KpiCard
          label="Part en UC"
          value={`${partUCGlobal.toFixed(1)} %`}
          icon={TrendingUp}
          accent="default"
        />
        <KpiCard
          label="Compagnies utilisées"
          value={Object.keys(parCompagnie).length}
          icon={Building2}
          accent="navy"
        />
        <KpiCard
          label="Performance YTD"
          value={`${perfCabinet >= 0 ? "+" : ""}${perfCabinet.toFixed(2)} %`}
          icon={TrendingUp}
          accent={perfCabinet >= 0 ? "success" : "destructive"}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-1">
          <CardHeader className="pb-2">
            <CardTitle>Répartition par classe d'actifs</CardTitle>
            <CardDescription>{contrats.length} contrats agrégés</CardDescription>
          </CardHeader>
          <CardContent>
            <RepartitionClassesChart />
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader className="pb-3">
            <CardTitle>Détail par classe d'actifs</CardTitle>
            <CardDescription>Encours et part dans le total</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {Object.entries(parClasse)
              .sort((a, b) => b[1] - a[1])
              .map(([cls, val]) => {
                const pct = (val / totalEncours) * 100;
                const nbContrats = contrats.filter((c) => c.type === cls).length;
                return (
                  <div key={cls}>
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-sm">{cls}</span>
                        <Badge variant="outline" className="text-[10px]">
                          {nbContrats} contrat{nbContrats > 1 ? "s" : ""}
                        </Badge>
                      </div>
                      <span className="text-sm tabular-nums">
                        {formatEurCompact(val)}{" "}
                        <span className="text-muted-foreground text-xs">({pct.toFixed(1)} %)</span>
                      </span>
                    </div>
                    <Progress value={pct} indicatorClassName="bg-gradient-to-r from-slate-700 to-amber-500" />
                  </div>
                );
              })}
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle>Répartition par compagnie</CardTitle>
            <CardDescription>Encours par fournisseur</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {Object.entries(parCompagnie)
              .sort((a, b) => b[1] - a[1])
              .map(([comp, val]) => {
                const pct = (val / totalEncours) * 100;
                return (
                  <div key={comp}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium">{comp}</span>
                      <span className="text-sm tabular-nums text-muted-foreground">
                        {formatEurCompact(val)} <span className="text-xs">({pct.toFixed(1)} %)</span>
                      </span>
                    </div>
                    <Progress value={pct} className="h-1.5" />
                  </div>
                );
              })}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle>Top 10 clients par encours</CardTitle>
            <CardDescription>Les plus gros portefeuilles</CardDescription>
          </CardHeader>
          <CardContent className="px-0 pb-2">
            <ol className="divide-y divide-border">
              {topClients.map((c, i) => (
                <li key={c.id} className="px-6 py-2.5 flex items-center gap-3">
                  <div className="text-sm font-mono text-muted-foreground w-5 shrink-0">#{i + 1}</div>
                  <Link
                    href={`/clients/${c.id}`}
                    className="flex-1 min-w-0 hover:text-foreground"
                  >
                    <div className="text-sm font-medium truncate">
                      {c.civilite} {c.prenom} {c.nom}
                    </div>
                    <div className="text-xs text-muted-foreground truncate">
                      {c.segment} · {c.adresse.ville}
                    </div>
                  </Link>
                  <div className="text-right shrink-0">
                    <div className="text-sm font-semibold tabular-nums">
                      {formatEurCompact(c.encours_total)}
                    </div>
                    <div className="text-[10px] text-muted-foreground">
                      Rétro {formatEurCompact(c.retrocessions_annuelles)}
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
