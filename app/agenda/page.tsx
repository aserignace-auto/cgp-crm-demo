import Link from "next/link";
import { Calendar, MapPin, Video, Phone, Home } from "lucide-react";
import { rdvUpcoming, rdvPast } from "@/lib/data/rdv";
import { clients } from "@/lib/data/clients";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatDateLong, formatDateShort } from "@/lib/utils";

const lieuIcon = (lieu: string) => {
  switch (lieu) {
    case "Visio":
      return Video;
    case "Téléphone":
      return Phone;
    case "Domicile client":
      return Home;
    default:
      return MapPin;
  }
};

export default function AgendaPage() {
  const upcoming = rdvUpcoming();
  const past = rdvPast();

  // Group upcoming by day
  const byDay = upcoming.reduce<Record<string, typeof upcoming>>((acc, r) => {
    const key = r.date.slice(0, 10);
    (acc[key] ??= []).push(r);
    return acc;
  }, {});

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-3">
        <div>
          <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-1">
            Planning RDV
          </div>
          <h1 className="text-2xl lg:text-3xl font-semibold tracking-tight">Agenda</h1>
          <p className="text-sm text-muted-foreground mt-1">
            {upcoming.length} RDV à venir · {past.length} RDV historiques avec compte-rendu
          </p>
        </div>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle>RDV à venir</CardTitle>
          <CardDescription>Prochaines semaines</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {Object.entries(byDay).map(([day, list]) => {
            const dayDate = new Date(day);
            return (
              <div key={day}>
                <div className="flex items-center gap-2 mb-2 pb-1 border-b border-border">
                  <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
                  <span className="text-sm font-semibold">{formatDateLong(dayDate)}</span>
                  <Badge variant="outline" className="text-[10px]">
                    {list.length} RDV
                  </Badge>
                </div>
                <div className="space-y-2">
                  {list.map((r) => {
                    const c = clients.find((cl) => cl.id === r.client_id);
                    const date = new Date(r.date);
                    const Icon = lieuIcon(r.lieu);
                    return (
                      <Link
                        key={r.id}
                        href={c ? `/clients/${c.id}` : "#"}
                        className="grid grid-cols-12 gap-3 items-start rounded-md border border-border p-3 hover:bg-secondary/40 transition-colors"
                      >
                        <div className="col-span-2 lg:col-span-1 text-center">
                          <div className="text-base font-semibold tabular-nums leading-none">
                            {date.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}
                          </div>
                          <div className="text-[10px] text-muted-foreground mt-0.5">{r.duree_min} min</div>
                        </div>
                        <div className="col-span-7 lg:col-span-8 min-w-0">
                          <div className="flex items-center gap-2 mb-1 flex-wrap">
                            <span className="text-sm font-medium">
                              {c ? `${c.civilite} ${c.prenom} ${c.nom}` : "—"}
                            </span>
                            <Badge variant="outline" className="text-[10px]">
                              {r.type}
                            </Badge>
                            <Badge
                              variant={r.statut === "Confirmé" ? "success" : "secondary"}
                              className="text-[10px]"
                            >
                              {r.statut}
                            </Badge>
                          </div>
                          {r.ordre_du_jour && (
                            <p className="text-xs text-muted-foreground line-clamp-2">{r.ordre_du_jour}</p>
                          )}
                        </div>
                        <div className="col-span-3 text-right text-xs text-muted-foreground">
                          <div className="inline-flex items-center gap-1">
                            <Icon className="h-3 w-3" />
                            {r.lieu}
                          </div>
                          <div className="mt-0.5">{r.conseiller}</div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle>Historique récent (avec compte-rendu)</CardTitle>
          <CardDescription>{past.length} RDV passés</CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          {past.map((r) => {
            const c = clients.find((cl) => cl.id === r.client_id);
            return (
              <div key={r.id} className="border-l-2 border-amber-500/40 pl-4 pb-2">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  {c && (
                    <Link
                      href={`/clients/${c.id}`}
                      className="text-sm font-medium hover:underline"
                    >
                      {c.prenom} {c.nom}
                    </Link>
                  )}
                  <Badge variant="outline" className="text-[10px]">
                    {r.type}
                  </Badge>
                  <span className="text-xs text-muted-foreground">{formatDateShort(r.date)}</span>
                  <Badge variant="secondary" className="text-[10px]">
                    {r.lieu}
                  </Badge>
                </div>
                {r.compte_rendu && (
                  <p className="text-sm text-foreground/80 leading-relaxed line-clamp-3">
                    {r.compte_rendu}
                  </p>
                )}
                {r.prochaines_actions && r.prochaines_actions.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {r.prochaines_actions.slice(0, 3).map((a, i) => (
                      <Badge key={i} variant="outline" className="text-[10px] font-normal">
                        → {a}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}
