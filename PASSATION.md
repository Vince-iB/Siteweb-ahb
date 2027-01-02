# PASSATION — Site public Avignon Handball

Carnet de liaison entre Claude et ChatGPT. **À lire avant toute intervention, à mettre à jour après.**
Dernière mise à jour : 29 décembre 2026, par ChatGPT.

> **Ce dépôt est public.** Ne jamais écrire ici de secret, de donnée personnelle ni de détail de sécurité. Ces sujets vont dans le `PASSATION.md` de la Régie, dont le dépôt est privé.

## État actuel

| | Version | Branche | Commit |
|---|---|---|---|
| Production | v1.29.0 — page du comité refaite d’après ses affiches, encadrés de La Tanière regroupés par événement, photos du week-end, site stable quand la base est lente, carrousel en relief, médiathèque des équipes, ouverture sur avignonhandball.fr, affichage des galeries réglable, anneau du comité Vaucluse cliquable et réglable, coachs des ententes à part dans l’organigramme, page du comité Vaucluse, bas de la fiche d’un stage plus premium, position gardée au rafraîchissement, documents du président exploités, fiche d’un stage en version ludique, crédits photos, dates à venir des stages, lien vers le site des clubs des conventions, score de l’équipe qui reçoit en premier partout, galeries libres et reliées aux articles, galeries photos des équipes, statistiques de parcours et liens suivis, visiteurs différents, La Tanière : frise réduite et présidents, Aspect premium allégé, bande de pages en bas, menu v1.11.2 inclus | `main` | dernier commit de `main` |

- Application Next.js, déployée par le projet Vercel `siteweb-ahb`.
- Les contenus sont administrés dans la Régie. Éviter toute double saisie.
- Les aperçus utilisent les mêmes données que la production : aucun essai d'écriture non maîtrisé.

## Règles de travail

**Avant de commencer**
1. Lire ce fichier, puis vérifier les branches sur GitHub et les déploiements sur Vercel. S'ils contredisent ce fichier, ils font foi : le corriger.
2. Vérifier « Travaux en cours ». Ne pas prendre un sujet ou une branche déjà réservés.
3. Créer une branche depuis la dernière version utile : `claude/<sujet>` ou `chatgpt/<sujet>`. Y inscrire le sujet dans « Travaux en cours » et l'envoyer sur GitHub.

**Pendant**
- Se limiter à la demande et préserver l'existant, y compris l'identité graphique validée.
- Vérifier l'impact sur la Régie **et** sur le site public.
- Une seule migration SQL en cours à la fois, tous dépôts confondus. Le fichier SQL est versionné dans GitHub.
- Ni secret, ni clé, ni donnée personnelle dans le code, les commits ou ce fichier.

**Accord explicite du responsable obligatoire pour**
- toute mise en production (fusion ou envoi sur `main`) ;
- toute migration, suppression de données ou modification des droits ;
- toute modification des variables d'environnement ou création de base.

**Avant de passer le relais**
1. Lancer les tests et la compilation, noter le résultat réel.
2. Mettre à jour ce fichier et ajouter une ligne au journal.
3. Tout envoyer sur GitHub : un travail non envoyé est invisible pour l'autre assistant.

La réservation d'un sujet n'est visible que sur sa branche tant qu'elle n'est pas fusionnée : regarder aussi les branches récentes `claude/*` et `chatgpt/*`.

## Travaux en cours

| Sujet | Assistant | Branche | État |
|---|---|---|---|
| La Tanière : encadrés d’un même événement en sous-branches | Claude | `claude/taniere-groupes` (Régie **et** site) | En production (v1.28.1), à la demande de Vince le 02/01 (petite modification). Texte de l’encadré bleu d’un récit : `recits[].card`, vide = l’année. Aucun SQL : `content.groupes` dans `ah_taniere_settings`, encadré vers `recit:clé` ou `encadre:id`, même année, un seul niveau. Règles dans `branches()` (`src/lib/taniere.js`) ; un lien devenu faux laisse l’encadré à part. |
| Photos du week-end `/photos-du-week-end` et lien en bas de page | Claude | `claude/photos-weekend` (Régie **et** site) | En production (v1.28.0), avec l’accord de Vince le 02/01. Ouvert du samedi 0 h au lundi 12 h, heure de Paris, dans `src/lib/weekendPhotos.js` et dans la base. Hors production, la page est toujours ouverte et rien n’est envoyé. SQL `V0.62.0_PHOTOS_WEEKEND.sql` (dépôt de la Régie) appliqué le 02/01. |
| Carrousel en relief : une à trois images devant le fond | Claude | `claude/carrousel-relief` (Régie **et** site) | v1.27.0 en production, avec l’accord de Vince le 01/01. SQL appliqué le 01/01. `bannerLayers()` (`src/lib/bannerDepth.js`) lit `relief` de la bannière, mêmes règles que `bannerRelief.js` dans la Régie. Positions en % d’un cadre 1920 × 665 (`.ah-hero-scene`) : ne pas changer ces proportions d’un seul côté. SQL `V0.59.0_CARROUSEL_RELIEF.sql` (dépôt de la Régie) avant la publication. `claude/carrousel-relief-essai` contient une bannière d’exemple : **ne pas la fusionner**. |
| Médiathèque des équipes `/mediatheque` : code d’accès, sélection filtrable, petite icône sur les matchs, signalement d’une vidéo | Claude | `claude/videos-matchs` (Régie **et** site) | v1.26.0 en production, avec l’accord de Vince le 01/01. Même fonctionnement que media.avignonhandball.fr, dont l’adresse mène maintenant à `/mediatheque`. SQL `V0.58.0_MEDIATHEQUE_VIDEOS.sql` (dépôt de la Régie) appliquée le 01/01. `ah_site_videos_public` ne donne que des nombres et les textes d’accueil ; l’adresse d’un contenu ne sort que par `api/mediatheque/[id]`, après contrôle du code. Un lien signalé (`api/mediatheque/signaler`) attend dans la Régie. Demande de Vince : rien n’est visible sans code. `claude/videos-essai` simule les données : **ne pas la fusionner**. |
| Page du comité Vaucluse (`/comite-vaucluse`) : logo entouré d’un anneau de photos (sans chevauchement), arbre des générations, formulaire | Claude | `claude/comite-vaucluse` (Régie **et** site) | v1.29.0 en production, avec l’accord de Vince le 02/01 (textes repris des affiches du comité, deux responsables en haut, champ `comiteFilles`, formulaire replié ; Régie v0.62.2 publiée avant). v1.20.0 en production, avec l’accord de Vince le 31/12. Aucun SQL de structure : `comite`, `selection`, `selectionFaits`, `selectionPhotos` (`ring` : dans l’anneau ou non ; sans génération : anneau seulement) et `selectionAnneau` (`count`, `speed`) dans `ah_taniere_settings.content`, jamais de nom dans ce dépôt. |
| Fiche d’un stage en version ludique : `stage-fun.css`, `StageScenes` (décors dessinés), `StageWolves`, `src/lib/stageFun.js` | Claude | `claude/stage-fun` | v1.18.0 en production, avec l’accord de Vince le 30/12. v1.19.1 (bas de page plus premium, `StageIcons`) en production, avec son accord le 30/12. Aucun SQL. `stageFun()` lit les textes libres de la Régie (lignes « Semaine 1 : … », « Arrivée … , départ … », puces du programme, « 90 € la semaine », « Renseignements : … ») ; une ligne non reconnue s’affiche telle quelle. |
| Coachs des ententes à part dans l’organigramme | Claude | `claude/coachs-ententes` (Régie **et** site) | En production (v1.21.0), avec l’accord de Vince le 31/12. Lit la section `ententes` de `ah244_public_org_people` (`V0.54.0_COACHS_ENTENTES.sql`, dépôt de la Régie). `claude/coachs-ententes-essai` simule les données : **ne pas la fusionner**. |
| Galeries photos : diaporama sur la page de l’équipe, page `/galerie` (mur en mouvement, albums), carrousel sur l’accueil ; transitions dans `src/lib/photoTransitions.js` | Claude | `claude/galeries` (Régie **et** site) | En production (v1.16.0), avec l’accord de Vince le 30/12. Données : `ah_site_team_profiles.gallery`, déjà existante, aucun SQL de structure. Règles dans `src/lib/teamAlbums.js`. `claude/galeries-essai` ajoute des photos d’exemple : **ne pas la fusionner**. `/galerie` est ajoutée aux pages comptées. |
| Statistiques : parcours, confort de lecture, liens suivis | Claude | `claude/stats-avancees` (Régie **et** site) | En production (site v1.15.0, Régie v0.50.0), avec l’accord de Vince le 30/12. SQL `V0.50.0_PARCOURS_ET_DIAGNOSTIC.sql` (dépôt de la Régie) appliquée le 30/12. |
| Statistiques : visiteurs différents | Claude | `claude/visiteurs` (Régie **et** site) | En production (site v1.14.0, Régie v0.49.0), avec l’accord de Vince le 30/12. SQL `V0.49.0_VISITEURS.sql` (dépôt de la Régie) appliquée le 30/12. |
| La Tanière : frise réduite et présidents du club | Claude | `claude/taniere-presidents` (Régie **et** site) | En production (site v1.13.0, Régie v0.47.0), avec l’accord de Vince le 29/12. Aucun SQL de structure : `content.presidents` dans `ah_taniere_settings` (`key`, `name`, `role`, `from`, `to`, `photo`, `check`). |
| Navigation en cinq menus, méga-menu Clan, Meute et CTA | ChatGPT | `chatgpt/navigation-clan` | v1.11.2 : validation visuelle de la v1.11.1 par Vince, corrections demandées et publication autorisée. 225/225 tests GitHub réussis ; compilation Preview Vercel READY (`75de7cc`). Fiche Spécifique Gardien vérifiée sur le site public. Branches Claude préservées. |
| Aspect premium, bandeaux bas, sous-liens et bande de bas de page | Claude | `premium-pages` | En production (v1.12.0), avec l’accord de Vince le 29/12. `ClearBand` (bande claire), `PageTrail` et `pageTrail.js` (bande suivant l’ordre de `siteMenu.js`), `projectPillars.ts` (six blocs du projet technique, ajoutés à ceux de la Régie ; un bloc de même titre dans la Régie remplace le nôtre), `HomeHorde`, `ClubStats`, `BeachIntro`. Les champs `historyImage` et `historyCaption` ne s’affichent plus sur Projet club, à la demande de Vince ; encore présents dans le modèle, à retirer du studio. Aucun SQL |
| Audit éditorial du 29/12 | Claude | `claude/audit-francis` | v1.10.1, à la demande de Vince. Catégorie affichée : `publicCategory()` (`src/lib/academyStage.js`), jamais le groupe de la Régie. Matchs passés sans résultat : `unsettledMatches()`. Aucun SQL de structure ; textes modifiés en base |
| Bilan des partenaires : articles liés, logos vus sur la carte et la carte restauration | Claude | `claude/bilan-partenaire` (site **et** Régie) | En production (v1.10.0), demandé en ligne par Vince le 29/12. SQL `V0.46.0_BILAN_PARTENAIRE.sql` (dépôt de la Régie) appliquée avant la publication |
| Bande des partenaires sur les pages d’équipes et de matchs | Claude | `claude/bande-sponsors` (site **et** Régie) | En production (v1.9.0), avec l’accord de Vince le 29/12. SQL `V0.45.0_SPONSORS_BANDE.sql` (dépôt de la Régie) appliquée le 29/12 |
| Fiche partenaire : réseaux sociaux | Claude | `claude/sponsors-reseaux` | Demandé en production par Vince le 29/12 (v1.8.0). SQL `V0.42.0_SPONSORS_RESEAUX.sql`, dépôt de la Régie |
| La Tanière : empreintes, récits, énigmes, jeu, mur des anciens, nouveaux menus | Claude | `claude/taniere-histoire` (site) et `claude/taniere-anciens` (Régie) | En production (v1.7.0), avec l’accord de Vince le 29/12. SQL `V0.41.0_TANIERE_ANCIENS.sql` (dépôt de la Régie) appliquée le 29/12 avec son accord |
| Statistiques : visites, logos de partenaires, clics, formulaires | Claude | `claude/statistiques` (site) et `claude/tableau-de-bord` (Régie) | En production (v1.6.0), avec l’accord de Vince le 28/12. SQL `V0.39.0_STATISTIQUES.sql` (dépôt de la Régie) appliquée le 28/12 |
| La Tanière : plusieurs photos par encadré, vignette au choix | Claude | `claude/taniere-evenements` (Régie **et** site) | En production (v1.5.0), avec l’accord de Vince le 28/12. SQL `V0.32.0` appliqué, Régie v0.32.0 publiée |
| Photos du public : dépôt confié à la Régie, images validées servies par le serveur d’images du club | Claude | `claude/photos-publiques` | En production (v1.4.5). Reste à confirmer un vrai dépôt. |

## Migrations SQL

- La base est commune avec la Régie. La plupart des migrations sont dans le dépôt de la Régie, cinq sont ici dans `supabase/migrations/`.
- **Ne pas lancer `supabase db push`** : les numéros de fichiers ne correspondent pas tous à l'historique Supabase.
- En attente : aucune connue.

## Tests (27 décembre 2026)

- v1.4.4 : 186 tests, 186 réussis ; accueil identique au pixel près à la version précédente (essai local).
- v1.4.3 : 186 tests, 186 réussis.
- v1.4.2 : 182 tests, 182 réussis.
- v1.4.0 : 179 tests, 179 réussis.
- v1.3.0 : 175 tests, 175 réussis.
- v1.2.6 : 169 tests, 169 réussis.
- `.github/workflows/tests.yml` les lance à chaque envoi de code, sur toutes les branches, sauf si seuls des `.md` ou `archives/` changent. Résultat dans l'onglet Actions de GitHub. La compilation est contrôlée par Vercel.
- Un échec n'empêche pas Vercel de déployer : **attendre le vert avant de fusionner dans `main`**.
- Déploiements Vercel v1.2.4 et v1.2.5 : prêts.
- Pas de recette dans le navigateur lors de ce contrôle.

## Anomalies connues

Aucune connue côté tests.

## Lecture des données (v1.2.6)

- Les fonctions Vercel tournent à Paris (`vercel.json`), près de la base.
- Les lectures publiques sont gardées 5 min (v1.27.3, 60 s avant), partagées entre visiteurs (`src/lib/publicCache.ts`). Une valeur de plus de 10 min est relue avant affichage. Une erreur n'est jamais gardée.
- Base lente ou arrêtée (v1.27.2, `src/lib/steadyRead.js`) : une seule lecture à la fois par sujet, pause de 10 s après un échec, et la dernière valeur connue (24 h au plus) s'affiche. Ajouté après la saturation du 01/01/2027 : les fonctions publiques dépassaient les 3 s permises, rien n'était gardé et chaque visite relançait tout. **Une fonction lue par le site doit rester bien en dessous de 3 s, même sous charge.**
- Après un enregistrement, la Régie (v0.27.1 et suivantes) appelle `api/rafraichir` : les lectures gardées sont oubliées et le changement apparaît en quelques secondes. Si cet appel échoue, ou pour les imports automatiques FFHandball, le délai reste de 10 min au plus. Stages (sauf leur annonce sur l'accueil), contact, trajets et attestation des labels restent lus en direct.

## Images réduites (v1.4.2)

- `src/lib/vignettes.js` remplace, à la lecture de la base, les adresses des logos et photos déposés dans la Régie par `/vignettes/…`. La route `src/app/vignettes` en sert une copie WebP réduite, gardée 30 jours par Vercel. Les originaux ne changent pas ; si la copie échoue, l'original s'affiche.
- Accueil : photo principale chargée en priorité, version téléphone dédiée ; annonces de stages gardées 5 min (`getHomeStages`), pages de stage en direct.

## Statistiques (v1.6.0)

- `src/lib/stats.ts` : file d'attente et compteurs, `src/lib/statsModel.js` : règles, `StatsTracker` : arrivées et clics, `api/stats` : envoi à la base (`ah_stats_record`). Totaux par jour, sans cookie ni identifiant.
- Parcours et confort (v1.15.0) : `ExperienceTracker.tsx` envoie en quittant la page des tranches seulement (temps, part descendue, lenteur, clics sans effet, erreur, lien cassé) et l'enchaînement « page précédente, page suivante ». `src/lib/pagePath.ts` donne le nom compté d'une page. Liens suivis : `?via=code`, le code doit exister dans la Régie. Durée d'affichage des logos : `sendExposure` dans `stats.ts`, 120 secondes au plus par page.
- Ne pas compter un appareil : `/confidentialite?compter=non` (`compter=oui` pour revenir). Un navigateur piloté (`navigator.webdriver`) n'est jamais compté : pour tester les compteurs, lancer Chrome avec `--disable-blink-features=AutomationControlled` et `--user-agent=…`.
- Visiteurs différents (v1.14.0) : l'appareil garde ses dates de première et dernière visite (`ah-visite`, 13 mois au plus) et n'envoie que le nombre de jours écoulés, à l'arrivée, une fois par jour. La base en déduit les visiteurs différents sur n'importe quelle période.
- Un logo compte quand il reste visible une seconde, une fois par page. `PartnerLogo` le fait seul ; ailleurs, poser `data-stat-partner` (et `data-stat-map` sur une carte) pour compter les clics.
- Nouveau formulaire : `useFormStats`, et son nom à ajouter dans la fonction SQL. Nouvelle page fixe : l'ajouter à la liste de `ah_site_record_page_view`, sinon elle n'est pas comptée.

## Bande des partenaires (v1.9.0)

- `SponsorBand` (serveur), règle dans `src/lib/partnerBand.js` : six logos, partenaires liés à l'équipe d'abord, puis tirage au hasard. Même règle que `smartPartnerIds` dans la Régie, avec le hasard en plus.
- `ah_site_partner_rotation` donne la part de chacun : fréquence réglée dans la Régie, relevée pour les moins vus des 30 derniers jours. Si elle ne répond pas, toutes les chances sont égales.

## Articles et carte des partenaires (v1.10.0)

- Un article dont `partner_refs` contient un partenaire affiche son logo (`ArticlePartners`), et la fiche du partenaire affiche l'article en vignette.
- Tout logo de la carte passe par `PartnerSpot`, sinon il n'est pas compté. `data-stat-map` vaut `''` (carte) ou `restauration` (carte filtrée). Les logos de la carte ne comptaient que les clics avant cette version.

## Adresses lisibles (équipes v1.8.2, matchs, partenaires et activités v1.8.4)

- `/equipes/n3f` : adresse tirée du nom court de l'équipe (`src/lib/teamLinks.js`), sans SQL. Dans le code, toujours passer par `teamHref`, `partnerHref`, `activityHref`, et `matchHref(m.slug||m.id)`.
- Match : `/matchs/n3m-martigues-33af77`. Seuls les six derniers caractères désignent la rencontre : un report ou un nom corrigé ne casse pas le lien.
- Partenaire : tirée du nom. Activité : champ `slug` de la Régie.
- L'ancien lien avec l'identifiant mène à l'adresse courte et ne périme jamais. Si une équipe change de nom court dans la Régie, son adresse courte change et la précédente ne répond plus.
- Statistiques : la vue reste enregistrée sous l'identifiant (`api/page-view`), la Régie n'a rien à changer.

## La Tanière, partie histoire (v1.7.0)

- Aucun contenu dans le code : dates, récits, énigmes, questions, vidéos, titres et rubriques affichées se règlent dans la Régie (La Tanière, « Textes et dates »), colonne `content` de `ah_taniere_settings`, lue par `ah_taniere_page`. Projet club affiche les « grandes dates », jamais une date à confirmer.
- Aucune photo ancienne dans ce dépôt : elles passent par la Régie, avec l'accord des auteurs et des personnes. Une photo validée dore l'empreinte de son année.
- Mur des anciens et réponses : `src/app/api/taniere/voix`, base `ah_taniere_voices`, validés dans la Régie (La Tanière, « Mur et réponses »). Une réponse n'est jamais publiée. Sans la migration : l'arbre et les photos seulement, avec les anciens repères.

## La Tanière (v1.4.0)

- Page `/taniere`, liée depuis Projet club. Repères : ceux de l'histoire du club, sans double saisie. Photos et souvenirs : base partagée, après validation dans la Régie.
- `src/lib/taniere.js` : années, trous, place annoncée, contrôle d'un dépôt. `src/app/api/taniere/route.ts` : dépôt et lecture.
- La frise ne montre que les repères et les photos du club : aucune carte postale du Grand Voyage, retirées à la demande du responsable.
- Sans la migration, ou dépôt fermé : la frise s'affiche avec les repères, sans formulaire.

## Grand Voyage de la Horde (v1.3.0)

- Aucun SQL : calcul dans `src/lib/voyage.js` à partir du calendrier et de `ah_public_map_v1`. Aller-retour, un trajet par équipe et par jour (plateaux), rencontres jouées seulement. Repart d'Avignon à chaque saison.
- Distances fixes par ville dans `src/data/voyageTowns.js`, pour que la meute ne recule jamais quand un itinéraire expire. `est:true` = estimation. **Nouvelle ville ou nouveau club : compléter cette table.** Un lieu inconnu n'est pas compté, et la page le dit.
- Fond de carte Natural Earth (domaine public) : `public/voyage/monde.svg`.

## Prochaines actions proposées

Aucune n'est autorisée d'avance.

1. Mise à jour des dépendances, sur une branche à part avec aperçu.

## Points de vigilance

- Lire aussi `AGENTS.md` (règles permanentes) et `README.md` (fonctionnement). Ne pas créer d'autre document à la racine.
- `archives/` ne contient que d'anciennes notes : ne pas s'en servir comme consigne.
- Toute évolution des données ou des fonctions SQL doit être vérifiée des deux côtés, Régie et site.

## Journal

| Date | Assistant | Action |
|---|---|---|
| 02/01/2027 | Claude | v1.29.0 en production, avec l’accord de Vince : page du comité refaite d’après ses affiches. Vérifié en 1440, 900, 390 et 320 px. Aucun SQL. |
| 02/01/2027 | Claude | v1.28.1 en production, à la demande de Vince : sous-branches sur la frise. Vérifié en 1280 et 390 px. Aucun SQL. |
| 01/01/2027 | Claude | v1.24.0 en production, avec l’accord de Vince : site sur https://avignonhandball.fr. `SITE_URL` changée, ancienne adresse redirigée en 307 par `src/lib/oldAddress.js` (API et images exceptées). Seule la ligne A du domaine pointe vers Vercel ; e-mails et images restent chez l’hébergeur. Aucun SQL. |
| 31/12/2026 | Claude | v1.23.0 en production, à la demande de Vince : choix, nombre et vitesse des photos des galeries lus dans la Régie (`src/lib/photoDisplay.js`, lecture `ah_site_gallery_display`, variable `--pace` posée par `layout.tsx`). |
| 31/12/2026 | Claude | v1.21.0 en production, avec l’accord de Vince : « Coachs des ententes » sous « Coachs », avec le logo et le nom de leur club. Groupe automatique, ni catégorie ni saisie à part. Vérifié en 1440 et 390 px. |
| 30/12/2026 | Claude | v1.19.1 en production, avec l’accord de Vince : page qui se plaçait tout en bas au rafraîchissement (`overflow-anchor` dans `loading.css`), fond bleu foncé, blocs réduits et icônes en médaillons sur la fiche d’un stage. Aucun SQL. |
| 30/12/2026 | Claude | v1.19.0 en production, avec l’accord de Vince : informations tirées des documents du président. Cinq actions ajoutées et deux complétées dans `ah_site_engagements`, dates de 2017, 2018 et 2020 dans `ah_taniere_settings` ; icônes dans `un-club-engage/page.tsx`. `claude/documents-essai` ne servait qu’à l’essai : ne pas la fusionner. Aucun SQL de structure. |
| 30/12/2026 | Claude | v1.18.0 en production, avec l’accord de Vince : fiche d’un stage refaite. Essayée en 1440, 1024 et 390 px (fermé, ouvert, dates à venir, terminé). Aucun SQL. |
| 30/12/2026 | Claude | v1.17.5 en production, à la demande de Vince (petite modification) : bloc ivoire « Crédits photos » sous les mentions légales (`PhotoCredits.tsx`), lien dans le bas de page vers `/mentions-legales#credits-photos`. Saisie dans la Régie (v0.52.2), rangée dans `layout.nativeContent.photoCredits` de la page `mentions-legales`. 249 tests, compilation réussie, vérifié en 1440 et 390 px sur une base fictive. Aucun SQL. |
| 30/12/2026 | Claude | v1.17.4 en production, à la demande de Vince : bande `.ah-trail` en noir uni, page en cours en doré, traits verticaux en fondu à la place du pavé bleu. Styles seuls. Tests et compilation réussis, vérifié en 1440, 820 et 390 px. Aucun SQL. |
| 30/12/2026 | Claude | v1.17.3 en production, à la demande de Vince : saisir « Dates à venir » dans le champ Horaires d’un stage (Régie) masque ses dates partout sur le site (`datesPending` dans `src/lib/stageModel.js`). Les dates de la fiche ne servent alors qu’au classement. Aucun SQL de structure. |
| 30/12/2026 | Claude | Affiche du stage Hand & Fun des vacances d’hiver ajoutée dans `public/images/stages/`, à la demande de Vince. Affiche coupée avant le bloc de contact, dont l’adresse e-mail semble mal écrite. La fiche est dans `ah_site_stages` (inscription externe Billetweb). Aucun code modifié, aucun SQL de structure. |
| 30/12/2026 | Claude | v1.17.2 en production, à la demande de Vince (petite modification) : sur les conventions, un club dont l’adresse est saisie dans la Régie devient cliquable (nouvel onglet). 246 tests réussis, compilation réussie, vérifié en 1440 et 390 px sur une base fictive. SQL dans le dépôt de la Régie (`V0.52.1`). |
| 30/12/2026 | Claude | v1.17.1 en production (petite correction demandée par Vince) : le premier chiffre d’un score est toujours celui de l’équipe qui reçoit (fiche équipe, accueil, La Horde, records). Les calculs utilisent `own` et `other` de `ownResult`, jamais le texte affiché. Aucun SQL. |
| 30/12/2026 | Claude | v1.17.0 en production, à la demande de Vince : galeries libres (`/galerie/<adresse>`, famille « La vie du club »), diaporama dans l’article relié. Lecture `ah_site_albums_public` ; migration dans le dépôt de la Régie. |
| 30/12/2026 | Claude | v1.16.1 : les photos des articles n’entrent plus toutes seules dans les galeries, à la demande de Vince. |
| 30/12/2026 | Claude | v1.16.0 en production, avec l’accord de Vince : galeries photos animées (équipes, `/galerie`, accueil). 242 tests réussis, compilation réussie. |
| 30/12/2026 | Claude | Article « La folle journée de la finale 2016 » ajouté, à la demande de Vince (accord pour les photos confirmé par Vince). Neuf photos dans `public/images/finale-2016/`, article dans `ah_site_posts`. Aucun code modifié, aucun SQL de structure. |
| 30/12/2026 | Claude | Neuf articles de presse ajoutés, à la demande de Vince (accord du journal confirmé par le club). Captures dans `public/images/presse/`, fiches dans `ah_site_posts` avec une adresse relative `/images/presse/…`. Aucun code modifié, aucun SQL de structure. |
| 29/12/2026 | Claude | v1.13.4 en production, à la demande de Vince : sur les six pages, `<ClearBand dark>` (classe `.ah-night-band`) remplace la bande claire, avec textes clairs et cartes blanches conservées. Organigramme, La Tanière, matchs et statistiques gardent la bande claire. 232 tests, compilation réussie, contrastes mesurés en 1440 et 390 px. Aucun SQL. |
| 29/12/2026 | Claude | v1.13.3 en production, à la demande de Vince : sur six pages, `IvoryCard` pour la première partie et `ClearBand` pour la suite (le découpage est dans les composants `PartnerDirectory`, `EditorialNews`, `Facilities`, `Horde`, `GrandVoyage`). La page La Horde reprend le bandeau `.ah-home-horde` : l’image du bandeau saisie dans la Régie ne s’affiche plus, les textes oui. 232 tests, compilation réussie, vérifié en 1440, 820 et 390 px. Aucun SQL. |
| 29/12/2026 | Claude | v1.13.2 en production, à la demande de Vince : partenaires de l’accueil sur moins de hauteur, sans titre institutionnel (gardé sur la page Partenaires) ni flèches ; `src/lib/logoDraw.js` tire les logos au hasard, chacun passe une fois avant de revenir. Bord droit au-dessus de La Horde. 232 tests, compilation réussie, vérifié en 1440, 700 et 390 px. Aucun SQL. |
| 29/12/2026 | Claude | v1.13.1 en production (petite correction) : agrandissement des photos d’archive limité au double de leur taille. |
| 29/12/2026 | Claude | v1.13.0 en production, avec l’accord de Vince : frise de La Tanière réduite, présidents du club à gauche. 229 tests réussis, compilation réussie. La branche `claude/taniere-essai` ne servait qu’à l’essai : ne pas la fusionner. |
| 29/12/2026 | Claude | v1.12.0 en production, avec l’accord de Vince : retours de Vince page par page sur l’aspect premium. 228 tests réussis, compilation réussie, 12 pages revues et sous-liens cliqués en 1440 et 390 px, bande du bas parcourue sur 29 adresses. Aperçu du studio essayé en local (accueil, projet club, organigramme, conventions, AH’KADÉMIE, beach) : sections, brouillon et sélection fonctionnent. Aucun SQL. |
| 29/12/2026 | ChatGPT | v1.11.2 : corrections des libellés, ajout de Spécifique Gardien, déplacement de Matchs et Résultats après Le Clan, titre Actualités harmonisé. Aucun SQL ni modification des contenus. 225 tests réussis, compilation Preview READY, publication autorisée par Vince. |
| 29/12/2026 | ChatGPT | v1.11.1 : navigation en cinq menus et CTA, méga-menus Clan et Meute, source unique `src/lib/siteMenu.js` avec `menuNeighbors`, pied de page partagé. Aucun SQL, aucune modification des URL ni production. 224 tests réussis, Vercel READY sur le commit `418fc82`. Recette navigateur non réalisée : accès protégé. |
| 29/12/2026 | Claude | v1.11.0 sur la branche `premium-pages`, non publiée : `premium.css`, `PageBanner`, `PageAnchors` et `IvoryCard` communs à toutes les pages. 219 tests réussis, compilation réussie, pages et sous-liens vérifiés en 1440 et 390 px. Aperçu du studio non essayé. Aucun SQL. |
| 29/12/2026 | Claude | v1.10.1 : corrections issues de l’audit éditorial (matchs passés, catégories, textes, vocabulaire). Aucun SQL de structure. |
| 29/12/2026 | Claude | v1.10.0 : articles liés aux partenaires, logos vus sur la carte et la carte restauration. Comptage vérifié dans un navigateur avec une base fictive. |
| 29/12/2026 | Claude | v1.9.0 sur branche : bande des partenaires en bas des pages d’équipes et de matchs. Vues et clics essayés dans un navigateur avec une base fictive. SQL appliqué, publiée après accord. |
| 29/12/2026 | Claude | v1.8.4 : adresses lisibles des matchs, partenaires et activités, à la demande de Vince. Aucun SQL. |
| 29/12/2026 | Claude | v1.8.3 : hauteur du carrousel fixe. Les textes des autres bannières sont posés invisibles (`ah-home-hero-ghost`) pour réserver la place du plus haut. Mesuré de 320 à 2560 px. Aucun SQL. Petite modification publiée directement, selon la consigne du responsable. |
| 29/12/2026 | Claude | v1.8.2 : adresses courtes des équipes, à la demande de Vince. Aucun SQL. |
| 28/12/2026 | Claude | v1.7.0 sur branche : La Tanière racontée et nouveaux menus. Trois repères d’histoire corrigés dans la Régie. SQL à appliquer. |
| 28/12/2026 | Claude | v1.6.0 sur branche : statistiques anonymes des visites, partenaires, liens et formulaires. Parcours essayé dans un navigateur avec une base fictive. |
| 26/12/2026 | Claude | Création de ce fichier. Aucun changement du site ni de la base. |
| 26/12/2026 | Claude | Documentation réécrite (README, AGENTS, historique), anciennes notes dans `archives/`, `.gitignore` ajouté. Aucun changement du site ni de la base. |
| 26/12/2026 | Claude | v1.2.5 mise à jour avec `main` et publiée après accord. Aucun SQL. |
| 26/12/2026 | Claude | Trois tests dépassés adaptés au code actuel, tests lancés automatiquement par GitHub. Site et base inchangés. |
| 27/12/2026 | Claude | v1.2.6 sur branche : fonctions à Paris, lectures gardées 60 s, calendrier ouvert sur la prochaine semaine jouée, deux images allégées. Aucun SQL. Publiée après accord. |
| 28/12/2026 | Claude | v1.5.1 en production : photo en grand sur La Tanière, formulaire replié, partage. Lien direct `/taniere/photo/[id]` (non référencé, aperçu JPEG `/apercu`), retour à la frise si la photo a été retirée. |
| 28/12/2026 | Claude | v1.5.0 sur branche : encadrés de plusieurs photos sur La Tanière, envoi groupé jusqu’à 10 photos, encadrés et repères de l’année proposés. Publiée après accord. |
| 28/12/2026 | Claude | v1.4.4 sur branche : Next.js 16.4.3 vers 16.4.6 (correctifs de sécurité) et outils de développement. Aucun SQL. Publiée après accord. |
| 27/12/2026 | Claude | v1.4.3 sur branche : le site se met à jour dès un enregistrement dans la Régie (v0.27.1). 186 tests réussis, parcours essayé dans un navigateur. Aucun SQL. Publiée après accord. |
| 27/12/2026 | Claude | v1.4.2 : images réduites, photo principale prioritaire, annonces de stages gardées 60 s. 182 tests réussis. Aucun SQL. Publiée après accord. |
| 27/12/2026 | Claude | v1.4.1 : cartes postales du Grand Voyage retirées de la frise, à la demande du responsable. 179 tests réussis. Aucun SQL. |
| 27/12/2026 | Claude | v1.4.0 sur branche : frise « La Tanière ». 179 tests réussis ; parcours complet essayé sur une base en mémoire. Publiée après accord, migration `ah_taniere_v0270` appliquée, dépôt ouvert. |
| 27/12/2026 | Claude | v1.3.0 sur branche : page « Le Grand Voyage de la Horde », lien depuis La Horde. Aucun SQL. Publiée après accord. |
