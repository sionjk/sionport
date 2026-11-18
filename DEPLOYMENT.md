# Deploying to sionjk/sionport

Prepared November 18, 2026. Nothing has been committed, pushed, or deployed by this chat.

1. Work in a clean clone of https://github.com/sionjk/sionport on main.
2. Extract this ZIP directly into the repository root, replacing matching files. index.html and dist must be directly inside the repository, not inside another nested folder. Preserve the .git directory and any existing Vercel configuration.
3. Inspect git diff --stat, then stage the supplied website files and commit. Push to main when ready.
4. Your existing repository documentation specifies dist as the Vercel output directory. Preserve the existing Vercel project connection, root directory and domain. For this buildless release, use Framework Preset Other, output dist, with no install/build command.
5. If automatic deployments are enabled, pushing main starts the Vercel deployment. Otherwise deploy the new commit through the existing Vercel project.
6. Once deployed, check Home, all four Projects, Graphic Design shirts, About email, London and Spain photos on the live URL.

The ZIP includes matching root and dist website files plus original supplied image assets. The compressed inline chat demo is not included. No dependency install, database migration, or secrets are required. Existing unused repository files can remain; the new index does not reference them.

For local preview run node serve.mjs, then visit http://127.0.0.1:8800.
