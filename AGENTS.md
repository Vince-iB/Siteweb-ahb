# v1.0.21 — Actualités, dégradés et organigramme (base v1.0.20)

Régie associée v0.24.3 et migration `V0.24.3_VIE_DU_CLUB_ORGANIGRAMME.sql`. Déployer sur recette avant main.

- Accueil : actualités et paroles des coachs dans le même flux, 3 contenus récents triés, dédoublonnage par coach_ref. Pied de page 4 colonnes sur grand écran, retrait du lien Paroles de coachs ; archive toujours accessible par les liens existants.
- Dégradés : 8 directions, fonds natifs et libres, réglages compatibles avec les anciennes pages.
- Organigramme : catégories, titres et ordre configurables depuis la Régie, lignes distinctes, catégories vides masquées, niveaux de coachs conservés. Les portraits restent soumis aux autorisations existantes.
- Site : 68/68 tests, syntaxe vérifiée ; build Next non validé, migration non exécutée, pas de déploiement.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
