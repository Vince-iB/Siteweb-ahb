# Version actuelle v1.0.9 — 5 décembre 2026

## v0.23.8 / site v1.0.9 — 5 décembre 2026

Base : Régie v0.23.7-hotfix.2, site v1.0.8. Migration additive `supabase/V0.23.8_PARTNERS_TRAVEL.sql`, après SQL hotfix.2. Sauvegarder Supabase, exécuter le SQL (RLS activée explicitement), déployer site 1.0.9 puis Régie sur dev. Aucun changement de variables Vercel, aucune nouvelle dépendance npm, aucun changement o2switch.

### Administration
- Studio Web → Partenaires : catalogue CRM actif, filtres, brouillons indépendants, validation atomique, photo du partenariat, niveaux majeur/premium/standard, mise en avant, ordre, associations CRM automatiques + compléments éditoriaux. Désactivation CRM retire la fiche du site.
- Studio Web → Gymnases : créer/publier les installations avec coordonnées vérifiées. Studio Web → Gymnases et départs : choisir le gymnase de référence André Gimard, puis les exceptions par équipe. Le nom André Gimard reste le défaut si aucun départ n'est configuré ; pas de GPS présumé. Priorité exception rencontre > équipe > club.
- Communication → Matchs importés → Carte / trajet ; AH’Matchs ; AH’Mobilité. Le calcul est réservé aux admins/managers. Les fiches familles consultent la même route de référence. Un nouveau calcul est aussi tenté lors de la synchronisation détaillée FFH ; les échecs IGN ne bloquent pas les données fédérales.
- OpenStreetMap (tuiles, attribution, chargement sur clic, zoom et déplacement), IGN Géoplateforme (voiture, chemin le plus rapide, géométrie GeoJSON, distance km, durée minutes), cache partagé Supabase 30 jours par couple de coordonnées ; pas d'itinéraire inventé. Google Maps utilise le départ de référence, Waze démarre à la position actuelle.
- Calendrier de saison complet, y compris les rencontres non datées : ordre des journées dans chaque compétition ; résultats séparés des rencontres sans score. Les annonces et formulaires nécessitant une date continuent de demander une date réelle. Horaires ISO explicitement zonés convertis Europe/Paris ; resynchroniser les données existantes pour réimporter les heures.

### Limites
Pas de build Vite/Next ni de SQL exécuté ici : npm inaccessible (DNS), Cheerio et PGlite absents. Tests de logique/sources uniquement ; tests de navigateur, réponse IGN réelle, RLS en base et rendu des tuiles à valider. Le premier calcul d'un trajet nécessite les coordonnées des deux salles et un import détaillé ou une action admin. Pas de géocodage inventé ni de trafic en temps réel ; l'affichage du trajet ne modifie pas les lieux de rendez-vous d'un événement déjà enregistré. La prochaine phase v0.23.9 complètera les installations/organigramme/entraînements.

---

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
