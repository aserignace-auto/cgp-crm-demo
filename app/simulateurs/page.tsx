"use client";
import * as React from "react";
import { Calculator, Shield, Hourglass, Coins, Gift } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { formatEur } from "@/lib/utils";

export default function SimulateursPage() {
  return (
    <div className="space-y-6">
      <div>
        <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-1">
          Outils de calcul
        </div>
        <h1 className="text-2xl lg:text-3xl font-semibold tracking-tight">Simulateurs patrimoniaux</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Barèmes 2026 à jour · Faites le calcul devant votre client en RDV
        </p>
      </div>

      <Tabs defaultValue="ifi" className="space-y-4">
        <TabsList className="bg-secondary/60 h-auto p-1 flex-wrap justify-start">
          <TabsTrigger value="ifi" className="gap-1.5">
            <Shield className="h-3.5 w-3.5" />
            IFI
          </TabsTrigger>
          <TabsTrigger value="per" className="gap-1.5">
            <Coins className="h-3.5 w-3.5" />
            PER vs AV
          </TabsTrigger>
          <TabsTrigger value="demembrement" className="gap-1.5">
            <Hourglass className="h-3.5 w-3.5" />
            Démembrement
          </TabsTrigger>
          <TabsTrigger value="donation" className="gap-1.5">
            <Gift className="h-3.5 w-3.5" />
            Donation
          </TabsTrigger>
        </TabsList>

        <TabsContent value="ifi"><IFICalculator /></TabsContent>
        <TabsContent value="per"><PERCalculator /></TabsContent>
        <TabsContent value="demembrement"><DemembrementCalculator /></TabsContent>
        <TabsContent value="donation"><DonationCalculator /></TabsContent>
      </Tabs>
    </div>
  );
}

// ─── IFI ──────────────────────────────────────────────────────
function IFICalculator() {
  const [patrimoine, setPatrimoine] = React.useState(2000000);
  const [decote, setDecote] = React.useState(0);

  const taxable = Math.max(0, patrimoine - decote);
  const ifi = computeIFI(taxable);
  const economie = computeIFI(patrimoine) - ifi;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calculator className="h-4 w-4" />
          Simulation IFI 2026
        </CardTitle>
        <CardDescription>
          Barème progressif 2026 · Seuil d'assujettissement : 1 300 000 €
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field
            label="Patrimoine immobilier net"
            value={patrimoine}
            onChange={setPatrimoine}
            suffix="€"
          />
          <Field
            label="Décote / dette / démembrement"
            value={decote}
            onChange={setDecote}
            suffix="€"
          />
        </div>

        <div className="rounded-lg border border-border bg-secondary/30 p-5 space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Patrimoine taxable</span>
            <span className="font-semibold tabular-nums">{formatEur(taxable)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">IFI dû</span>
            <span className="font-semibold tabular-nums text-red-600 dark:text-red-400">
              {formatEur(ifi)}
            </span>
          </div>
          {economie > 0 && (
            <div className="flex justify-between text-sm pt-3 border-t border-border">
              <span className="text-muted-foreground">Économie d'IFI grâce à la décote</span>
              <span className="font-semibold tabular-nums text-emerald-600 dark:text-emerald-400">
                +{formatEur(economie)}
              </span>
            </div>
          )}
        </div>

        <div className="rounded-md border border-amber-500/30 bg-amber-500/5 p-3 text-xs text-amber-800 dark:text-amber-300">
          💡 <strong>Stratégie classique :</strong> investissement en démembrement temporaire (ex. SCPI) sortie du calcul IFI pendant 5 à 15 ans → décote 20 à 40 % de la valeur en pleine propriété.
        </div>

        <BaremeIFI />
      </CardContent>
    </Card>
  );
}

function computeIFI(patrimoine: number): number {
  if (patrimoine < 1_300_000) return 0;
  // Barème 2026
  const tranches = [
    { jusqua: 800_000, taux: 0 },
    { jusqua: 1_300_000, taux: 0.005 },
    { jusqua: 2_570_000, taux: 0.007 },
    { jusqua: 5_000_000, taux: 0.01 },
    { jusqua: 10_000_000, taux: 0.0125 },
    { jusqua: Infinity, taux: 0.015 },
  ];
  let ifi = 0;
  let last = 0;
  for (const t of tranches) {
    const cap = Math.min(patrimoine, t.jusqua);
    if (cap > last) {
      ifi += (cap - last) * t.taux;
      last = cap;
    }
    if (patrimoine <= t.jusqua) break;
  }
  return Math.round(ifi);
}

function BaremeIFI() {
  const tranches = [
    { plage: "Jusqu'à 800 000 €", taux: "0 %" },
    { plage: "800 001 € — 1 300 000 €", taux: "0,50 %" },
    { plage: "1 300 001 € — 2 570 000 €", taux: "0,70 %" },
    { plage: "2 570 001 € — 5 000 000 €", taux: "1,00 %" },
    { plage: "5 000 001 € — 10 000 000 €", taux: "1,25 %" },
    { plage: "Au-delà", taux: "1,50 %" },
  ];
  return (
    <div className="rounded-md border border-border overflow-hidden">
      <div className="bg-secondary/40 px-3 py-2 text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
        Barème IFI 2026
      </div>
      <div className="divide-y divide-border">
        {tranches.map((t) => (
          <div key={t.plage} className="px-3 py-1.5 flex justify-between text-xs">
            <span>{t.plage}</span>
            <span className="font-mono">{t.taux}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── PER vs AV ────────────────────────────────────────────────
function PERCalculator() {
  const [versement, setVersement] = React.useState(10000);
  const [tmi, setTmi] = React.useState(41);
  const [duree, setDuree] = React.useState(20);
  const [perfNette, setPerfNette] = React.useState(5);

  const economieImpot = (versement * tmi) / 100;
  const capitalAVPer = versement * Math.pow(1 + perfNette / 100, duree);
  const capitalAV = (versement - economieImpot * 0) * Math.pow(1 + perfNette / 100, duree); // AV = sans avantage entrée

  // À sortie PER : imposition selon TMI retraite (estimée TMI - 11pts en moyenne)
  const tmiRetraite = Math.max(11, tmi - 11);
  const fiscaliteSortie = (capitalAVPer - versement) * (tmiRetraite / 100); // approximatif

  const netPER = capitalAVPer - fiscaliteSortie;
  const netAV = capitalAV - (capitalAV - versement) * 0.172; // PFU 17.2% (prélèv soc) après abattement
  const ecart = netPER - netAV;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Comparaison PER vs Assurance vie</CardTitle>
        <CardDescription>
          Pour un même versement annuel, qui gagne ? (calcul approximatif simplifié)
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <Field label="Versement annuel" value={versement} onChange={setVersement} suffix="€" />
          <Field label="TMI activité" value={tmi} onChange={setTmi} suffix="%" />
          <Field label="Durée placement" value={duree} onChange={setDuree} suffix="ans" />
          <Field label="Perf. nette annuelle" value={perfNette} onChange={setPerfNette} suffix="%" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-5 space-y-2">
            <div className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">PER</div>
            <Row label="Économie impôt entrée">
              <span className="text-emerald-600 dark:text-emerald-400">
                +{formatEur(Math.round(economieImpot))}
              </span>
            </Row>
            <Row label="Capital sortie">{formatEur(Math.round(capitalAVPer))}</Row>
            <Row label="Fiscalité sortie (TMI {tmiRetraite}%)">
              <span className="text-red-600 dark:text-red-400">−{formatEur(Math.round(fiscaliteSortie))}</span>
            </Row>
            <div className="border-t border-emerald-500/30 pt-2 mt-1 flex justify-between font-semibold text-base">
              <span>Net</span>
              <span className="tabular-nums">{formatEur(Math.round(netPER))}</span>
            </div>
          </div>
          <div className="rounded-lg border border-blue-500/30 bg-blue-500/5 p-5 space-y-2">
            <div className="text-sm font-semibold text-blue-700 dark:text-blue-400">Assurance vie</div>
            <Row label="Économie impôt entrée">−</Row>
            <Row label="Capital sortie">{formatEur(Math.round(capitalAV))}</Row>
            <Row label="Fiscalité sortie (PFU 17,2%)">
              <span className="text-red-600 dark:text-red-400">
                −{formatEur(Math.round((capitalAV - versement) * 0.172))}
              </span>
            </Row>
            <div className="border-t border-blue-500/30 pt-2 mt-1 flex justify-between font-semibold text-base">
              <span>Net</span>
              <span className="tabular-nums">{formatEur(Math.round(netAV))}</span>
            </div>
          </div>
        </div>

        <div
          className={`rounded-lg p-4 border-2 ${
            ecart > 0
              ? "border-emerald-500/40 bg-emerald-500/5"
              : "border-blue-500/40 bg-blue-500/5"
          }`}
        >
          <div className="text-sm font-semibold mb-1">
            {ecart > 0 ? "→ Le PER est plus avantageux" : "→ L'Assurance vie est plus avantageuse"}
          </div>
          <div className="text-xs text-muted-foreground">
            Écart final : <strong>{formatEur(Math.abs(Math.round(ecart)))}</strong>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// ─── Démembrement ────────────────────────────────────────────
function DemembrementCalculator() {
  const [valeur, setValeur] = React.useState(250000);
  const [duree, setDuree] = React.useState(10);

  // Barème démembrement temporaire (article 669 CGI)
  // Chaque tranche de 10 ans pleines = 23%
  const decote = Math.min(0.69, Math.ceil(duree / 10) * 0.23);
  const valeurNue = valeur * (1 - decote);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Démembrement temporaire</CardTitle>
        <CardDescription>Acquisition en nue-propriété — barème art. 669 CGI</CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="Valeur en pleine propriété" value={valeur} onChange={setValeur} suffix="€" />
          <Field label="Durée du démembrement" value={duree} onChange={setDuree} suffix="ans" />
        </div>

        <div className="rounded-lg border border-border bg-secondary/30 p-5 space-y-3">
          <Row label="Barème nue-propriété">
            <Badge variant="gold" className="font-mono">{((1 - decote) * 100).toFixed(0)} %</Badge>
          </Row>
          <Row label="Valeur nue-propriété">
            <span className="font-semibold tabular-nums">{formatEur(Math.round(valeurNue))}</span>
          </Row>
          <Row label="Économie immédiate">
            <span className="font-semibold text-emerald-600 dark:text-emerald-400">
              +{formatEur(Math.round(valeur - valeurNue))}
            </span>
          </Row>
        </div>

        <div className="rounded-md border border-amber-500/30 bg-amber-500/5 p-3 text-xs text-amber-800 dark:text-amber-300 space-y-1">
          <div>💡 <strong>Avantages :</strong></div>
          <ul className="space-y-0.5 ml-5 list-disc">
            <li>Sortie de l'assiette IFI pendant la durée du démembrement</li>
            <li>Pas de revenus imposables (l'usufruitier perçoit les loyers)</li>
            <li>Reconstitution automatique de la pleine propriété au terme — sans fiscalité</li>
            <li>Outil de transmission anticipée (donation aux enfants en nue-propriété)</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}

// ─── Donation ────────────────────────────────────────────────
function DonationCalculator() {
  const [valeur, setValeur] = React.useState(300000);
  const [nbBeneficiaires, setNbBeneficiaires] = React.useState(2);
  const [lien, setLien] = React.useState<"enfant" | "petit-enfant" | "neveu" | "tiers">("enfant");

  const abattement = lien === "enfant" ? 100000 : lien === "petit-enfant" ? 31865 : lien === "neveu" ? 7967 : 1594;
  const parPersonne = valeur / nbBeneficiaires;
  const taxablePerHead = Math.max(0, parPersonne - abattement);
  const droitsPerHead = computeDroitsDonation(taxablePerHead, lien);
  const droitsTotal = droitsPerHead * nbBeneficiaires;
  const economieTotal = (parPersonne >= abattement ? abattement : parPersonne) * nbBeneficiaires;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Calcul donation 2026</CardTitle>
        <CardDescription>Abattements et barème actualisés</CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Field label="Montant donné" value={valeur} onChange={setValeur} suffix="€" />
          <Field label="Nombre de bénéficiaires" value={nbBeneficiaires} onChange={setNbBeneficiaires} suffix="" />
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground">Lien de parenté</label>
            <select
              value={lien}
              onChange={(e) => setLien(e.target.value as never)}
              className="w-full h-9 rounded-md border border-input bg-background px-3 text-sm"
            >
              <option value="enfant">Enfant (abattement 100 000 €)</option>
              <option value="petit-enfant">Petit-enfant (31 865 €)</option>
              <option value="neveu">Neveu/Nièce (7 967 €)</option>
              <option value="tiers">Tiers (1 594 €)</option>
            </select>
          </div>
        </div>

        <div className="rounded-lg border border-border bg-secondary/30 p-5 space-y-3">
          <Row label="Par bénéficiaire">{formatEur(parPersonne)}</Row>
          <Row label="Abattement applicable">{formatEur(abattement)}</Row>
          <Row label="Base taxable / personne">{formatEur(Math.round(taxablePerHead))}</Row>
          <Row label="Droits dus / personne">
            <span className="text-red-600 dark:text-red-400">{formatEur(Math.round(droitsPerHead))}</span>
          </Row>
          <div className="border-t border-border pt-3 flex justify-between text-sm">
            <span className="text-muted-foreground">Droits totaux</span>
            <span className="font-semibold tabular-nums text-red-600 dark:text-red-400">
              {formatEur(Math.round(droitsTotal))}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Économie de droits</span>
            <span className="font-semibold tabular-nums text-emerald-600 dark:text-emerald-400">
              +{formatEur(Math.round(economieTotal))}
            </span>
          </div>
        </div>

        <div className="rounded-md border border-amber-500/30 bg-amber-500/5 p-3 text-xs text-amber-800 dark:text-amber-300">
          💡 L'abattement se reconstitue tous les <strong>15 ans</strong>. Donation en nue-propriété = double économie (décote + abattement).
        </div>
      </CardContent>
    </Card>
  );
}

function computeDroitsDonation(taxable: number, lien: "enfant" | "petit-enfant" | "neveu" | "tiers"): number {
  if (taxable <= 0) return 0;
  if (lien === "enfant" || lien === "petit-enfant") {
    const tranches = [
      { jusqua: 8_072, taux: 0.05 },
      { jusqua: 12_109, taux: 0.10 },
      { jusqua: 15_932, taux: 0.15 },
      { jusqua: 552_324, taux: 0.20 },
      { jusqua: 902_838, taux: 0.30 },
      { jusqua: 1_805_677, taux: 0.40 },
      { jusqua: Infinity, taux: 0.45 },
    ];
    let droits = 0;
    let last = 0;
    for (const t of tranches) {
      const cap = Math.min(taxable, t.jusqua);
      if (cap > last) {
        droits += (cap - last) * t.taux;
        last = cap;
      }
      if (taxable <= t.jusqua) break;
    }
    return droits;
  }
  if (lien === "neveu") return taxable * 0.55;
  return taxable * 0.6;
}

// ─── Composants helpers ──────────────────────────────────────

function Field({
  label,
  value,
  onChange,
  suffix,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  suffix: string;
}) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs font-medium text-muted-foreground">{label}</label>
      <div className="relative">
        <Input
          type="number"
          value={value}
          onChange={(e) => onChange(Number(e.target.value) || 0)}
          className="pr-12"
        />
        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
          {suffix}
        </span>
      </div>
    </div>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex justify-between items-center text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium tabular-nums">{children}</span>
    </div>
  );
}
