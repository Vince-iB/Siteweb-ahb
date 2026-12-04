# Correctif FFH 2 — Régie v0.23.7-hotfix.2 / site v1.0.8

## Diagnostic fourni par le club (4 décembre 2026)
22 rencontres enregistrées, 13 avec une date et 9 sans date (J13 à J15, J17 à J22). Les fiches traitées remontent les arbitres et les scores à la mi-temps ; aucune salle, adresse, coordonnée ni URL PDF importée sur les lignes affichées. Le PDF est autorisé à la publication. Le RPC public historique exclut les dates nulles. Le diagnostic ne prouve pas si le serveur fédéral fournit des dates pour ces rencontres.

## Modifications
- La synchronisation courante planifie aussi les fiches sans date ; elle ne se limite plus à la fenêtre temporelle pour celles-ci.
- Lecture stricte de formats ISO et français et de champs explicitement liés au calendrier. Une date absente ne supprime pas une date connue, sauf report/annulation explicites. Une nouvelle date sans heure n'hérite pas de l'ancien horaire.
- Le lecteur des détails accepte les alias de salle et d'adresse, certains objets imbriqués et widgets dédiés de rencontre, ainsi que les liens PDF/iframes différés lorsqu'ils sont présents dans le HTML reçu. L'accès au HTML fédéral réel reste indisponible : ces nouveaux formats ne sont pas confirmés en production. Aucune valeur n'est inventée.
- Diagnostic étendu : champs pertinents, présence de l'hôte PDF et des embeds Maps, sans exposer de clé Google ou de données nominatives dans ces indicateurs.
- Le nouveau RPC public `ah_site_pending_matches` ne renvoie que les rencontres fédérales non datées et non scorées, publiables, d'équipes actives et de la saison courante (format d'engagement AAAA-AAAA, bascule en juillet). Les droits de diffusion PDF et arbitres sont conservés. Le snapshot historique n'est pas réécrit.
- Le site affiche ces rencontres dans « Dates à confirmer », avec journée, équipes et accès à la fiche. Elles ne sont pas prises pour un prochain match à date certaine dans le bandeau d'accueil. Si la date est importée ultérieurement, la rencontre rejoint le calendrier normal sans doublon.

## Installation
1. Sauvegarder la base. Exécuter `supabase/V0.23.7_HOTFIX2_PENDING_MATCHES.sql` (fonction additive, aucune modification de données).
2. Appliquer le différentiel cumulatif du site v1.0.8 sur v1.0.6 ou v1.0.7, vérifier Vercel.
3. Appliquer le différentiel cumulatif Régie v0.23.7-hotfix.2 sur v0.23.7 ou hotfix.1, branche dev, vérifier Vercel.
4. Administration > Sources FFHandball > N3M championnat : Synchroniser, puis Fiches saison si nécessaire. Vérifier la rubrique Dates à confirmer. Tester Classements et copier le diagnostic des anomalies si nécessaire.
5. En cas d'échec persistant, transmettre le contenu du bouton Copier le diagnostic (texte, pas une capture) pour la N3M. Le SQL de diagnostic dates/classement est facultatif et en lecture seule.

Commits :
- `v0.23.7-hotfix.2 - Synchronisation des rencontres non datees et diagnostic FFH`
- `v1.0.8 - Affichage des rencontres dont la date reste a confirmer`

## Limites
Les tests ciblés de la Régie (19 cas) et les tests du site (16 cas, certains statiques) ont réussi. L'analyse syntaxique des fichiers modifiés a réussi. Le test d'extraction HTML exige Cheerio, absent de l'environnement ; la compilation Vite/Next.js, l'exécution PostgreSQL du RPC et la recette FFH réelle ne sont pas validées. La récupération des salles, des PDF et des classements reste à confirmer ; les dates absentes ne sont pas fabriquées. Les résultats restent inchangés. Aucun changement o2switch ni variables Vercel.
