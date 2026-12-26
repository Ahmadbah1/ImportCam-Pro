# ImportCam Pro

Estimateur de douane & fiscalité automobile (Cameroun 2026) — application à **un seul fichier** (`index.html`), entièrement fonctionnelle hors-ligne (autosave local, calcul client-side).

## Fonctionnalités

- 🧮 Moteur fiscal 2026 (DD, accises, DAO, TVA 19,25 %, TCI, CIA, OHADA, RID, CIVIC/SGS, précompte) — validation LeFisk CIF 3 030 000 : **TOTAL 2 478 493 FCFA**
- 💱 10 devises (XAF/XOF/USD/EUR/CAD/CNY/AED/JPY/GBP/CHF) + taux live (open.er-api.com)
- 🚗 Reconnaissance par photo
- 📊 Graphique frais, comparateur de scénarios, optimiseur d'âge
- 📧 WhatsApp / Gmail / impression PDF (`window.print()`)
- 🔐 Espace Agence (Supabase Auth + devis) — RLS actif
- 🌙/☀️ Mode sombre, 🇫🇷/🇬🇧 bilingue
- 💾 Autosave localStorage + lien partage/QR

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
