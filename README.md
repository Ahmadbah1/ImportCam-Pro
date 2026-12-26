# ImportCam Pro

Estimateur de douane & fiscalité automobile (Cameroun 2026) — application à **un seul fichier** (`index.html`), entièrement fonctionnelle hors-ligne (autosave local, calcul client-side).

## Fonctionnalités

- 🧮 Moteur fiscal 2026 (DD, accises, DAO, TVA 19,25 %, TCI, CIA, OHADA, RID, CIVIC/SGS, précompte) — validation LeFisk CIF 3 030 000 : **TOTAL 2 478 493 FCFA**
- 💱 10 devises (XAF/XOF/USD/EUR/CAD/CNY/AED/JPY/GBP/CHF) + taux live (open.er-api.com)
- 🚗 Reconnaissance par photo (Gemini API — clé **non embarquée**)
- 📊 Graphique frais, comparateur de scénarios, optimiseur d'âge
- 📧 WhatsApp / Gmail / impression PDF (`window.print()`)
- 🔐 Espace Agence (Supabase Auth + devis) — RLS actif
- 🌙/☀️ Mode sombre, 🇫🇷/🇬🇧 bilingue
- 💾 Autosave localStorage + lien partage/QR

## Lancer

1. Ouvre `index.html` (ou `dist/index.html` pour la version minifiée) dans un navigateur.
2. Pour la reconnaissance par photo : crée un `config.local.js` à la racine en suivant `config.example.js` (la clé y sera placée — **jamais commitée**).

## Build (régénérer la version minifiée)

```bash
npm install     # installe terser
npm run build   # régénère dist/index.html
```

## 🔐 Sécurité — clé API

La clé Gemini est **volontairement absente** du repo. Options :

1. **Local** : crée `config.local.js` à partir de `config.example.js` (gitignored).
2. **Déploiement public** : ne pas publier `config.local.js` ; laissez la clé absente — la reconnaissance par photo restera désactivée (l'app fonctionne sinon — tout le reste).
3. Le fichier avec la clé embarquée (`index.html` local) **ne doit jamais être commité ni publié**.

## Fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | Source de l'application (single-file) |
| `dist/index.html` | Build de production (minifié) |
| `build.js` | Script de build (terser) |
| `.gitignore` | Ignore `config.local.js`, `node_modules` |
| `config.example.js` | Exemple de `config.local.js` (placeholder) |

## ⚠️ Limite

Estimation indicative basée sur le TEC CEMAC 2026 et la Loi de finances 2026. La douane peut retenir sa propre valeur de référence (SGS/COSMOS) ; seule la liquidation de la Direction Générale des Douanes fait foi.
