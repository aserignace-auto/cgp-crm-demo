import { prospects, totalEncoursPipeline } from "@/lib/data/pipeline";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { formatEur, formatEurCompact, formatDateShort, initials } from "@/lib/utils";
import type { StagePipeline } from "@/lib/types";

const STAGES: { stage: StagePipeline; couleur: string; bg: string; description: string }[] = [
  { stage: "Prospect", couleur: "border-l-slate-400", bg: "bg-slate-500/5", description: "Premier contact" },
  { stage: "Découverte", couleur: "border-l-blue-500", bg: "bg-blue-500/5", description: "RDV découverte" },
  { stage: "Étude patrimoniale", couleur: "border-l-amber-500", bg: "bg-amber-500/5", description: "Analyse en cours" },
  { stage: "Proposition", couleur: "border-l-purple-500", bg: "bg-purple-500/5", description: "Rapport remis" },
  { stage: "Signature", couleur: "border-l-emerald-500", bg: "bg-emerald-500/5", description: "Closing" },
];

export default function PipelinePage() {
  const totalPipe = totalEncoursPipeline();
  const totalSignature = prospects
    .filter((p) => p.stage === "Signature")
    .reduce((s, p) => s + (p.encours_estime ?? 0), 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-3">
        <div>
          <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-1">
            Pipeline commercial
          </div>
          <h1 className="text-2xl lg:text-3xl font-semibold tracking-tight">Pipeline</h1>
          <p className="text-sm text-muted-foreground mt-1">
            {prospects.length} prospects · {formatEur(totalPipe)} d'encours estimés · {formatEur(totalSignature)} en signature
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        {STAGES.map(({ stage, couleur }) => {
          const list = prospects.filter((p) => p.stage === stage);
          const total = list.reduce((s, p) => s + (p.encours_estime ?? 0), 0);
          return (
            <Card key={stage} className={`border-l-4 ${couleur}`}>
              <CardHeader className="pb-2">
                <CardDescription className="uppercase text-[10px] tracking-wider font-semibold">
                  {stage}
                </CardDescription>
                <div className="flex items-baseline justify-between">
                  <CardTitle className="text-2xl tabular-nums">{list.length}</CardTitle>
                  <span className="text-xs text-muted-foreground tabular-nums">
                    {formatEurCompact(total)}
                  </span>
                </div>
              </CardHeader>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4">
        {STAGES.map(({ stage, couleur, bg, description }) => {
          const list = prospects.filter((p) => p.stage === stage);
          return (
            <div key={stage} className={`rounded-lg ${bg} border border-border p-3 space-y-2.5 min-h-[200px]`}>
              <div className="flex items-center justify-between mb-1">
                <div>
                  <div className="text-xs font-semibold">{stage}</div>
                  <div className="text-[10px] text-muted-foreground">{description}</div>
                </div>
                <Badge variant="outline" className="text-[10px] tabular-nums shrink-0">
                  {list.length}
                </Badge>
              </div>
              {list.map((p) => (
                <div
                  key={p.id}
                  className={`rounded-md bg-card border-l-4 ${couleur} border-y border-r border-border p-3 hover:shadow-md transition-shadow`}
                >
                  <div className="flex items-center gap-2 mb-1.5">
                    <Avatar className="h-7 w-7">
                      <AvatarFallback className="text-[10px] bg-secondary">
                        {initials(`${p.prenom} ${p.nom}`)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold leading-tight truncate">
                        {p.prenom} {p.nom}
                      </div>
                      <div className="text-[10px] text-muted-foreground truncate">
                        {p.ville} · {p.source}
                      </div>
                    </div>
                  </div>
                  {p.objectif_principal && (
                    <div className="text-[11px] text-muted-foreground italic mb-1.5 line-clamp-2">
                      {p.objectif_principal}
                    </div>
                  )}
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold tabular-nums text-amber-700 dark:text-amber-400">
                      {formatEurCompact(p.encours_estime ?? 0)}
                    </span>
                    <span className="text-[10px] text-muted-foreground tabular-nums">
                      {formatDateShort(p.date_entree_pipeline)}
                    </span>
                  </div>
                  {p.prochaine_action && (
                    <div className="mt-2 pt-2 border-t border-border text-[10px] text-foreground/80 leading-snug">
                      <strong className="text-amber-700 dark:text-amber-400">→ </strong>
                      {p.prochaine_action}
                    </div>
                  )}
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
