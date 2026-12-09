# Dokploy App Template

Modèle de dépôt **zéro secret / zéro workflow GitHub Actions** pour déployer automatiquement des applications (dépôts **privés** ou publics) depuis **Antigravity Cloud** ou en local vers un serveur **Dokploy** derrière un reverse proxy SSL Wildcard.

---

## Fonctionnement

1. Chaque projet créé depuis ce template contient un fichier **`dokploy.json`** à la racine.
2. Le service **`dokploy-autosync`** sur le serveur surveille périodiquement vos dépôts GitHub.
3. Dès qu'un nouveau dépôt contient `dokploy.json`, `dokploy-autosync` l'enregistre automatiquement dans Dokploy (projet `Apps`), attache `<repo>.<domaine-apps>` (`https: false`, `certificateType: "none"` car le reverse proxy frontal gère le SSL Wildcard), active `autoDeploy` et lance le déploiement.
4. À chaque `git push` suivant, le webhook de la GitHub App Dokploy redéploie automatiquement.

---

## Contenu du template

- **`dokploy.json`** : configuration déclarative (projet, environnement, sous-domaine optionnel, port, `buildType`).
- **`.agents/skills/deploy-dokploy/SKILL.md`** : skill Antigravity embarqué dans le dépôt, chargé automatiquement en mode **Antigravity Cloud** (sans aucun secret).
- **`Dockerfile` & `server.mjs`** : exemple minimal Node.js 20 écoutant sur `0.0.0.0:3000` avec `/health`.

---

## Prérequis serveur (1 seule fois)

1. La GitHub App Dokploy installée sur votre compte GitHub doit avoir l'accès réglé sur **All repositories** pour que Dokploy puisse cloner vos nouveaux dépôts privés.
2. Le service **`dokploy-autosync`** doit tourner sur le serveur avec votre clé API Dokploy et un PAT GitHub en lecture seule (et le `domainBase` par défaut configuré côté serveur).

---

## Créer et déployer une nouvelle application

1. Créez un nouveau dépôt (privé ou public) depuis ce template via **Use this template** sur GitHub ou en CLI :
   ```bash
   gh repo create <owner>/mon-app --template <owner>/dokploy-app-template --private --clone
   ```
2. **Aucun secret GitHub à configurer.**
3. Développez dans **Antigravity Cloud** (ou en local), ajustez `dokploy.json` / `Dockerfile` si besoin, puis poussez sur `main` :
   ```bash
   git push origin main
   ```
4. En moins d'une minute, l'application est enregistrée dans Dokploy et accessible en HTTPS sur `https://mon-app.<domaine-apps>`.
