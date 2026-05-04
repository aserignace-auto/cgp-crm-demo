# Cabinet Lefèvre Patrimoine — CRM CGP

Un CRM démo, pensé pour les Conseillers en Gestion de Patrimoine (CGP) indépendants français, enrichi par l'IA.

Pas un Manymore ou O2S de plus : un copilote patrimonial.

## Modules

- **Vue 360°** — KPIs cabinet, évolution encours, répartition classes d'actifs, top contrats, alertes
- **Clients** — liste filtrable + fiche 360° (profil, foyer fiscal, patrimoine, contrats, RDV, conformité)
- **Patrimoine** — vue consolidée par classe d'actifs, par compagnie, top 10 clients
- **Contrats** — liste filtrable des 50 contrats sous gestion
- **Agenda** — RDV à venir + historique avec compte-rendu
- **Pipeline** — kanban 5 colonnes du prospect à la signature
- **Conformité** — KYC / DER / LCB-FT / PPE pour tout le portefeuille
- **Performance** — vs CAC 40, MSCI World, Carmignac Patrimoine, Pictet Megatrend
- **Alertes & tâches** — opportunités IA, échéances, anniversaires fiscaux
- **Carte de France** — géolocalisation des clients
- **Simulateurs** — IFI, PER vs AV, démembrement, donation (barèmes 2026)

## Couche IA

- **Assistant copilote** — sidebar contextuelle, requêtes en langage naturel sur les données du CRM
- **Détection automatique d'opportunités** — démembrement, donation, PER non saturé, optimisation IFI
- **Génération de documents** — rapport d'adéquation MIF2, DER, note de conseil, reporting trimestriel
- **Visite guidée** — overlay 7 étapes pour démo prospect

## Données

15 personas réalistes (Brigitte Dubois 67 ans 850 K€ · Henri Vauthier 72 ans 4,2 M€ · Sophie Lemoine médecin · Jean-Marc Vincent dirigeant · etc.), 50 contrats avec vrais produits du marché français (Carmignac Patrimoine, Corum Origin, Pierval Santé, Generali Espace Lux Vie, Spirica Linxea Spirit 2, Suravenir Linxea Avenir 2…), 24 mois d'historique encours / commissions / RDV, 18 alertes, 12 prospects pipeline.

## Stack

- Next.js 16 (App Router, Turbopack)
- React 19
- TypeScript strict
- Tailwind CSS 4
- Radix UI primitives + composants shadcn-style
- Recharts (graphiques finance)
- Framer Motion (animations)
- Lucide icons
- next-themes (dark mode)
- Données seedées en TS, zéro DB nécessaire

## Lancement

```bash
npm install
npm run dev
```

Puis http://localhost:3000

## Production

```bash
npm run build
npm start
```
