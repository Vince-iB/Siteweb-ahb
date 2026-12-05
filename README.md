# Version actuelle v0.23.9 / site v1.0.10 — 5 décembre 2026

Base : Régie v0.23.8-hotfix.1, site v1.0.9. Sauvegarder la base. Exécuter `supabase/V0.23.9_CLUB_LIFE.sql` après les migrations 0.23.8 et hotfix.1. Déployer le site v1.0.10, puis la Régie v0.23.9 sur dev. Aucun changement de variables Vercel, aucune dépendance nouvelle et aucune modification o2switch.

## Installations, conventions et planning
- Studio Web → Gymnases : référentiel partagé (club, convention, adversaire). Les salles adverses sont importées des fiches FFH avec nom/adresse/ville/GPS disponible, restent privées et ne sont pas proposées comme départ. Le rapprochement utilise nom/adresse/ville normalisés, ne réécrit pas les fiches locales. Un doublon de nom ou une variante de ville peut demander une intervention. Les trois gymnases d’Avignon sont recherchés par leur nom ; création d'un brouillon si absent. Mazan, Cavaillon, Carpentras et Sorgues : brouillon de salle à confirmer si aucun gymnase local de cette ville n'existe. Compléter le nom, l'adresse, le GPS et les photos ; aucun GPS inventé. André Gimard : adresse connue dans la fiche fédérale J9, utilisée seulement en cas de création.
- Studio Web → Conventions : associer les clubs, les équipes et les installations, puis publier la fiche. Studio Web → Organigramme : sections bureau, CA, staff, entraîneurs ; photos et noms publics selon la publication et autorisations. Labels / Beach’Hand / loisirs : pages et contenus administrables.
- Studio Web → Entraînements : planning hebdomadaire/liste, filtres équipe/gymnase/coach/jour/saison et correspondances à compléter ; alertes de chevauchement non bloquantes. Éditer chaque séance, associer plusieurs équipes et plusieurs coachs, modifier jour/horaires/gymnase ; les activités transversales peuvent exister sans équipe. Les exceptions ponctuelles restent séparées. Import ultérieur par copier-coller de 5 colonnes Excel/texte extrait d'un PDF (pas un lecteur PDF automatique universel), avec aperçu et correspondances manuelles. Les coaches sont associables dans la fiche.
- Site : /installations, /entrainements, /organigramme, /conventions, /labels, /beach-hand et /loisirs ; séances communes réutilisées sur les fiches équipes/gymnases/conventions. Ne publier que les installations locales et les références validées. Les coachs sont affichés publiquement seulement s'ils disposent d'une fiche organigramme publiée. Les brouillons et repères internes ne sont pas affichés.
- AH’Mobilité : installations publiques proposées comme lieux de départ des minibus et des offres de covoiturage, saisie libre conservée. L'itinéraire public reste celui de la rencontre ; un changement de rendez-vous d'une offre familiale ne recalculera pas son trajet individuel. Le moteur v0.23.8 est réutilisé. Le GPS du référentiel peut compléter une destination FFH sans GPS lorsque le nom/adresse/ville correspondent.

## Préchargement du PDF 2026-2027
35 créneaux physiques (cellules fusionnées préservées, source page 1), dont 21 à André Gimard, 7 à Jean Brunet, 3 à Gérard Philippe, 1 à Mazan, 1 à Cavaillon, 1 à Carpentras, 1 Beach au lieu non indiqué. La migration les insère en brouillons, sans écraser les fiches déjà présentes. Rapprochement d'alias d'équipes actifs et de coaches par nom normalisé / prénom unique / initiale lorsqu'elle est explicite. Aucun coach ni équipe fictif créé. Les références manquantes/ambiguës sont signalées ; les notes internes du PDF ne sont pas publiques. Le bouton « Publier les créneaux prêts » permet la publication groupée volontaire après validation des gymnases et des équipes. Le fichier `src/lib/seasonPlanning2026.json` conserve la transcription source. Les créneaux sont modifiables dans la Régie (pas besoin de retoucher le SQL).

À confirmer : U15 et U18 groupes 1/2, U13 masculin vs équipes U13 mixtes, U15/U17 féminines et U17 France, salle du Beach, noms/adresses des installations des conventions, lecture de « Joris Bertrand » en U11, cellule du vendredi U18 commune (19h–20h30, Jean Brunet). Les correspondances live dépendent des référentiels effectivement présents dans Supabase. L'installation n'effectue aucune publication automatique.

## FFHandball : garde-fou équipes numérotées
Le filtre de sources est limité aux équipes numérotées dont l'identifiant fédéral externe est confirmé, et ne filtre pas si l'identification est ambiguë. La correction est prospective : pas de suppression ni de réattribution des matchs déjà importés. Vérifier U11/U13 sur les véritables sources, comparer la FFH et traiter séparément les données déjà présentes si nécessaire.

## Validation locale
34 tests ciblés Régie réussis ; suite globale 152 réussis et 22 échecs de chargement (Cheerio/PGlite absents). Site 23/23 tests réussis. Analyse syntaxique TypeScript de 209 fichiers JS/JSX/TS/TSX sans erreur syntaxique. Builds Vite et Next impossibles localement (exécutables/dépendances absents) ; migration SQL et accès Supabase réels non exécutés. Vérifier le build Vercel, les RLS/RPC et les pages sur mobile/PC avant production. Pas de test E2E navigateur.

---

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
