import { Sparkles, ArrowRight } from "lucide-react";
import type { Client } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { formatEur } from "@/lib/utils";

export function ClientOpportunitiesCard({ client }: { client: Client }) {
  const opps = client.opportunites ?? [];
  if (opps.length === 0) return null;

  const totalGain = opps.reduce((s, o) => s + o.gain_estime, 0);

  return (
    <div className="rounded-lg border border-gold/30 bg-gradient-to-br from-amber-50/60 via-card to-amber-50/30 dark:from-amber-950/20 dark:via-card dark:to-amber-950/10 overflow-hidden">
      <div className="px-5 py-3.5 border-b border-gold/20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-md bg-gold/15 flex items-center justify-center">
            <Sparkles className="h-3.5 w-3.5 text-amber-700 dark:text-amber-400" />
          </div>
          <div>
            <div className="text-sm font-semibold">Opportunités détectées par l'IA</div>
            <div className="text-[11px] text-muted-foreground">
              Analyse automatique du dossier · {opps.length} action{opps.length > 1 ? "s" : ""} recommandée{opps.length > 1 ? "s" : ""}
            </div>
          </div>
        </div>
        <Badge variant="gold" className="font-semibold">
          +{formatEur(totalGain)} potentiel
        </Badge>
      </div>
      <ul className="divide-y divide-gold/10">
        {opps.map((o) => (
          <li key={o.id} className="px-5 py-4 hover:bg-gold/5 transition-colors group cursor-pointer">
            <div className="flex items-start justify-between gap-4 mb-1.5">
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-sm font-medium leading-tight">{o.titre}</span>
                {o.urgence === "Haute" && (
                  <Badge variant="destructive" className="shrink-0 text-[9px] py-0 h-4">
                    Urgent
                  </Badge>
                )}
              </div>
              <div className="text-right shrink-0">
                <div className="text-base font-semibold text-emerald-600 dark:text-emerald-400 tabular-nums leading-none">
                  +{formatEur(o.gain_estime)}
                </div>
                <div className="text-[10px] text-muted-foreground mt-0.5">gain estimé</div>
              </div>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">{o.description}</p>
            <div className="flex items-center gap-3 mt-2.5">
              <button className="text-xs font-medium text-amber-700 dark:text-amber-400 hover:underline inline-flex items-center gap-1">
                Générer la note client <ArrowRight className="h-3 w-3" />
              </button>
              <span className="text-muted-foreground">·</span>
              <button className="text-xs text-muted-foreground hover:text-foreground">Programmer un RDV</button>
              <span className="text-muted-foreground">·</span>
              <button className="text-xs text-muted-foreground hover:text-foreground">Reporter</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
