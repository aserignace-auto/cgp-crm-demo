"use client";
import * as React from "react";
import Link from "next/link";
import { Search, Sparkles, Bell, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ThemeToggle } from "@/components/theme-toggle";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cabinet } from "@/lib/data/cabinet";
import { initials } from "@/lib/utils";
import { clients } from "@/lib/data/clients";

interface AppHeaderProps {
  onOpenAI: () => void;
  onOpenTour: () => void;
}

export function AppHeader({ onOpenAI, onOpenTour }: AppHeaderProps) {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [showResults, setShowResults] = React.useState(false);

  const results = React.useMemo(() => {
    if (searchQuery.trim().length < 2) return [];
    const q = searchQuery.toLowerCase();
    return clients
      .filter(
        (c) =>
          c.nom.toLowerCase().includes(q) ||
          c.prenom.toLowerCase().includes(q) ||
          c.email.toLowerCase().includes(q) ||
          c.adresse.ville.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [searchQuery]);

  return (
    <header className="sticky top-0 z-20 h-16 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="h-full px-4 lg:px-6 flex items-center gap-4">
        <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Menu">
          <Menu className="h-5 w-5" />
        </Button>

        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
          <Input
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setShowResults(true);
            }}
            onFocus={() => setShowResults(true)}
            onBlur={() => setTimeout(() => setShowResults(false), 200)}
            placeholder="Rechercher un client, un contrat, une ville..."
            className="pl-9 h-9 bg-secondary/50 border-transparent focus-visible:bg-background"
          />
          {showResults && results.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-1 rounded-lg border border-border bg-popover shadow-xl py-1 z-50 max-h-80 overflow-y-auto">
              {results.map((c) => (
                <Link
                  key={c.id}
                  href={`/clients/${c.id}`}
                  className="flex items-center gap-3 px-3 py-2 hover:bg-secondary/60 transition-colors"
                  onClick={() => {
                    setShowResults(false);
                    setSearchQuery("");
                  }}
                >
                  <Avatar className="h-7 w-7">
                    <AvatarFallback className="text-[10px]">
                      {initials(`${c.prenom} ${c.nom}`)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium truncate">
                      {c.civilite} {c.prenom} {c.nom}
                    </div>
                    <div className="text-xs text-muted-foreground truncate">
                      {c.adresse.ville} · {c.profession}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center gap-1.5 ml-auto">
          <Button
            variant="ghost"
            size="sm"
            className="hidden md:inline-flex gap-2 text-xs"
            onClick={onOpenTour}
          >
            <span className="text-base">▶</span>
            Visite guidée
          </Button>
          <Button variant="gold" size="sm" className="gap-2" onClick={onOpenAI}>
            <Sparkles className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Assistant IA</span>
          </Button>
          <Button variant="ghost" size="icon" aria-label="Notifications">
            <Bell className="h-4 w-4" />
          </Button>
          <ThemeToggle />
          <div className="hidden sm:flex items-center gap-2 pl-3 border-l border-border ml-1">
            <div className="text-right leading-tight hidden md:block">
              <div className="text-xs font-medium">{cabinet.conseiller_principal}</div>
              <div className="text-[10px] text-muted-foreground">Conseiller principal</div>
            </div>
            <Avatar className="h-8 w-8">
              <AvatarFallback className="bg-navy text-white dark:bg-gold dark:text-slate-900 text-xs font-semibold">
                {initials(cabinet.conseiller_principal)}
              </AvatarFallback>
            </Avatar>
          </div>
        </div>
      </div>
    </header>
  );
}
