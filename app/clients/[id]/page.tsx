import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  Heart,
  Users as UsersIcon,
  Calendar,
  Building2,
} from "lucide-react";
import { clients, clientById } from "@/lib/data/clients";

export function generateStaticParams() {
  return clients.map((c) => ({ id: c.id }));
}

import { contratsByClient } from "@/lib/data/contrats";
import { rdvByClient } from "@/lib/data/rdv";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ClientOpportunitiesCard } from "@/components/client-opportunities-card";
import { GenerateDocDialog } from "@/components/generate-doc-dialog";
import {
  ageFromBirthdate,
  formatEur,
  formatEurCompact,
  formatDateLong,
  formatDateShort,
  initials,
} from "@/lib/utils";

export default async function ClientDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const client = clientById(id);
  if (!client) notFound();

  const ctrs = contratsByClient(client.id);
  const rdvs = rdvByClient(client.id);
  const upcoming = rdvs.filter((r) => new Date(r.date) >= new Date("2026-05-04"));
  const past = rdvs.filter((r) => new Date(r.date) < new Date("2026-05-04"));

  const totalUC = ctrs.reduce((s, c) => {
    const ucPct = c.allocation
      .filter((a) => a.type === "UC" || a.type === "ETF")
      .reduce((sum, a) => sum + a.pourcentage, 0);
    return s + (c.encours_actuel * ucPct) / 100;
  }, 0);
  const partUC = (totalUC / client.encours_total) * 100;
  const moyenneFrais =
    ctrs.reduce((s, c) => s + c.frais_gestion * c.encours_actuel, 0) / client.encours_total;
  const perfMoyenne =
    ctrs.reduce((s, c) => s + (c.performance_ytd ?? 0) * c.encours_actuel, 0) /
    client.encours_total;

  return (
    <div className="space-y-6">
      <Link
        href="/clients"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Tous les clients
      </Link>

      {/* Header fiche client */}
      <div className="rounded-lg border border-border bg-card p-6">
        <div className="flex flex-col lg:flex-row gap-5 lg:items-start">
          <Avatar className="h-20 w-20 shrink-0">
            <AvatarFallback className="text-xl bg-gradient-to-br from-slate-700 to-slate-900 dark:from-amber-700 dark:to-amber-900 text-white">
              {initials(`${client.prenom} ${client.nom}`)}
            </AvatarFallback>
          </Avatar>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <Badge variant="navy" className="text-[10px]">
                {client.segment}
              </Badge>
              <Badge variant="outline" className="text-[10px]">
                Client depuis {new Date(client.date_entree_relation).getFullYear()}
              </Badge>
              <Badge variant="success" className="text-[10px]">
                {client.statut}
              </Badge>
            </div>
            <h1 className="text-2xl font-semibold tracking-tight leading-tight">
              {client.civilite} {client.prenom} {client.nom}
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              {ageFromBirthdate(client.date_naissance)} ans · {client.profession}
              {client.employeur && ` · ${client.employeur}`}
            </p>

            <div className="flex flex-wrap gap-x-5 gap-y-1.5 mt-3 text-xs">
              <a
                href={`mailto:${client.email}`}
                className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground"
              >
                <Mail className="h-3 w-3" />
                {client.email}
              </a>
              <a
                href={`tel:${client.telephone}`}
                className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground"
              >
                <Phone className="h-3 w-3" />
                {client.telephone}
              </a>
              <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                <MapPin className="h-3 w-3" />
                {client.adresse.ville}
              </span>
              <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                <Briefcase className="h-3 w-3" />
                Conseiller : <strong className="text-foreground">{client.conseiller_assigne}</strong>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:flex lg:flex-col gap-3 lg:w-64 shrink-0">
            <div className="rounded-md border border-border bg-secondary/30 p-3 text-center lg:text-left">
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
                Encours total
              </div>
              <div className="text-xl font-semibold tabular-nums">
                {formatEur(client.encours_total)}
              </div>
            </div>
            <div className="rounded-md border border-border bg-secondary/30 p-3 text-center lg:text-left">
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
                Rétro / an
              </div>
              <div className="text-xl font-semibold tabular-nums text-amber-700 dark:text-amber-400">
                {formatEur(client.retrocessions_annuelles)}
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-5 pt-4 flex flex-wrap gap-2">
          <GenerateDocDialog client={client} />
          <Button variant="outline" className="gap-2">
            <Calendar className="h-3.5 w-3.5" />
            Programmer un RDV
          </Button>
          <Button variant="outline" className="gap-2">
            <Mail className="h-3.5 w-3.5" />
            Envoyer un email
          </Button>
        </div>
      </div>

      {/* Opportunités IA */}
      <ClientOpportunitiesCard client={client} />

      {/* Tabs détails */}
      <Tabs defaultValue="profil" className="space-y-4">
        <TabsList className="bg-secondary/60 h-auto p-1 flex-wrap justify-start">
          <TabsTrigger value="profil">Profil</TabsTrigger>
          <TabsTrigger value="patrimoine">Patrimoine</TabsTrigger>
          <TabsTrigger value="contrats">Contrats ({ctrs.length})</TabsTrigger>
          <TabsTrigger value="foyer-fiscal">Foyer fiscal</TabsTrigger>
          <TabsTrigger value="famille">Famille</TabsTrigger>
          <TabsTrigger value="rdv">RDV ({rdvs.length})</TabsTrigger>
          <TabsTrigger value="conformite">Conformité</TabsTrigger>
        </TabsList>

        {/* TAB PROFIL */}
        <TabsContent value="profil" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle>État civil & coordonnées</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <Row label="Né(e) le">
                  {formatDateLong(client.date_naissance)}
                  {client.lieu_naissance && ` à ${client.lieu_naissance}`} · {ageFromBirthdate(client.date_naissance)} ans
                </Row>
                <Row label="Nationalité">{client.nationalite}</Row>
                <Row label="Résidence fiscale">{client.residence_fiscale}</Row>
                <Row label="Adresse">
                  {client.adresse.rue}
                  <br />
                  {client.adresse.cp} {client.adresse.ville}, {client.adresse.region}, {client.adresse.pays}
                </Row>
                <Row label="Email">{client.email}</Row>
                <Row label="Téléphone">{client.telephone}</Row>
                {client.telephone_secondaire && (
                  <Row label="Tel. sec.">{client.telephone_secondaire}</Row>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle>Profession & revenus</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <Row label="CSP">{client.csp}</Row>
                <Row label="Profession">{client.profession}</Row>
                {client.employeur && <Row label="Employeur">{client.employeur}</Row>}
                <Row label="Revenus annuels">
                  <span className="font-semibold tabular-nums">{formatEur(client.revenus_annuels_nets)}</span>
                </Row>
                <Row label="Origine apport">{client.origine_apport}</Row>
                <Row label="Conseiller assigné">{client.conseiller_assigne}</Row>
                <Row label="Date entrée relation">{formatDateLong(client.date_entree_relation)}</Row>
              </CardContent>
            </Card>

            <Card className="lg:col-span-2">
              <CardHeader className="pb-3">
                <CardTitle>Profil de risque & objectifs</CardTitle>
                <CardDescription>Test d'adéquation MIF2 du {client.conformite.test_adequation_date && formatDateLong(client.conformite.test_adequation_date)}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                  <div className="rounded-md border border-border p-3">
                    <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold mb-1">
                      Profil de risque
                    </div>
                    <div className="text-base font-semibold">{client.profil_risque}</div>
                  </div>
                  <div className="rounded-md border border-border p-3">
                    <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold mb-1">
                      Horizon
                    </div>
                    <div className="text-base font-semibold">{client.horizon_placement_annees} ans</div>
                  </div>
                  <div className="rounded-md border border-border p-3">
                    <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold mb-1">
                      Part en UC
                    </div>
                    <div className="text-base font-semibold tabular-nums">{partUC.toFixed(0)} %</div>
                  </div>
                  <div className="rounded-md border border-border p-3">
                    <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold mb-1">
                      Perf YTD pondérée
                    </div>
                    <div className={`text-base font-semibold tabular-nums ${perfMoyenne >= 0 ? "text-emerald-600 dark:text-emerald-400" : "text-red-600"}`}>
                      {perfMoyenne >= 0 ? "+" : ""}
                      {perfMoyenne.toFixed(2)} %
                    </div>
                  </div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold mb-2">
                    Objectifs patrimoniaux
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {client.objectifs.map((o) => (
                      <Badge key={o} variant="secondary" className="text-[11px]">
                        {o}
                      </Badge>
                    ))}
                  </div>
                </div>
                {client.notes_conseiller && (
                  <div className="rounded-md border border-border bg-secondary/30 p-3 text-sm">
                    <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold mb-1">
                      Notes conseiller
                    </div>
                    <p className="leading-relaxed text-foreground/90">{client.notes_conseiller}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* TAB PATRIMOINE */}
        <TabsContent value="patrimoine" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardDescription className="uppercase text-[10px] tracking-wider font-semibold">
                  Encours total
                </CardDescription>
                <div className="text-2xl font-semibold tabular-nums">{formatEur(client.encours_total)}</div>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardDescription className="uppercase text-[10px] tracking-wider font-semibold">
                  Frais moyens pondérés
                </CardDescription>
                <div className="text-2xl font-semibold tabular-nums">{moyenneFrais.toFixed(2).replace(".", ",")} %</div>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardDescription className="uppercase text-[10px] tracking-wider font-semibold">
                  Performance YTD
                </CardDescription>
                <div className={`text-2xl font-semibold tabular-nums ${perfMoyenne >= 0 ? "text-emerald-600 dark:text-emerald-400" : "text-red-600"}`}>
                  {perfMoyenne >= 0 ? "+" : ""}
                  {perfMoyenne.toFixed(2)} %
                </div>
              </CardHeader>
            </Card>
          </div>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle>Répartition par classe d'actifs</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {(() => {
                const agg = ctrs.reduce<Record<string, number>>((acc, c) => {
                  acc[c.type] = (acc[c.type] ?? 0) + c.encours_actuel;
                  return acc;
                }, {});
                const sorted = Object.entries(agg).sort((a, b) => b[1] - a[1]);
                return sorted.map(([type, val]) => {
                  const pct = (val / client.encours_total) * 100;
                  return (
                    <div key={type}>
                      <div className="flex items-center justify-between mb-1.5 text-sm">
                        <span className="font-medium">{type}</span>
                        <span className="tabular-nums text-muted-foreground">
                          {formatEurCompact(val)} <span className="text-[10px]">({pct.toFixed(1)} %)</span>
                        </span>
                      </div>
                      <Progress value={pct} indicatorClassName="bg-gradient-to-r from-slate-700 to-amber-500" />
                    </div>
                  );
                });
              })()}
            </CardContent>
          </Card>
        </TabsContent>

        {/* TAB CONTRATS */}
        <TabsContent value="contrats" className="space-y-3">
          {ctrs.map((ctr) => (
            <Card key={ctr.id}>
              <CardHeader className="pb-3 flex-row justify-between items-start space-y-0 gap-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <CardTitle>{ctr.produit_nom}</CardTitle>
                    <Badge variant="outline" className="text-[10px]">
                      {ctr.type}
                    </Badge>
                    {ctr.compagnie && (
                      <Badge variant="secondary" className="text-[10px]">
                        <Building2 className="h-2.5 w-2.5 mr-1" />
                        {ctr.compagnie}
                      </Badge>
                    )}
                  </div>
                  <CardDescription>
                    Souscrit le {formatDateShort(ctr.date_souscription)} · Versement initial {formatEurCompact(ctr.versement_initial)}
                    {ctr.versement_programme_mensuel ? ` · ${formatEur(ctr.versement_programme_mensuel)}/mois programmés` : ""}
                  </CardDescription>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-xl font-semibold tabular-nums">
                    {formatEurCompact(ctr.encours_actuel)}
                  </div>
                  {ctr.performance_ytd !== undefined && (
                    <div className={`text-xs tabular-nums ${ctr.performance_ytd >= 0 ? "text-emerald-600 dark:text-emerald-400" : "text-red-600"}`}>
                      {ctr.performance_ytd >= 0 ? "+" : ""}
                      {ctr.performance_ytd.toFixed(2)} % YTD
                    </div>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                  <Stat label="Frais d'entrée" value={`${(ctr.frais_entree ?? 0).toFixed(2)} %`} />
                  <Stat label="Frais de gestion" value={`${ctr.frais_gestion.toFixed(2)} %`} />
                  <Stat label="Rétro CGP" value={`${ctr.retrocession_cgp_annuelle.toFixed(2)} %`} />
                  <Stat label="Perf 3 ans" value={ctr.performance_3y ? `${ctr.performance_3y.toFixed(1)} %` : "—"} />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold mb-2">
                    Allocation
                  </div>
                  <div className="space-y-1.5">
                    {ctr.allocation.map((a, i) => (
                      <div key={i} className="grid grid-cols-12 gap-2 items-center text-xs">
                        <div className="col-span-7 lg:col-span-8 truncate">
                          <span className="font-medium">{a.support}</span>
                          <Badge variant="outline" className="ml-1.5 text-[9px] py-0 h-4">
                            {a.type}
                          </Badge>
                        </div>
                        <div className="col-span-3 lg:col-span-3">
                          <Progress value={a.pourcentage} className="h-1.5" />
                        </div>
                        <div className="col-span-2 lg:col-span-1 text-right tabular-nums font-medium">
                          {a.pourcentage} %
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                {ctr.beneficiaires && ctr.beneficiaires.length > 0 && (
                  <div className="rounded-md border border-border bg-secondary/30 p-3">
                    <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold mb-2 flex items-center gap-1">
                      <Heart className="h-3 w-3" />
                      Clause bénéficiaire
                    </div>
                    <ul className="space-y-1 text-xs">
                      {ctr.beneficiaires.map((b, i) => (
                        <li key={i} className="flex justify-between">
                          <span>
                            <strong>{b.nom}</strong> ({b.lien})
                          </span>
                          <span className="tabular-nums font-semibold">{b.quotite} %</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {ctr.notes && (
                  <div className="text-xs text-muted-foreground italic border-l-2 border-amber-500 pl-3">
                    {ctr.notes}
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        {/* TAB FOYER FISCAL */}
        <TabsContent value="foyer-fiscal" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Composition fiscale du foyer</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              <Stat label="Parts fiscales" value={client.foyer_fiscal.parts_fiscales} />
              <Stat label="TMI" value={`${client.foyer_fiscal.tmi} %`} highlight />
              <Stat label="Revenus imposables" value={formatEur(client.foyer_fiscal.revenus_imposables)} />
              <Stat label="IR annuel" value={formatEur(client.foyer_fiscal.ir_annuel)} />
            </CardContent>
          </Card>
          {client.foyer_fiscal.ifi_taxable && (
            <Card>
              <CardHeader>
                <CardTitle>IFI — Impôt sur la fortune immobilière</CardTitle>
                <CardDescription>Foyer assujetti</CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-3">
                <Stat
                  label="Patrimoine immobilier taxable"
                  value={formatEur(client.foyer_fiscal.patrimoine_immobilier_taxable ?? 0)}
                />
                <Stat
                  label="IFI annuel"
                  value={formatEur(client.foyer_fiscal.ifi_montant ?? 0)}
                  highlight
                />
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* TAB FAMILLE */}
        <TabsContent value="famille" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Situation familiale</CardTitle>
              <CardDescription>
                {client.situation_matrimoniale}
                {client.regime_matrimonial !== "N/A" && ` (${client.regime_matrimonial})`}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {client.foyer.conjoint && (
                <div className="rounded-md border border-border p-4">
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold mb-2">
                    Conjoint(e) / Partenaire
                  </div>
                  <div className="font-medium">
                    {client.foyer.conjoint.prenom} {client.foyer.conjoint.nom}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {client.foyer.conjoint.profession} ·{" "}
                    {ageFromBirthdate(client.foyer.conjoint.date_naissance)} ans · Revenus{" "}
                    {formatEur(client.foyer.conjoint.revenus_annuels_nets)}
                  </div>
                </div>
              )}
              {client.foyer.enfants.length > 0 && (
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold mb-2 flex items-center gap-1">
                    <UsersIcon className="h-3 w-3" />
                    Enfants ({client.foyer.enfants.length})
                  </div>
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                    {client.foyer.enfants.map((e, i) => (
                      <div key={i} className="rounded-md border border-border p-3">
                        <div className="font-medium text-sm">{e.prenom}</div>
                        <div className="text-xs text-muted-foreground">{e.age} ans</div>
                        {e.etudes && <div className="text-[11px] text-muted-foreground mt-1">{e.etudes}</div>}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* TAB RDV */}
        <TabsContent value="rdv" className="space-y-3">
          {upcoming.length > 0 && (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle>RDV à venir</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {upcoming.map((r) => {
                  const date = new Date(r.date);
                  return (
                    <div key={r.id} className="flex items-start gap-3 rounded-md border border-border p-3">
                      <div className="text-center shrink-0 leading-none">
                        <div className="text-[10px] uppercase font-semibold text-muted-foreground tracking-wider">
                          {date.toLocaleDateString("fr-FR", { weekday: "short" })}
                        </div>
                        <div className="text-xl font-semibold tabular-nums">{date.getDate().toString().padStart(2, "0")}</div>
                        <div className="text-[10px] text-muted-foreground">
                          {date.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className="font-medium">{r.type}</span>
                          <Badge variant={r.statut === "Confirmé" ? "success" : "outline"} className="text-[10px]">
                            {r.statut}
                          </Badge>
                          <Badge variant="secondary" className="text-[10px]">
                            {r.lieu} · {r.duree_min} min
                          </Badge>
                        </div>
                        {r.ordre_du_jour && (
                          <p className="text-xs text-muted-foreground leading-relaxed">{r.ordre_du_jour}</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          )}
          {past.length > 0 && (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle>Historique RDV</CardTitle>
                <CardDescription>{past.length} RDV passés</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {past.map((r) => (
                  <div key={r.id} className="border-l-2 border-amber-500/40 pl-4 pb-2">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className="font-medium">{r.type}</span>
                      <Badge variant="outline" className="text-[10px]">
                        {formatDateLong(r.date)}
                      </Badge>
                      <Badge variant="success" className="text-[10px]">
                        {r.statut}
                      </Badge>
                    </div>
                    {r.compte_rendu && (
                      <p className="text-sm leading-relaxed text-foreground/80 mb-2">{r.compte_rendu}</p>
                    )}
                    {r.prochaines_actions && r.prochaines_actions.length > 0 && (
                      <div className="rounded-md bg-secondary/40 p-3">
                        <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold mb-1">
                          Actions à mener
                        </div>
                        <ul className="space-y-1 text-xs">
                          {r.prochaines_actions.map((a, i) => (
                            <li key={i} className="flex gap-2">
                              <span className="text-amber-700 dark:text-amber-400 shrink-0">→</span>
                              {a}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* TAB CONFORMITÉ */}
        <TabsContent value="conformite" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle>KYC & DER</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <Row label="KYC">
                  <Badge variant={client.conformite.kyc_statut === "Valide" ? "success" : "destructive"}>
                    {client.conformite.kyc_statut}
                  </Badge>
                </Row>
                <Row label="Validé le">{formatDateLong(client.conformite.kyc_date_validation)}</Row>
                <Row label="Échéance">{formatDateLong(client.conformite.kyc_date_echeance)}</Row>
                <Row label="DER">
                  <Badge variant={client.conformite.der_statut === "Signé" ? "success" : "warning"}>
                    {client.conformite.der_statut}
                  </Badge>
                </Row>
                {client.conformite.der_date_signature && (
                  <Row label="Signé le">{formatDateLong(client.conformite.der_date_signature)}</Row>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle>LCB-FT</CardTitle>
                <CardDescription>Lutte contre le blanchiment</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <Row label="Statut">
                  <Badge
                    variant={
                      client.conformite.lcb_ft_statut === "OK"
                        ? "success"
                        : client.conformite.lcb_ft_statut === "PPE"
                        ? "destructive"
                        : "warning"
                    }
                  >
                    {client.conformite.lcb_ft_statut}
                  </Badge>
                </Row>
                <Row label="PPE">{client.conformite.ppe ? "Oui (vigilance renforcée)" : "Non"}</Row>
                <Row label="Origine fonds documentée">
                  {client.conformite.origine_fonds_documentee ? "✓ Oui" : "✗ Non"}
                </Row>
                {client.conformite.test_adequation_date && (
                  <Row label="Test adéquation">{formatDateLong(client.conformite.test_adequation_date)}</Row>
                )}
                {client.conformite.rapport_adequation_date && (
                  <Row label="Rapport adéquation">{formatDateLong(client.conformite.rapport_adequation_date)}</Row>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-3 gap-3 text-sm">
      <div className="text-muted-foreground text-xs">{label}</div>
      <div className="col-span-2">{children}</div>
    </div>
  );
}

function Stat({ label, value, highlight }: { label: string; value: string | number; highlight?: boolean }) {
  return (
    <div className="rounded-md border border-border p-3">
      <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold mb-1">
        {label}
      </div>
      <div className={`text-base font-semibold tabular-nums ${highlight ? "text-amber-700 dark:text-amber-400" : ""}`}>
        {value}
      </div>
    </div>
  );
}
