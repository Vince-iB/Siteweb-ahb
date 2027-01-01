# Site public Avignon Handball

Site du club : équipes, matchs, actualités, partenaires, stages et vie du club.

- Adresse : https://avignonhandball.fr (`www` et l’ancienne adresse siteweb-ahb-ruby.vercel.app y mènent)
- Version actuelle : champ `version` de `package.json`
- Les contenus se gèrent dans la Régie, module **Studio Web**. Aucune double saisie.

> Ce dépôt est public : ni secret, ni donnée personnelle, ni détail de sécurité.

## Documentation

| Fichier | Contenu |
|---|---|
| [`PASSATION.md`](PASSATION.md) | **À lire en premier.** État actuel, règles de travail, travaux en cours |
| [`docs/HISTORIQUE.md`](docs/HISTORIQUE.md) | Toutes les versions, une ligne chacune |
| [`AGENTS.md`](AGENTS.md) | Consignes lues automatiquement par les assistants |

**Ne pas créer d'autre document à la racine.** Une nouvelle version = une ligne dans l'historique et la mise à jour de `PASSATION.md`.

## Dossiers

| Dossier | Rôle |
|---|---|
| `src/app/` | Pages |
| `src/components/` | Éléments d'affichage |
| `src/lib/` | Lecture des données et calculs |
| `public/images/` | Images du site |
| `supabase/migrations/` | Cinq scripts SQL propres au site ; les autres sont dans la Régie |
| `tests/` | Tests automatiques |
| `archives/` | Anciennes notes, conservées pour mémoire |

## Fonctionnement

- Next.js et React, hébergés par Vercel. **Tout envoi sur `main` déploie en production.**
- Le site lit la base du club et n'affiche que les contenus publiés.
- Formulaire de contact : transmis à la Régie par le serveur, jamais directement depuis le navigateur.
- Audience : comptage par page et par jour, sans cookie de mesure.
- Une donnée sportive absente n'est pas inventée. Les points et rangs officiels FFHandball ne sont pas recalculés ; les indicateurs calculés par le site sont présentés comme indicatifs.
- Un portrait n'est affiché que si sa diffusion est autorisée ; sinon l'avatar choisi le remplace.
- Les partenaires sont présentés sans niveau commercial.
- L'identité graphique validée ne change pas sans demande explicite.

## Variables d'environnement

À régler dans Vercel. Aucune valeur ici.

| Variable | Usage |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Lecture des données publiées |
| `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY` | Même usage, côté serveur |
| `REGIE_URL` | Adresse de la Régie |
| `SITE_CONTACT_TOKEN` | Liaison du formulaire de contact, serveur uniquement |
| `AH_SITE_METRICS_TOKEN` | Mesure d'audience en production, serveur uniquement |
| `SITE_URL` | Adresse publique du site |
| `NEXT_PUBLIC_AH_TIKTOK_URL` | Lien TikTok |

Tout ce qui commence par `NEXT_PUBLIC_` est visible du public : jamais de secret.

## Commandes

```bash
npm ci
npm run dev      # site en local
npm run build    # compilation
npm test         # tests automatiques
```
