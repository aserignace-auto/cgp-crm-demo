import Link from "next/link";
import {
  Wallet,
  Users,
  Calendar,
  KanbanSquare,
  Coins,
  Bell,
  ArrowRight,
} from "lucide-react";
import { KpiCard } from "@/components/kpi-card";
import { EncoursEvolutionChart } from "@/components/charts/encours-evolution";
import { RepartitionClassesChart } from "@/components/charts/repartition-classes";
import { AcquisitionClientsChart } from "@/components/charts/acquisition-clients";
import { CommissionsMensuellesChart } from "@/components/charts/commissions-mensuelles";
import { DashboardOpportunities } from "@/components/dashboard-opportunities";
import { clients } from "@/lib/data/clients";
import { contrats } from "@/lib/data/contrats";
import { rdvUpcoming } from "@/lib/data/rdv";
import { prospects, totalEncoursPipeline } from "@/lib/data/pipeline";
import { alertes, serieMensuelle } from "@/lib/data/alertes";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { formatEurCompact } from "@/lib/utils";

export default function DashboardPage() {
  const encoursTotal = clients.reduce((s, c) => s + c.encours_total, 0);
  const encoursMoisPrecedent = serieMensuelle[serieMensuelle.length - 2].encours_total;
  const variationEncours = ((encoursTotal - encoursMoisPrecedent) / encoursMoisPrecedent) * 100;

  const commissionsAnnuelles = clients.reduce((s, c) => s + c.retrocessions_annuelles, 0);
  const commissionsMois = serieMensuelle[serieMensuelle.length - 1].commissions;

  const rdvSemaine = rdvUpcoming().slice(0, 4);
  const alertesHaute = alertes.filter((a) => a.priorite === "Haute");

  const topContrats = [...contrats]
    .sort((a, b) => b.encours_actuel - a.encours_actuel)
    .slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-3">
        <div>
          <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-1">
            Tableau de bord cabinet
          </div>
          <h1 className="text-2xl lg:text-3xl font-semibold tracking-tight">
            Vue 360° du cabinet
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Lundi 4 mai 2026 · {clients.length} clients · {contrats.length} contrats sous gestion
          </p>
        </div>
        <Badge variant="navy" className="self-start lg:self-end">
          📊 Données mises à jour il y a 3 minutes
        </Badge>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 lg:gap-4">
        <KpiCard
          label="Encours total"
          value={formatEurCompact(encoursTotal)}
          icon={Wallet}
          variation={variationEncours}
          variationLabel="vs mois dernier"
          accent="gold"
        />
        <KpiCard
          label="Clients actifs"
          value={clients.length}
          icon={Users}
          variation={6.7}
          variationLabel="+1 ce mois"
          accent="navy"
        />
        <KpiCard
          label="RDV à venir (7j)"
          value={rdvSemaine.length}
          icon={Calendar}
          subtitle={`${rdvUpcoming().length} sur 14 jours`}
          accent="default"
        />
        <KpiCard
          label="Pipeline"
          value={formatEurCompact(totalEncoursPipeline())}
          icon={KanbanSquare}
          variation={12.4}
          variationLabel={`${prospects.length} prospects`}
          accent="success"
        />
        <KpiCard
          label="Commissions / mois"
          value={formatEurCompact(commissionsMois)}
          icon={Coins}
          variation={4.2}
          variationLabel={`${formatEurCompact(commissionsAnnuelles)} annuels`}
          accent="gold"
        />
        <KpiCard
          label="Alertes urgentes"
          value={alertesHaute.length}
          icon={Bell}
          subtitle={`${alertes.length} alertes ouvertes`}
          accent="destructive"
        />
      </div>

      <DashboardOpportunities />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2">
          <CardHeader className="flex-row items-start justify-between space-y-0 pb-2">
            <div>
              <CardTitle>Évolution des encours</CardTitle>
              <CardDescription>24 derniers mois</CardDescription>
            </div>
            <Badge variant="success" className="font-mono">
              {variationEncours > 0 ? "+" : ""}
              {variationEncours.toFixed(1)} %
            </Badge>
          </CardHeader>
          <CardContent>
            <EncoursEvolutionChart />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle>Répartition classes d'actifs</CardTitle>
            <CardDescription>Tous contrats confondus</CardDescription>
          </CardHeader>
          <CardContent>
            <RepartitionClassesChart />
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle>Acquisition & activité</CardTitle>
            <CardDescription>Nouveaux clients & RDV réalisés (12 mois)</CardDescription>
          </CardHeader>
          <CardContent>
            <AcquisitionClientsChart />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle>Commissions mensuelles</CardTitle>
            <CardDescription>Rétrocessions perçues (12 mois)</CardDescription>
          </CardHeader>
          <CardContent>
            <CommissionsMensuellesChart />
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2 flex-row justify-between items-start space-y-0">
            <div>
              <CardTitle>Top 5 contrats</CardTitle>
              <CardDescription>Par encours</CardDescription>
            </div>
            <Link href="/contrats" className="text-xs text-muted-foreground hover:text-foreground inline-flex items-center gap-1">
              Tout <ArrowRight className="h-3 w-3" />
            </Link>
          </CardHeader>
          <CardContent className="px-0 pb-2">
            <ul className="divide-y divide-border">
              {topContrats.map((ctr) => {
                const c = clients.find((cl) => cl.id === ctr.client_id);
                return (
                  <li key={ctr.id} className="px-6 py-2.5 flex items-center gap-3">
                    <div className="h-8 w-8 rounded-md bg-secondary flex items-center justify-center shrink-0 text-[10px] font-semibold uppercase">
                      {ctr.type.split(" ").map((w) => w[0]).join("").slice(0, 3)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium truncate">{ctr.produit_nom}</div>
                      <div className="text-xs text-muted-foreground truncate">
                        {c ? `${c.prenom} ${c.nom}` : "—"} · {ctr.compagnie ?? "—"}
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-sm font-semibold tabular-nums">
                        {formatEurCompact(ctr.encours_actuel)}
                      </div>
                      {ctr.performance_ytd !== undefined && (
                        <div className={`text-[10px] tabular-nums ${ctr.performance_ytd >= 0 ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"}`}>
                          {ctr.performance_ytd >= 0 ? "+" : ""}
                          {ctr.performance_ytd.toFixed(1)} % YTD
                        </div>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2 flex-row justify-between items-start space-y-0">
            <div>
              <CardTitle>RDV à venir</CardTitle>
              <CardDescription>Cette semaine</CardDescription>
            </div>
            <Link href="/agenda" className="text-xs text-muted-foreground hover:text-foreground inline-flex items-center gap-1">
              Agenda <ArrowRight className="h-3 w-3" />
            </Link>
          </CardHeader>
          <CardContent className="px-0 pb-2">
            <ul className="divide-y divide-border">
              {rdvSemaine.map((r) => {
                const c = clients.find((cl) => cl.id === r.client_id);
                const date = new Date(r.date);
                return (
                  <li key={r.id} className="px-6 py-2.5 flex items-center gap-3">
                    <div className="text-center shrink-0 leading-none">
                      <div className="text-[10px] uppercase font-semibold text-muted-foreground tracking-wider">
                        {date.toLocaleDateString("fr-FR", { weekday: "short" })}
                      </div>
                      <div className="text-lg font-semibold tabular-nums">
                        {date.getDate().toString().padStart(2, "0")}
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium truncate">
                        {c ? `${c.civilite} ${c.prenom} ${c.nom}` : "—"}
                      </div>
                      <div className="text-xs text-muted-foreground truncate">
                        {r.type} · {date.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })} · {r.lieu}
                      </div>
                    </div>
                    <Badge
                      variant={r.statut === "Confirmé" ? "success" : "outline"}
                      className="shrink-0 text-[10px]"
                    >
                      {r.statut}
                    </Badge>
                  </li>
                );
              })}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2 flex-row justify-between items-start space-y-0">
            <div>
              <CardTitle>Alertes prioritaires</CardTitle>
              <CardDescription>{alertesHaute.length} en priorité haute</CardDescription>
            </div>
            <Link href="/alertes" className="text-xs text-muted-foreground hover:text-foreground inline-flex items-center gap-1">
              Tout <ArrowRight className="h-3 w-3" />
            </Link>
          </CardHeader>
          <CardContent className="px-0 pb-2">
            <ul className="divide-y divide-border">
              {alertesHaute.slice(0, 4).map((a) => (
                <li key={a.id} className="px-6 py-2.5">
                  <div className="flex items-center justify-between gap-2 mb-0.5">
                    <span className="text-xs font-medium text-muted-foreground">{a.type}</span>
                    <Badge variant="destructive" className="text-[9px] h-4 py-0">
                      {a.priorite}
                    </Badge>
                  </div>
                  <div className="text-sm font-medium leading-snug line-clamp-2">{a.titre}</div>
                  {a.client_nom && (
                    <div className="text-xs text-muted-foreground mt-0.5">{a.client_nom}</div>
                  )}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
