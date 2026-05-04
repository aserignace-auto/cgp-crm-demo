"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Wallet,
  FileText,
  CalendarDays,
  KanbanSquare,
  ShieldCheck,
  TrendingUp,
  Bell,
  MapPin,
  Calculator,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { cabinet } from "@/lib/data/cabinet";
import { Badge } from "@/components/ui/badge";

const navItems = [
  { href: "/", label: "Vue 360°", icon: LayoutDashboard },
  { href: "/clients", label: "Clients", icon: Users },
  { href: "/patrimoine", label: "Patrimoine", icon: Wallet },
  { href: "/contrats", label: "Contrats", icon: FileText },
  { href: "/agenda", label: "Agenda", icon: CalendarDays },
  { href: "/pipeline", label: "Pipeline", icon: KanbanSquare },
  { href: "/conformite", label: "Conformité", icon: ShieldCheck },
  { href: "/performance", label: "Performance", icon: TrendingUp },
  { href: "/alertes", label: "Alertes & tâches", icon: Bell },
];

const navSecondary = [
  { href: "/carte", label: "Carte clients", icon: MapPin },
  { href: "/simulateurs", label: "Simulateurs", icon: Calculator },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex h-screen w-64 shrink-0 flex-col border-r border-border bg-card sticky top-0 z-30">
      <div className="flex items-center gap-3 px-5 h-16 border-b border-border">
        <div className="relative h-9 w-9 rounded-md bg-navy text-gold-foreground flex items-center justify-center font-serif font-bold shrink-0 bg-gradient-to-br from-slate-900 to-slate-700 text-white">
          <span className="text-sm tracking-tighter">LP</span>
          <span className="absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full bg-gold ring-2 ring-card" />
        </div>
        <div className="flex flex-col leading-tight overflow-hidden">
          <span className="text-sm font-semibold truncate">{cabinet.nom}</span>
          <span className="text-[10px] text-muted-foreground tracking-wider uppercase">
            CGP indépendant
          </span>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto p-3 space-y-0.5">
        {navItems.map((item) => {
          const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 h-9 rounded-md text-sm font-medium transition-colors",
                active
                  ? "bg-secondary text-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span className="flex-1 truncate">{item.label}</span>
              {item.href === "/alertes" && (
                <Badge variant="destructive" className="h-5 px-1.5 text-[10px] font-semibold">
                  18
                </Badge>
              )}
            </Link>
          );
        })}

        <div className="pt-4">
          <div className="px-3 pb-2 text-[10px] font-semibold tracking-wider text-muted-foreground uppercase">
            Outils
          </div>
          {navSecondary.map((item) => {
            const active = pathname.startsWith(item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 h-9 rounded-md text-sm font-medium transition-colors",
                  active
                    ? "bg-secondary text-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
                )}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="flex-1 truncate">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      <div className="p-3 border-t border-border">
        <div className="rounded-lg bg-gradient-to-br from-slate-900 to-slate-800 dark:from-gold/20 dark:to-amber-900/20 p-3 text-white dark:text-amber-100 relative overflow-hidden">
          <Sparkles className="absolute -right-2 -top-2 h-12 w-12 opacity-10" />
          <div className="text-[10px] font-semibold tracking-wider uppercase opacity-80 mb-1">
            Assistant IA Patrimoine
          </div>
          <p className="text-xs leading-snug opacity-90">
            18 opportunités détectées sur vos clients ce mois.
          </p>
        </div>
      </div>
    </aside>
  );
}
