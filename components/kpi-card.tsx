import * as React from "react";
import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface KpiCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  variation?: number;
  variationLabel?: string;
  subtitle?: string;
  accent?: "default" | "gold" | "navy" | "success" | "warning" | "destructive";
}

const accentMap = {
  default: "text-foreground",
  gold: "text-amber-600 dark:text-amber-400",
  navy: "text-slate-900 dark:text-slate-200",
  success: "text-emerald-600 dark:text-emerald-400",
  warning: "text-amber-600 dark:text-amber-400",
  destructive: "text-red-600 dark:text-red-400",
};

const accentBgMap = {
  default: "bg-secondary text-foreground",
  gold: "bg-gold/15 text-amber-700 dark:text-amber-400",
  navy: "bg-slate-900/10 dark:bg-white/10 text-slate-900 dark:text-white",
  success: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400",
  warning: "bg-amber-500/15 text-amber-700 dark:text-amber-400",
  destructive: "bg-red-500/15 text-red-700 dark:text-red-400",
};

export function KpiCard({
  label,
  value,
  icon: Icon,
  variation,
  variationLabel,
  subtitle,
  accent = "default",
}: KpiCardProps) {
  const TrendIcon = variation === undefined || variation === 0 ? Minus : variation > 0 ? TrendingUp : TrendingDown;
  const trendColor =
    variation === undefined || variation === 0
      ? "text-muted-foreground"
      : variation > 0
      ? "text-emerald-600 dark:text-emerald-400"
      : "text-red-600 dark:text-red-400";

  return (
    <div className="rounded-lg border border-border bg-card p-4 lg:p-5 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-3">
        <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
          {label}
        </div>
        <div className={cn("h-8 w-8 rounded-md flex items-center justify-center shrink-0", accentBgMap[accent])}>
          <Icon className="h-4 w-4" />
        </div>
      </div>
      <div className={cn("mt-2 text-2xl lg:text-3xl font-semibold tracking-tight tabular-nums", accentMap[accent])}>
        {value}
      </div>
      <div className="mt-1.5 flex items-center gap-1.5 text-xs">
        {variation !== undefined && (
          <span className={cn("inline-flex items-center gap-0.5 font-medium", trendColor)}>
            <TrendIcon className="h-3 w-3" />
            {variation > 0 && "+"}
            {variation.toFixed(1).replace(".", ",")} %
          </span>
        )}
        <span className="text-muted-foreground truncate">
          {variationLabel || subtitle}
        </span>
      </div>
    </div>
  );
}
