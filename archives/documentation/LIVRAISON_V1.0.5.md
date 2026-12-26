# Régie v0.23.6 — Communication et actualités / site v1.0.5

## Bases et ordre de déploiement
Bases exactes : Régie v0.23.5 COMPLET et Site v1.0.4 COMPLET. Les deux ZIP cumulatifs peuvent être appliqués directement sur v0.23.4 et v1.0.3 respectivement, sans déployer les intermédiaires. Si les versions v0.23.5 et v1.0.4 ont déjà été installées, utiliser les différentiels simples. Les archives complètes restent disponibles. Aucun changement de configuration Vercel ni du connecteur AH’Assets v1.0.0.

1. Sauvegarder la base. Appliquer les migrations manquantes dans l'ordre : V0.23.5_SHARED_MEDIA.sql puis V0.23.6_EDITORIAL.sql. La première n'est nécessaire que si elle n'a pas déjà été exécutée avec succès. Vérifier les réponses SQL, RLS et la présence de la RPC. Le SQL v0.23.6 est non destructif sur les publications existantes.
2. Installer le connecteur AH’Assets v1.0.0 selon son guide précédent ; garder Supabase par défaut jusqu'à ce que le connecteur soit testé. Aucun fichier PHP à remplacer pour cette étape.
3. Publier le site v1.0.5, vérifier le build Vercel, puis la Régie v0.23.6 sur dev. Conserver main jusqu'à recette. Le site et la Régie utilisent la même base : les tests de publication en preview peuvent être visibles en production si le site public utilise cette base.
4. Ne pas publier de contenu de test réel par inadvertance. Tester d'abord les brouillons, puis les programmations dans une base de test ou sur un contenu explicitement destiné à publication.

## Développement
- Actualités : espace dédié, recherche, états, aperçu PC/mobile indicatif, corps de texte enrichi avec barre d'outils (syntaxe structurée et rendu React sans HTML brut), titre, chapô, couverture, galerie ordonnée (30 images maximum, alt, légende), catégories libres proposées, tags, auteur public facultatif, SEO, équipes et partenaires liés, référence à une contribution de coach déjà publiée, mise à la une et programmation. Les articles historiques conservent leur texte simple. Les articles publiés alimentent les fiches équipes/partenaires sans copie.
- Bannières : interface dédiée, ordre numérique, images desktop/mobile, point focal, voile, durée par visuel, bouton et lien, début/fin, états actifs et expirés. Aperçu indicatif ; carrousel public avec commandes manuelles et pause, arrêt au survol/au focus et respect du mouvement réduit.
- Brouillons éditoriaux : table privée distincte, RLS admin/manager, RPC de publication security invoker transactionnelle (enregistre la version publique et retire le brouillon dans la même transaction), archivage non destructif. La programmation utilise les filtres SQL de la RPC publique existante, à chaque lecture ; aucun cron requis. Un article déjà publié que l'on reprogramme dans le futur est masqué jusqu'à la nouvelle date, après confirmation. Dates saisies dans le fuseau de l'appareil.
- Coachs : consultation de la table existante (pas de copie, pas de réécriture du module métier). Seuls les contenus avec statut « Publié », texte Web non vide et équipe active sont affichés publiquement. Archives publiques filtrables par équipe/catégorie/période, trois dernières contributions sur l'accueil, lien vers les archives et références possibles dans les articles. La modification et la validation restent dans le module Régie existant.
- Médias : réutilisation de la médiathèque v0.23.5 et extension du contrôle d'utilisation aux brouillons éditoriaux. Pas de modification du connecteur, ni déplacement physique des médias.

## Recette fonctionnelle à effectuer
- Créer un article brouillon avec titre, texte en gras, sous-titre, liste, lien, couverture et 2 images ; associer deux équipes, enregistrer, fermer, rouvrir ; confirmer que le site public ne le montre pas.
- Publier un vrai article autorisé ; contrôler son rendu, les deux fiches équipes, les métadonnées et les filtres publics ; enregistrer un brouillon modifié et vérifier que le site conserve la version publique.
- Programmer un article à une date future ; vérifier son absence avant et sa présence après la date, à l'actualisation du site. Archiver et vérifier sa disparition publique.
- Ajouter deux bannières, contrôler ordre, durée, images mobile, pause, expiration ; vérifier qu'une composition accueil configurée pour remplacer le carrousel ne l'affiche pas (réglage existant).
- Vérifier les contributions coachs publiées et non publiées, les filtres, l'article référencé ; retirer la publication d'une contribution et constater que son texte disparaît du site.
- Refaire les tests v0.23.5 du stockage et le test v0.23.4 de l'éditeur de pages. Vérifier sur Vercel les builds, puis tester le SQL sur la base de recette avant main.

## Limites / décisions
Éditeur à barre de mise en forme et aperçu simultané, pas encore WYSIWYG direct dans le texte ; pas d'intégration vidéo native, les liens HTTPS sont possibles. Pas de gestion autonome des événements ni workflow auteur/validateur avancé, prévu dans les phases suivantes. Les catégories sont libres avec suggestions, non administrées dans un référentiel indépendant. Le carrousel modifie ses images et sa durée mais ne dispose pas d'un choix de transitions par bannière. Aperçus éditoriaux indicatifs, pas une iframe du vrai site (contrairement à l'éditeur de pages). La publication programmée est évaluée lors du chargement, pas une notification ni une actualisation automatique de l'onglet déjà ouvert. Le modèle public existant de dates et droits des coachs est conservé ; pas de diffusion de photos/coordonnées supplémentaires.

Les tests unitaires et statiques ne valident pas les parcours navigateur ni les politiques RLS en base réelle. Les compilations ont été tentées et bloquent avant compilation (vite/next non installés). La suite globale a 109 réussites, 21 erreurs de chargement (pglite et cheerio). Migration SQL non exécutée ici. Pas de consommation de Work.

## Commits
Régie : `v0.23.6 - Studio editorial, brouillons et programmation`
Site : `v1.0.5 - Actualites enrichies, galeries et paroles de coachs`

Suite : v0.23.7 — Équipes et compétitions. La feuille de route originale reste incluse dans les archives.
