import type { Alerte, Tache, SerieMensuelle, BenchmarkPerformance } from "@/lib/types";

// ─── 18 alertes / tâches actives ───────────────────────────────

export const alertes: Alerte[] = [
  // KYC à renouveler — URGENT
  {
    id: "alr_001",
    type: "KYC à renouveler",
    client_id: "cli_004",
    client_nom: "Antoine Roussel",
    titre: "KYC expiré le 15/06/2025 (échéance dépassée)",
    description:
      "KYC à renouveler obligatoirement. Ne plus exécuter d'opération sans renouvellement.",
    priorite: "Haute",
    date_echeance: "2026-05-04",
    date_creation: "2026-04-15",
    statut: "Ouverte",
  },
  {
    id: "alr_002",
    type: "KYC à renouveler",
    client_id: "cli_011",
    client_nom: "Christine Devaux",
    titre: "KYC à renouveler avant 30/04/2025",
    description: "Échéance dépassée. RDV programmé 07/05.",
    priorite: "Haute",
    date_echeance: "2026-05-07",
    date_creation: "2026-04-10",
    statut: "Ouverte",
  },

  // Anniversaires fiscaux
  {
    id: "alr_003",
    type: "Anniversaire fiscal",
    client_id: "cli_001",
    client_nom: "Brigitte Dubois",
    titre: "AV Generali atteint 8 ans le 08/07/2026",
    description:
      "Antériorité fiscale de 8 ans. Profiter pour faire un versement libre avant pour ouvrir des droits à l'abattement renforcé.",
    priorite: "Normale",
    date_echeance: "2026-07-08",
    date_creation: "2026-04-01",
    statut: "Ouverte",
  },
  {
    id: "alr_004",
    type: "Anniversaire fiscal",
    client_id: "cli_010",
    client_nom: "Henri Vauthier",
    titre: "Renouvellement abattement donation 100 K€/enfant",
    description:
      "15 ans depuis dernière donation atteints le 15/05/2026. Renouvellement abattement possible (300 K€ totaux pour les 3 enfants).",
    priorite: "Haute",
    date_echeance: "2026-05-15",
    date_creation: "2026-04-08",
    statut: "Ouverte",
  },

  // Échéances contrats
  {
    id: "alr_005",
    type: "Échéance contrat",
    client_id: "cli_005",
    client_nom: "Henri Bernard",
    titre: "Clause bénéficiaire AV SwissLife à actualiser",
    description:
      "Famille recomposée 4 enfants. Clause actuelle pas adaptée. Avenant à signer avant prochain RDV.",
    priorite: "Haute",
    date_echeance: "2026-05-06",
    date_creation: "2026-04-20",
    statut: "Ouverte",
  },

  // Conformité (LCB-FT)
  {
    id: "alr_006",
    type: "Conformité",
    client_id: "cli_014",
    client_nom: "Étienne Faure",
    titre: "PPE — vigilance renforcée (revue annuelle)",
    description:
      "Personne politiquement exposée (ancien IGF). Revue LCB-FT annuelle à compléter avant 25/06/2026.",
    priorite: "Normale",
    date_echeance: "2026-06-25",
    date_creation: "2026-04-15",
    statut: "Ouverte",
  },
  {
    id: "alr_007",
    type: "Conformité",
    client_id: "cli_004",
    client_nom: "Antoine Roussel",
    titre: "Vigilance renforcée — résident EAU (Dubai)",
    description:
      "Pays à risque modéré. Justificatif d'origine des fonds à actualiser à chaque versement >50 K€.",
    priorite: "Normale",
    date_echeance: "2026-05-30",
    date_creation: "2026-04-12",
    statut: "Ouverte",
  },

  // Opportunités IA
  {
    id: "alr_008",
    type: "Opportunité",
    client_id: "cli_001",
    client_nom: "Brigitte Dubois",
    titre: "🤖 Démembrement temporaire SCPI Corum (gain 85 K€)",
    description:
      "Détecté par l'IA : démembrement temporaire 10 ans des 250 K€ de SCPI Corum au profit des 2 enfants. Économie droits succession : ~85 K€.",
    priorite: "Haute",
    date_echeance: "2026-06-30",
    date_creation: "2026-04-22",
    statut: "Ouverte",
  },
  {
    id: "alr_009",
    type: "Opportunité",
    client_id: "cli_002",
    client_nom: "Jean-Marc Vincent",
    titre: "🤖 PER conjoint non activé (économie 5 400 €)",
    description:
      "Détecté par l'IA : Mme Vincent (TMI 45%) n'a pas activé son PER. Versement 12 K€ → 5 400 € d'économie d'impôt immédiate.",
    priorite: "Haute",
    date_echeance: "2026-05-31",
    date_creation: "2026-04-25",
    statut: "Ouverte",
  },
  {
    id: "alr_010",
    type: "Opportunité",
    client_id: "cli_003",
    client_nom: "Sophie Lemoine",
    titre: "🤖 Plafond Madelin TNS non saturé (gain 3 362 €)",
    description:
      "Détecté par l'IA : versement Madelin actuel 4 K€/an. Plafond = 12 200 €. Versement complémentaire 8 200 € → 3 362 € d'économie d'impôt.",
    priorite: "Haute",
    date_echeance: "2026-12-31",
    date_creation: "2026-04-28",
    statut: "Ouverte",
  },
  {
    id: "alr_011",
    type: "Opportunité",
    client_id: "cli_010",
    client_nom: "Henri Vauthier",
    titre: "🤖 Donation 100 K€/enfant (gain 140 K€)",
    description:
      "Détecté par l'IA : abattement donation rechargé. Donation 3×100 K€ en démembrement nu-propriété. Économie droits succession : ~140 K€.",
    priorite: "Haute",
    date_echeance: "2026-05-15",
    date_creation: "2026-04-08",
    statut: "Ouverte",
  },

  // RDV à programmer
  {
    id: "alr_012",
    type: "RDV à programmer",
    client_id: "cli_008",
    client_nom: "Olivier Klein",
    titre: "Bilan annuel à programmer",
    description: "Dernier bilan : 03/12/2024. Dépassement délai annuel.",
    priorite: "Normale",
    date_echeance: "2026-05-31",
    date_creation: "2026-04-01",
    statut: "Ouverte",
  },
  {
    id: "alr_013",
    type: "RDV à programmer",
    client_id: "cli_006",
    client_nom: "Pierre Garnier",
    titre: "Point trimestriel à programmer",
    description: "Client jeune, suivi trimestriel convenu. Dernier point 18/03.",
    priorite: "Basse",
    date_echeance: "2026-06-15",
    date_creation: "2026-04-22",
    statut: "Ouverte",
  },

  // Versements programmés
  {
    id: "alr_014",
    type: "Versement programmé",
    client_id: "cli_002",
    client_nom: "Jean-Marc Vincent",
    titre: "Versement 4 000 € AV Generali Himalia (le 05 du mois)",
    description: "Versement mensuel programmé.",
    priorite: "Basse",
    date_echeance: "2026-05-05",
    date_creation: "2026-04-05",
    statut: "Ouverte",
  },

  // Échéances réglementaires
  {
    id: "alr_015",
    type: "Échéance contrat",
    client_id: "cli_005",
    client_nom: "Henri Bernard",
    titre: "Rapport adéquation à renouveler (>2 ans)",
    description:
      "Dernier rapport adéquation : 12/02/2024. Renouvellement à programmer avant 12/02/2026.",
    priorite: "Normale",
    date_echeance: "2026-06-30",
    date_creation: "2026-04-15",
    statut: "Ouverte",
  },
  {
    id: "alr_016",
    type: "Opportunité",
    client_id: "cli_008",
    client_nom: "Olivier Klein",
    titre: "🤖 PER non saturé (gain 3 895 €)",
    description:
      "Détecté par l'IA : plafond PER = 13 500 €. Versé 4 000 €/an. Versement complémentaire 9 500 € → 3 895 € d'économie d'impôt.",
    priorite: "Normale",
    date_echeance: "2026-12-31",
    date_creation: "2026-04-28",
    statut: "Ouverte",
  },
  {
    id: "alr_017",
    type: "Opportunité",
    client_id: "cli_004",
    client_nom: "Antoine Roussel",
    titre: "🤖 Sécurisation +180 K€ avant retour France (gain 30 K€)",
    description:
      "Détecté par l'IA : plus-values latentes 180 K€ sur UC. Arbitrage 50% vers fonds € avant changement résidence fiscale = économie PFU 30 K€.",
    priorite: "Haute",
    date_echeance: "2026-07-15",
    date_creation: "2026-04-25",
    statut: "Ouverte",
  },
  {
    id: "alr_018",
    type: "Anniversaire fiscal",
    client_id: "cli_007",
    client_nom: "Catherine Marteau",
    titre: "AV Generali atteint 8 ans le 05/11/2026",
    description: "Antériorité fiscale 8 ans. Optimiser avant pour abattement.",
    priorite: "Normale",
    date_echeance: "2026-11-05",
    date_creation: "2026-04-01",
    statut: "Ouverte",
  },
];

export const taches: Tache[] = [
  {
    id: "tch_001",
    titre: "Préparer note démembrement SCPI Corum (Mme Dubois)",
    client_id: "cli_001",
    client_nom: "Brigitte Dubois",
    date_echeance: "2026-05-12",
    priorite: "Haute",
    statut: "À faire",
    conseiller: "Étienne Lefèvre",
  },
  {
    id: "tch_002",
    titre: "Coordonner RDV à 3 (M. Vincent + EC + nous) Pacte Dutreil",
    client_id: "cli_002",
    client_nom: "Jean-Marc Vincent",
    date_echeance: "2026-05-20",
    priorite: "Normale",
    statut: "En cours",
    conseiller: "Étienne Lefèvre",
  },
  {
    id: "tch_003",
    titre: "Note synthèse Eiffel Infrastructures Vertes (Vauthier)",
    client_id: "cli_010",
    client_nom: "Henri Vauthier",
    date_echeance: "2026-05-08",
    priorite: "Normale",
    statut: "À faire",
    conseiller: "Étienne Lefèvre",
  },
  {
    id: "tch_004",
    titre: "Bulletin souscription SCPI Iroko Zen 8 K€ (Garnier)",
    client_id: "cli_006",
    client_nom: "Pierre Garnier",
    date_echeance: "2026-05-15",
    priorite: "Basse",
    statut: "À faire",
    conseiller: "Camille Roussel",
  },
  {
    id: "tch_005",
    titre: "Ouverture PER Madelin Mme Lefèvre",
    client_id: "cli_009",
    client_nom: "Anne Lefèvre",
    date_echeance: "2026-05-30",
    priorite: "Normale",
    statut: "En cours",
    conseiller: "Camille Roussel",
  },
  {
    id: "tch_006",
    titre: "Finaliser étude patrimoniale Auclair (cession SAS)",
    client_id: "pro_006",
    client_nom: "Bertrand Auclair (prospect)",
    date_echeance: "2026-05-18",
    priorite: "Haute",
    statut: "En cours",
    conseiller: "Étienne Lefèvre",
  },
  {
    id: "tch_007",
    titre: "Relance signature proposition Goldberg",
    client_id: "pro_008",
    client_nom: "David Goldberg (prospect)",
    date_echeance: "2026-05-15",
    priorite: "Haute",
    statut: "À faire",
    conseiller: "Maxime Aubry",
  },
];

// ─── 24 mois historique : encours / commissions / acquisition ──

export const serieMensuelle: SerieMensuelle[] = (() => {
  const arr: SerieMensuelle[] = [];
  let encours = 9_500_000;
  let totalClients = 7;
  for (let i = 23; i >= 0; i--) {
    const date = new Date(2026, 4 - i, 1);
    const moisStr = date.toISOString().slice(0, 7);
    // Croissance ~+0.8%/mois sur encours, +0.5 client/mois en moyenne
    const variation = 1 + (Math.random() * 0.018 + 0.003); // 0.3 à 2.1%
    encours = Math.round(encours * variation);
    const newClients = Math.random() > 0.6 ? 1 : 0;
    totalClients += newClients;
    const commissions = Math.round(encours * 0.0007 + Math.random() * 1500);
    arr.push({
      mois: moisStr,
      encours_total: encours,
      commissions,
      nouveaux_clients: newClients,
      rdv_realises: Math.round(Math.random() * 8 + 12),
    });
  }
  // Fixe le total final aux ~14.6M (somme actuelle des clients)
  const lastIdx = arr.length - 1;
  arr[lastIdx].encours_total = 14_588_000;
  return arr;
})();

// ─── Benchmarks marché 2025-2026 ────────────────────────────────

export const benchmarks: BenchmarkPerformance[] = [
  { nom: "CAC 40", perf_ytd: 6.2, perf_1y: 8.4, perf_3y: 22.6 },
  { nom: "MSCI World", perf_ytd: 8.4, perf_1y: 12.8, perf_3y: 38.4 },
  { nom: "S&P 500", perf_ytd: 9.8, perf_1y: 15.2, perf_3y: 45.6 },
  { nom: "Carmignac Patrimoine A", perf_ytd: 4.2, perf_1y: 6.8, perf_3y: 14.2 },
  { nom: "Pictet Megatrend", perf_ytd: 11.4, perf_1y: 18.6, perf_3y: 32.8 },
  { nom: "DNCA Eurose", perf_ytd: 3.8, perf_1y: 5.4, perf_3y: 11.6 },
  { nom: "Cabinet Lefèvre Patrimoine (moyenne pondérée)", perf_ytd: 6.4, perf_1y: 9.2, perf_3y: 18.4 },
];
