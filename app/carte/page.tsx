"use client";
import * as React from "react";
import Link from "next/link";
import { clients } from "@/lib/data/clients";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatEur, formatEurCompact, ageFromBirthdate } from "@/lib/utils";

// SVG simplifié de la France métropolitaine + DOM-TOM-EAU markers
// Bounding box approx pour projection equirectangulaire
const FRANCE_BOUNDS = { minLng: -5, maxLng: 9.5, minLat: 41, maxLat: 51.5 };
const VIEW_W = 600;
const VIEW_H = 700;

function project(lng: number, lat: number): [number, number] {
  const x = ((lng - FRANCE_BOUNDS.minLng) / (FRANCE_BOUNDS.maxLng - FRANCE_BOUNDS.minLng)) * VIEW_W;
  const y =
    VIEW_H - ((lat - FRANCE_BOUNDS.minLat) / (FRANCE_BOUNDS.maxLat - FRANCE_BOUNDS.minLat)) * VIEW_H;
  return [x, y];
}

// Silhouette simplifiée FR — points clés du contour
const FR_PATH =
  "M280,40 L320,30 L380,40 L420,60 L470,80 L520,120 L560,180 L580,250 L580,330 L560,400 L540,450 L500,520 L460,560 L420,610 L380,640 L340,660 L300,665 L260,660 L220,640 L190,610 L160,560 L130,520 L100,470 L70,400 L50,340 L40,280 L60,220 L80,170 L120,120 L160,90 L210,60 Z";

export default function CartePage() {
  const [hovered, setHovered] = React.useState<string | null>(null);
  const totalEncours = clients.reduce((s, c) => s + c.encours_total, 0);

  // Group by region for counter
  const parRegion = clients.reduce<Record<string, { count: number; encours: number }>>((acc, c) => {
    const r = c.adresse.region;
    if (!acc[r]) acc[r] = { count: 0, encours: 0 };
    acc[r].count += 1;
    acc[r].encours += c.encours_total;
    return acc;
  }, {});

  const sizeFor = (encours: number) => {
    const min = 4;
    const max = 18;
    const minE = 95000;
    const maxE = 4180000;
    const t = Math.log(encours / minE) / Math.log(maxE / minE);
    return min + t * (max - min);
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-1">
          Géographie cabinet
        </div>
        <h1 className="text-2xl lg:text-3xl font-semibold tracking-tight">Carte des clients</h1>
        <p className="text-sm text-muted-foreground mt-1">
          {clients.length} clients localisés · Encours total {formatEur(totalEncours)} · Taille des points proportionnelle à l'encours
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2">
          <CardHeader className="pb-3">
            <CardTitle>Carte de France</CardTitle>
            <CardDescription>Survolez un client pour voir son détail</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="relative w-full">
              <svg
                viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
                className="w-full h-auto max-h-[600px] mx-auto"
                style={{ background: "transparent" }}
              >
                <defs>
                  <radialGradient id="dotGradient" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="hsl(var(--gold))" stopOpacity="1" />
                    <stop offset="100%" stopColor="hsl(var(--gold))" stopOpacity="0.4" />
                  </radialGradient>
                </defs>

                {/* Silhouette France */}
                <path
                  d={FR_PATH}
                  fill="hsl(var(--secondary))"
                  stroke="hsl(var(--border))"
                  strokeWidth="1.5"
                  opacity="0.6"
                />

                {/* Clients FR */}
                {clients
                  .filter(
                    (c) =>
                      c.geo.lng >= FRANCE_BOUNDS.minLng &&
                      c.geo.lng <= FRANCE_BOUNDS.maxLng &&
                      c.geo.lat >= FRANCE_BOUNDS.minLat &&
                      c.geo.lat <= FRANCE_BOUNDS.maxLat
                  )
                  .map((c) => {
                    const [x, y] = project(c.geo.lng, c.geo.lat);
                    const r = sizeFor(c.encours_total);
                    const isHovered = hovered === c.id;
                    return (
                      <g key={c.id}>
                        <Link href={`/clients/${c.id}`}>
                          <circle
                            cx={x}
                            cy={y}
                            r={r}
                            fill="url(#dotGradient)"
                            stroke="hsl(var(--gold))"
                            strokeWidth={isHovered ? 3 : 1.5}
                            opacity={isHovered ? 1 : 0.85}
                            className="cursor-pointer transition-all"
                            onMouseEnter={() => setHovered(c.id)}
                            onMouseLeave={() => setHovered(null)}
                          />
                          {isHovered && (
                            <circle
                              cx={x}
                              cy={y}
                              r={r + 6}
                              fill="none"
                              stroke="hsl(var(--gold))"
                              strokeWidth={1}
                              opacity={0.5}
                              className="animate-ping"
                            />
                          )}
                        </Link>
                      </g>
                    );
                  })}
              </svg>

              {/* Tooltip */}
              {hovered && (() => {
                const c = clients.find((cl) => cl.id === hovered);
                if (!c) return null;
                return (
                  <div className="absolute top-3 right-3 rounded-lg border border-border bg-popover shadow-xl p-3 max-w-[260px] z-10">
                    <div className="text-sm font-semibold">{c.civilite} {c.prenom} {c.nom}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">
                      {c.adresse.ville} ({c.adresse.cp}) · {c.adresse.region}
                    </div>
                    <div className="mt-2 flex items-center gap-2">
                      <Badge variant="gold" className="text-[10px]">{formatEurCompact(c.encours_total)}</Badge>
                      <Badge variant="outline" className="text-[10px]">{ageFromBirthdate(c.date_naissance)} ans</Badge>
                      <Badge variant="secondary" className="text-[10px]">{c.profil_risque}</Badge>
                    </div>
                  </div>
                );
              })()}

              {/* Hors France indicator */}
              {clients.filter((c) => c.geo.lng < FRANCE_BOUNDS.minLng || c.geo.lng > FRANCE_BOUNDS.maxLng).length > 0 && (
                <div className="absolute bottom-3 left-3 text-[11px] text-muted-foreground">
                  +{clients.filter((c) => c.geo.lng < FRANCE_BOUNDS.minLng || c.geo.lng > FRANCE_BOUNDS.maxLng).length} client(s) à l'international
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle>Répartition par région</CardTitle>
            <CardDescription>Encours par zone géographique</CardDescription>
          </CardHeader>
          <CardContent className="px-0 pb-2">
            <ul className="divide-y divide-border">
              {Object.entries(parRegion)
                .sort((a, b) => b[1].encours - a[1].encours)
                .map(([region, data]) => (
                  <li key={region} className="px-6 py-2.5 flex items-center justify-between">
                    <div className="min-w-0">
                      <div className="text-sm font-medium truncate">{region}</div>
                      <div className="text-[11px] text-muted-foreground">
                        {data.count} client{data.count > 1 ? "s" : ""}
                      </div>
                    </div>
                    <div className="text-sm tabular-nums font-semibold shrink-0">
                      {formatEurCompact(data.encours)}
                    </div>
                  </li>
                ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
