# PASSATION — Site public Avignon Handball

Carnet de liaison entre Claude et ChatGPT. **À lire avant toute intervention, à mettre à jour après.**
Dernière mise à jour : 26 décembre 2026, par Claude.

> **Ce dépôt est public.** Ne jamais écrire ici de secret, de donnée personnelle ni de détail de sécurité. Ces sujets vont dans le `PASSATION.md` de la Régie, dont le dépôt est privé.

## État actuel

| | Version | Branche | Commit |
|---|---|---|---|
| Production | v1.2.4 — Transition de navigation | `main` | `7afcbd3` |
| Aperçu à valider | v1.2.5 — Finitions publiques et filtres partenaires | `preview-finitions-125` | `4ce43e8` |

- Application Next.js, déployée par le projet Vercel `siteweb-ahb`.
- Les contenus sont administrés dans la Régie. Éviter toute double saisie.
- La v1.2.5 a un seul commit d'avance sur la production, sans SQL ni nouvelle dépendance.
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
| v1.2.5 — Finitions publiques | ChatGPT | `preview-finitions-125` | En attente de recette mobile et ordinateur |
| Rangement du dépôt et réécriture de la documentation | Claude | `claude/nettoyage` | Terminé, en attente d'accord pour `main` |

## Migrations SQL

- La base est commune avec la Régie. La plupart des migrations sont dans le dépôt de la Régie, cinq sont ici dans `supabase/migrations/`.
- **Ne pas lancer `supabase db push`** : les numéros de fichiers ne correspondent pas tous à l'historique Supabase.
- En attente : aucune connue pour la v1.2.5.

## Tests (26 décembre 2026)

- v1.2.4 : 162 tests, 158 réussis, 4 échecs.
- v1.2.5 : 165 tests, 162 réussis, 3 échecs, tous déjà présents en v1.2.4.
- Déploiements Vercel v1.2.4 et v1.2.5 : prêts.
- Pas de recette dans le navigateur lors de ce contrôle.

## Anomalies connues

Trois tests cherchent un texte précis qui n'est plus dans le code. Ils semblent dépassés par les refontes, à confirmer avant de les modifier :

1. `tests/navigation-110.test.mjs` — « navigation et chargement public »
2. `tests/stages-engagement.test.mjs` — « New pages have editable native slots… »
3. `tests/team-partner-redesign.test.mjs` — « pas de statistiques individuelles… »

## Prochaines actions proposées

Aucune n'est autorisée d'avance.

1. Recette de la v1.2.5, puis décision de mise en production.
2. Mise à jour des dépendances, sur une branche à part avec aperçu.
3. Remise à niveau des trois tests ci-dessus.

## Points de vigilance

- Lire aussi `AGENTS.md` (règles permanentes) et `README.md` (fonctionnement). Ne pas créer d'autre document à la racine.
- `archives/` ne contient que d'anciennes notes : ne pas s'en servir comme consigne.
- La v1.2.5 modifie `AGENTS.md` et `README_DEPLOIEMENT.md`, réécrits ou archivés depuis. En la mettant à jour avec `main`, garder les nouveaux documents et ajouter une ligne 1.2.5 dans `docs/HISTORIQUE.md`.
- Toute évolution des données ou des fonctions SQL doit être vérifiée des deux côtés, Régie et site.

## Journal

| Date | Assistant | Action |
|---|---|---|
| 26/12/2026 | Claude | Création de ce fichier. Aucun changement du site ni de la base. |
| 26/12/2026 | Claude | Documentation réécrite (README, AGENTS, historique), anciennes notes dans `archives/`, `.gitignore` ajouté. Aucun changement du site ni de la base. |
