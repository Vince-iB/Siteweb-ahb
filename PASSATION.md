# PASSATION — Site public Avignon Handball

Carnet de liaison entre Claude et ChatGPT. **À lire avant toute intervention, à mettre à jour après.**
Dernière mise à jour : 26 décembre 2026, par Claude.

> **Ce dépôt est public.** Ne jamais écrire ici de secret, de donnée personnelle ni de détail de sécurité. Ces sujets vont dans le `PASSATION.md` de la Régie, dont le dépôt est privé.

## État actuel

| | Version | Branche | Commit |
|---|---|---|---|
| Production | v1.2.5 — Finitions publiques et filtres partenaires | `main` | dernier commit de `main` |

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
| v1.2.6 : vitesse et ouverture du calendrier | Claude | `claude/vitesse-calendrier` | Prêt à tester, mise en production non autorisée |

## Migrations SQL

- La base est commune avec la Régie. La plupart des migrations sont dans le dépôt de la Régie, cinq sont ici dans `supabase/migrations/`.
- **Ne pas lancer `supabase db push`** : les numéros de fichiers ne correspondent pas tous à l'historique Supabase.
- En attente : aucune connue.

## Tests (26 décembre 2026)

- v1.2.5 : 165 tests, 165 réussis.
- `.github/workflows/tests.yml` les lance à chaque envoi de code, sur toutes les branches, sauf si seuls des `.md` ou `archives/` changent. Résultat dans l'onglet Actions de GitHub. La compilation est contrôlée par Vercel.
- Un échec n'empêche pas Vercel de déployer : **attendre le vert avant de fusionner dans `main`**.
- Déploiements Vercel v1.2.4 et v1.2.5 : prêts.
- Pas de recette dans le navigateur lors de ce contrôle.

## Anomalies connues

Aucune connue côté tests.

## Lecture des données (v1.2.6)

- Les fonctions Vercel tournent à Paris (`vercel.json`), près de la base.
- Les lectures publiques sont gardées 60 s, partagées entre visiteurs (`src/lib/publicCache.ts`). Une valeur de plus de 10 min n'est jamais affichée : elle est relue. Une erreur n'est jamais gardée.
- Un changement fait dans la Régie, retrait compris, peut donc mettre jusqu'à 10 min à apparaître. Stages, contact, trajets et attestation des labels restent lus en direct.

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
| 26/12/2026 | Claude | Création de ce fichier. Aucun changement du site ni de la base. |
| 26/12/2026 | Claude | Documentation réécrite (README, AGENTS, historique), anciennes notes dans `archives/`, `.gitignore` ajouté. Aucun changement du site ni de la base. |
| 26/12/2026 | Claude | v1.2.5 mise à jour avec `main` et publiée après accord. Aucun SQL. |
| 26/12/2026 | Claude | Trois tests dépassés adaptés au code actuel, tests lancés automatiquement par GitHub. Site et base inchangés. |
| 27/12/2026 | Claude | v1.2.6 sur branche : fonctions à Paris, lectures gardées 60 s, calendrier ouvert sur la prochaine semaine jouée, deux images allégées. Aucun SQL, non publiée. |
