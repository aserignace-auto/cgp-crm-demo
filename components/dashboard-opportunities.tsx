import Link from "next/link";
import { Sparkles, ArrowRight } from "lucide-react";
import { clients } from "@/lib/data/clients";
import { Badge } from "@/components/ui/badge";
import { formatEur } from "@/lib/utils";

export function DashboardOpportunities() {
  const allOpps = clients
    .flatMap((c) =>
      (c.opportunites ?? []).map((o) => ({
        ...o,
        client: c,
      }))
    )
    .sort((a, b) => b.gain_estime - a.gain_estime)
    .slice(0, 5);

  const totalGain = clients.reduce(
    (sum, c) => sum + (c.opportunites ?? []).reduce((s, o) => s + o.gain_estime, 0),
    0
  );

  return (
    <div className="rounded-lg border border-border bg-card overflow-hidden">
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 dark:from-amber-950/40 dark:via-slate-900 dark:to-amber-950/40 px-5 py-4 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-md bg-gold/20 flex items-center justify-center">
              <Sparkles className="h-4 w-4 text-gold" />
            </div>
            <div>
              <div className="text-sm font-semibold">Opportunités détectées par l'IA</div>
              <div className="text-[11px] text-white/60">
                Sur les 12 derniers jours · {clients.flatMap((c) => c.opportunites ?? []).length} actions recommandées
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-xs text-white/60">Gain total estimé</div>
            <div className="text-xl font-semibold text-gold">{formatEur(totalGain)}</div>
          </div>
        </div>
      </div>
      <div className="divide-y divide-border">
        {allOpps.map((opp) => (
          <Link
            key={opp.id}
            href={`/clients/${opp.client.id}`}
            className="flex items-center gap-4 px-5 py-3.5 hover:bg-secondary/40 transition-colors group"
          >
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <span className="text-sm font-medium truncate">
                  {opp.client.civilite} {opp.client.prenom} {opp.client.nom}
                </span>
                <Badge variant="outline" className="text-[10px] py-0 h-4">
                  {opp.type}
                </Badge>
                {opp.urgence === "Haute" && (
                  <Badge variant="destructive" className="text-[10px] py-0 h-4">
                    Urgent
                  </Badge>
                )}
              </div>
              <div className="text-xs text-muted-foreground line-clamp-1">{opp.titre}</div>
            </div>
            <div className="text-right shrink-0">
              <div className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 tabular-nums">
                +{formatEur(opp.gain_estime)}
              </div>
              <div className="text-[10px] text-muted-foreground">gain estimé</div>
            </div>
            <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground transition-colors shrink-0" />
          </Link>
        ))}
      </div>
    </div>
  );
}
