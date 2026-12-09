# 🎧 Migration audio vers Cloudflare R2 (volumes normalisés)

_Préparé par Fable le 08/12/2026 — Tâche 4. État : **machinerie livrée, bascule en attente des actions Eric** (§2)._

## 1. Architecture retenue

- **Le dépôt Git reste la source de vérité** des MP3 : le flux d'Opus ne change pas
  (commit des MP3 comme aujourd'hui, `check_site.py` inchangé).
- **R2 devient la couche de diffusion** : un workflow GitHub Actions
  (`r2-audio-sync.yml`) normalise chaque MP3 (**crête −2 dB, 128 kbps MONO**,
  standard Eric des 20 et 26/07) et le téléverse dans le bucket
  (clé = chemin du dépôt). Incrémental : seuls les fichiers nouveaux/modifiés
  sont retraités (manifeste SHA-256 dans le bucket). Les fichiers du dépôt ne
  sont **pas** modifiés (zéro gonflement de l'historique Git).
- **Bascule et rollback en un seul point** : la constante `AUDIO_BASE` en tête de
  `js/audio.js`. `''` = GitHub Pages (état actuel) ; `'https://audio.leo-et-moi.com'`
  = R2. Tous les sons du site passent par ce résolveur (`?v=N` conservé).
- **Mode classe 📢 et CORS** : l'amplification exige CORS en cross-origin.
  `audio.js` ne demande CORS que si le mode est actif, avec **repli automatique**
  (relecture sans CORS si la politique manque : le son passe toujours).
- **Étape ultérieure (séparée, non lancée)** : retirer les MP3 du dépôt quand
  R2 sera éprouvé, pour rester sous la limite ~1 Go de GitHub Pages
  (2707 MP3 / ~301 Mo aujourd'hui, croissance forte prévue sur 39 semaines).

## 2. Actions Eric (une fois, ~15 min, dashboard Cloudflare + GitHub)

1. **Activer R2** : dash.cloudflare.com → R2 (offre gratuite : 10 Go stockage,
   sortie illimitée ; une carte bancaire peut être demandée à l'activation).
2. **Créer le bucket** : nom `leo-et-moi-audio`, région automatique
   (ou indice de localisation « Amérique du Nord Ouest »).
3. **Domaine personnalisé** : bucket → Settings → Custom Domains →
   `audio.leo-et-moi.com` (Cloudflare crée l'entrée DNS tout seul).
4. **CORS** : bucket → Settings → CORS policy → coller le contenu de
   `tools/r2-cors.json`.
5. **Jeton API R2** : R2 → « Manage R2 API Tokens » → Create : permission
   **Object Read & Write**, limité au bucket `leo-et-moi-audio`.
   Noter : Access Key ID, Secret Access Key, et l'Account ID (visible dans l'URL
   du dashboard ou la page R2).
6. **Secrets GitHub** : repo → Settings → Secrets and variables → Actions →
   ajouter `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`.
7. Me dire « c'est fait » — je lance et vérifie la suite (§3).

## 3. Mise en service (assistant, après §2)

1. Lancer le workflow **R2 audio sync** (Actions → Run workflow, ou commit sur
   `tools/r2-run.txt`). Premier passage : ~2700 fichiers, prévoir ≤ 1 h.
2. Contrôler l'échantillon : `https://audio.leo-et-moi.com/french/a1/02-avoir/audio/…`
   (lecture, en-têtes CORS, volume).
3. Basculer `AUDIO_BASE` dans `js/audio.js` → déployer → tester sur le site
   (lecture, pause/reprise, Mode classe 📢 sur l'ordinateur de classe).
4. Étendre la règle de cache MP3 30 j au domaine `audio.leo-et-moi.com` si besoin
   (la convention `?v=N` pour tout MP3 remplacé reste obligatoire).
5. Rollback à tout instant : `AUDIO_BASE = ''` + redéploiement (effet immédiat).

## 4. Fichiers du lot

| Fichier | Rôle |
|---|---|
| `js/audio.js` | résolveur `AUDIO_BASE` + CORS Mode classe + repli (bascule **OFF** par défaut) |
| `.github/workflows/r2-audio-sync.yml` | workflow de synchronisation |
| `tools/r2_audio_sync.sh` | normalisation −2 dB / 128k mono + upload incrémental |
| `tools/r2-cors.json` | politique CORS à coller dans le bucket |
