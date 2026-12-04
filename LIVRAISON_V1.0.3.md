# Livraison v0.23.4 — Éditeur visuel de pages

**Bases exactes :** Régie v0.23.3 et site public v1.0.2. Livrables : Régie v0.23.4, site v1.0.3 et migration `V0.23.4_VISUAL_PAGES.sql`.

## Ordre d'installation
1. Sauvegarder Supabase. Dans le projet existant (migration v0.23.1 déjà appliquée), exécuter une seule fois `V0.23.4_VISUAL_PAGES.sql` dans SQL Editor, avec Run and enable RLS. Le script active lui-même RLS sur la nouvelle table, ajoute un champ de composition et crée une fonction de publication transactionnelle. Il ne supprime aucune page ni donnée existante. En cas d'erreur, ne pas poursuivre avant correction.
2. Dans le dépôt **siteweb-ahb**, appliquer le différentiel v1.0.3 sur v1.0.2. Commit : `v1.0.3 - Rendu des compositions et aperçu visuel du site`. Vérifier le build Next.js et ouvrir le site public. Les pages originales doivent rester identiques en l'absence de personnalisation.
3. Dans le dépôt **Régie**, branche `dev`, appliquer le différentiel v0.23.4 sur v0.23.3. Commit : `v0.23.4 - Éditeur visuel de pages et brouillons privés`. Vérifier le build Vite, puis ouvrir sa nouvelle Preview.
4. Ne modifier aucune variable Vercel si `VITE_PUBLIC_SITE_URL` est déjà l'adresse publique du site indépendant. La migration est compatible avec les applications antérieures : les nouveaux champs sont ignorés par les anciennes versions. Ne fusionner en production qu'après recette.

## Utilisation
- Studio Web > Pages : catalogue graphique de 18 pages originales, fiches CMS et nouvelles pages. Le statut « Page d'origine » désigne une route accessible par défaut, pas une fiche publiée en base.
- Ouvrir Accueil : composition, panneau des propriétés, aperçu du site Next.js réel. PC 1280 px ou smartphone 390 px ; l'affichage est réduit à la largeur disponible, sans changer le viewport de la page intégrée.
- Sélectionner un bloc dans la structure ou via son bouton Modifier dans l'aperçu. Le cadre communique avec le CMS par postMessage, avec contrôle de l'origine, de la fenêtre et du slug. Les liens/formulaires sont neutralisés en mode aperçu. Le cadre ne dispose d'aucune clé Supabase privée. Les brouillons ne sont pas inclus dans le RPC public ; les modifications non enregistrées ne sont pas envoyées au serveur du site, seulement à son cadre dans le navigateur.
- Le bandeau principal est fixe. Modifier titre/intro, fonds PC/mobile et position. Sur l'accueil, activer explicitement le bandeau fixe personnalisé si on souhaite ignorer le carrousel de bannières publié. Sinon les bannières conservent leur priorité. Les champs vides restaurent généralement le rendu d'origine.
- Déplacer les sections natives ou libres par glisser-déposer / flèches ; masquer/afficher ; ajouter quatre types de bloc (texte, image, texte + image, CTA). Images, fond, couleur de texte, alignement, bouton/lien et position sont paramétrables selon le bloc. Maximum 40 blocs libres par page.
- Les six groupes natifs de l'accueil restent des composants d'origine : catégories, actualités, prochain match, équipes phares, partenaires, appel à rejoindre le club. Les titres/descriptions/écussons des catégories, titres de certains modules et fond du bandeau final peuvent être modifiés. Le Projet Club permet notamment de personnaliser la photo historique, sa légende, les titres Histoire/Projet/Staff/Installations et le CTA. Des titres de sections Seniors, AH'Kademie et Partenaires sont également modifiables. Les données métier continuent à provenir des modules existants ; les autres textes internes seront ouverts progressivement.
- Enregistrer le brouillon : stockage dans `ah_site_page_drafts` avec RLS ; ne change pas la page publiée. Publier : confirmation puis RPC atomique de mise à jour de la page et effacement du brouillon. Dépublier restaure le rendu original d'une route native ; une page créée dans le CMS disparaît. Supprimer un brouillon n'affecte pas la version publique.
- Une page créée via le CMS est prévisualisable avant publication ; son lien public ne devient accessible qu'après publication. Ajouter ensuite son lien au module Menus si souhaité. Les URLs sont verrouillées une fois la page ouverte pour éviter de casser des liens.
- Import d'images : réutilise la médiathèque publique actuelle et ses droits. Les images téléversées sont publiquement accessibles par URL, même si la page est un brouillon. Ne pas importer de contenu privé.

## Recette obligatoire avant production
1. Vérifier que les deux builds Vercel réussissent, notamment la vérification TypeScript du site.
2. Ouvrir Accueil dans Pages ; attendre le statut « Aperçu connecté — brouillon privé ». Modifier une description de catégorie et le titre du bandeau final, changer une image, basculer mobile ; constater que le site intégré change, pas le site public ouvert dans un autre onglet.
3. Déplacer Actualités avant Catégories et ajouter un bloc Texte + image. Tester masquage, réactivation, couleurs et déplacement. Enregistrer en brouillon. Actualiser la Régie, rouvrir la page : les modifications doivent persister. Vérifier que le site public est inchangé.
4. Tester une page neuve (ex. `test-studio`), sauvegarder puis publier uniquement si vous acceptez qu'elle soit visible ; vérifier en ligne, puis dépublier. Ne jamais utiliser un lien de production pour des essais avec des données confidentielles. Une Preview Régie utilise la même base que la production.
5. Tester une modification sur une page déjà publiée : brouillon distinct, puis publication volontaire. Vérifier qu'un brouillon n'est pas accessible anonymement et que les comptes non autorisés ne peuvent pas appeler le RPC d'édition.
6. Vérifier la navigation, les actualités, les matchs, les équipes, les partenaires, les formulaires et les pages originales ; tester notamment le formulaire de contact dans l'aperçu (aucun envoi) et séparément sur le site en ligne avec un message de test volontaire.
7. Vérifier le Studio graphique et les modules métier habituels de la Régie.

## Contrôles effectués ici
- Régie : 18/18 tests ciblés CMS (10 existants + 8 nouveaux). Suite complète : 91 réussites, 21 échecs de chargement des dépendances cheerio/pglite, mêmes 21 échecs que v0.23.3 (83 réussites).
- Site : 4/4 nouveaux tests de contrat (ordre des composants, intégration des routes, protocole d'aperçu et contenu natif).
- 165 sources JS/JSX/TS/TSX analysées par le parseur TypeScript, 0 erreur syntaxique. Les deux copies du contrat de données sont identiques. Une vérification TypeScript avec déclarations de substitution a été réalisée à titre indicatif ; elle ne vaut pas vérification des vrais types Next.js et React.
- Installation npm impossible dans cet environnement (`npm ci --offline`: ENOTCACHED ; `npm ping`: EAI_AGAIN). Compilation réelle Vite et Next.js, SQL sur PostgreSQL/Supabase et test navigateur de l'iframe non exécutés. Aucun push ni déploiement effectué. Aucune validation complète annoncée. Work non utilisé.

## Limites / décisions
- Les composants graphiques originaux sont conservés comme groupes de sections ; la frise historique et le projet technique, par exemple, sont encore un même groupe. Le bandeau principal reste en tête. La composition n'est pas un éditeur libre au pixel près.
- Les champs natifs exposés couvrent notamment l'accueil et quelques éléments d'autres pages ; tous les textes/images internes des composants, la mise en page de chaque carte et les fonds de toutes les sections natives ne sont pas encore administrables. Certaines couleurs de composants originaux sont propres à leur design. La v0.23.5 traitera la médiathèque et les fonds ; la v0.23.6 traitera l'éditeur de textes riches. Les fiches individuelles générées pour équipes, articles et partenaires restent dans leurs modules spécialisés.
- Le code conserve les workflows GitHub CI ; Vercel doit confirmer les deux builds. L'aperçu nécessite un site v1.0.3 effectivement accessible à l'iframe (une protection Vercel peut le bloquer). Le statut de connexion signale ce cas. L'édition peut être enregistrée même sans aperçu ; ne pas publier sans vérifier le rendu.
- La publication est transactionnelle ; le travail simultané de plusieurs éditeurs sur une même page reste en mode dernière sauvegarde, sans verrouillage concurrentiel ni historique de versions restaurables. Les droits avancés et l'historique approfondi sont prévus v0.23.11.

## Suite du projet
Le fichier `FEUILLE_DE_ROUTE_SITE.txt` est une copie exacte de la feuille de route fournie le 4 décembre 2026. La phase v0.23.4 est développée, en attente de recette réelle. Prochaine étape : v0.23.5 — médiathèque et identité graphique, après confirmation des deux déploiements et des parcours de l'éditeur visuel.
