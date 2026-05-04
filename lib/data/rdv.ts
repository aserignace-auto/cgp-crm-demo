import type { RDV } from "@/lib/types";

// Date de référence : 2026-05-04
// RDV à venir : prochains 15 jours
// RDV historique : 60 derniers jours

export const rdvs: RDV[] = [
  // ─── À venir cette semaine ────────────────────────────────────
  {
    id: "rdv_001",
    client_id: "cli_002",
    type: "Suivi annuel",
    statut: "Confirmé",
    date: "2026-05-05T10:00:00",
    duree_min: 90,
    lieu: "Cabinet",
    conseiller: "Étienne Lefèvre",
    ordre_du_jour:
      "Bilan annuel patrimoine. Préparation Pacte Dutreil sur SAS Vincent BTP. Activation PER conjoint.",
  },
  {
    id: "rdv_002",
    client_id: "cli_003",
    type: "Conseil fiscal",
    statut: "Confirmé",
    date: "2026-05-05T14:30:00",
    duree_min: 60,
    lieu: "Visio",
    conseiller: "Camille Roussel",
    ordre_du_jour: "Optimisation Madelin avant clôture exercice. Versement complémentaire 8 200 €.",
  },
  {
    id: "rdv_003",
    client_id: "cli_010",
    type: "Bilan patrimonial",
    statut: "Confirmé",
    date: "2026-05-06T09:30:00",
    duree_min: 120,
    lieu: "Domicile client",
    conseiller: "Étienne Lefèvre",
    ordre_du_jour:
      "Renouvellement abattement donation 100 K€/enfant. Démembrement viager nue-propriété SCPI. Reporting trimestriel.",
  },
  {
    id: "rdv_004",
    client_id: "cli_005",
    type: "Signature",
    statut: "Confirmé",
    date: "2026-05-06T15:00:00",
    duree_min: 60,
    lieu: "Cabinet",
    conseiller: "Étienne Lefèvre",
    ordre_du_jour:
      "Signature avenant clause bénéficiaire AV SwissLife (actualisation famille recomposée).",
  },
  {
    id: "rdv_005",
    client_id: "cli_011",
    type: "Point urgent",
    statut: "Planifié",
    date: "2026-05-07T11:00:00",
    duree_min: 45,
    lieu: "Cabinet",
    conseiller: "Étienne Lefèvre",
    ordre_du_jour: "RENOUVELLEMENT KYC URGENT (échéance 30/04/2025 dépassée).",
  },
  {
    id: "rdv_006",
    client_id: "cli_009",
    type: "Bilan patrimonial",
    statut: "Confirmé",
    date: "2026-05-07T17:00:00",
    duree_min: 90,
    lieu: "Visio",
    conseiller: "Camille Roussel",
    ordre_du_jour: "Activation PER Madelin Mme Lefèvre + diversification SCPI santé.",
  },
  {
    id: "rdv_007",
    client_id: "cli_013",
    type: "Bilan patrimonial",
    statut: "Confirmé",
    date: "2026-05-12T14:00:00",
    duree_min: 90,
    lieu: "Cabinet",
    conseiller: "Camille Roussel",
    ordre_du_jour:
      "Stratégie diversification (90% titres BrunTech). Étude holding patrimoniale.",
  },
  {
    id: "rdv_008",
    client_id: "cli_004",
    type: "Découverte",
    statut: "Planifié",
    date: "2026-05-13T10:00:00",
    duree_min: 90,
    lieu: "Visio",
    conseiller: "Étienne Lefèvre",
    ordre_du_jour:
      "Préparation retour France 2026 — changement résidence fiscale, sécurisation UC, projet RP Bordeaux.",
  },
  {
    id: "rdv_009",
    client_id: "cli_007",
    type: "Suivi annuel",
    statut: "Planifié",
    date: "2026-05-15T11:00:00",
    duree_min: 60,
    lieu: "Cabinet",
    conseiller: "Maxime Aubry",
    ordre_du_jour: "Préparation acquisition résidence secondaire Bordeaux 2026.",
  },

  // ─── Historique récents (compte-rendus) ───────────────────────
  {
    id: "rdv_h_001",
    client_id: "cli_001",
    type: "Suivi annuel",
    statut: "Réalisé",
    date: "2026-04-22T10:00:00",
    duree_min: 90,
    lieu: "Cabinet",
    conseiller: "Étienne Lefèvre",
    ordre_du_jour: "Bilan annuel + détection opportunité démembrement SCPI",
    compte_rendu:
      "Mme Dubois en bonne forme, satisfaite des performances 2025 (+11% sur AV). Situation familiale stable, enfants installés. Discussion approfondie sur la transmission : ouverte au démembrement temporaire SCPI Corum sur 10 ans au profit des enfants. Demande à recevoir une note détaillée + simulation droits succession avant validation. Validation du versement libre 30 K€ avant fin d'année (8 ans AV proche).",
    prochaines_actions: [
      "Envoyer note démembrement SCPI Corum (avant 15/05)",
      "Programmer versement libre 30 K€ AV Generali (avant 31/12/2026)",
      "RDV signature démembrement à programmer juin 2026",
    ],
  },
  {
    id: "rdv_h_002",
    client_id: "cli_002",
    type: "Conseil fiscal",
    statut: "Réalisé",
    date: "2026-04-15T14:00:00",
    duree_min: 75,
    lieu: "Cabinet",
    conseiller: "Étienne Lefèvre",
    ordre_du_jour: "Pacte Dutreil + apport-cession 150-0 B ter",
    compte_rendu:
      "M. Vincent envisage cession SAS Vincent BTP à horizon 4-6 ans (valorisation actuelle ~8 M€). Discussion détaillée Pacte Dutreil : engagement collectif 2 ans + individuel 4 ans = exonération 75% droits transmission. M. Vincent aligné sur la stratégie. Souhaite associer son expert-comptable pour le calendrier opérationnel. Mme Vincent ouverte à activation PER complémentaire (12 K€).",
    prochaines_actions: [
      "Caler RDV à 3 (M. Vincent + expert-comptable + nous) avant 30/06",
      "Préparer simulation économie droits succession Pacte Dutreil",
      "Ouvrir PER conjoint (Mme Vincent) — versement 12 K€",
    ],
  },
  {
    id: "rdv_h_003",
    client_id: "cli_010",
    type: "Bilan patrimonial",
    statut: "Réalisé",
    date: "2026-04-08T09:30:00",
    duree_min: 120,
    lieu: "Domicile client",
    conseiller: "Étienne Lefèvre",
    ordre_du_jour: "Reporting Q1 2026 + opportunités",
    compte_rendu:
      "Reporting Q1 2026 présenté à M. & Mme Vauthier. Performance globale +4.8% YTD, conforme objectif prudent. Mme Vauthier inquiète de la performance Eiffel Infrastructures Vertes (-2.4% YTD). Rassurés sur la durée de placement (10 ans). Discussion donation 100 K€ par enfant (renouvellement abattement mai 2026). M. Vauthier favorable, demande à voir notaire avant.",
    prochaines_actions: [
      "Note de synthèse Eiffel Infrastructures Vertes",
      "Coordination avec maître Devaux (notaire) pour donation",
      "Préparer dossier démembrement viager nue-propriété SCPI",
    ],
  },
  {
    id: "rdv_h_004",
    client_id: "cli_009",
    type: "Suivi annuel",
    statut: "Réalisé",
    date: "2026-03-28T17:00:00",
    duree_min: 75,
    lieu: "Visio",
    conseiller: "Camille Roussel",
    ordre_du_jour: "Bilan 2025 + projets 2026",
    compte_rendu:
      "Couple Lefèvre satisfait performances 2025. Bonus médecins 2025 → enveloppe d'épargne supplémentaire 35 K€. Mme Lefèvre a obtenu son numéro Madelin TNS pour pédiatrie libérale → ouverture PER Madelin à programmer. Discussion études Camille (terminale S, vise médecine) : ouvrir compte titres dédié.",
    prochaines_actions: [
      "Ouverture PER Madelin Mme Lefèvre",
      "Versement 35 K€ AV Generali (allocation équilibrée)",
      "Étude compte titres 'études Camille'",
    ],
  },
  {
    id: "rdv_h_005",
    client_id: "cli_006",
    type: "Présentation produit",
    statut: "Réalisé",
    date: "2026-03-18T18:30:00",
    duree_min: 45,
    lieu: "Visio",
    conseiller: "Camille Roussel",
    ordre_du_jour: "Présentation SCPI européennes (Iroko Zen, Remake Live)",
    compte_rendu:
      "M. Garnier intéressé par diversification SCPI sans frais d'entrée. Comparaison Iroko Zen vs Remake Live. Préfère Iroko Zen (TDVM 7.04%, ESG). Souscription 8 K€ validée.",
    prochaines_actions: [
      "Bulletin de souscription SCPI Iroko Zen 8 K€",
      "Suivi après 1ère distribution Q3 2026",
    ],
  },
];

export const rdvByClient = (clientId: string): RDV[] =>
  rdvs.filter((r) => r.client_id === clientId);

export const rdvUpcoming = (): RDV[] =>
  rdvs
    .filter((r) => new Date(r.date) >= new Date("2026-05-04") && r.statut !== "Annulé")
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

export const rdvPast = (): RDV[] =>
  rdvs
    .filter((r) => new Date(r.date) < new Date("2026-05-04") && r.statut === "Réalisé")
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
