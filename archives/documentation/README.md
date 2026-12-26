# v1.2.4 — Transition de navigation

Écran de chargement dédié bleu nuit et or, tête de loup existante, animation CSS discrète déclenchée après 180 ms pour les chargements persistants. Hauteur réservée sous l’en-tête pour éviter la remontée du pied de page dans le contenu, état accessible et animations réduites selon les préférences système. Aucun délai artificiel, changement des données, SQL, Régie ou dépendance.

# v1.2.3 — Finitions audit public

Pages Rejoindre, Contact, Stages : renseignements vérifiés, accès directs, SEO et lecture des données ciblée. Footer et sitemap mis à jour en respectant la visibilité de La Horde. Contenus éditoriaux complétés directement dans le CMS ; aucune date de stage, modalité de licence ni mention réglementaire non confirmée inventée.

# v1.2.2 — La Horde

Page supporters `/supporters` noir et or, logo et exemples fournis par le club. Rubriques configurables et masquables individuellement, ordre, texte, visuels, liens, accès accueil et menu. Carte historique `/la-horde` conservée. Administration : Studio Web → Vie sportive → La Horde (admin/manager). Migration Régie `V0.26.3_LA_HORDE.sql` nécessaire. Les rubriques non publiées sont protégées par RLS ; les images statiques et les médias publics restent accessibles par leur URL.

# v1.1.13 — Nos labels FFHandball

Gestion du catalogue fédéral de dix labels dans Studio Web → Vie sportive → Labels ; huit distinctions publiées selon l’attestation officielle, deux masquées. Logo officiel, accroche, texte détaillé, ordre, statut de publication et attestation configurables. Aucune période ou année affichée dans les interfaces ; le PDF officiel reste intact. Page /labels avec composition asymétrique bleu nuit/ivoire, menu Le club et rappel accueil. Migration Régie `V0.25.23_LABELS.sql` ; droits CMS existants conservés, lecture publique limitée aux labels publiés. Logos issus de la page fédérale officielle.

# v1.1.12 — Fiche rencontre : contraste et forme récente

Panneaux lieu et arbitrage, boutons externes et comparatif avant-match en bleu nuit, textes et liens contrastés. Forme récente intégrée à la dernière ligne du comparatif, pastilles V/N/D du plus ancien au plus récent, chargement automatique via la source fédérale validée existante ; état indisponible explicite. Pastille restauration, agenda, cartes, liens et données inchangés. Aucun SQL ni dépendance.

# v1.1.11 — Cartes matches et résultats des équipes

Les onglets Prochains matchs et Résultats réutilisent exactement le modèle 50/50 de la vue d’ensemble : informations et actions à gauche, adversaire et score centrés à droite, lieu harmonisé, issue du match à gauche. Les rencontres au côté non identifié restent affichées avec les deux clubs et leur score fédéral ; les listes générales, liens retour, données et fiche match restent inchangés.

# v1.1.10 — Fiches équipe et match, fond bleu nuit

Les encarts de synthèse d'équipe passent à deux colonnes de largeur égale, avec davantage d'espace pour le nom adverse et un score plus grand. Fond général bleu nuit de l'accueil sur les deux fiches, contrastes adaptés ; panneaux intérieurs et pastille restauration validés en v1.1.9 conservés. Aucun changement de données, de Régie ou de dépendance.

# v1.1.9 — Fiches équipe et rencontre

Résumé équipe : colonne informations élargie, itinéraire sans coupure, résultat à gauche, adversaire et score centrés. Lieu harmonisé à l’affichage uniquement. Fiche rencontre : fond gris bleuté/ivoire, pastille restauration avec loup agrandi, sur la ligne agenda et en léger recouvrement du lieu ; adaptation sur mobile. Aucun changement de données, dépendance, migration ou Régie.

# v1.0.57 — Encadrement des fiches équipes (recette)

- Coach principal en premier, adjoints selon la chronologie de leur affectation enregistrée, autres fonctions ensuite. L’identifiant et la date d’une affectation sont conservés lorsqu’un membre du Staff est modifié. Les dates antérieures déjà remplacées ne peuvent pas être reconstituées.
- Les photos autorisées restent prioritaires ; en leur absence ou si le chargement échoue, l’avatar loup déjà sélectionné dans le référentiel Staff (ou l’avatar par défaut h1 identique à l’organigramme) s’affiche. Aucun nouveau visuel, aucune modification des autorisations, des autres onglets ou des autres pages.
- Migration partagée `supabase/migrations/20261218230000_site_team_staff_order.sql` : remplace les deux RPC existantes en préservant leurs droits, leurs conditions de publication et les affectations existantes. Aucune colonne ni dépendance ajoutée.

# v1.0.56 — Écussons sportifs (recette)

- Classements et rencontres : recours au composant d’écusson commun, y compris si aucun logo n’est renseigné, si la valeur est un simple nom de fichier ou si le chargement échoue. Réutilisation du blason avec ballon existant, sans ajout de fond, dimensions uniformes et proportions préservées.
- Logos enregistrés et accessibles conservés ; aucun logo téléchargé, généré, remplacé ou modifié en base. AH’Week-end affiche aussi le secours si le logo de notre équipe manque, sans déduire une équipe lorsque le côté n’est pas identifié.
- Aucun SQL, aucune dépendance ; données et statistiques inchangées.

# v1.0.55 — Continuité des phases sportives (recette)

- Onglet Stats : saison complète et filtres par identifiant de poule même avant publication du classement, changement de phase indiqué lorsqu’il est successif. Les coupes parallèles ne sont pas assimilées à un changement de phase.
- Classements : ordre des phases en cours puis historique, classement indépendant pour chaque poule, sans addition des points.
- Migration commune côté Régie v0.25.14 (métadonnées phase et poule sur le calendrier public existant). La fiche équipe et ses données restent inchangées hors de ces évolutions.

# v1.0.54 — Page des conventions : finition institutionnelle

- Composition dédiée bleu nuit et or, logos sur bandeau bleu clair sans fond individuel, repères sportifs structurés, boutons vers les équipes et liens vers les installations. Adaptation mobile ; les fiches équipes conservent leur présentation habituelle.
- Rédaction factuelle destinée aux visiteurs ; retrait des notes de recherche et des deux blocs de liens externes. Aucun palmarès non vérifié.
- Les écussons proviennent exclusivement du référentiel des clubs : aucune image de remplacement. Si le logo enregistré ne peut pas être affiché, le nom du club reste visible. Les deux substitutions JPEG ont été annulées, sans supprimer les anciens identifiants de logo.
- Aucune migration de schéma ; gestion de la visibilité des clubs inchangée.

# v1.0.53 — Site institutionnel : séparation Régie / public

- Retrait de l’export Instagram des bilans et cartes de l’accueil, ainsi que du générateur PNG spécifique au site public. Les cartes, résultats, statistiques et filtres publics sont conservés.
- Agenda des équipes : retrait de la mention erronée d’environnement de test et de connexion Vercel sur le domaine public ; abonnement et téléchargement ICS inchangés.
- Reformulation des messages techniques sur l’accueil, les fiches équipes, les classements, les cartes et les actions citoyennes.
- Aucun changement de données, de structure Supabase, de design général ou de fonctionnalités de la Régie.

# v1.0.52 — Conventions et finitions du site

- Conventions : présentation des deux ententes U17F et U18M, logos du référentiel, repères sportifs sourcés et liens vers les équipes et installations. Contenu éditable dans la Régie ; visibilité des clubs conservée par le RPC existant. Les photographies d’archives et les palmarès non vérifiés ne sont pas publiés.
- Audit : nombre d’équipes séniors calculé sur la liste réelle, dédoublonnage du nom de la ville dans les liens d’installation, URL canonique sans slash final, année de création retirée des métadonnées en attendant validation.
- Aucune migration de schéma requise.

# v1.0.22 — Organigramme, staff et calendrier (base v1.0.21)

Régie associée v0.24.4, migration `V0.24.4_ORGANIGRAMME_COACHS.sql` requise pour l’ordre des lignes et l’affichage des équipes. Site public : cartes de largeur et hauteur uniformes, staff du Projet Club avec portraits carrés plus grands et nom/fonction/équipes en dessous. Les rangées se replient sur petit écran ; les anciens réglages de taille ne sont plus utilisés. Un membre avec plusieurs titres au sein d’une catégorie apparaît une seule fois (premier placement retenu). Les équipes actives sont reprises des affectations Staff. Les catégories vides restent masquées.

- Calendrier et fiche match : écusson de handball générique si logo absent, invalide ou non chargé ; journée à confirmer triée numériquement, y compris en mode saison complète.
- Paroles de coach : photo récupérée via le rattachement au référentiel et l'autorisation de publication existante, sans recréer la contribution.
- Tests : 71/71 réussis, syntaxe valide. Build Next non validé, SQL non exécuté, recette visuelle à réaliser.

# v1.0.21 — Actualités, dégradés et organigramme (base v1.0.20)

Régie associée v0.24.3 et migration `V0.24.3_VIE_DU_CLUB_ORGANIGRAMME.sql`. Déployer sur recette avant main.

- Accueil : actualités et paroles des coachs dans le même flux, 3 contenus récents triés, dédoublonnage par coach_ref. Pied de page 4 colonnes sur grand écran, retrait du lien Paroles de coachs ; archive toujours accessible par les liens existants.
- Dégradés : 8 directions, fonds natifs et libres, réglages compatibles avec les anciennes pages.
- Organigramme : catégories, titres et ordre configurables depuis la Régie, lignes distinctes, catégories vides masquées, niveaux de coachs conservés. Les portraits restent soumis aux autorisations existantes.
- Site : 68/68 tests, syntaxe vérifiée ; build Next non validé, migration non exécutée, pas de déploiement.

# v1.0.20 — Édition directe, partenaires et contact (base v1.0.19)

Régie associée : v0.24.2. Aucun SQL supplémentaire, aucune intervention o2switch. Déployer les deux applications avant de publier les nouvelles compositions.

- Studio : suppression persistante/restauration des sections d’origine, édition textuelle directe dans l’aperçu authentifié par les contrôles d’origine et de source du protocole existant ; les modifications restent dans le brouillon. Les champs non équipés restent modifiables depuis leur panneau ou référentiel habituel. Aucun HTML édité n’est enregistré.
- Partenaires : dimensions de logos inchangées ; survol et focus clavier avec fond ivoire, liseré/ombre dorés et léger déplacement sur ordinateur (mouvement désactivé si demandé).
- Contact : les champs ne sont plus désactivés à cause d'un contrôle de santé initial ni de l'indisponibilité des autres données du site. Le diagnostic de réception est asynchrone, l'envoi reste contrôlé par l'API ; les erreurs sont explicites, la confirmation dépend de l'enregistrement. Une section masquée ou supprimée doit être restaurée dans la Régie. La réception réelle dépend toujours de `REGIE_URL`, `SITE_CONTACT_TOKEN`, des clés serveur Supabase et de la migration existante. Resend est requis pour la notification email, pas pour l'enregistrement. Aucun secret à transmettre ni placer dans une variable publique.
- Contrôles : 66/66 tests ; vérification syntaxique des sources modifiées commune aux deux applications ; CSS de l'éditeur vérifié sur DOM isolé Chromium. Build Next non exécuté (dépendances absentes, cache npm incomplet) ; aucun déploiement ni message réel envoyé. Vérifier la recette sur Vercel.

> Les notes ci-dessous concernent des versions antérieures.

# Site v1.0.16 — Audit public et carrousel multimédia

Base site v1.0.15 / Régie v0.23.10-hotfix.5 ; livrer avec la Régie v0.23.11, son SQL unique et le connecteur AH’Assets 1.1.0 pour importer les vidéos. Voir le guide de livraison unique. Branches preview avant main.

- Navigation hiérarchique administrable, ordinateur/mobile ; adoption explicite de la nouvelle arborescence pour les menus CMS existants. Pied de page : version sur la dernière ligne. Accueil : chiffres de saison avec valeurs manuelles facultatives, noms courts des clubs liés dans le référentiel, navigation précédent/suivant, équipes fanions, carrousel mixte photos/vidéos avec huit effets, réglages par défaut et par bannière, pause/son à la demande, image de secours et réduction des animations selon préférences. Les vidéos doivent être encodées avant import (pas de transcodage serveur).
- Projet club : frise, galerie et rubriques techniques éditables, labels, staff et installations ; cartes numérotées et colorées, photo principale et galerie agrandissable, carte, itinéraires. Organigramme bleu nuit, catégories multiples, portraits autorisés. AH’KADÉMIE : Babyhand et U9, U11/U13, U15/U17/U18 ; carte et fiche des activités indépendantes. Les noms courts non renseignés utilisent le nom fédéral. Photos et coordonnées privées restent protégées par les autorisations existantes.
- Entraînements : filtres équipe/activité, trois vues et couleurs de gymnases. Fiches équipes : logo redondant retiré, galerie indépendante, actualités et paroles. Actualités : fil chronologique avec paroles de coach (date de publication Studio si disponible). Matchs : semaine, dates libres ou saison, résultats séparés ; rencontres non datées conservées. Page partenaires et structure de la fiche match préservées.
- 53/53 tests réussis ; 83 fichiers source analysés syntaxiquement et 219 imports internes résolus. Build Next non vérifié (dépendances absentes, registre npm inaccessible) ; pas de recette graphique complète ni accès aux données réelles. Tester la Preview et les autorisations avant main.

> Les notes historiques ci-dessous ne sont pas des instructions supplémentaires.

# Site v1.0.15 — Retouches staff, organigramme, installations et carte

Base site v1.0.14 / Régie v0.23.10-hotfix.5. **Uniquement le dépôt du site** : appliquer le ZIP différentiel décompressé dans le dossier local sur la branche Preview, commit `v1.0.15 - Retouches staff, organigramme et installations`, puis pousser. Aucun SQL, changement Régie, o2switch ou paramètre Vercel. Le ZIP complet est une solution de secours, non une seconde étape.

- Organigramme : Bureau directeur (intitulé usuel choisi, à confirmer selon les statuts du club), Conseil d’Administration, Coachs, Bénévoles ; catégories vides masquées. Niveaux 1 et 2 dans une seule catégorie, rangées séparées sans intitulé de niveau ; cartes et portraits plus grands pour le niveau 1. Titres facultatifs conservés, sans libellé administratif de niveau. Photo publique autorisée depuis Studio Web → Organigramme ; sinon silhouette neutre, même en cas d’image indisponible. Aucun changement de confidentialité.
- Lien Organigramme ajouté à la navigation sur ordinateur et mobile, sans doublon avec une entrée CMS existante. Les autres liens sont conservés ; refonte globale des menus non incluse.
- Installations : photo principale carrée à gauche dans le cartouche bleu nuit sur la page Projet club et les fiches installations. Aucun média inventé. Commandes de carte en SVG bleu nuit et or ; comportement du zoom et des déplacements conservé.
- Vérifications : 50/50 tests, syntaxe de 80 fichiers source et 212 imports internes validés. Contrôle Chromium isolé des styles de cartes et boutons à 1280, 768, 390 et 320 px : pas de débordement, photo carrée à gauche, portrait niveau 1 plus grand. Ce n’est pas un rendu complet Next. Build Next non validé, npm ci hors ligne bloqué par les dépendances absentes. Tester la Preview avant fusion.

> Les notes ci-dessous sont historiques ; elles ne sont pas des étapes supplémentaires.

# Livraison cosmétique — Régie v0.23.10-hotfix.5 / Site v1.0.14

La livraison unique remplace les instructions de déploiement des hotfix précédents. À partir de la Régie v0.23.10 ou hotfix.2/4 et du site v1.0.13 : sauvegarder la base puis appliquer le SQL unique fourni dans le paquet, et déployer les deux différentiels. Les réparations des horaires et des trois paroles déjà effectuées ne sont pas à rejouer. Publication des paroles exclusivement depuis le Studio, à la dernière image confirmée (hotfix.4 conservé).

- Interviews : cartes et pages détaillées, questions/réponses, photo collective publiée, portrait du coach autorisé dans l'organigramme ; pas de diffusion des réponses privées. Les textes restaurés restent inchangés.
- Studio Web → Apparence → Identité → Logo principal (en-tête du site). Nouveaux imports du CMS public dirigés vers AH’Assets o2switch sans repli silencieux ; aucun déplacement des anciennes images. Les circuits spécialisés hérités hors CMS peuvent encore utiliser Supabase. Aucun changement PHP o2switch.
- Studio Web → Organigramme : Bureau, CA, Coach niveau 1 (salariés/BPJEPS/service civique), Coach niveau 2 (bénévoles), Bénévoles. Titre facultatif, même personne dans plusieurs catégories. Les anciens statuts génériques staff/coaches restent à classer, sans déduction de leur niveau ; non affichés publiquement tant que non reclassés. Le staff public groupe les deux niveaux, cartes plus grandes pour niveau 1. Les catégories vides sont masquées.
- Installations : suppression de la carte héritée en dur ; liens vers les fiches du référentiel public et carte pour les coordonnées enregistrées. Entraînements : planning compact coloré par gymnase, créneaux repliables, vues Semaine et Liste conservées. Pas de modification de la fiche match publique.
- Comptes : contrôle de l'identité Auth réelle et du mot de passe temporaire ; communication du véritable identifiant de connexion. Vérification du password grant si SUPABASE_PUBLISHABLE_KEY ou VITE_SUPABASE_PUBLISHABLE_KEY côté serveur est disponible ; sinon vérification effective à réaliser manuellement. Aucun changement des identités existantes. Cause réelle du compte signalé non confirmée.
- Recette locale : Régie 36/36 ciblés, suite globale 211 réussites et 22 échecs de chargement (pglite/cheerio manquants) ; site 45/45. Analyse syntaxique réussie. Aperçu Chromium isolé du planning avec 37 créneaux aux largeurs 1280, 768, 390 et 320 px : pas de débordement, détails ouvrables. Ce n'est pas un rendu complet Next. Compilations Vite/Next non validées (dépendances indisponibles, npm ci hors ligne impossible). SQL, stockage o2switch et connexion Auth réels à vérifier sur l'environnement de déploiement. Aucun déploiement réalisé.

> Les instructions historiques ci-dessous ne sont pas des étapes supplémentaires pour cette livraison.

# Site v1.0.13 — Contact public et identité sportive des fiches équipes

Base v1.0.12 ; Régie v0.23.10 et migration `V0.23.10_CONTACT.sql` requises. Mettre à jour les deux applications ensemble. Pas de nouvelle dépendance ni intervention o2switch. Le pied de page affiche automatiquement la version depuis package.json.

- Contact : présentation bleu nuit/or, formulaire plus accessible, motifs administrables, coordonnées publiques des commissions, contrôle de prise de connaissance de la confidentialité, compteur de caractères, prévention double-clic, confirmation uniquement après enregistrement. Les messages sont envoyés à la Régie via le proxy serveur existant ; aucune clé privilégiée sur le site. L'e-mail est un traitement secondaire suivi en Régie. Pas de promesse de réception effective de l'e-mail. La page confidentialité comporte un texte de base dédié au formulaire lorsqu'aucun contenu CMS n'est déjà publié ; le club doit compléter et valider sa politique générale.
- Paramétrer dans Vercel site `REGIE_URL` et `SITE_CONTACT_TOKEN` (identique au secret serveur de la Régie). Ne pas mettre RESEND_API_KEY ni SUPABASE_SECRET_KEY dans le site. Les coordonnées générales restent modifiables depuis Studio Web. Les horaires de bureau et le délai de réponse auparavant statiques ne sont plus annoncés ; adresse de la salle issue du référentiel lorsqu'elle est publiée.
- Fiche équipe : bilan bleu nuit avec couleurs sémantiques, barre de répartition victoires/nuls/défaites et différence de buts ; photo collective en grand sans changement du média en base ; encadrement sur fond sombre, actualités plus contrastées. Les styles sont limités à `.ah-team-page`. Les quatre onglets, la fiche match v1.0.11, les encarts matchs et les partenaires restent fonctionnellement inchangés.
- Tests : 40/40 site, 85 fichiers analysés syntaxiquement et CSS valide. Aperçu HTML reproduisant les styles vérifié sur Chromium aux largeurs 1280/390/320 px, pas de débordement. Compilation Next non exécutée (dépendances indisponibles), rendu Next réel et intégration Supabase/Resend à vérifier en Preview.

Commit : `v1.0.13 - Contact public et identité sportive des fiches équipes`.


---

Versions précédentes (historique) :

# Site public v1.0.11 — Refonte des fiches de rencontre (5 décembre 2026)

Correctif autonome côté site, préparé sur la v1.0.10. La prochaine évolution fonctionnelle de la Régie reste v0.23.10 (formulaires, contacts, messages, notifications). Ne pas confondre la version du site et celle de la Régie. Aucune nouvelle migration Supabase ni variable Vercel ; si la v0.23.9 n'est pas encore déployée, appliquer d'abord son SQL et son différentiel selon le guide ci-dessous.

- Une fiche compacte sans grand bandeau redondant : score, mi-temps, compétition, équipe et retour calendrier en haut. Navigation vers l'équipe dans un lien identifié par son nom.
- Lieu de rencontre : adresse, miniature OSM visible (tuiles chargées paresseusement), agrandissement dans une fenêtre modale, commandes de zoom/déplacement/recentrage. Attribution OSM visible dans les deux tailles. Les installations conservent leur carte à la demande.
- Google Maps et Waze : actions nommées avec icônes, liens distincts ; à l'extérieur Google Maps reprend le départ de référence du trajet, Waze démarre à la position actuelle. Pas de GPS ou de trajet inventé. Si la RPC trajet est indisponible, la fiche publique existante fournit l'adresse et le GPS disponibles ; une adresse sans coordonnées conserve les liens de navigation mais pas de faux repère.
- Arbitrage : noms ou « Arbitres à confirmer », accès PDF et fiche fédérale dans la même section, sans modifier les règles de publication des liens. Les liens non disponibles ne sont pas cliquables. L'icône FFH reprend le coq extrait du visuel Ligue déjà présent (emblème partagé, pas le bloc-marque national complet) ; remplacer par le fichier officiel autorisé si disponible.
- Footer : version du **site** lue dans `package.json` au build et transmise depuis le layout, affichée en petit à côté d'AVIGNON HANDBALL ; aucun commentaire de commit ni numéro de Régie supposé.
- Diagnostic v0.23.8-hotfix.1 transmis : 2 sources complètes, 15 avec réserves, 0 échec de source, 3 désactivées ignorées, 179 avertissements et 16 échecs complémentaires. U11 : 22 identifiants de fiches en commun entre #1 et #2 ; U13 mixtes : 20. Ne pas supprimer les données existantes sur ce seul constat ; contrôler l'identité fédérale et les rattachements. U13F : 8 fiches HTTP 404, 1 classement HTTP 404 et 1 extraction de statistiques sans bloc reconnu. Les U11 et U13 mixtes totalisent les 6 autres échecs complémentaires. Le moteur fédéral n'a pas été modifié dans ce correctif visuel.

Validation locale : 31/31 tests de logique/contrat, 78 sources JS/JSX/TS/TSX/MJS analysées sans erreur de syntaxe. Build Next non exécuté (binaire/dépendances absents). Vérifier sur Vercel : J9 à domicile, match extérieur avec trajet, match sans GPS/date, liens réels, version du footer, affichage mobile, ouverture/fermeture de la carte. Pas de validation live de Supabase ou des tuiles dans cet environnement.

---

# Historique v0.23.9 / site v1.0.10 — 5 décembre 2026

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

# Historique — préchargement v0.23.9 / site v1.0.10 — 5 décembre 2026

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


## Correctif éditorial v0.23.9-hotfix.1 / site v1.0.12

- Entraînements : ouverture depuis le planning, enregistrement explicite (conserve le statut), validation détaillée des références avant publication. Les valeurs d'origine du PDF restent consultables ; sélection des coachs Régie, noms supplémentaires saisis individuellement, sélection des gymnases du référentiel. Les noms supplémentaires restent réservés au planning, jamais au staff. Les coordonnées du staff public nécessitent une autorisation distincte.
- Partenaires : nom public personnalisable, logo conservé, photo existante conservée, jusqu'à 12 images supplémentaires, mise en gras du texte. Les rattachements d'équipes restent gérés dans le CRM pour la priorisation des logos ; aucune liste publique des équipes soutenues.
- Site : accès Entraînements dans la navigation, pages partenaires avec galerie agrandissable, fiches équipes à quatre onglets, bilan sportif calculé sur les résultats attribuables, encarts matchs plus compacts et icône de fiche match. La fiche match v1.0.11 est conservée.
- Migration additive `supabase/V0.23.9_HOTFIX1_EDITORIAL.sql` à exécuter après v0.23.9, avant les deux déploiements. Ne pas réimporter les créneaux existants. Aucun paramètre Vercel ni changement o2switch supplémentaire.
- Tests locaux : 36 tests ciblés Régie et 37 tests site réussis ; suite globale Régie 160 réussis, 22 échecs de chargement (dépendances manquantes). Builds Vite/Next et exécution réelle de la migration non validés localement. Vérifier le rendu et la réduction visuelle des encarts sur Vercel.

### v1.0.17 — Stages Performance et Un club engagé
Base v1.0.16 ; migration Régie v0.23.12 obligatoire. Les routes `/stages-performance` et `/un-club-engage` présentent les contenus publiés depuis le Studio Web, avec pages détaillées et galeries. Les stages terminés restent consultables. L'inscription est le formulaire existant de la Régie intégré dans la fiche (lien externe de secours), avec paiement Billetweb si configuré. `REGIE_URL` doit être l'origine HTTPS de la Régie. Aucune clé Billetweb côté site. 57 tests réussis ; compilation Next et test réel de paiement à réaliser sur preview.


## v1.0.19 — Recette site Internet / Régie 0.24.1
- Entraînements : filtre coach/équipe, édition et création des séances hebdomadaires, révision des disponibilités en cas de changement, lien collectif après activation individuelle.
- Familles : portail compact, véhicules SVG interactifs avec réservation contextuelle, covoiturage intégré, fermeture explicite des rencontres passées, contributions facultatives illustrées, récapitulatif sans noms publics et feuille de match compacte.
- Studio Web : fonds dégradés, couleurs par module et champ textuel déclaré, autorisation explicite des portraits dans Coachs, diagnostic d'import et publication des PDF/arbitres.
- Site : intitulés de compétition issus de l'engagement, noms des entraîneurs issus du référentiel, scores centrés, cartes gymnases dépliables et partenaires de dimensions identiques.
- Migration additive V0.24.1_RECETTE.sql. Aucun écrasement massif, pas de réinstallation des médias.
- Contrôles : 250 tests Régie et 64 tests site réussis ; 22 suites Régie impossibles à charger (13 pglite, 9 cheerio), un test d'intégration SQL ignoré. 822 imports internes et 32 sources modifiées vérifiés. Contrôle de rendu isolé avec Chromium à 360/390/768/1440 px, sans défilement horizontal. Compilation Vite/Next et tests réels Supabase/Billetweb non effectués. Pas de paiement minibus activé ; contact et PDF fédéraux à contrôler sur l'environnement réel.

### v1.0.23 — Organigramme
Les catégories de base manquantes sont restaurées dans la liste d’affichage, sans modifier les affectations. Les catégories historiques de coachs restent compatibles. La configuration des catégories est visible dans Studio Web → Vie sportive → Organigramme. Aucune nouvelle migration ; les migrations v0.24.3 et v0.24.4 restent nécessaires.


## v1.0.24 — Organigramme : fonctions dorées et liens équipes

Base v1.0.23. Les noms restent blancs sur les cartes foncées ; titres et fonctions affichés en or. Les équipes affectées et présentes dans le référentiel public sont des liens individuels vers `/equipes/[id]`, avec encodage de l'identifiant et focus visible. Composant partagé avec le Staff : liens bleus sur fond clair, sans changement des catégories, lignes, positions ou autorisations photo. Hauteur uniforme de 216 px dans l'organigramme pour accueillir les liens. Aucun SQL, dépendance ou variable supplémentaire. 76/76 tests réussis, dont contrôle de toutes les directives client/serveur dans `src`. Compilation Next non validée (dépendances absentes) ; vérifier sur Vercel Ready puis cliquer les liens des coachs multi-équipes. Commit proposé : `v1.0.24 - Organigramme titres or et liens équipes`.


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


### v1.1.0 — Navigation publique
- Bandeau identité/encadrement avant les statistiques, quatre familles d’onglets avec anciens liens conservés.
- Retour des fiches de rencontre contextuel, filtres et période encodés dans l’URL, destinations internes validées.
- Annuaire équipes/activités, accès classements, actualités préfiltrées, page Horde dédiée, accès Rejoindre.
- Lecture du menu séparée du chargement sportif, carte de la Horde sortie de l’accueil, déplacement chargé en différé. Aucune mise en cache persistante des données publiques sensibles ou sportives.
- Aucune migration supplémentaire ; dépend de la migration staff v1.0.57 déjà appliquée. Recette preview requise avant production.

### v1.1.1 — Navigation et confort de lecture (recette)
- AH’Week-end en heure Europe/Paris : résultats précédents jusqu'au premier match joué/présumé terminé (60 min après le coup d'envoi en l'absence de score), attente distincte des scores fédéraux. Trêves sans écran vide.
- Annuaire Seniors et AH’KADÉMIE, cartes compactes, encadrement et bilan sportif dans le bandeau équipe, onglets accessibles, résultats à gauche, agenda dans Matchs, légende des classements et maintien des phases de championnat.
- Installations, entraînements, histoire/palmarès, conventions, actualités et partenaires réorganisés; cartes des partenaires et localisation sur fiche lorsque disponible; bilan et carte du week-end regroupés. Les visuels absents utilisent les références locales; aucune donnée sportive ou personnelle modifiée.
- Lectures RPC par rubrique, déduplication par requête; aucun nouveau cache persistant de données publiées. Les contenus manquants demeurent à renseigner dans la Régie.

### v1.1.2 — Affichage des documents fédéraux (recette)
- Options de feuille de match, arbitres et compositions activées par défaut côté Régie ; une option décochée disparaît entièrement du site. Les permissions individuelles restent requises. Le lien vers la fiche fédérale reste indépendant. Migration partagée Régie v0.25.15 déjà appliquée à la base.

## v1.1.3 — Fiches équipe, descriptions et photos de match (recette)
- Bandeau photo/encadrement indépendant du texte, hauteur pilotée par la photo ; adjoints compacts et défilement interne.
- Matchs de l’équipe : adversaire seul, domicile/extérieur et score du point de vue de l’équipe ; liste club inchangée. Annuaire bleu et or.
- Mise en forme limitée et interprétée sans HTML : gras, italique, souligné, couleurs hexadécimales et six polices. Les anciens textes restent inchangés. Activer les mises en forme seulement après promotion coordonnée du site et de la Régie, car les anciens affichages peuvent afficher les balises.
- Photos : dépôt volontaire selon les horaires de la rencontre (Paris), code individuel par rencontre, JPEG 1 400 px / 350 ko max, validation par administrateur, galerie et retrait. Dépend de la migration Régie v0.25.17. Aucun dépôt ouvert par défaut.


## v1.1.4 — Éditeur de descriptions

- Taille de 10 à 48 px, police et couleur appliquées immédiatement ; aperçu local clair/foncé dans la Régie.
- Catalogue des polices actives de la Régie, sur le stockage public existant. Rendu compatible sur le site ; anciens styles conservés.
- Pas de migration ni de dépendance. Tests ciblés du moteur de texte réussis ; contrôle visuel authentifié à faire.


## v1.1.14 — Un club engagé et attestation privée

Page publique des quatre engagements, administration des textes, visuels, chiffres clés et actualités liées. Le certificat de labellisation est privé par défaut, publication explicite depuis la Régie. Migration V0.25.24_ENGAGEMENTS.sql.


## v1.1.15 — Accueil : contraste des catégories

Correctif strict de la section « Trouve ton handball » : cadres de groupe ivoire, titres de groupe bleu nuit, cartes bleu nuit, titres or et descriptions ivoire sans double fond. Logos, disposition, données CMS et autres pages inchangés. Aucun SQL ni dépendance.
