"use client";
import * as React from "react";
import { Sparkles, FileText, Download, Check } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Client } from "@/lib/types";
import { ageFromBirthdate, formatEur, formatDateLong } from "@/lib/utils";
import { contratsByClient } from "@/lib/data/contrats";

export function GenerateDocDialog({ client }: { client: Client }) {
  const [step, setStep] = React.useState<"choose" | "generating" | "done">("choose");
  const [selected, setSelected] = React.useState<string | null>(null);

  const generate = (docType: string) => {
    setSelected(docType);
    setStep("generating");
    setTimeout(() => setStep("done"), 1800);
  };

  const reset = () => {
    setStep("choose");
    setSelected(null);
  };

  const ctrs = contratsByClient(client.id);
  const totalUC = ctrs.reduce((s, c) => {
    const ucPct = c.allocation
      .filter((a) => a.type === "UC" || a.type === "ETF")
      .reduce((sum, a) => sum + a.pourcentage, 0);
    return s + (c.encours_actuel * ucPct) / 100;
  }, 0);
  const partUC = ((totalUC / client.encours_total) * 100).toFixed(0);

  return (
    <Dialog onOpenChange={(o) => !o && reset()}>
      <DialogTrigger asChild>
        <Button variant="gold" className="gap-2 w-full">
          <Sparkles className="h-3.5 w-3.5" />
          Générer document IA
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        {step === "choose" && (
          <>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-gold" />
                Génération de document IA
              </DialogTitle>
              <DialogDescription>
                Choisissez un document. L'IA pré-remplit avec les données du dossier {client.prenom} {client.nom}.
              </DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 py-2">
              {[
                {
                  type: "Rapport d'adéquation MIF2",
                  desc: "Document réglementaire complet, conforme AMF/ACPR",
                  duree: "~8 sec",
                  popular: true,
                },
                {
                  type: "DER (Document d'Entrée en Relation)",
                  desc: "Information précontractuelle obligatoire",
                  duree: "~5 sec",
                },
                {
                  type: "Note de conseil personnalisée",
                  desc: "Synthèse adaptée à un sujet précis (transmission, défisc...)",
                  duree: "~12 sec",
                },
                {
                  type: "Reporting trimestriel",
                  desc: "Synthèse performance + graphiques + commentaires",
                  duree: "~15 sec",
                },
                {
                  type: "Lettre de mission (LCB-FT)",
                  desc: "Formalisation conformité",
                  duree: "~6 sec",
                },
                {
                  type: "Compte-rendu RDV (depuis audio)",
                  desc: "Transcription + actions + relance email",
                  duree: "~30 sec",
                },
              ].map((d) => (
                <button
                  key={d.type}
                  onClick={() => generate(d.type)}
                  className="group relative text-left rounded-lg border border-border bg-background hover:border-gold/50 hover:bg-gold/5 p-4 transition-all"
                >
                  {d.popular && (
                    <Badge variant="gold" className="absolute top-2 right-2 text-[9px] py-0 h-4">
                      Populaire
                    </Badge>
                  )}
                  <FileText className="h-4 w-4 text-amber-700 dark:text-amber-400 mb-2" />
                  <div className="text-sm font-medium leading-tight mb-1">{d.type}</div>
                  <div className="text-[11px] text-muted-foreground leading-snug">{d.desc}</div>
                  <div className="text-[10px] text-muted-foreground mt-2 font-mono">⚡ {d.duree}</div>
                </button>
              ))}
            </div>
          </>
        )}

        {step === "generating" && (
          <div className="py-12 text-center">
            <div className="mx-auto h-14 w-14 rounded-full bg-gold/15 flex items-center justify-center mb-4">
              <Sparkles className="h-6 w-6 text-amber-700 dark:text-amber-400 animate-pulse" />
            </div>
            <div className="text-lg font-semibold mb-2">Génération en cours…</div>
            <div className="text-sm text-muted-foreground max-w-md mx-auto">
              L'IA analyse {ctrs.length} contrats, le profil de risque, les objectifs patrimoniaux et la conformité.
            </div>
            <div className="mt-6 max-w-md mx-auto space-y-2">
              {[
                "Analyse du profil client...",
                "Récupération des contrats et allocations...",
                "Calcul de la cohérence MIF2...",
                "Rédaction du document...",
                "Mise en forme finale...",
              ].map((s, i) => (
                <div
                  key={s}
                  className="text-xs text-left text-muted-foreground flex items-center gap-2 opacity-0 animate-[fadeIn_0.3s_ease-in_forwards]"
                  style={{ animationDelay: `${i * 0.2}s`, animationFillMode: "forwards" }}
                >
                  <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  {s}
                </div>
              ))}
            </div>
          </div>
        )}

        {step === "done" && selected && (
          <>
            <DialogHeader>
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 px-3 py-1 text-xs font-medium self-start mb-2">
                <Check className="h-3 w-3" />
                Généré en 8 secondes
              </div>
              <DialogTitle>{selected}</DialogTitle>
              <DialogDescription>
                Aperçu du document — Client : {client.civilite} {client.prenom} {client.nom}
              </DialogDescription>
            </DialogHeader>

            <div className="rounded-lg border border-border bg-secondary/30 p-6 max-h-[440px] overflow-y-auto text-sm space-y-4 font-serif">
              <div className="text-center pb-3 border-b border-border">
                <div className="text-base font-semibold">{selected}</div>
                <div className="text-xs text-muted-foreground mt-1 font-sans">
                  Cabinet Lefèvre Patrimoine · ORIAS n° 18 002 471 · {formatDateLong(new Date())}
                </div>
              </div>

              <section>
                <div className="font-semibold text-xs uppercase tracking-wider text-muted-foreground mb-2 font-sans">
                  Identification du client
                </div>
                <div className="space-y-1">
                  <div>
                    <strong>{client.civilite} {client.prenom} {client.nom}</strong> — né(e) le {formatDateLong(client.date_naissance)} ({ageFromBirthdate(client.date_naissance)} ans), {client.nationalite}.
                  </div>
                  <div>
                    Résidence fiscale : <strong>{client.residence_fiscale}</strong>. Adresse : {client.adresse.rue}, {client.adresse.cp} {client.adresse.ville}.
                  </div>
                  <div>
                    Profession : {client.profession} ({client.csp}). Revenus annuels nets : <strong>{formatEur(client.revenus_annuels_nets)}</strong>.
                  </div>
                  <div>
                    Situation matrimoniale : {client.situation_matrimoniale}{client.regime_matrimonial !== "N/A" && ` (${client.regime_matrimonial})`}.
                    {client.foyer.enfants.length > 0 && ` ${client.foyer.enfants.length} enfant(s) à charge.`}
                  </div>
                </div>
              </section>

              <section>
                <div className="font-semibold text-xs uppercase tracking-wider text-muted-foreground mb-2 font-sans">
                  Situation patrimoniale
                </div>
                <div>
                  <strong>Encours total sous gestion : {formatEur(client.encours_total)}</strong>, répartis sur <strong>{ctrs.length} contrats</strong>. Part actuelle en unités de compte : <strong>{partUC} %</strong>.
                </div>
                <ul className="mt-2 space-y-1 list-disc pl-5">
                  {ctrs.slice(0, 4).map((c) => (
                    <li key={c.id}>
                      {c.produit_nom} ({c.compagnie ?? "—"}) : {formatEur(c.encours_actuel)}
                    </li>
                  ))}
                  {ctrs.length > 4 && <li>... et {ctrs.length - 4} autres contrats.</li>}
                </ul>
              </section>

              <section>
                <div className="font-semibold text-xs uppercase tracking-wider text-muted-foreground mb-2 font-sans">
                  Profil et objectifs
                </div>
                <div>
                  Profil de risque : <strong>{client.profil_risque}</strong> (test d'adéquation réalisé le{" "}
                  {client.conformite.test_adequation_date && formatDateLong(client.conformite.test_adequation_date)}).
                  Horizon de placement : <strong>{client.horizon_placement_annees} ans</strong>.
                </div>
                <div className="mt-1">Objectifs patrimoniaux : {client.objectifs.join(", ")}.</div>
              </section>

              <section>
                <div className="font-semibold text-xs uppercase tracking-wider text-muted-foreground mb-2 font-sans">
                  Recommandations du conseiller
                </div>
                <p>
                  L'allocation actuelle est jugée <strong>cohérente avec le profil {client.profil_risque.toLowerCase()}</strong> du client et son horizon de {client.horizon_placement_annees} ans.
                  La diversification est satisfaisante en termes de classes d'actifs et de gestionnaires.
                </p>
                {(client.opportunites?.length ?? 0) > 0 && (
                  <p className="mt-2">
                    <strong>Pistes d'optimisation identifiées :</strong> {client.opportunites?.map((o) => o.type).join(", ")}.
                    Un point dédié sera proposé lors du prochain bilan annuel.
                  </p>
                )}
              </section>

              <section className="pt-2 border-t border-border text-xs text-muted-foreground font-sans">
                Document généré par l'assistant IA du Cabinet Lefèvre Patrimoine. Conforme MiFID II / DDA.
                Toute information doit être validée par le conseiller avant remise au client.
              </section>
            </div>

            <DialogFooter className="gap-2">
              <Button variant="outline" onClick={reset}>
                Générer un autre
              </Button>
              <Button variant="default" className="gap-2">
                <Download className="h-3.5 w-3.5" />
                Télécharger le PDF
              </Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
