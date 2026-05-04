// ─── Types métier CGP — Cabinet de Gestion de Patrimoine ──────────

export type ProfilRisque = "Prudent" | "Équilibré" | "Dynamique" | "Offensif";

export type SituationMatrimoniale =
  | "Célibataire"
  | "Marié(e)"
  | "Pacsé(e)"
  | "Divorcé(e)"
  | "Veuf(ve)";

export type RegimeMatrimonial =
  | "Communauté légale"
  | "Séparation de biens"
  | "Communauté universelle"
  | "Participation aux acquêts"
  | "N/A";

export type CSP =
  | "Cadre supérieur"
  | "Cadre"
  | "Profession libérale"
  | "Chef d'entreprise"
  | "Artisan / commerçant"
  | "Fonctionnaire"
  | "Employé"
  | "Retraité(e)"
  | "Sans activité"
  | "Étudiant";

export type StatutClient = "Actif" | "Prospect" | "En cours d'entrée" | "Inactif" | "Perdu";

export type SegmentPatrimonial =
  | "Mass affluent"
  | "Premium"
  | "High Net Worth"
  | "Ultra High Net Worth"
  | "En constitution";

export type ClasseActif =
  | "Assurance vie"
  | "PEA"
  | "PER"
  | "Compte titres"
  | "Livrets"
  | "SCPI"
  | "Immobilier direct"
  | "Private Equity"
  | "Actifs pro"
  | "Liquidités";

export type CompagnieAV =
  | "Generali Patrimoine"
  | "Spirica"
  | "Suravenir"
  | "Axa Thema"
  | "SwissLife"
  | "Cardif"
  | "Apicil"
  | "Ageas"
  | "Nortia"
  | "Intencial";

export type StatutKYC = "Valide" | "À renouveler" | "Expiré" | "En attente";
export type StatutDER = "Signé" | "À signer" | "À renouveler";
export type StatutLCB = "OK" | "Vigilance renforcée" | "PPE" | "À analyser";

export type TypeRDV =
  | "Découverte"
  | "Bilan patrimonial"
  | "Suivi annuel"
  | "Signature"
  | "Point urgent"
  | "Présentation produit"
  | "Conseil fiscal";

export type StatutRDV = "Planifié" | "Confirmé" | "Réalisé" | "Annulé" | "Reporté";

export type StagePipeline =
  | "Prospect"
  | "Découverte"
  | "Étude patrimoniale"
  | "Proposition"
  | "Signature";

export type TypeAlerte =
  | "Conformité"
  | "Échéance contrat"
  | "Anniversaire fiscal"
  | "RDV à programmer"
  | "Opportunité"
  | "Versement programmé"
  | "KYC à renouveler";

export type Priorite = "Haute" | "Normale" | "Basse";

export type Objectif =
  | "Préparation retraite"
  | "Transmission"
  | "Défiscalisation"
  | "Constitution capital"
  | "Acquisition immobilière"
  | "Protection famille"
  | "Optimisation cession"
  | "Diversification"
  | "Revenus complémentaires"
  | "Études enfants";

// ─── Fiche client complète ────────────────────────────────────────

export interface Foyer {
  enfants: Array<{ prenom: string; age: number; etudes?: string }>;
  conjoint?: {
    prenom: string;
    nom: string;
    profession: string;
    revenus_annuels_nets: number;
    date_naissance: string;
  };
}

export interface FoyerFiscal {
  parts_fiscales: number;
  revenus_imposables: number;
  tmi: number; // tranche marginale d'imposition
  ir_annuel: number;
  ifi_taxable: boolean;
  ifi_montant?: number;
  patrimoine_immobilier_taxable?: number;
}

export interface Beneficiaire {
  nom: string;
  lien: string; // "Conjoint", "Enfant", "Petit-enfant", etc.
  quotite: number; // %
  contrat_id?: string; // Si bénéficiaire spécifique d'un contrat
}

export interface Contrat {
  id: string;
  client_id: string;
  type: ClasseActif;
  compagnie?: CompagnieAV;
  produit_nom: string; // ex: "Espace Lux Vie", "PEA Bourse Direct"
  date_souscription: string;
  date_echeance?: string;
  versement_initial: number;
  encours_actuel: number;
  versement_programme_mensuel?: number;
  allocation: Array<{ support: string; type: "Fonds €" | "UC" | "ETF" | "OPCI"; pourcentage: number }>;
  frais_entree?: number; // %
  frais_gestion: number; // %
  retrocession_cgp_annuelle: number; // % rétro encours
  beneficiaires?: Beneficiaire[];
  performance_ytd?: number; // %
  performance_3y?: number;
  notes?: string;
}

export interface RDV {
  id: string;
  client_id: string;
  type: TypeRDV;
  statut: StatutRDV;
  date: string; // ISO
  duree_min: number;
  lieu: "Cabinet" | "Visio" | "Domicile client" | "Téléphone";
  conseiller: string;
  ordre_du_jour?: string;
  compte_rendu?: string;
  prochaines_actions?: string[];
}

export interface Document {
  id: string;
  client_id: string;
  nom: string;
  categorie: "Identité" | "Justificatif" | "Contrat" | "Conformité" | "Fiscal" | "Note conseil";
  date_upload: string;
  taille_ko: number;
}

export interface Conformite {
  kyc_statut: StatutKYC;
  kyc_date_validation: string;
  kyc_date_echeance: string;
  der_statut: StatutDER;
  der_date_signature?: string;
  lcb_ft_statut: StatutLCB;
  ppe: boolean;
  origine_fonds_documentee: boolean;
  test_adequation_date?: string;
  rapport_adequation_date?: string;
}

export interface Opportunite {
  id: string;
  type:
    | "Démembrement SCPI"
    | "Optimisation IFI"
    | "PER pour TMI élevée"
    | "Donation"
    | "Arbitrage UC"
    | "Rachat partiel programmé"
    | "Versement libre AV"
    | "Diversification SCPI"
    | "Assurance prévoyance"
    | "Madelin TNS";
  titre: string;
  description: string;
  gain_estime: number;
  urgence: Priorite;
  detection_ia: boolean;
}

export interface Client {
  id: string;
  nom: string;
  prenom: string;
  civilite: "M." | "Mme" | "Mlle";
  date_naissance: string;
  lieu_naissance?: string;
  nationalite: string;
  residence_fiscale: string;
  adresse: { rue: string; cp: string; ville: string; region: string; pays: string };
  email: string;
  telephone: string;
  telephone_secondaire?: string;
  csp: CSP;
  profession: string;
  employeur?: string;
  revenus_annuels_nets: number;
  situation_matrimoniale: SituationMatrimoniale;
  regime_matrimonial: RegimeMatrimonial;
  foyer: Foyer;
  foyer_fiscal: FoyerFiscal;
  profil_risque: ProfilRisque;
  horizon_placement_annees: number;
  objectifs: Objectif[];
  conformite: Conformite;
  encours_total: number;
  retrocessions_annuelles: number;
  segment: SegmentPatrimonial;
  statut: StatutClient;
  date_entree_relation: string;
  conseiller_assigne: string;
  origine_apport: "Recommandation" | "Site web" | "LinkedIn" | "Salon" | "Cold email" | "Notaire" | "Expert-comptable";
  notes_conseiller?: string;
  opportunites?: Opportunite[];
  // Coordonnées géo pour la carte de France
  geo: { lat: number; lng: number };
}

export interface Prospect {
  id: string;
  nom: string;
  prenom: string;
  email: string;
  telephone?: string;
  ville?: string;
  source: string;
  stage: StagePipeline;
  encours_estime?: number;
  objectif_principal?: string;
  notes?: string;
  date_entree_pipeline: string;
  prochaine_action?: string;
  conseiller_assigne: string;
}

export interface Alerte {
  id: string;
  type: TypeAlerte;
  client_id?: string;
  client_nom?: string;
  titre: string;
  description: string;
  priorite: Priorite;
  date_echeance: string;
  date_creation: string;
  statut: "Ouverte" | "Traitée" | "Snoozée";
}

export interface Tache {
  id: string;
  titre: string;
  client_id?: string;
  client_nom?: string;
  date_echeance: string;
  priorite: Priorite;
  statut: "À faire" | "En cours" | "Terminée";
  conseiller: string;
}

// ─── Données agrégées cabinet ─────────────────────────────────────

export interface SerieMensuelle {
  mois: string; // "2024-01"
  encours_total: number;
  commissions: number;
  nouveaux_clients: number;
  rdv_realises: number;
}

export interface BenchmarkPerformance {
  nom: string;
  perf_ytd: number;
  perf_1y: number;
  perf_3y: number;
}

export interface Cabinet {
  nom: string;
  conseiller_principal: string;
  conseillers: string[];
  email: string;
  telephone: string;
  orias: string;
  adresse: string;
}
