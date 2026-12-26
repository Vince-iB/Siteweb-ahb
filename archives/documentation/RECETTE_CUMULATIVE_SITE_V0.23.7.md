# Recette cumulative — Régie / Site Avignon Handball
État au 04/12/2026, étape v0.23.7 / site v1.0.6. Ce document est à compléter jusqu'à la v0.24.0.

**État initial communiqué par le club :** déploiements Régie v0.23.6 et site v1.0.5 réussis, SQL et imports sans erreur, actualités accessibles. Cela ne vaut pas validation des parcours ci-dessous. Toutes les cases restent à tester sauf l'installation des versions précédentes. Utiliser une Preview et, si possible, une base de recette isolée : la Preview ne protège pas la base de production.

## 1. Infrastructure, intégration initiale v0.21–v0.23.3
- [ ] Les deux dépôts GitHub sont indépendants ; Vercel affiche la bonne version dans chaque projet ; la branche main reste stable.
- [ ] Les deux applications utilisent le même Supabase, aucune clé privilégiée dans le navigateur, URL VITE_PUBLIC_SITE_URL configurée dans le projet Régie.
- [ ] Studio Web accessible aux administrateurs et managers, non accessible aux rôles non autorisés ; lien Voir le site public correct.
- [ ] Site public consultable sans connexion ; aucune donnée de CRM privée ou de brouillon dans les réponses RPC publiques.
- [ ] Design d'origine et visuels, menu, pages accueil, Projet Club, AH'Kademie, Seniors, actualités, partenaires, contact, version desktop et mobile ; vérifier les liens et images absentes.
- [ ] Catalogue des pages existantes : aucune recréation nécessaire ; catalogue équipes/partenaires alimenté par référentiels ; droits de publication et contenu éditorial distincts.
- [ ] Création d'une nouvelle page et menu ; modifier le menu sans perdre les entrées existantes ; brouillons invisibles ; suppression/dépublication contrôlée.

## 2. v0.23.4 — Pages et éditeur visuel
- [ ] Ouvrir Accueil dans l'éditeur et afficher le vrai site dans l'aperçu. Vérifier origine iframe et absence de modification publique avant publication.
- [ ] Basculer PC/mobile, modifier texte, image, fonds, couleur ; déplacer/masquer/restaurer une section native ; ajouter, déplacer et supprimer un bloc libre.
- [ ] Enregistrer un brouillon d'une page déjà publiée ; recharger, retrouver le brouillon ; site public inchangé. Publier, contrôler le résultat ; dépublier une page de test.
- [ ] Contrôler les cartes de catégories, Projet Club, Seniors, AH'Kademie, Partenaires ; vérifier la cohérence graphique et les limites des sections natives encore statiques.

## 3. v0.23.5 — Médiathèque / AH'Assets
- [ ] Serveur regie-assets.avignonhandball.fr HTTPS ; configuration PHP hors racine ; répertoires non listables ; API sans authentification refuse l'écriture.
- [ ] Test de connexion depuis la Régie ; GD/WebP et écriture ; sélection du fournisseur par défaut seulement après succès.
- [ ] Import d'une photo publique de test vers o2switch : original, miniature, Web ; vérifier poids, dimensions, transparence PNG, téléchargement et affichage dans les deux studios.
- [ ] Import multiple : progression, succès/erreur par fichier, doublon ; dossiers, recherche, tags, crédits ; recadrage et point focal desktop/mobile.
- [ ] Bibliothèque historique Supabase toujours disponible, photos du prototype disponibles, Nextcloud/questionnaires inchangés.
- [ ] Coffre privé : accès restreint, lien temporaire ; aucun accès anonyme et pas de sélection comme image publique.
- [ ] Copie non destructive d'une image Supabase vers o2switch ; anciens liens et affiches intacts. Archivage sans suppression physique ; contrôle des usages.
- [ ] Fond de page et de section desktop/mobile ; absence de masquage indésirable par les aplats du composant d'origine.

## 4. v0.23.6 — Communication et actualités
- [ ] Créer article, titre, chapô, mise en forme, image et galerie ; ajouter légende/crédit, réordonner ; sélectionner plusieurs équipes/partenaires et vérifier les liens.
- [ ] Sauvegarde/reprise brouillon indépendant ; publier, modifier puis re-publier, archiver ; vérifier absence d'accès anonyme au brouillon.
- [ ] Programmer un article de test quelques minutes plus tard ; vérifier invisibilité avant et visibilité après rechargement ; vérifier le fuseau Europe/Paris.
- [ ] Actualités publiques : filtre équipe, catégories, mots-clés, mise à la une, page individuelle, SEO, mobile.
- [ ] Bannière : visuel desktop/mobile, ordre, durée, point focal, opacité, bouton, pause et navigation ; programmation et expiration.
- [ ] Paroles des coachs : une contribution existante publiée et validée avec texte site ; archives, filtres, fiche équipe, accueil, article référencé. Ne pas dupliquer la contribution.

## 5. v0.23.7 — Équipes, compétitions, moteur fédéral
- [ ] Sauvegarde préalable, SQL V0.23.7 appliqué ; anciennes RPC toujours opérationnelles. Déployer site v1.0.6 puis Régie v0.23.7.
- [ ] Dans Sources FFHandball, sélectionner N3M. Contrôler la source existante et son identifiant externe de poule 190856 ; renseigner la poule dans Modifier si elle ne se détecte pas automatiquement, sans remplacer le lien d'équipe.
- [ ] Lancer Classements seul. Le tableau doit être identique à la page /poule-190856/classements/ : nombre d'équipes, rangs, points, matchs joués, G/N/P, buts et différence selon colonnes disponibles ; nom/logo et surbrillance corrects. Aucun calcul local du classement.
- [ ] Lancer Synchroniser sur cette seule source. Vérifier calendrier et résultats J9/J10, pas de doublon, progression des sous-opérations et nombre d'anomalies. Vérifier mode Calendriers seuls et mode Cumuls sportifs.
- [ ] Fiche future 2640411 : gymnase CARBONEL, adresse, arbitres (selon extraction), latitude 43.53538 / longitude 6.46373 si présentes dans le HTML, destination Maps correcte. Aucun score final fantôme.
- [ ] Fiche jouée 2640406 : comparer salle, arbitres, score final, mi-temps, joueurs et numéros avec FFH ; lien PDF WAGRQCS.pdf valide. Compositions = usage interne sauf autorisations explicites.
- [ ] Dans Matchs importés, Actualiser la fiche FFH seule. Vérifier que les scores corrigés manuellement restent intacts et que les champs absents ne sont pas effacés.
- [ ] AH'Matchs : salle et adresse ; AH'Mobilité : préremplissage de la destination, itinéraire ; AH'Convivialité : lieu et itinéraire ; fiche familles : bouton vers gymnase. Ne pas modifier des réservations existantes ni les affectations locales d'arbitres.
- [ ] AH'Arbitrage : désignation fédérale distincte des volontaires/assignations club.
- [ ] Statistiques : comparer cumuls buts, arrêts, matchs à la page équipe 2121903/statistiques/ et onglet gardiens ; contrôler que les adversaires ne sont pas affectés à l'équipe Avignon. Lancer les détails par joueur dans Stats club / joueurs et comparer trois joueurs dont un gardien sur plusieurs matchs ; préserver les corrections manuelles.
- [ ] Site public : fiches équipes (photo, présentation, coach publié, actualités, conventions, calendrier, résultats), classement par poule et compétition, fiche match, logo, score MT, itinéraire mobile.
- [ ] Vérifier absence initiale des noms de joueurs/arbitres et lien PDF. Autoriser une personne de test avec accord valable dans la fiche Joueurs, puis activer l'option correspondante dans Fiches équipes et publier. Vérifier absence des autres joueurs, des adversaires et de toute donnée interne. Désactiver : vérifier disparition après rechargement. Statistiques match par match uniquement si détails liés et disponibles.
- [ ] Simuler une extraction non reconnue (en recette) : dernier classement et anciennes données conservés ; message clair, diagnostic copiable. Transmettre uniquement le diagnostic structurel (sans données personnelles), pas les secrets du serveur.
- [ ] Une fois N3M validée, tester une équipe d'entente et un championnat à plusieurs phases ; ne lancer Tout synchroniser qu'après ces contrôles.

## 6. Non-régression Régie existante
- [ ] Studios annonce matchs, résultats et parole de coach : génération, export, modèles et textes ; date début/fin automatique maintenue.
- [ ] Synchronisation FFH historique, logos/alias de clubs, doublons, équipe d'entente ; corrections manuelles protégées.
- [ ] AH'Matchs, convocations, brouillons/publication, numéros, familles, transports, goûters, arbitrage et vestiaires.
- [ ] CRM partenaires, questionnaires Nextcloud, commandes et droits ; ne pas lancer de transaction réelle pour les essais.

## 7. Suite à compléter au fur et à mesure des livraisons
- [ ] v0.23.8 : partenaires, hiérarchie, publication, carrousels, association équipes et retrait automatique des partenaires désactivés.
- [ ] v0.23.9 : organigramme, entraînements, installations, labels, conventions, Beach'Hand et loisirs.
- [ ] v0.23.10 : formulaires, contacts, messages, notifications, antispam.
- [ ] v0.23.11 : droits fins, sécurité, journal des actions, confidentialité et autorisations.
- [ ] v0.23.12 : SEO, performances, redirections, sitemap, robots, migration du domaine WordPress et réversibilité.
- [ ] v0.24.0 : compilation, tests automatiques et fonctionnels, sécurité, recette cumulative terminée avant bascule production.

## Complément v0.23.8 / site v1.0.9 — Partenaires, horaires, calendrier et cartographie (5 décembre 2026)

- [ ] Installer `supabase/V0.23.8_PARTNERS_TRAVEL.sql` après hotfix.2, puis le site 1.0.9 et la Régie 0.23.8 ; aucune modification d'AH’Assets ni des variables.
- [ ] N3M : comparer les 22 journées FFH, J10–J22 dans la même liste, dont les J13–15 et J17–22 si non datées. Vérifier les dates, les statuts, les scores, la mention Date à confirmer, l'absence de doublon et l'ordre des journées. Même contrôle sur une autre équipe et une entente.
- [ ] Refaire la synchronisation N3M, puis Actualiser la fiche FFH J9. Comparer l'heure affichée à la FFH ; heures UTC converties Europe/Paris (hiver +1, été +2), heures locales explicites non décalées. Contrôler une date autour de minuit. Ne pas modifier massivement les heures en SQL.
- [ ] Studio Web → Partenaires : total CRM actif, filtres À publier / En ligne / Brouillons, recherche, fiche préremplie, logo CRM, équipes CRM et compléments. Choisir niveau, ordre, photo, site web, mise en avant, enregistrer brouillon et vérifier que la publication ancienne est inchangée. Publier, modifier, dépublier. Désactiver un partenaire CRM : il disparaît du site sans perdre sa fiche. Réactiver : vérifier le comportement attendu (publication conservée).
- [ ] Site : grille avec majeurs et premium visibles, carrousel avec tous les partenaires publiés, pause/reprise, fiche individuelle avec photo, lien et actualités associées, page équipe liée au CRM. Aucune donnée commerciale ou coordonnée privée exposée.
- [ ] Studio Web → Gymnases : renseigner/publier le gymnase André Gimard et ses coordonnées GPS vérifiées. Studio Web → Gymnases et départs : choisir la référence club puis un départ différent par équipe ; vérifier la priorité match > équipe > club. Sans GPS : pas de distance ou tracé fictif.
- [ ] Communication → Matchs importés → Carte / trajet : domicile = salle seule ; extérieur = départ + arrivée. Choisir Calculer et partager le trajet IGN ; vérifier le kilométrage, la durée estimée et le tracé par rapport à Google Maps. Refaire le calcul : utiliser le cache (30 jours). Changer le départ de cette rencontre : ancien cache non réutilisé.
- [ ] Resynchroniser la fiche fédérale d'un match extérieur après configuration : calcul automatique si coordonnées disponibles ; si IGN est indisponible, la synchronisation FFH reste réussie et le lien Google Maps est proposé.
- [ ] Site public et AH’Matchs / AH’Mobilité / fiche familles : même trajet de référence, affichage de la carte OpenStreetMap sur demande, zoom, déplacements, recentrage, attribution, liens Maps/Waze. Waze part de la position réelle du conducteur. Dans Mobilité les rendez-vous modifiés manuellement restent prioritaires pour l'organisation.
- [ ] Vérifier que les coachs / familles ne peuvent ni écrire dans le cache ni modifier les départs publics sans les droits CMS ; aucun brouillon partenaire accessible anonymement.
- [ ] Exécuter les builds Vercel et tester sur mobile et PC ; vérifier en particulier les tuiles OSM, l'API IGN réelle et l'exécution de la nouvelle migration.


## Correctif v0.23.8-hotfix.1
- [ ] Désactiver les trois sources Coupe de France ; confirmer leur conservation et celle de leurs matchs.
- [ ] Vérifier exclusion dans les trois modes globaux et dans les stats, réactivation possible.
- [ ] Vérifier que le bilan et la copie restent accessibles après actualisation interne.
- [ ] Distinguer une fiche à compléter d’un vrai 404 ; contrôler U13F, poules U11/U13 et stats absentes.

## v0.23.9 / site v1.0.10 — Vie du club, planning de saison
- [ ] Sauvegarde Supabase ; appliquer `V0.23.9_CLUB_LIFE.sql` après hotfix.1, vérifier le retour SQL ; déployer les deux ZIP différentiels sur les branches prévues. Builds Vercel réussis.
- [ ] Studio Web → Gymnases : vérifier que les trois gymnases d'Avignon sont uniques ; compléter les noms, adresses et GPS des installations des conventions (Mazan, Sorgues, Cavaillon, Carpentras). Les salles fédérales restent privées, ne figurent ni sur la carte publique ni dans les lieux de départ. Resynchroniser une fiche adverse : contrôler la création/actualisation et l'absence de doublon.
- [ ] Entraînements : comparer les 35 cellules du PDF saison 2026-2027 aux brouillons préchargés (ou séances existantes déjà identiques) ; vérifier les couleurs, les horaires, les créneaux fusionnés, les séances transversales, les coaches rattachés, les groupes et les salles non résolues. Vérifier édition, ajout, suppression, filtres, publication groupée et exceptions. La réexécution du SQL ne doit pas écraser les séances déjà modifiées ni les doubler. Un nom ambigu ne doit pas générer une équipe/coach fictif.
- [ ] Confirmer groupes U15 et U18, U13 masculin, U15/U17 F, U17 France F, Joris Bertrand, vendredi U18, lieu du Beach, lieux des conventions ; désactiver le drapeau de vérification uniquement après validation. Vérifier les alertes de chevauchement (non bloquantes ; partage volontaire de salle possible).
- [ ] Publier les gymnases et profils équipes nécessaires ; contrôler /installations, /entrainements et fiches équipes/conventions, filtres et liens. Une séance commune apparaît une fois dans le planning général, sur chaque équipe associée ; nom public des coaches uniquement si profil organigramme publié. Aucun brouillon, donnée interne ou salle adverse ne doit être visible.
- [ ] Organigramme : fonctions et sections, photos autorisées ; conventions : clubs/équipes/gymnases associés ; labels, Beach’Hand, loisirs : pages administrables et séances liées.
- [ ] AH’Mobilité : choisir un gymnase de convention comme départ et une autre adresse libre, contrôler les offres familles et le trajet de référence d'une rencontre, vérifier le cache IGN existant. Les rendez-vous individuels ne modifient pas le trajet de référence de la rencontre.
- [ ] U11/U13 : comparer les calendriers numérotés réellement synchronisés, vérifier le garde-fou prospectif, ne pas supprimer les données historiques sans contrôle. Tester les sources non numérotées et les anciennes coupes désactivées.
- [ ] Contrôle des droits admin/manager vs coach/famille/anon ; vérifier RPC publication, import, route et lecture publique. Tests sur smartphone et desktop, build complet, affichage réel des cartes et liens GPS.


## Complément site v1.0.11 — Fiche rencontre et version

- [ ] En ouvrant un match joué, le score, les écussons, la mi-temps et la compétition restent visibles. Le lien équipe porte son nom dans la navigation haute.
- [ ] À domicile, adresse et miniature de la salle côte à côte sur PC ; affichage empilé sur mobile. Aucun départ fictif.
- [ ] À l'extérieur, le départ et le trajet IGN existant sont visibles, distance/durée conservées ; agrandir la carte, zoomer, déplacer et fermer (Échap et bouton).
- [ ] Sans GPS, carte indisponible ; adresse et liens de navigation restent disponibles lorsqu'ils sont connus. Sans adresse ni GPS, aucun lien actif vers une destination supposée.
- [ ] Google Maps et Waze ouvrent le bon lieu ; Google Maps conserve le départ de référence à l'extérieur, Waze la position actuelle.
- [ ] Les deux actions PDF / FFHandball sont dans l'arbitrage et respectent les liens publiés. Aucun lien non disponible n'est cliquable. Vérifier emblème fédéral et autorisation d'usage.
- [ ] Le footer affiche v1.0.11 à côté d'Avignon Handball sur toutes les pages, sans commentaire de commit.
- [ ] Contrôle à poursuivre sur les sources U11/U13 (#1/#2) et les 16 échecs complémentaires signalés par le diagnostic.


## Recette du correctif éditorial (v0.23.9-hotfix.1 / v1.0.12)

- [ ] Migration additive exécutée sans erreur ; 35 créneaux historiques conservés, photos et publications partenaires conservées.
- [ ] Cliquer sur un créneau, changer jour/heure/gymnase/coachs, enregistrer, recharger : valeurs conservées.
- [ ] Enregistrer un brouillon incomplet ; tentative de publication : liste précise des champs manquants.
- [ ] Valider un créneau du PDF avec équipe et installation publiées ; publier puis vérifier le site.
- [ ] Ajouter un coach libre : visible dans le planning seulement ; vérifier le staff et le consentement aux contacts.
- [ ] Accéder aux entraînements depuis le menu sur ordinateur et mobile.
- [ ] Modifier le nom public d'un partenaire, mettre en gras du texte, ajouter trois photos ; vérifier agrandissement, navigation, fermeture et mise en page sans photo.
- [ ] Vérifier que la photo historique et les associations CRM restent présentes et que les équipes soutenues ne sont pas affichées publiquement.
- [ ] Fiche N3M : onglets fiche, prochains matchs, résultats, classement ; photo, coachs et contenus publics associés ; pas de stats individuelles.
- [ ] Comparer le bilan sportif aux résultats domicile/extérieur, nuls inclus, vérifier les rencontres non attribuables.
- [ ] Vérifier les encarts matchs sur PC/mobile, icône de fiche match, absence du lien redondant fiche équipe ; vérifier la page match v1.0.11 inchangée.
- [ ] Vérifier la version v1.0.12 du pied de page et les builds Vercel des deux applications.


## v0.23.10 / site v1.0.13 — Formulaires, contacts et notifications
- [ ] Sauvegarde Supabase ; migration `V0.23.10_CONTACT.sql` exécutée après hotfix éditorial, conservation des anciennes demandes/motifs ; builds Vercel des deux applications.
- [ ] Configurer/vérifier `REGIE_URL`, `SITE_CONTACT_TOKEN` commun et, côté Régie seulement, `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` vérifié et adresse de secours. Ne jamais exposer les clés privilégiées sur le site.
- [ ] Créer/publier deux motifs, destinataire privé et copies ; publier un contact de commission autorisé, vérifier que les brouillons et les adresses de routage restent invisibles.
- [ ] Visiteur sans compte : saisir nom, e-mail, motif, message et prise de connaissance de la confidentialité. Vérifier enregistrement et réception par le destinataire/copies, statut « Accepté par le fournisseur » ; confirmer avec la boîte e-mail réelle.
- [ ] Envoyer sans motif : vérifier la destination de secours. Tester honeypot, e-mail invalide, message trop court/long, absence de case cochée, limites anti-spam, double-clic.
- [ ] En Preview, tester fournisseur non configuré/erreur : demande enregistrée, statut explicite, puis relance avec configuration rétablie. Tester concurrence de deux relances et accès non autorisé. Vérifier absence de doublon après relance contrôlée.
- [ ] Régie : compteur de nouveaux messages, recherche, filtres, pagination, affectation au référentiel, note, passage Nouveau → En cours → Traité, historique, export CSV (ouvrir Excel), lien de réponse mailto. Vérifier suppression et purge sur données fictives uniquement.
- [ ] Tester droits : anon/contributeur/coach sans accès à la boîte, aux copies ou à l'historique ; admin/manager actif habilité. Vérifier que les colonnes d'envoi ne peuvent pas être modifiées directement par un navigateur.
- [ ] Vérifier page Confidentialité, coordonnées publiques, règles de conservation et texte validés par le club. Purge manuelle des demandes traitées uniquement.
- [ ] Site : fiche N3M avec bilan bleu nuit, répartition 3/1/6 et différence -38 sur l'exemple fourni (les vrais chiffres suivent les résultats actuels). Comparer PC/mobile, les quatre onglets, photo et staff autorisés, entraînements, articles, galeries. Vérifier la fiche match inchangée, partenaires, menu entraînements et pied de page v1.0.13.


## Site v1.0.18 — Recette du 6 décembre 2026
Base v1.0.17. Partenaires : contours et logo contenu, coordonnées publiques optionnelles. Calendrier : dernière semaine de résultats, rencontres non datées dans la semaine prévue, réinitialisation. Référentiel : display_name prioritaire, dates Studio et identité des coachs. Projet club et organigramme : édition directe, fonds personnalisés, portraits autorisés, tailles et ordre. Contact : diagnostic de la liaison serveur. Dépend de la migration Régie v0.23.13.


## v1.0.25 — Organigramme premium et avatars du clan

Base v1.0.24 ; Régie v0.24.10. La carte conserve la catégorie, la ligne, la position, le nom blanc et la fonction or. Portrait rond cerclé d’or dans l’organigramme, portrait carré plus grand dans le Staff du Projet Club ; 10 avatars locaux et fallback h1. Les équipes sont accessibles via un bouton doré « Voir N équipes » ouvrant une boîte de dialogue native indépendante de la carte (clavier/Échap, fermeture explicite, liens vers les fiches). Plus de défilement dans la carte ; une liste très longue peut défiler dans le panneau. Le fond global et le logo officiel sont inchangés. Appliquer le SQL `V0.24.10_STAFF_AVATARS.sql` livré côté Régie avant déploiement. 78/78 tests réussis, compilation Next non validée (dépendances absentes), contrôler Vercel Ready et la recette réelle.

## v0.24.12 / v1.0.26 — Organigramme : équipes et activités

Les affectations aux activités du référentiel Staff sont désormais publiées dans l’organigramme et le Staff, au même titre que les équipes. Bouton « Voir X groupes » ; panneau commun distinguant équipe et activité, sans défilement dans la carte. Les activités en brouillon ne sont pas publiées. Dans Site Internet → Activités, choisir « Page du site associée (facultatif) ». Créer la page libre dans Site Internet → Pages → Nouvelle page (raccourci depuis la fiche activité), la publier puis revenir dans la fiche activité, sélectionner la page et cliquer Publier. Sans page publiée, seul le nom apparaît dans le panneau. Le lien repose sur l’identifiant stable de la page ; une suppression ou dépublication rend l’activité non cliquable. Les routes natives d’activité existantes restent disponibles dans AH’KADÉMIE, qui privilégie la page personnalisée quand elle existe. Les affectations, avatars et autorisations existants sont conservés. Exécuter `supabase/V0.24.12_ORGANIGRAMME_ACTIVITES.sql` après les migrations précédentes.

Contrôles : Site 84/84 tests réussis, Régie 288 réussis, 22 échecs de chargement PGlite/Cheerio, 4 ignorés. Les builds Next/Vite ont été tentés mais les binaires sont absents ; migration et recette en ligne non validées.


## v0.24.13 / v1.0.27 — Formulaires répétables et articles de presse

Base : Régie v0.24.12 / Site v1.0.26. Exécuter `supabase/V0.24.13_FORMULAIRES_PRESSE.sql` après les migrations antérieures, puis déployer les deux projets sur dev avant main. Aucune nouvelle variable ni dépendance npm. Les jetons publics, QR codes, formulaires, réponses et snapshots existants sont conservés. Le chantier d’encadrement des fiches équipes est reporté conformément à la demande (sujet mémorisé).

Formulaires : groupe répétable générique, de 0 à 50 occurrences (min/max personnalisables), au maximum 20 sous-champs non imbriqués (texte, nombre, choix, etc.), libellés de l’occurrence et du bouton d’ajout modifiables. Modèle Inscription tournoi : 4 à 8 joueurs, nom/prénom obligatoires, âge et numéro facultatifs, responsable et e-mail. Validation dans les RPC de sauvegarde/soumission ; réponses et snapshots JSON avec configuration du groupe ; synthèse des occurrences, exports CSV et véritable XLSX avec colonnes par occurrence/sous-champ et clés historiques. Les textes exportés XLSX sont des cellules texte, pas des formules. Le bandeau propose 3 styles, l’image et ses réglages existants ; aperçu, cartes, indicateurs, formulaires publics et confirmation modernisés.

Site Internet → Articles de presse : écran dédié, brouillons privés, date de parution, titre et média facultatifs, zéro/une/plusieurs équipes, lien HTTPS officiel facultatif, import multiple de 1 à 30 captures via AH’Assets (originaux), ordre modifiable, première capture utilisée comme miniature ; possibilité de sélectionner la médiathèque ou de publier uniquement un lien officiel. Publication via les tables/RPC éditoriaux existants : les articles apparaissent dans le flux Actualités, l’accueil (3 actualités récentes) et les fiches des équipes associées. Page article avec galerie non recadrée, visionneuse, navigation et accès à la résolution originale. Vérifier les droits de reproduction avant toute mise en ligne. Les articles de presse sont gérés séparément dans le Studio, mais restent des actualités sur le site public.

Contrôles : 298 tests Régie réussis (10 nouveaux), 22 modules de tests non chargés faute de dépendances PGlite/Cheerio, 4 ignorés ; Site 86/86 (2 nouveaux). Syntaxe de 260 sources et position des directives Next vérifiées, CSS analysé. Classeur généré relu avec openpyxl : compteurs, colonnes, texte avec zéro initial et texte commençant par = conservés sans formule. Le test d’intégration SQL ajouté à la suite existante reste non exécutable ici. Installation npm non aboutie ; builds Vite/Next et tests fonctionnels navigateur/Supabase non validés. Tester sur dev après migration : ouvrir un ancien QR, créer/publier le tournoi, refuser 3 et 9 joueurs, accepter 4 et 8, vérifier la synthèse et les exports ; créer un article club puis un article équipe avec 2 captures, modifier leur ordre, ouvrir sur mobile et vérifier le lien officiel, brouillon et publication. Commits : `v0.24.13 - Formulaires répétables et revue de presse` ; `v1.0.27 - Articles de presse et visionneuse`.
