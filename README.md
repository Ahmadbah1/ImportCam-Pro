# ImportCam Pro

Estimateur de douane & fiscalité automobile (Cameroun 2026) — application à **un seul fichier** (`index.html`), entièrement fonctionnelle hors-ligne (autosave local, calcul client-side).

## Fonctionnalités

- 🧮 Moteur fiscal 2026 (DD, accises, DAO, TVA 19,25 %, TCI, CIA, OHADA, RID, CIVIC/SGS, précompte) — validation LeFisk CIF 3 030 000 : **TOTAL 2 478 493 FCFA**
- 💱 10 devises (XAF/XOF/USD/EUR/CAD/CNY/AED/JPY/GBP/CHF) + taux live (open.er-api.com)
- 🔎 Reconnaissance par photo (confirmation avant remplissage)
- 📊 Graphique frais, comparateur de scénarios, optimiseur d'âge
- 📧 WhatsApp / Gmail / impression PDF (`window.print()`)
- 🔐 Espace Agence (Supabase Auth + devis) — RLS actif
- 🌙 Mode sombre par défaut, bilingue 🇫🇷/🇬🇧
- ⓘ Aide explicative au survol de chaque champ (FR/EN)
- 💱 Devises affichées avec leur symbole (FCFA, $, €, CA$, ¥, £, Fr.)
- 🏷️ Termes « douane » (DD, APE/APE, TCI, SGS/COSMOS, CIVIC, PC, CAMCIS…) dans les menus déroulants
- 💾 Autosave localStorage + lien partage/QR

## 🔐 Clé API Gemini (reconnaissance par photo)

La clé est **jamais dans le code ni dans ce dépôt**. Deux modes :

- **Local** (développeur) : copier `config.example.js` en `config.local.js` à la racine (**gitignoré**), coller la clé `window.__GEMINI_KEY__ = 'ta-cle-ici';`, puis relancer le site. Le appel direct est fait depuis le navigateur avec la clé locale — la clé ne quitte pas la machine.
- **Public (déployé)** : la reconnaissance passe par la **fonction serverless** `api/recognize.js`, qui appelle Gemini côté serveur avec la clé stockée comme variable d'environnement `GEMINI_KEY` du projet Vercel (jamais dans le code/repo/client).

Pour activer la reconnaissance sur le site public :

1. Dans Vercel → projet `importcam-pro` → **Settings → Environment Variables** → ajouter `GEMINI_KEY` avec la clé (type **encrypted**) — scope production
2. Pousser le dépôt ; Vercel construit `dist/index.html` (build) + déploie la fonction (`vercel.json` déclare `maxDuration: 30`)
3. Depuis le site public, la reconnaissance fonctionne sans aucune clé côté client

> Si ni la clé locale ni la fonction ne répondent, la reconnaissance affiche « ⚠️ Reconnaissance indisponible » — le reste du site fonctionne normalement.

## 🚀 Déploiement (Vercel)

Le projet Vercel (`importcam-pro`) est branché sur ce dépôt via **GitHub**.

1. Pousser ces fichiers sur la branche `main` : `.gitignore`, `.nojekyll`, `README.md`, `build.js`, `config.example.js`, `index.html`, `package.json`, `vercel.json`, `api/recognize.js`
2. (Uniquement la 1ʳᵉ fois) Définir l'env var `GEMINI_KEY` dans le projet Vercel — voir section « Clé API Gemini »
3. Vercel reconstruit automatiquement (`npm install && npm run build` → `dist/`, + déploiement de la fonction `api/recognize.js`)
4. Vérifier le site public : `curl -I https://importcam-pro.vercel.app/` → 200, puis la reconnaissance par photo doit fonctionner (fonction serverless `api/recognize.js` active)

La clé Gemini n'est **jamais** livrée dans `dist/` (fichier gitignoré) ni dans le repo — la reconnaissance sur le site public passe par la fonction serverless, jamais par le client. Elle fonctionne localement quand `config.local.js` est présent.

## ⚠️ Limite

Estimation indicative basée sur le TEC CEMAC 2026 et la Loi de finances 2026. La douane peut retenir sa propre valeur de référence (SGS/COSMOS) ; seule la liquidation de la Direction Générale des Douanes fait foi.
