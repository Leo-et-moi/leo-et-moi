# Leo-et-moi — PENDING (backlog global + canal 🔧 Pour Fable)

_Fichier unique depuis le 14/07/2026 (fusion du backlog OneDrive et du canal du dépôt). Dernière mise à jour : 14/07/2026 par Fable._

## 1. Contenu (le plus gros chantier)

- **Remplir les niveaux.** A1 : 3 leçons ; A2 : 1 leçon (impératif) ; le reste quasi vide. Pipeline : Sonnet (conception) → `_TRANSFERTS_SONNET` → Opus (intégration).
- **À intégrer (livraison Sonnet en attente dans `_TRANSFERTS_SONNET`)** : exercice A1 « Dialogue — Réagir » (+ script audio).
- **Leçons A2 « Nombres » (suite)** : Téléphone/e-mails/rues ; Chiffres/monnaie/comptabilité.
- **Leçons manquantes pour 4 exercices orphelins** : lire-invitation, écoute-invitations (A2), lire-faire-part (B1), Francine (C1).
- **Parcours** : valider la semaine 1 (`parcours.json`) — rappel automatique actif ; puis semaines suivantes + `data/programme/semaine-XX.json`.
- **Banques restantes** : lire-invitation, écoute-invitations, faire-part, Francine.

## 2. Audios à enregistrer (Eric)

- Accueil + Référence : `continue_instruction.mp3`, `ref_outils.mp3` (voir `_SOURCES\NOUVEAUX_AUDIOS_ACCUEIL.md`).
- Résumé leçon A1 nombres : `a1_resume.mp3` + `a1_res_01→09` (textes à réécrire par Eric).
- Leçon A2 impératif : le restant des `A2-L-001_*` (voir rapport `check_site.py`).
- **🔊 Audio bilingue EN — décision d'Eric (13/07), EN PAUSE jusqu'à son retour** : à son retour, (1) lancer d'un coup A1+A2+B1 (boutons EN + enregistrements `_en.mp3`) ; (2) reconsidérer pour B2/C1/C2. Socle technique prêt (`.t-en`, `audioEn`).

## 3. Fonctionnalités à construire

- **Exercices d'enregistrement élève** : Firebase Blaze + Cloud Storage — accord d'Eric requis avant construction.
- **Réinitialisation de mot de passe** (page de connexion).
- ~~Changer le niveau d'un élève depuis le tableau prof~~ : **fait le 26/07** (sélecteur A1-C2 par élève, écriture directe, feedback ✓ — plus besoin d'ouvrir la console Firestore). Reste côté Eric : **désactiver l'auto-inscription** (console Firebase → Authentication → Settings → décocher « Enable create (sign-up) ») et supprimer les comptes en double.
- **Révision du vocabulaire personnel** (quiz sur `vocab[]`).
- **Jalons & diplômes** (validé, à activer plus tard) : design Bleu & Corail, formulation neutre, pas de couleurs/prétention CECRL.

## 4. Décisions à prendre

- **❓ À POSER À ERIC EN DÉBUT DE PROCHAINE SESSION (demande d'Eric, 15/12/2026)** — skill `prononciation-couleur` : **faut-il garder les liaisons facultatives et les enchaînements ?** Contexte : le skill dit de ne jamais coder une liaison facultative, mais la p.4 (A1-E-009) code « pa^s‿^encore » à la demande d'Eric ; faut-il en faire une règle (exception écrite dans le skill) ou garder ce choix pour cette page seulement ? Les enchaînements sont marqués ‿ noir depuis le 15/12.
- **Volume des MP3** : « Mode classe 📢 » livré ; nouveaux enregistrements normalisés à la source (WavePad) ; **normalisation en lot : intégrée au pipeline R2 ci-dessous** (les fichiers du dépôt ne sont pas réécrits — zéro gonflement d'historique).
- **Migration audio R2 — EN SERVICE depuis le 08/12 au soir (Fable + Eric)** : les 2707 MP3 sont normalisés (crête −2 dB, 128k mono) et servis par `https://audio.leo-et-moi.com` (bucket R2 `leo-et-moi-audio`, domaine + CORS posés, workflow `r2-audio-sync.yml` incrémental — se relance après tout ajout de MP3 via Actions ou `tools/r2-run.txt`). Bascule = constante `AUDIO_BASE` dans `js/audio.js` (rollback : remettre `''`). Les MP3 restent dans le dépôt (source de vérité, flux Opus inchangé). Doc : `docs/MIGRATION_R2.md`. À surveiller : tester le Mode classe 📢 sur l'ordinateur de la classe ; étape ultérieure séparée : retirer les MP3 du dépôt (limite ~1 Go Pages). Reste ouvert : voix clonée payante vs enregistrement manuel.
- **Notifications** : digest hebdomadaire quand les élèves seront plus nombreux (EmailJS 200/mois).
- **Correcteur d'orthographe** : LanguageTool conservé ; à reconsidérer si débit/confidentialité.

## 5. Technique / entretien

- **Rotation du jeton GitHub (PAT)** : à faire.
- **Export périodique Firestore** (`users` + `progress`).
- **Plus tard (validé)** : PWA hors-ligne ; statistiques par question.

## 6. Assurance qualité

- **Tester avec Leo** (audio d'abord, un focus par écran, « Ma journée »).
- **Mobiles réels** (tap 44 px, audio).
- `tools/check_site.py` avant **chaque** déploiement.

---

## ✅ Contenu publié (Opus)

- **10/12/2026 — Alphabet A1 : les 33 audios installés** (14 FR voix d'Eric, 19 EN) dans `french/a1/00-alphabet/audio/`, pics harmonisés à ≈ −2 dB par Opus à la demande d'Eric (originaux conservés dans `_SOURCES\A1\A1-L-000-alphabet\audio\_originaux\`) ; noms retirés d'`AUDIO_ATTENDUS`.
- **10/12/2026 — Alphabet A1 (leçon A1-L-000 + exercices A1-E-010/011) PUBLIÉ** via le sas `_A_PUBLIER` (lot renommé `PUBLIE-2026-12-10-alphabet`), commit `e9c6ce7` : consignes EN, partie 3C « c sans cédille », bug onclick Q1-Q5 réparé, barre parcours ; 33 audios déclarés dans `AUDIO_ATTENDUS` (voir §2). SHA-256 conformes au manifeste (dépôt et en ligne), `check_site` 0 erreur.
- **12/09/2026 — Exercices Avoir A1-E-019 & A1-E-020 PUBLIÉS** (`french/a1/02-avoir/exercice-formes.html` + `exercice-possession.html`, moteur LeoPick/LeoOral des modèles Être A1-E-017/018). Ordre : ex1=A1-E-019, ex2=A1-E-020, **ex3=A1-E-002 conservé**. `catalog.json` : liens bidirectionnels A1-L-002 ↔ 019/020, publie:true. 23 audios d'exercice (`avoir_x1_c1..c4`, `avoir_x2_*`) enregistrés + déployés ; **5 audios EN de la leçon** (ln1_en, ln2_en, lz1_en, lz2_en, s_ils_peur_en) enfin enregistrés + déployés ; 2 audios leçon retravaillés (`avoir_l_n_silent_en`, `avoir_l_m_nous_avons_en`) redéployés avec cache-buster `?v=2`. check_site = 0 erreur, vérifié en ligne.

- **11/09/2026 — Leçon A1-L-002 « Le verbe Avoir » PUBLIÉE** (`french/a1/02-avoir/`, `publie:true`, `ajoute:2026-09-11`) : `index.html` reconstruit (chienne Brandy, `lz2` poisson rouge, écran ELLE A « elle a faim », notes enrichies) + **114 audios `avoir_l_*`** déployés dans `audio/`. `check_site.py` = **0 erreur**. Lot du sas `_A_PUBLIER/2026-09-11-avoir-lecon-audios` (session PRODUCTRICE Opus 4.8 II ; publié par une session navigateur via Chrome, car push cloud bloqué « dépôt hors sources » + `device_bash` HS depuis la MAJ Windows du 08/09). SHA-256 index/catalog conformes au manifeste. **Reste à enregistrer : 5 audios EN** (`avoir_l_ln1_en`, `avoir_l_ln2_en`, `avoir_l_lz1_en`, `avoir_l_lz2_en`, `avoir_l_s_ils_peur_en`) — boutons muets en attendant, non bloquants. **NE PAS toucher aux exercices Avoir ex1/ex2** (non validés).

# Canal Opus → Fable

_Demandes de gabarits/architecture. Ajouter une section « 🔧 Pour Fable — <sujet> » ; Fable traite puis archive ici._

## ✅ Traitées (10/12 par Fable)

- **Règle audio amendée (décision Eric 10/12/2026)** : la voix de synthèse est désormais **permise pour produire des enregistrements, sur demande explicite d'Eric uniquement** — jamais à l'initiative d'un assistant. `speechSynthesis` dans les pages reste interdit (check_site). Directives Opus §3, Sonnet §3 et GUIDE §3 mises à jour.

- **Lot d'entretien (10/12)** : `oral.js` n'affiche plus « Voir les réponses » quand le bloc n'a pas de trous ; copies inline `.pick-both` retirées des 4 pages pronoms toniques (socle seul) ; bouton 🖨️ documenté dans la routine Opus (§2 point 3bis : garder les scripts du socle). Fond de cale inchangé (PWA, stats/question, diplômes, export Firestore, digest) — décision « plus tard » reconfirmée par Eric le 10/12.

- **Boutons de fin & notifications (demande Eric 12/09, livré 10/12).** E-mails de fin branchés sur le catalogue (titre complet, Leçon/Exercice/Test correct, durée, lien direct, score seulement si noté — fini les « Exercice : A1-L-005 / Score : — ») ; **journal d'activité** Firestore (collection `activity` : début/fin/rédaction) + section 📒 au tableau prof (150 derniers événements, filtre par élève) ; boutons de fin des 6 leçons unifiés (« ✅ J'ai fini la leçon · I finished the lesson »). Mécanismes inchangés (quiz auto, carte Terminé, 📤 rédactions). Décision d'Eric : pas d'e-mail de début. → Révision le soir même (10/12) : le double regard journal/fiches gênait — **journal retiré** (affichage ET écriture des événements ; collection `activity` et sa règle restent inertes), **fiches élèves repliées depuis le bandeau** nom+niveau (sélecteur opérable sans déplier, revues et rédactions sous le pli). Côté Eric FAIT le 10/12 : règles publiées dans la console Firebase + les 2 gabarits EmailJS nettoyés (sujets 📘/✍️).

- **Harmonisation des boutons (site entier) — FAIT.** Voir l’entrée « Standard des boutons : GÉNÉRALISÉ » ci-dessus (section Décisions/⏳). Déploiement par lots avec validation d’Eric à chaque lot, check_site 0 erreur à chaque étape.

## ✅ Traitées (08/12 par Fable)

- **Directives dupliquées (racine vs docs/) — réconciliées.** Les **3 règles uniques** de la copie racine (sons dans `audio/` jamais `instr/` ; anglais `_en`, français sans suffixe ; bouton Soumettre en emplacement réservé raccordé par Opus) ont été **recopiées dans le maître `docs/` d'abord**, puis la copie racine réduite à un renvoi ; copies OneDrive réduites à des renvois également. ⚠️ **Découverte de plateforme (08/12)** : le proxy Cowork bloque désormais **tout** `git push` **et** les écritures API GitHub depuis les sessions cloud (message explicite « only clone/fetch/downloads ») — toute session cloud est productrice ; publication via `_A_PUBLIER` + navigateur (ou machine d'Eric). La note mémoire « push rétabli 18/09 » est périmée.

## ✅ Traitées (28/08 par Fable — avec Eric)

- **Cache HTML edge (Cloudflare) — RÉSOLU.** Cause : proxy Cloudflare actif sans règles → HTML caché à l'edge, déploiements invisibles. Correctif (option 1 d'Eric) : deux **Cache Rules** posées par l'automate GitHub Actions `.github/workflows/cloudflare-cache.yml` (jeton `CLOUDFLARE_API_TOKEN` dans le coffre GitHub, script `tools/cloudflare-cache.sh`, compte-rendu `tools/cloudflare-cache-result.json`) : ① HTML/JSON/chemins sans extension = **jamais en cache edge** → un déploiement redevient visible en ≤ 10 min (cache GitHub seul), sans `?v=` ; ② **MP3 = cache edge 30 jours** → audio plus rapide pour les élèves. Cache purgé le 27/08 20:45 UTC. **⚠️ Conséquence pour Opus : le `?v=N` sur un MP3 REMPLACÉ est désormais indispensable** (cache edge long) — la règle §3b des directives devient critique. Relance de l'automate : commit sur `tools/cf-run.txt` ou onglet Actions → Run workflow.

## ✅ Traitées

- **13/07 — Largeur de lecture** : colonne 640 px par défaut (`main`/`.main`/`.wrap`) + `_TEMPLATES` corrigés.
- **13/07 — Classe `.consigne`** : standard corail partagé, déployé rétroactivement sur 4 pages.
- **13/07 — Audio bilingue (socle)** : `.t-en` + champ `audioEn` (quiz/speaking/test) ; boutons EN déclarés seulement quand le fichier existe.
- **14/07 — Bug modèle `revoir-host`** : div dédié en tête de `<main>` dans les 2 modèles exercice (instance A2-E-004 déjà corrigée par Opus).
- **14/07 — Cache des audios remplacés** : convention `?v=N` **ciblée sur le fichier remplacé** (pas de re-téléchargement massif) ; `check_site.py` tolère le suffixe ; documentée (GUIDE §2, DIRECTIVES §3b). Rappel : expiration naturelle ~10 min pour les élèves.
- **14/07 — Revue de test (décision Eric verrouillée)** : écran de revue élève (erreurs + bonnes réponses, ton bienveillant) et **envoi automatique** de la copie au professeur à la fin du test via `submitWriting`/EmailJS (template d'écriture existant) — visible aussi au tableau prof via `writings`. Chantier limité à `js/test.js`.
- **14/07 — Répartition Opus/Sonnet/Fable** : validée par Fable ; `docs/DIRECTIVES_CREATION_SONNET.md` amendé (droits d'auteur, escalade Fable, boutons EN quand fichier existe, marquage `contexte`) ; DIRECTIVES Opus complétées (§1b Sonnet, §3b anti-cache).
- **14/07 — Versionnement des documents** : **tranché — les documents de coordination vivent dans `docs/` du dépôt** ; `PENDING_TASKS.md` unique à la racine (backlog + canal) ; copies OneDrive remplacées par des renvois ; `_SOURCES` et `_TRANSFERTS_SONNET` restent sur OneDrive (espace de travail d'Eric).

## ✅ Traitées (suite — 21/07 par Fable)

- **21/07 — Série « Dialogue »** : champ `serie`/`serieOrdre` au catalogue (A1-E-005 tagué), exercices de série exclus de la liste normale, **dossier 💬 Dialogue** après les Tests sur chaque page de niveau (visible seulement si ≥ 1 dialogue publié), pages dédiées `french/dialogue/<niveau>.html` ×6 générées du catalogue (grandes cartes, progression, retour simple — pensé smartphone), couleur `--dialogue: #6C5CE7`.
- **21/07 — Build Pages** : vérifié **au vert** (dernière page C1 Francis servie en ligne) ; `.nojekyll` d'Opus confirmé comme le bon correctif. Poids : rappel — l'**hébergement audio externe (R2)** est le prochain grand chantier à décider avec Eric (voir §4 Décisions), le passage en 128 kbps mono ayant acheté du temps.
- **21/07 — Standard audio 128 kbps MONO** : inscrit au GUIDE §3 et aux directives Sonnet §2.
- **21/07 — Pause audio robuste** : `js/audio.js` retrouve désormais le bouton via `window.event`/`activeElement` quand la page ne le transmet pas, et la bascule pause/reprise est **par fichier** — la pause fonctionne même sur les anciens appels sans 2ᵉ argument (les pages listées par Opus n'ont plus besoin d'être reprises pour ça).

## ✅ Traitées (suite — 25/07 par Fable)

- **25/07 — Séries génériques (recommandation d'Opus validée)** : section `series` du catalogue (titre, emoji, couleur, dossier, unite, ordre) ; `niveau.js` rend les dossiers en boucle ; `js/serie.js` unique remplace dialogue.js/prononciation.js ; 12 pages régénérées sur le modèle générique ; `check_site` valide séries et pages. **Créer une série = catalogue + 6 pages minces, zéro code** (mode d'emploi : DIRECTIVES §2bis).
- **25/07 — Bouton « ✅ Exercice terminé » standard (demande d'Eric)** : `js/terminer.js` inclus sur les 17 pages de contenu + modèles — s'affiche automatiquement quand la page n'a aucun déclencheur de complétion (détection setLesson/submitWriting), état « déjà terminé », clé = progressId ou ID (leçons incluses), titres lisibles dans la notification (auth-guard) et au tableau prof (leçons résolues). Le bouton local d'A1-E-007 reste (détecté, pas de doublon).

## ✅ Traitées (suite — 26/07 par Fable : audit de cohérence des directives Sonnet, demandé par Eric)

- **Copies OneDrive périmées (constat)** : la copie Sonnet avait 21 lignes de retard et la copie Prononciation **78 lignes** (tout le §9 réplication absent !). Copies rafraîchies avec bandeau « copie de lecture — maître = dépôt » ; règle de synchronisation ajoutée aux directives d'Opus (§1b).
- **`lvl-tag`/`panel-head`** : la directive « barre unique » promettait ces classes dans `site.css` — elles y sont désormais (généralisées : `--lvl`).
- **Titre d'exercice** : la règle « le titre mentionne le niveau » contredisait le standard 25/07 (titres simples, niveau porté par la pastille) — corrigée.
- **Bilingue §2 vs §3** : reformulé pour ne plus promettre un bouton EN systématique (câblé seulement quand le fichier existe).
- **Tableau des séries actives** ajouté (§4b) : Dialogue, PRO-NON-CIA-TION, Théâtre — modèles de référence et particularités, pour que Sonnet ne reparte plus de zéro.

## ✅ Traitées (suite — 26/07 : notifications de nouveautés, demande Eric)

- **Cloche 🔔 vivante (option A)** : nouveautés du catalogue (< 21 jours, champ `ajoute`) filtrées par le niveau de l'élève (le prof voit tout) ; pastille rouge = non-vus (marqués vus à l'ouverture du panneau, `lastSeenNews`) ; branchée sur accueil, menu des niveaux et les 6 pages de niveau. Badges **🆕** sur les cartes des pages de niveau/séries — **règle affinée par Eric (27/07) : sans limite de temps** — le badge reste tant que l'élève n'a pas terminé l'item, pour tout contenu ajouté **depuis la création de son compte** (un nouvel inscrit ne voit pas tout le site en 🆕) ; prof : repère d'actualité 21 j. 11 dates posées rétroactivement ; règle « date `ajoute` obligatoire » dans les directives d'Opus ; format validé par check_site.
- **Annonces e-mail (option B)** : bloc « 📣 Annoncer les nouveautés » au tableau prof — un bouton par niveau, ouvre le logiciel de courrier d'Eric avec les adresses du niveau en copie cachée et un brouillon listant les nouveautés récentes. Zéro quota EmailJS.

## ✅ Traitées (suite — 27/07 par Fable)

- **Sommaire des pages de niveau (validé Eric)** : chapitres repliables (leçon = chapitre contenant ses exercices), rangées compactes 1 ligne (numéro · titre · 🆕 · pictos compétences · statut ✓/▶ abrégé), bandeau de navigation collant avec compteurs, sections Autres exercices / Tests / Séries, plis mémorisés par appareil et **ouverture automatique du chapitre contenant le premier exercice non terminé**. Échelle : des centaines de contenus sans défilement sans fin.
- **Bouton 🖨️ (validé Eric : RÉSERVÉ AU PROFESSEUR)** : `js/imprimer.js` sur ~48 pages + modèles — visible uniquement en compte prof, feuille d'impression (nav/boutons/audio masqués, noir sur blanc). Philosophie actée : **l'impression est une décision du prof, le site doit suffire aux élèves.**

## ✅ Traitées (suite — 27/07 : sommaire v2, 9 retours d'Eric)

- Centaines (A1-E-008, A2-E-005/006) **rattachées à la leçon A1-L-003** (bandeau « revois la leçon » actif dans les deux sens).
- Nouveaux **groupes dépliables** (champ `groupe` du catalogue) : « Nombres » et « Les invitations » sur A2 — même mécanique de plis que les chapitres.
- **Dossiers de séries au format 1 ligne** (~48 px) sur les pages de niveau, et **pages de séries en rangées compactes**.
- Trois **nouvelles catégories** (mécanisme générique, 18 pages minces) : 📚 **La farandole des livres, poèmes et chansons ! (extraits)** (B1-E-003 Kessel) · 🌍 **Fada ! Les accents et mots francophones !** (Francine + Francis) · 🎖️ **Mon coach DLPT** (vide, **annoncée sur C2** via le nouveau champ `annoncer` — affiche « bientôt »).
- **Impression déroulée** : la feuille d'impression prof déplie désormais diaporamas/onglets/plis (une étape par page) — l'impression « page visible seulement » est corrigée pour les contenus à écrans multiples ; la version totalement **reformatée/repaginée** viendra avec le moteur du Cahier (spec en attente ci-dessous).

## ✅ Traitées (28/08 par Fable — décisions d'Eric)

- **Standard des boutons : GÉNÉRALISÉ AU SITE ENTIER les 09-10/12/2026 (Fable, arbitrages A/B/C d’Eric : ok/ng canonique · anneau focus navy · micro-libellés 14 px gras, cible 44 px)** — socle complété dans `site.css` (familles `.tab`/`.tree-btn`, pastille EN 14 px + cible invisible 44×40) puis 5 lots validés par niveau (A1, A2, B1/B2, C1) : forks locaux retirés, `site.css` ajouté aux ~14 pages qui ne le chargeaient pas, `correct`/`wrong` renommés `ok`/`ng` (Ratatouille, Théâtre, Dialogue), protections `!important` anti-écrasement corail posées partout (alphabet, Fada C1). Variantes contextuelles assumées : écoute-invitations (pilules sur bandeau sombre), B1-E-006 (actif couleur de série Théâtre), Mona (`.tab-btn`, déjà au standard visuel), Kessel (composants de série propres). `login.html` volontairement autonome.
- **Motifs interactifs A2 gabaritisés (C, GO Eric)** : `js/damier.js`, `js/oral.js`, `js/quiz.js` (+`audioBonne`, `reessai`), 2 modèles `_TEMPLATES/`, styles site.css, directives Opus §2bis-A. Pages A2 existantes non migrées (autorisé).
- **Vitrine : bouton 📞 téléphone** (`tel:+1 831 277-8404`) ajouté à côté de Se connecter / e-mail (demande Eric : contact immédiat depuis smartphone après la démo).

## ⏳ En attente

- ~~📓 Générateur de « Cahier d'exercices de la semaine »~~ — **ANNULÉ définitivement par Eric (28/08/2026)** : proposé aux étudiants, jugé redondant avec le site par tous. Un cahier d'exercices **sous un modèle différent** pourra être réfléchi plus tard ; la spec du 27/07 est caduque.

- ~~**Généralisation du standard des boutons (B)**~~ — **FAIT les 09-10/12/2026** : voir l'entrée « Standard des boutons : GÉNÉRALISÉ AU SITE ENTIER » ci-dessus.
- ~~**Migration audio R2**~~ — **FAIT, en service depuis le 08/12/2026** : voir l'entrée « Migration audio R2 — EN SERVICE » (section 4) et `docs/MIGRATION_R2.md`.
- **Semaine 1 du parcours** — Eric y réfléchit (l'intégration des nouvelles leçons Alphabet/Adjectifs possessifs est en question) : **Fable la repropose à la prochaine session** ; le rappel automatique des 3 jours est mis en pause en attendant.
- **6 audios EN de la vitrine** : Eric enregistre et dépose dans OneDrive `french\audio\` → **Opus déploie en autonomie** (routine §4 : copie vers `french/audio/`, retrait d'`AUDIO_ATTENDUS`, maj de la Recording List — les boutons 🔊 EN de bienvenue.html sont déjà câblés).

_(rien d'autre)_

## 🔧 Pour Fable — titres d'exercices du catalogue à harmoniser  [signalé par Opus 2026-12-10, décision d'Eric : « on harmonisera plus tard »]
Six exercices portent le niveau dans leur titre de catalogue : A1-E-010, A1-E-011 (« Exercices A1 — L'alphabet : … »), A1-E-012, A1-E-013, A1-E-019, A1-E-020. Le modèle majoritaire est « Exercices — Thème : sous-titre », sans le niveau (porté par la pastille `lvl-tag`). Rien n'a été modifié ; à traiter avec Eric.

## 🔧 Pour Fable — centraliser la charte typographique de prononciation  [signalé par Opus 2026-09-10]
Décision d'Eric (2026-09-09) : la **charte typographique de prononciation** (code couleur cohérent sur toutes les leçons) doit vivre au socle, pas dans le `<style>` de chaque page.
Charte (classes actuelles, appliquées dans A1-L-001 Être et A1-L-002 Avoir) :
- `.mu` — lettre muette (finales D, P, S, T, X, Z) = **vert gras `#1E7B45` + surlignage jaune `#FFF3A0`** (le jaune sur TOUTES les muettes).
- `.ac` — accent (é, â) = **bleu gras `#1E4FA0`**, sans jaune.
- `.cf` — CaReFuL (consonnes finales prononcées C, R, F, L) = **rouge gras `#C0392B`**.
- `.li` — liaison = rouge gras `#C0392B` (inchangé) · `.el` — élision = violet gras `#7A3FA0` (inchangé, propre à Avoir).
Demande à Fable (domaine gabarits) : (1) porter ces classes dans **`css/site.css`** ; (2) créer un **modèle partagé de charte dans `_TEMPLATES/`** (sur le modèle LeoPick) ; (3) documenter le mode d'emploi dans **`docs/DIRECTIVES_ASSISTANT_CONTENU.md`**. En attendant, Opus applique les classes dans le `<style>` propre de chaque leçon (déjà le cas sur Être et Avoir).
Note pédagogique (à arbitrer côté charte) : `.li` (liaison) et `.cf` (CaReFuL) partagent le même rouge `#C0392B` ; possible ambiguïté visuelle. Décision d'Eric au 2026-09-10 : `.cf` limité aux **mots lexicaux** (pas le « l » des pronoms « il/ils »). Éventuel ajout d'une entrée « CaReFuL » aux légendes de couleurs : à décider.


## ✅ Publié le 2026-09-10 (via sas `_A_PUBLIER`)
- **Charte typographique Être/Avoir + corrections Avoir** — lot `2026-09-10-charte-typo` publié le 2026-09-10 (SHA-256 conformes au manifeste, `check_site` 0 erreur).
- **Directives Opus : test de plume + protocole `_A_PUBLIER`** — lot `2026-09-10-protocole-publication` (amendement §0 test de plume + §5 panne d'atelier) publié le 2026-09-10.


## 🔧 Pour Fable — charte prononciation : `.ac` réservé au é (PAS le â)  [signalé par Opus 2026-09-12]
Précision d'Eric (2026-09-12) : le code couleur bleu accent `.ac` s'applique **au é uniquement**, JAMAIS au **â** (la prononciation ne change pas en français, a = â). La note « charte typographique » ci-dessus liste encore « accent (é, â) » → **à corriger** quand la charte sera portée dans `css/site.css` : `.ac` = é seulement. Opus a retiré `.ac` de tous les â de la leçon Avoir et de l'exercice 1 le 2026-09-12.
Cas particulier titre écran (fond foncé) : le é bleu y est invisible → exception locale « é en blanc » dans le titre du mini-dialogue Avoir (écran 10). À garder à l'esprit pour la charte (variante « sur fond foncé »).

## ✅ LeoPick gabarit — FAIT par Opus (accord explicite d'Eric) 2026-10-05
Réalisé à la place de Fable, à la demande d'Eric : moteur partagé `js/leopick.js` (bannière dynamique + option `firstTry`), `.pick-both` au socle `css/site.css`, modèle `_TEMPLATES/exercice-leopick.html` + ligne LISEZ-MOI, doc directive §2bis-A. **7 pages migrées** (pronoms toniques index + ex1/ex2, Être ex-formes/-2, Avoir ex-formes/possession) : définition inline retirée → `<script src="/js/leopick.js">`, appels conservés ; leçon en `firstTry:false`. Vérifs : 14 tests jsdom, syntaxe Node des 7 scripts d'appel, check_site 0 erreur, rendus capturés. Unification bannière « deux/Both » → « N/All N » (validée Eric) ; bannière Être/Avoir désormais stylée (était sans style). Validé en ligne par Eric (page 1 A1-E-014) ; reste sa relecture des 6 autres.

(ancienne consigne détaillée ci-dessous, conservée pour mémoire)
### Détail de la consigne initiale
Demande d'Eric : centraliser `LeoPick` comme les autres moteurs. Aujourd'hui il est défini **inline** (bloc `<script>` + CSS) dans 7 pages ; c'est le composant « cartes à choix » qui gère **plusieurs bonnes réponses** (ce que `js/damier.js` ne fait pas). Objectif : moteur partagé, **comportement et API inchangés**.
Référence : `french/a1/pronoms-toniques/exercice-1.html` (original) ; exemple riche (LeoPick ×3 + LeoOral) : `french/a1/01-etre/exercice-formes.html`. Autres copies inline : `pronoms-toniques/index.html` & `exercice-2.html`, `01-etre/exercice-formes-2.html`, `02-avoir/exercice-formes.html` & `exercice-possession.html`.
Contrat d'API à conserver :
- Appel : `LeoPick(host, items, opts)`.
- `item` = `{ phrase, tag?, options:[ {txt, ok, audio?} ] }` ; si `phrase` contient `____`, il devient `<span class="blank">` et la bonne réponse choisie remplit le trou (`.blank.filled`) ; `tag` → `<span class="dc-tag">`.
- `opts` = `{ onScore(score,total), onDone(score,total) }`.
- Comportements : **multi-correct** (`nok` options `ok` ; au bon choix, toutes les `.opt.ok` se surlignent, bannière `.pick-both` si `nok>1`) ; **score 1ʳᵉ tentative** (`if(!card._w)score++`) ; **audio** via `window.playClip(audio, bouton)` ; mélange aléatoire des options ; carte verrouillée une fois résolue.
- Classes CSS : `.dcard`, `.dc-q`, `.dc-tag`, `.blank`/`.blank.filled`, `.dc-opts`, `.opt`, `.opt.ok`, `.opt.ng`, `.pick-both`.
Livrables : (1) `js/leopick.js` (API inchangée, à côté de damier/quiz/oral) ; (2) classes dans `css/site.css` ; (3) `_TEMPLATES/exercice-leopick.html` + ligne au `_TEMPLATES/LISEZ-MOI.md` ; (4) doc routine §2 de `DIRECTIVES_ASSISTANT_CONTENU.md` ; (5) à ton appréciation, exposer via `opts` les deux profils (**Damier maîtrise** : recommencer jusqu'à 100 %, score en fin, complétion à 100 % ; **Quiz « corrige la faute »** : single-correct, score final, pas de bandeau haut) ; (6) migration des 7 pages inline **après validation d'Eric** (HTML non caché → pas de `?v` ; `check_site.py` = 0 erreur avant push).

