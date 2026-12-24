## Règles permanentes du projet

- Régie sur la saison active, site sur la saison consultée. Isoler les données, synchronisations et calculs par saison, compétition et poule. Préserver les liens historiques et vérifier le passage à une nouvelle saison avec la même catégorie.
- Actualités rassemble Vie du club, Revue de presse et Parole de coach. Conserver les liens aux équipes et aux rencontres.
- Garder en attente le parcours d’inscription par année de naissance pour la fin de saison, les favoris et les confrontations historiques. Ne pas lancer les animations en direct en tribune.

# v1.0.21 — Actualités, dégradés et organigramme (base v1.0.20)

Régie associée v0.24.3 et migration `V0.24.3_VIE_DU_CLUB_ORGANIGRAMME.sql`. Déployer sur recette avant main.

- Accueil : actualités et paroles des coachs dans le même flux, 3 contenus récents triés, dédoublonnage par coach_ref. Pied de page 4 colonnes sur grand écran, retrait du lien Paroles de coachs ; archive toujours accessible par les liens existants.
- Dégradés : 8 directions, fonds natifs et libres, réglages compatibles avec les anciennes pages.
- Organigramme : catégories, titres et ordre configurables depuis la Régie, lignes distinctes, catégories vides masquées, niveaux de coachs conservés. Les portraits restent soumis aux autorisations existantes.
- Site : 68/68 tests, syntaxe vérifiée ; build Next non validé, migration non exécutée, pas de déploiement.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->


## v1.0.24 — Organigramme : fonctions dorées et liens équipes

Base v1.0.23. Les noms restent blancs sur les cartes foncées ; titres et fonctions affichés en or. Les équipes affectées et présentes dans le référentiel public sont des liens individuels vers `/equipes/[id]`, avec encodage de l'identifiant et focus visible. Composant partagé avec le Staff : liens bleus sur fond clair, sans changement des catégories, lignes, positions ou autorisations photo. Hauteur uniforme de 216 px dans l'organigramme pour accueillir les liens. Aucun SQL, dépendance ou variable supplémentaire. 76/76 tests réussis, dont contrôle de toutes les directives client/serveur dans `src`. Compilation Next non validée (dépendances absentes) ; vérifier sur Vercel Ready puis cliquer les liens des coachs multi-équipes. Commit proposé : `v1.0.24 - Organigramme titres or et liens équipes`.

## v1.0.36 — Entre ville et parquet (Preview)
Base v1.0.35. Accueil : composition du carrousel et chiffres clés, panneau champagne flottant et découpes asymétriques, liseré doré et transition vers la section suivante. Données, ordre CMS, logique des résultats et affichage mobile des rencontres préservés. Aucun SQL ni dépendance. Recette visuelle desktop/mobile requise.

## v1.0.37 — composition accueil complète
Base v1.0.36. Conteneurs publics explicites pour les sections natives de l’accueil, chevauchement même si la Régie fournit un fond personnalisé, carrousel compact, actualités en bleu nuit (fond personnalisé conservé), catégories et partenaires champagne, équipes fanions bleu nuit. Ordre natif par défaut : AH’Week-end puis actualités puis catégories ; ordre explicitement personnalisé inchangé. Aucun SQL, aucune dépendance. Recette visuelle nécessaire.

## v1.0.38 — Champagne et or, accueil complet (Preview)
Base v1.0.37. Fond AH’Week-end champagne plus soutenu avec filigranes conservés, titre sur onglet bleu nuit et or, jonctions obliques et surfaces harmonisées jusqu'au bas de l'accueil. Actualités (articles, presse et paroles), catégories, équipes fanions, partenaires, stages et appel à rejoindre le clan retravaillés. Les anciens aplats presque blancs deviennent le fond de la nouvelle composition sur l'accueil public seulement ; les fonds photo, dégradés, autres couleurs et données CMS restent en base. Aucun SQL, aucune dépendance, aucune modification des matchs. Recette visuelle desktop/mobile requise.

## v1.0.39 — Lisibilité des catégories (Preview)
Base v1.0.38. Correctif strict : descriptifs des quatre catégories en ivoire sur un fond local bleu nuit, avec contraste indépendant des anciennes couleurs CMS. Titres, logos, cartes, fonds de section, contenus et autres modules inchangés. Aucun SQL ni dépendance. Recette visuelle requise.

## v1.0.40 — Actualités harmonisées (Preview)
Base v1.0.39. Retrait du doublon de saison dans le hero ; saison des chiffres clés conservée. Cartes communes aux articles, paroles de coach et revue de presse sur accueil et index Actualités, même composition, texte contrasté et bouton en bas ; les pages détaillées et autres usages restent inchangés. Fond champagne de l'index, fonds personnalisés non neutres préservés. Aucun SQL ni dépendance. Recette visuelle requise.

## v1.0.41 — Partenaires institutionnels, sans hiérarchie commerciale (Preview)
Base v1.0.40. Bandeau distinct sur accueil et annuaire partenaires, alimenté exclusivement par les fiches publiques existantes (Ville d’Avignon, Département de Vaucluse, Région Sud, reconnus par leurs noms usuels). Collectivités dans cet ordre, logos de mêmes dimensions ; autres partenaires par ordre alphabétique, sans niveau ni priorité commerciale affichés. Aucun changement de données, de CRM, de SQL ou de dépendance. Pour une nouvelle collectivité hors de ces alias, prévoir un véritable champ de nature institutionnelle. Recette visuelle requise.

## v1.0.42 — Raccord accueil et visuels éditoriaux (Preview)
Base v1.0.41. AH’Week-end et actualités adjacents partagent le même fond bleu (fond des actualités configuré si présent), sans pointe extérieure ni double surface champagne. Champagne réservé au panneau flottant ; index Actualités gris bleuté. Vignettes éditoriales identiques sur accueil et index : photos de galerie distinctes de la couverture, première page de presse, pas de fond de substitution, image en erreur masquée. Les couvertures restent réservées à la page détaillée, aucun changement de données, aucun SQL. Recette visuelle requise.

## v1.0.43 — Découpes raccordées et mesure d’audience
Base v1.0.42. Découpes réelles des surfaces de l’accueil, fond gris bleuté catégories/partenaires, liseré doré derrière la carte Week-end, continuité Week-end/actualités. Mesure agrégée par page/jour/format écran via API interne ; pas de cookie ni identifiant visiteur, exclusion iframe/studio et robots usuels. Preview en service via RPC limitée ; production requiert AH_SITE_METRICS_TOKEN, jeton dédié à configurer avant promotion. Migration correspondante dans la Régie v0.25.8. Recette visuelle et mesure en navigateur nécessaires.

## v1.0.44 — Compatibilité mesure Preview protégée
Base v1.0.43. Le compteur utilise les credentials same-origin pour permettre au navigateur de transmettre la session Vercel déjà existante sur les déploiements protégés. Aucun cookie de mesure d’audience créé ni lu par le code ; le serveur n’enregistre aucune donnée de session. Détection Preview conservatrice ; production toujours conditionnée au jeton serveur dédié. Aucun changement graphique supplémentaire.

## v1.0.45 — Saison, agenda et avant-match

- Fiche équipe, évolution des scores attribuables depuis le début de la saison, filtre de poule, moyenne glissante sur cinq rencontres, écarts et records avec accès aux fiches. Le rang par journée est une estimation sportive de la poule, sans correction administrative.
- Classements domicile et extérieur indicatifs sur demande. Les pages de journées FFHandball sont lues en parallèle par groupes de trois et mises en cache. Vérifier les cumuls de toutes les équipes avant affichage. Un forfait FO ou une pénalité PE est compté comme zéro but uniquement si les bilans concordent. Les points et rangs officiels du général restent inchangés.
- Fiche match, mise en avant des trajets IGN déjà calculés, comparatif avant-match pour les paires identifiées, forme sur demande. Aucun itinéraire estimé sans données exploitables.
- Abonnement /agenda/{idEquipe}, ajout individuel avec le paramètre match. UID stable par rencontre. Date provisoire transparente selon le calendrier de la poule. Durée indicative de 90 minutes. Tester sur une URL stable accessible sans authentification avant diffusion aux familles.
- Aucun changement de base. Vérification ciblée par node --test tests/season-1045.test.mjs. Contrôler les autorisations de publication et les changements de saison à chaque évolution.

## v1.0.46 — Feuille de match FFHandball

La fiche conserve le lien fédéral indépendant. Le bouton PDF reste inactif avant la rencontre et sans score complet. Après le match, le serveur vérifie la signature du PDF sur le domaine officiel à chaque ouverture de la fiche. Une erreur ou une absence de réponse sous trois secondes laisse le bouton inactif. Aucun changement de base. Tests ciblés avec `node --test tests/match-sheet.test.mjs`.

## v1.0.47 — Onglet Stats

Accès depuis le bilan sportif ou avec ?onglet=stats sur la fiche équipe. Les moyennes, la forme récente et les records suivent la poule sélectionnée. Le graphique de rang reste indicatif. Aucun changement de base. Tests de navigation, scores et tendance dans tests/stats-1047.test.mjs.

## v1.0.49 · Bilan du week-end et cartes publiques

Accueil #horde, onglet Déplacements des équipes, carte dans /partenaires. La carte ne contient que les partenaires publiés associés à une implantation validée dans ah_public_partner_locations. Appliquer la migration 20261217161000_ah_public_map_v1.sql une fois. Les trajets connus utilisent le cache routier IGN, aller doublé par équipe. Un score complet sert d’indicateur de déplacement réalisé, hors forfait. Les données manquantes restent hors des sommes. Export PNG depuis #horde. Tests dans tests/horde.test.mjs.

## v1.0.50 — Bilan, cartes et partenaires

Correctif ciblé depuis v1.0.49. Bilan compact avec icônes et liens directs vers les fiches des rencontres. Cartes avec blasons et compteurs V/N/D par lieu, rencontres à domicile incluses. Distances routières uniquement lorsque les valeurs sont complètes, indication du nombre de trajets calculés sinon. Carte partenaires sous l’annuaire et filtre Restauration avec liens directs. Migration `20261217175000_public_halls.sql` : réutilisation des coordonnées fédérales par identifiant de salle lorsque la fiche est incomplète, sans extrapolation de distance. Les nouvelles salles non localisées doivent encore être renseignées dans la Régie ou enrichies par la synchronisation FFH.

Complément : migration `20261217180731_public_hall_backfill.sql` appliquée à la base. 54 fiches de rencontre sans lieu ni GPS complétées d'après l’identifiant fédéral, sans remplacer de coordonnées existantes ou de lieu exceptionnel. Contrôle N3M : 11 résultats localisés dans 7 salles. Le kilométrage complet reste conditionné à l’enrichissement des trajets IGN.

## v1.0.51 — Entente Avenir 84

Mention discrète des installations de convention (fiche et aperçu), visibilité centralisée par club dans le Studio Web. La migration `site_convention_club_visibility` conserve les données sportives et masque les installations, entraînements et membres de convention concernés. Les photos seront complétées ultérieurement.

## v1.1.5 — Annuaire équipes & activités, partenaires
Correction du contraste des dates sur l'accueil, annuaire des équipes sur fond bleu nuit, titres Seniors et Autres activités uniformisés. U9 / Babyhand dans Louveteaux, U11 / U13 dans Éclaireurs, U15 / U17 / U18 dans Chasseurs. Beach et spécifique gardiens hors AH’KADÉMIE. Les liens publics Babyhand du staff mènent à Louveteaux ; aucun titre n'est changé. Carte partenaires en 2 × 2 dans la mosaïque, filtres et niveaux par catégorie depuis la Régie. Migration Régie v0.25.19 requise ; l'ancien schéma de lecture demeure compatible. Les collectivités restent sans niveau commercial.

## v1.1.6 — Encadrement personnalisé
Respect des positions absolues renvoyées par la Régie v0.25.20, y compris si un adjoint précède le coach principal. L'ancien ordre stable par rôle reste un repli pour une source dépourvue de rangs. Le snapshot public conserve son ordre reçu en cas d'indisponibilité du RPC dédié. Aucun changement de rôle, photo, contact ou de composition des autres pages. Migration Régie requise pour la personnalisation.

## v1.1.7 — Annuaire et carte partenaires

Bandeaux or vers ivoire, cadres bleu nuit, fonds de sous-groupes ivoire et cartouches bleus contrastés ; Le handball autrement. Aperçu cartographique passif à gauche de huit logos, carte interactive sur son onglet ; accès direct au filtre Restauration. Aucun changement de données, de Régie ou de migration.

## v1.1.8 — Petite faim autour des matchs

Sur chaque fiche rencontre, raccourci discret avec mascotte illustrée vers la carte des partenaires filtrée sur Restauration. Aucun changement de données, de Régie ou de migration.

## v1.1.9 — Fiches équipe et rencontre

Résumé équipe : colonne informations élargie, itinéraire sans coupure, résultat à gauche, adversaire et score centrés. Lieu harmonisé à l’affichage uniquement. Fiche rencontre : fond gris bleuté/ivoire, pastille restauration avec loup agrandi, sur la ligne agenda et en léger recouvrement du lieu ; adaptation sur mobile. Aucun changement de données, dépendance, migration ou Régie.

## v1.1.10 — Fiches équipe et match, fond bleu nuit

Les encarts de synthèse d'équipe passent à deux colonnes de largeur égale, avec davantage d'espace pour le nom adverse et un score plus grand. Fond général bleu nuit de l'accueil sur les deux fiches, contrastes adaptés ; panneaux intérieurs et pastille restauration validés en v1.1.9 conservés. Aucun changement de données, de Régie ou de dépendance.

## v1.1.11 — Cartes matches et résultats des équipes

Les onglets Prochains matchs et Résultats réutilisent exactement le modèle 50/50 de la vue d’ensemble : informations et actions à gauche, adversaire et score centrés à droite, lieu harmonisé, issue du match à gauche. Les rencontres au côté non identifié restent affichées avec les deux clubs et leur score fédéral ; les listes générales, liens retour, données et fiche match restent inchangés.

## v1.1.12 — Fiche rencontre : contraste et forme récente

Panneaux lieu et arbitrage, boutons externes et comparatif avant-match en bleu nuit, textes et liens contrastés. Forme récente intégrée à la dernière ligne du comparatif, pastilles V/N/D du plus ancien au plus récent, chargement automatique via la source fédérale validée existante ; état indisponible explicite. Pastille restauration, agenda, cartes, liens et données inchangés. Aucun SQL ni dépendance.


# v1.1.13 — Nos labels FFHandball

Gestion du catalogue fédéral de dix labels dans Studio Web → Vie sportive → Labels ; huit distinctions publiées selon l’attestation officielle, deux masquées. Logo officiel, accroche, texte détaillé, ordre, statut de publication et attestation configurables. Aucune période ou année affichée dans les interfaces ; le PDF officiel reste intact. Page /labels avec composition asymétrique bleu nuit/ivoire, menu Le club et rappel accueil. Migration Régie `V0.25.23_LABELS.sql` ; droits CMS existants conservés, lecture publique limitée aux labels publiés. Logos issus de la page fédérale officielle.


## v1.1.14 — Un club engagé
Quatre piliers éditoriaux alimentés par le CMS, chiffres clés librement renseignés, actualités publiées associées, visuels autorisés et présentation responsive ivoire/bleu nuit. Le PDF des labels n'est plus un fichier statique : accès conditionné à la publication explicite depuis la Régie, sans cache. Migration Régie v0.25.24 requise. 


## v1.1.15 — Accueil : contraste des catégories

Correctif strict de la section « Trouve ton handball » : cadres de groupe ivoire, titres de groupe bleu nuit, cartes bleu nuit, titres or et descriptions ivoire sans double fond. Logos, disposition, données CMS et autres pages inchangés. Aucun SQL ni dépendance.

## v1.2.0 — AH’Stages (recette)
Calendrier de tous types de stages par saison, compatibilité des URL historiques, type de stage et lien externe Billetweb via RPC public minimaliste `ah_stage_public_details` (Régie v0.26.0). Le snapshot historique demeure fonctionnel sans migration. Aucun accès aux données d’inscription ou droits privés. Ne pas promouvoir sans recette du site et de la Régie.

## v1.2.1 — AH’Stages : communication
Carrousel sur option, lien WhatsApp, téléchargement agenda ICS et liste d’attente avec consentement. Données publiques limitées aux stages publiés. Migration Régie v0.26.1 requise.


## v1.2.5 — Finitions publiques (Preview)
Base v1.2.4. Curseur des actions, cadre externe du carrousel partenaires retiré, page Un club engagé harmonisée, icônes et survol de Rejoindre corrigés. Filtres de catégories partenaires côté navigateur ; liens historiques, carte et filtre secteur conservés. Actualités déjà filtrées côté navigateur, catégorie reflétée dans l’URL. Aucun changement de données, de SQL, de Régie ou de dépendance. Recette visuelle desktop/mobile requise.
