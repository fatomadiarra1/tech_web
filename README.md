# Portfolio – Fatoma Diarra

React 18 · Vite · TypeScript strict · Tailwind CSS · Framer Motion · Lucide · fonction serveur Vercel (formulaire).

## À personnaliser avant de publier
| Élément | Fichier |
|---|---|
| Photo professionnelle | `public/images/fatoma-diarra.jpg` (portrait 4:5, ~640×800) |
| CV | `public/documents/CV-Fatoma-Diarra.pdf` (le bouton reste « bientôt disponible » tant qu'il est absent) |
| Captures de projets | `public/images/projets/…` puis `screenshots: [...]` dans `src/data/projects.ts` |
| Lien GitHub d'un projet | champ `repoUrl` dans `src/data/projects.ts` (uniquement s'il existe) |
| URL du site | `index.html`, `public/sitemap.xml`, `public/robots.txt`, `.env` (`ALLOWED_ORIGINS`) |
| Textes, compétences, expériences | `src/data/*.ts` |

## Commandes
```bash
npm install            # 1. dépendances
npm run dev            # 2. lancement local (http://localhost:5173)
npm run build          # 3. build de production (typecheck + vite build)
npm test               # 4. tests (API contact + interface)
npm audit              #    audit des dépendances
```
Le formulaire appelle `/api/contact` (fonction Vercel). En local, utilisez `npx vercel dev` pour la tester avec un fichier `.env` (copie de `.env.example`).

## GitHub
```bash
git init && git add -A && git commit -m "Portfolio initial"
git branch -M main
# créez un dépôt vide sur github.com, puis :
git remote add origin https://github.com/<utilisateur>/portfolio-fatoma-diarra.git
git push -u origin main
```
Dans *Settings → Code security* : activez Dependabot alerts, Secret scanning et Push protection.

## Vercel
1. vercel.com → *Add New… → Project* → importez le dépôt (preset Vite détecté ; build `npm run build`, sortie `dist`).
2. *Settings → Environment Variables* (jamais préfixées `VITE_`), pour Production, Preview et Development : `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`, `ALLOWED_ORIGINS` (ex. `https://fatomadiarra-one.vercel.app`, plus le domaine personnalisé éventuel).
3. Créez un compte gratuit sur resend.com pour obtenir `RESEND_API_KEY`.
4. *Deploy*. Chaque `git push` sur `main` redéploie.

## Sécurité (résumé)
CSP restrictive, HSTS, `frame-ancestors 'none'`, nosniff, Referrer-Policy, Permissions-Policy (voir `vercel.json`) · pas de source maps · aucun secret côté client · formulaire : validation serveur, anti-injection d'en-têtes, champ piège, contrôle d'origine, limitation de débit (en mémoire, au mieux : pour une protection renforcée, ajoutez une règle Rate Limit dans Vercel Firewall).
Le code front-end reste visible dans le navigateur : la sécurité repose sur le serveur et la configuration. Voir `SECURITY.md`.
