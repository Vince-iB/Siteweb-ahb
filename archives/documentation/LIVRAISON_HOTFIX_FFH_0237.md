# Correctif ciblé FFH — Régie 0.23.7-hotfix.1 / site 1.0.7

Base : Régie 0.23.7 et site 1.0.6. Aucun changement de schéma ni de droits. Aucune modification du connecteur o2switch.

## Régie
- Un enrichissement partiel n'est plus silencieux : le bilan indique les champs manquants et conserve les données valides.
- Le diagnostic exportable inclut la couverture des champs, les noms et types de champs pertinents dans les composants, ainsi que le nombre de liens PDF et d'iframes de plan reconnus ; pas de valeurs nominatives ni de clé Google Maps exportée par ces ajouts.
- Pour une rencontre future, la mi-temps et la feuille PDF ne sont pas exigées.
- Le moteur d'extraction n'est pas présenté comme corrigé pour la salle ou le PDF : le HTML FFH réel reste inaccessible dans cet environnement.

## Site
- Intitulé lisible de la compétition au lieu du slug technique, journée si connue, suppression du séparateur orphelin et score/mi-temps non coupés sur mobile.
- Les permissions de publication des arbitres et des feuilles officielles sont inchangées.

## Déploiement
1. Différentiel site 1.0.7 sur 1.0.6, puis différentiel Régie 0.23.7-hotfix.1 sur 0.23.7 (branche dev).
2. Vérifier les builds Vercel ; ne pas relancer les migrations.
3. Régie > Administration > Sources FFHandball > N3M championnat > Fiches saison ; copier le diagnostic des anomalies.
4. Exécuter facultativement DIAGNOSTIC_N3M_LECTURE_SEULE.sql dans SQL Editor : SELECT uniquement. Repérer J13–J15, PDF importé/autorisé, et présence dans le snapshot public. Ne pas modifier les données à ce stade.

## Tests et limites
12/12 tests ciblés Régie ; 14/14 tests du site. Les tests site comprennent des contrôles statiques, pas de tests navigateur. Compilation complète et vérification HTML en production non réalisées (DNS/réseau indisponible). Les classements et les journées absentes restent à vérifier ; aucun correctif de leur extraction n'est annoncé.

Commits :
- 0.23.7-hotfix.1 - Diagnostic des fiches FFH partielles
- v1.0.7 - Lisibilite des fiches rencontres sur mobile
