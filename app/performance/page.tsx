import { TrendingUp, TrendingDown } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { EncoursEvolutionChart } from "@/components/charts/encours-evolution";
import { CommissionsMensuellesChart } from "@/components/charts/commissions-mensuelles";
import { contrats } from "@/lib/data/contrats";
import { clients } from "@/lib/data/clients";
import { benchmarks } from "@/lib/data/alertes";
import { formatEur, formatEurCompact, formatPercent } from "@/lib/utils";

export default function PerformancePage() {
  const totalEncours = contrats.reduce((s, c) => s + c.encours_actuel, 0);
  const perfCabinet = benchmarks.find((b) => b.nom.includes("Lefèvre"));
  const topPerformers = [...contrats]
    .filter((c) => c.performance_ytd !== undefined)
    .sort((a, b) => (b.performance_ytd ?? 0) - (a.performance_ytd ?? 0))
    .slice(0, 8);
  const worstPerformers = [...contrats]
    .filter((c) => c.performance_ytd !== undefined)
    .sort((a, b) => (a.performance_ytd ?? 0) - (b.performance_ytd ?? 0))
    .slice(0, 4);

  return (
    <div className="space-y-6">
      <div>
        <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-1">
          Suivi performance
        </div>
        <h1 className="text-2xl lg:text-3xl font-semibold tracking-tight">Performance & rétrocessions</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Vue consolidée performance du cabinet et benchmarks marché.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2">
          <CardHeader className="pb-2 flex-row items-start justify-between space-y-0">
            <div>
              <CardTitle>Encours cabinet — historique 24 mois</CardTitle>
              <CardDescription>
                Encours actuel : {formatEur(totalEncours)}
              </CardDescription>
            </div>
            <Badge variant="success" className="font-mono">
              {perfCabinet?.perf_ytd && `+${perfCabinet.perf_ytd.toFixed(1)} % YTD`}
            </Badge>
          </CardHeader>
          <CardContent>
            <EncoursEvolutionChart />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle>vs benchmarks marché</CardTitle>
            <CardDescription>Performance YTD comparée</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {benchmarks.map((b) => {
              const isCabinet = b.nom.includes("Lefèvre");
              return (
                <div
                  key={b.nom}
                  className={`flex items-center justify-between gap-3 rounded-md border p-3 ${
                    isCabinet
                      ? "border-gold/40 bg-gold/5"
                      : "border-border bg-secondary/20"
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-sm font-medium truncate">{b.nom}</div>
                    <div className="text-[10px] text-muted-foreground tabular-nums">
                      1 an : {formatPercent(b.perf_1y)} · 3 ans : {formatPercent(b.perf_3y)}
                    </div>
                  </div>
                  <div
                    className={`text-base font-semibold tabular-nums shrink-0 ${
                      b.perf_ytd >= 0
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-red-600"
                    }`}
                  >
                    {b.perf_ytd >= 0 ? "+" : ""}
                    {b.perf_ytd.toFixed(2)} %
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle>Commissions mensuelles</CardTitle>
          <CardDescription>Évolution des rétrocessions perçues sur 12 mois</CardDescription>
        </CardHeader>
        <CardContent>
          <CommissionsMensuellesChart />
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2">
          <CardHeader className="pb-3 flex-row items-center gap-2 space-y-0">
            <div className="h-8 w-8 rounded-md bg-emerald-500/15 flex items-center justify-center">
              <TrendingUp className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            </div>
            <div>
              <CardTitle>Top performers</CardTitle>
              <CardDescription>Meilleures performances YTD</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="px-0 pb-2">
            <ul className="divide-y divide-border">
              {topPerformers.map((ctr) => {
                const c = clients.find((cl) => cl.id === ctr.client_id);
                return (
                  <li key={ctr.id} className="px-6 py-2.5 flex items-center gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium truncate">{ctr.produit_nom}</div>
                      <div className="text-xs text-muted-foreground truncate">
                        {c?.prenom} {c?.nom} · {formatEurCompact(ctr.encours_actuel)}
                      </div>
                    </div>
                    <Badge variant="success" className="tabular-nums font-semibold">
                      +{(ctr.performance_ytd ?? 0).toFixed(2)} %
                    </Badge>
                  </li>
                );
              })}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3 flex-row items-center gap-2 space-y-0">
            <div className="h-8 w-8 rounded-md bg-red-500/15 flex items-center justify-center">
              <TrendingDown className="h-4 w-4 text-red-600 dark:text-red-400" />
            </div>
            <div>
              <CardTitle>À surveiller</CardTitle>
              <CardDescription>Sous-performances</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="px-0 pb-2">
            <ul className="divide-y divide-border">
              {worstPerformers.map((ctr) => {
                const c = clients.find((cl) => cl.id === ctr.client_id);
                return (
                  <li key={ctr.id} className="px-6 py-2.5">
                    <div className="text-sm font-medium truncate">{ctr.produit_nom}</div>
                    <div className="flex items-center justify-between mt-1">
                      <div className="text-xs text-muted-foreground truncate">
                        {c?.prenom} {c?.nom}
                      </div>
                      <Badge
                        variant={(ctr.performance_ytd ?? 0) < 0 ? "destructive" : "warning"}
                        className="tabular-nums font-semibold shrink-0"
                      >
                        {(ctr.performance_ytd ?? 0) >= 0 ? "+" : ""}
                        {(ctr.performance_ytd ?? 0).toFixed(2)} %
                      </Badge>
                    </div>
                  </li>
                );
              })}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
