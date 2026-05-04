import Link from "next/link";
import { AlertCircle, Sparkles, Clock, ShieldCheck, Calendar, Coins } from "lucide-react";
import { alertes, taches } from "@/lib/data/alertes";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatDateRel, formatDateShort } from "@/lib/utils";
import type { TypeAlerte } from "@/lib/types";

const typeIcon: Record<TypeAlerte, typeof AlertCircle> = {
  "Conformité": ShieldCheck,
  "Échéance contrat": Clock,
  "Anniversaire fiscal": Calendar,
  "RDV à programmer": Calendar,
  "Opportunité": Sparkles,
  "Versement programmé": Coins,
  "KYC à renouveler": ShieldCheck,
};

const typeColor: Record<TypeAlerte, string> = {
  "Conformité": "text-amber-600 dark:text-amber-400 bg-amber-500/10",
  "Échéance contrat": "text-blue-600 dark:text-blue-400 bg-blue-500/10",
  "Anniversaire fiscal": "text-purple-600 dark:text-purple-400 bg-purple-500/10",
  "RDV à programmer": "text-slate-600 dark:text-slate-400 bg-slate-500/10",
  "Opportunité": "text-emerald-700 dark:text-emerald-400 bg-emerald-500/10",
  "Versement programmé": "text-blue-600 dark:text-blue-400 bg-blue-500/10",
  "KYC à renouveler": "text-red-600 dark:text-red-400 bg-red-500/10",
};

export default function AlertesPage() {
  const haute = alertes.filter((a) => a.priorite === "Haute");
  const opportunites = alertes.filter((a) => a.type === "Opportunité");
  const autres = alertes.filter((a) => a.priorite !== "Haute" && a.type !== "Opportunité");

  return (
    <div className="space-y-6">
      <div>
        <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-1">
          Centre de notifications
        </div>
        <h1 className="text-2xl lg:text-3xl font-semibold tracking-tight">Alertes & tâches</h1>
        <p className="text-sm text-muted-foreground mt-1">
          {alertes.length} alertes ouvertes, dont {haute.length} en priorité haute · {taches.length} tâches en cours
        </p>
      </div>

      <Card>
        <CardHeader className="pb-3 flex-row items-center gap-2 space-y-0">
          <div className="h-8 w-8 rounded-md bg-red-500/15 flex items-center justify-center">
            <AlertCircle className="h-4 w-4 text-red-600 dark:text-red-400" />
          </div>
          <div>
            <CardTitle>Priorité haute</CardTitle>
            <CardDescription>Actions urgentes</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="space-y-2">
          {haute.map((a) => {
            const Icon = typeIcon[a.type];
            return (
              <Link
                key={a.id}
                href={a.client_id ? `/clients/${a.client_id}` : "#"}
                className="flex items-start gap-3 rounded-md border border-border p-3 hover:bg-secondary/40 transition-colors"
              >
                <div className={`h-8 w-8 rounded-md flex items-center justify-center shrink-0 ${typeColor[a.type]}`}>
                  <Icon className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                    <span className="text-sm font-medium leading-tight">{a.titre}</span>
                    <Badge variant="destructive" className="text-[10px] py-0 h-4">
                      {a.priorite}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground leading-snug">{a.description}</p>
                  <div className="mt-1 flex items-center gap-3 text-[10px] text-muted-foreground">
                    {a.client_nom && <span>👤 {a.client_nom}</span>}
                    <span>📅 {formatDateRel(a.date_echeance)}</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </CardContent>
      </Card>

      <Card className="border-gold/30">
        <CardHeader className="pb-3 flex-row items-center gap-2 space-y-0">
          <div className="h-8 w-8 rounded-md bg-gold/15 flex items-center justify-center">
            <Sparkles className="h-4 w-4 text-amber-700 dark:text-amber-400" />
          </div>
          <div>
            <CardTitle>Opportunités IA</CardTitle>
            <CardDescription>Détectées sur les 12 derniers jours</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="space-y-2">
          {opportunites.map((a) => (
            <Link
              key={a.id}
              href={a.client_id ? `/clients/${a.client_id}` : "#"}
              className="flex items-start gap-3 rounded-md border border-gold/20 bg-gold/5 p-3 hover:bg-gold/10 transition-colors"
            >
              <div className="h-8 w-8 rounded-md bg-gold/20 flex items-center justify-center shrink-0">
                <Sparkles className="h-4 w-4 text-amber-700 dark:text-amber-400" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium leading-tight mb-0.5">{a.titre}</div>
                <p className="text-xs text-muted-foreground leading-snug">{a.description}</p>
                <div className="mt-1 flex items-center gap-3 text-[10px] text-muted-foreground">
                  {a.client_nom && <span>👤 {a.client_nom}</span>}
                  <span>📅 Avant le {formatDateShort(a.date_echeance)}</span>
                </div>
              </div>
            </Link>
          ))}
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle>Autres alertes</CardTitle>
            <CardDescription>Priorité normale ou basse</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {autres.map((a) => {
              const Icon = typeIcon[a.type];
              return (
                <div
                  key={a.id}
                  className="flex items-start gap-2.5 py-2 border-b border-border last:border-0"
                >
                  <div className={`h-6 w-6 rounded-md flex items-center justify-center shrink-0 ${typeColor[a.type]}`}>
                    <Icon className="h-3 w-3" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium leading-tight">{a.titre}</div>
                    {a.client_nom && (
                      <div className="text-[11px] text-muted-foreground">{a.client_nom} · {formatDateRel(a.date_echeance)}</div>
                    )}
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle>Tâches en cours</CardTitle>
            <CardDescription>{taches.length} tâches assignées</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {taches.map((t) => (
              <div
                key={t.id}
                className="flex items-start gap-3 py-2 border-b border-border last:border-0"
              >
                <input
                  type="checkbox"
                  className="mt-1 h-4 w-4 rounded border-input"
                  checked={t.statut === "Terminée"}
                  readOnly
                />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium leading-tight">{t.titre}</div>
                  <div className="text-[11px] text-muted-foreground mt-0.5">
                    {t.client_nom && `${t.client_nom} · `}
                    {t.conseiller} · {formatDateRel(t.date_echeance)}
                  </div>
                </div>
                <Badge
                  variant={
                    t.priorite === "Haute" ? "destructive" : t.priorite === "Normale" ? "secondary" : "outline"
                  }
                  className="text-[10px] shrink-0"
                >
                  {t.priorite}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
