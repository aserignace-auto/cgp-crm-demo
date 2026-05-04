import Link from "next/link";
import { ShieldCheck, AlertTriangle, ShieldAlert } from "lucide-react";
import { clients } from "@/lib/data/clients";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { KpiCard } from "@/components/kpi-card";
import { formatDateShort } from "@/lib/utils";

export default function ConformitePage() {
  const okCount = clients.filter(
    (c) =>
      c.conformite.kyc_statut === "Valide" &&
      c.conformite.der_statut === "Signé" &&
      c.conformite.lcb_ft_statut === "OK"
  ).length;
  const warnCount = clients.filter(
    (c) => c.conformite.kyc_statut === "À renouveler" || c.conformite.lcb_ft_statut === "Vigilance renforcée"
  ).length;
  const ppeCount = clients.filter((c) => c.conformite.ppe).length;
  const expiredCount = clients.filter((c) => c.conformite.kyc_statut === "Expiré").length;

  const kycEcheance = (kycEcheance: string) => {
    const days = Math.round((new Date(kycEcheance).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
    if (days < 0) return { label: `Expiré il y a ${Math.abs(days)} j`, variant: "destructive" as const };
    if (days < 90) return { label: `Dans ${days} j`, variant: "warning" as const };
    return { label: `Dans ${days} j`, variant: "success" as const };
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-1">
          Conformité ACPR / AMF
        </div>
        <h1 className="text-2xl lg:text-3xl font-semibold tracking-tight">Conformité réglementaire</h1>
        <p className="text-sm text-muted-foreground mt-1">
          KYC, DER, LCB-FT, PPE — suivi en temps réel pour les {clients.length} clients du cabinet.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
        <KpiCard
          label="Conformes"
          value={okCount}
          icon={ShieldCheck}
          subtitle={`${((okCount / clients.length) * 100).toFixed(0)}% du portefeuille`}
          accent="success"
        />
        <KpiCard
          label="Vigilance / À renouveler"
          value={warnCount}
          icon={AlertTriangle}
          subtitle="KYC à actualiser"
          accent="warning"
        />
        <KpiCard
          label="Personnes Politiquement Exposées"
          value={ppeCount}
          icon={ShieldAlert}
          subtitle="Vigilance renforcée"
          accent="destructive"
        />
        <KpiCard
          label="KYC expirés"
          value={expiredCount}
          icon={ShieldAlert}
          subtitle="Action immédiate"
          accent={expiredCount > 0 ? "destructive" : "success"}
        />
      </div>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle>Détail par client</CardTitle>
          <CardDescription>Tableau des statuts conformité</CardDescription>
        </CardHeader>
        <CardContent className="px-0 pb-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-secondary/40 border-y border-border text-xs uppercase tracking-wider text-muted-foreground font-semibold">
                <tr>
                  <th className="text-left px-6 py-3">Client</th>
                  <th className="text-left px-4 py-3">KYC</th>
                  <th className="text-left px-4 py-3 hidden md:table-cell">Échéance KYC</th>
                  <th className="text-left px-4 py-3 hidden lg:table-cell">DER</th>
                  <th className="text-left px-4 py-3">LCB-FT</th>
                  <th className="text-left px-4 py-3 hidden lg:table-cell">Test adéquation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {clients.map((c) => {
                  const ech = kycEcheance(c.conformite.kyc_date_echeance);
                  return (
                    <tr key={c.id} className="hover:bg-secondary/30 transition-colors">
                      <td className="px-6 py-3">
                        <Link href={`/clients/${c.id}`} className="hover:underline">
                          <div className="text-sm font-medium">
                            {c.civilite} {c.prenom} {c.nom}
                          </div>
                          <div className="text-[11px] text-muted-foreground">{c.adresse.ville}</div>
                        </Link>
                      </td>
                      <td className="px-4 py-3">
                        <Badge
                          variant={
                            c.conformite.kyc_statut === "Valide"
                              ? "success"
                              : c.conformite.kyc_statut === "Expiré"
                              ? "destructive"
                              : "warning"
                          }
                          className="text-[10px]"
                        >
                          {c.conformite.kyc_statut}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 hidden md:table-cell">
                        <Badge variant={ech.variant} className="text-[10px] tabular-nums">
                          {ech.label}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 hidden lg:table-cell">
                        <Badge
                          variant={c.conformite.der_statut === "Signé" ? "success" : "warning"}
                          className="text-[10px]"
                        >
                          {c.conformite.der_statut}
                        </Badge>
                      </td>
                      <td className="px-4 py-3">
                        <Badge
                          variant={
                            c.conformite.lcb_ft_statut === "OK"
                              ? "success"
                              : c.conformite.lcb_ft_statut === "PPE"
                              ? "destructive"
                              : "warning"
                          }
                          className="text-[10px]"
                        >
                          {c.conformite.lcb_ft_statut}
                          {c.conformite.ppe && " 🛑"}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 hidden lg:table-cell text-xs text-muted-foreground tabular-nums">
                        {c.conformite.test_adequation_date
                          ? formatDateShort(c.conformite.test_adequation_date)
                          : "—"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
