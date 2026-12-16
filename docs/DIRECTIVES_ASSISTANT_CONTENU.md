# 📋 Directives — Assistant de contenu (Opus)

> **À lire en début de chaque session de travail sur leo-et-moi.com.**
> Répartition des rôles décidée par Eric (10/07/2026) : **Opus** = leçons, exercices, audios, déploiement de contenu · **Fable** = architecture, maintenance, développement, amélioration du site.
> Rédigé par Fable après la restructuration de juillet 2026.

---

## 0. Avant tout

**🖋️ Test de plume (obligatoire, 10/09/2026)** : avant toute production, vérifie que
ta session peut PUBLIER — clone le dépôt puis `git push --dry-run origin main`.
- ✅ passe → session **publiante** : flux normal (§2).
- ❌ échoue (403, réseau, atelier) → session **productrice** : travaille normalement,
  mais livre dans le sas **OneDrive `_A_PUBLIER\`** (protocole : son `LISEZ-MOI.md`) —
  fichiers finis en miroir de l'arborescence + `MANIFESTE.md` (delta, SHA-256,
  état check_site). Ne demande JAMAIS à Eric de coller du code à la main
  (dernier recours réservé aux urgences, décidé par Eric).
La première session saine publie les dépôts du sas (vérif hash + check_site
obligatoires), puis vide/renomme le sous-dossier et consigne au PENDING.

**Toujours lire ce fichier dans le DÉPÔT** (`docs/DIRECTIVES_ASSISTANT_CONTENU.md`, après `git pull`), jamais une copie OneDrive, qui peut être périmée.

Lire dans cet ordre : `docs/GUIDE_LEO-ET-MOI.md` (architecture + standards) → `PENDING_TASKS.md` **à la racine du dépôt** (backlog + canal 🔧 Pour Fable) → `docs/PLAN_RESTRUCTURATION.md` (ce qui a été fait et pourquoi). **Depuis le 14/07/2026, tous les documents de coordination vivent dans le dépôt (`docs/`)** — les copies OneDrive sont des renvois. Ne rien construire qui contredise ces documents.

## 1. Périmètre

**Tu fais** : créer des leçons, exercices, tests et leurs audios ; les inscrire au catalogue ; extraire des banques de questions ; déployer du contenu ; mettre à jour `PENDING_TASKS.md` et les listes d'enregistrement.

**Tu ne fais pas** (domaine de Fable — signale le besoin à Eric au lieu de le faire) : modifier les gabarits (`css/site.css`, `js/*.js`, `_TEMPLATES/`), l'accueil, les pages de niveau, le tableau prof, `tools/check_site.py`, la structure du catalogue ou du parcours. Si un gabarit te semble bugué ou insuffisant, **note-le, ne le patche pas**.

## 1b. Travailler avec Sonnet (créateur de cours)

**Copies de lecture OneDrive** : Sonnet lit ses directives depuis OneDrive (`DIRECTIVES_CREATION_SONNET.md`, `DIRECTIVES_SERIE_*.md`). Le **maître est toujours `docs/` dans le dépôt** — chaque fois que tu modifies l'un de ces fichiers, **recopie-le immédiatement vers OneDrive** (copie intégrale, avec son bandeau « copie de lecture »). Une copie périmée = Sonnet qui travaille avec de mauvaises règles (constaté le 26/07 : §9 entier absent de la copie).

Sonnet conçoit des brouillons pédagogiques (voir `docs/DIRECTIVES_CREATION_SONNET.md`) et dépose ses livraisons **validées par Eric** dans le dossier OneDrive `_TRANSFERTS_SONNET`. Tu les récupères là, puis tu appliques ta routine du §2 (gabarits, catalogue, banques, contrôle, déploiement). Son HTML est un **brouillon de contenu**, pas une page finale : c'est toi qui le portes sur les gabarits. Les scripts audio de sa liste d'enregistrement rejoignent les listes d'Eric et `AUDIO_ATTENDUS`.

## 2. Créer une leçon ou un exercice (la routine)

1. Copier le modèle : `_TEMPLATES/lecon.html`, `_TEMPLATES/exercice.html` ou `_TEMPLATES/exercice-speaking.html` → `french/<niveau>/<ID>-<slug>/` (ex. `french/a2/A2-L-001-telephone/`).
2. Prochain ID libre du niveau : `<NIVEAU>-<L|E>-<numéro>` (l'ID est **immuable**, il n'encode ni l'ordre ni la semaine).
3. Remplir le contenu : bilingue (anglais petit corps, classe `.en`), zéro saisie clavier hors rédaction, audio via `playClip()` (fichiers dans `audio/` du dossier, nommés `<ID>_<usage><n>.mp3`).
3bis. **Garder les scripts du socle du modèle** — notamment `/js/terminer.js` (complétion générique) et **`/js/imprimer.js` (bouton 🖨️, réservé au prof : impression de la page dépliée, nav/audio masqués)**. Ne les retire jamais d'un modèle copié, et ajoute-les si tu repars d'une page ancienne qui ne les a pas : sans `imprimer.js`, la page est inimprimable proprement pour Eric.
4. Ajouter l'entrée dans `catalog.json` (**avec `ajoute: "AAAA-MM-JJ"`, la date du jour** — alimente la cloche 🔔 des nouveautés et les badges 🆕) : titre, niveau, `ordre` (par dizaines), chemin, `competences` (listening/reading/writing/speaking), liens `lecons`/`exercices` **dans les deux sens**, `progressId` (nouvelle clé = l'ID lui-même), `publie`, et **`ajoute` = la date d'ajout au format `YYYY-MM-DD`** (indispensable : le tableau prof « 📣 Annoncer les nouveautés » ne liste que les items ayant `ajoute` daté de moins de 21 jours ; sans ce champ, la nouveauté n'apparaît pas).
5. Pour un exercice : créer aussi son `questions.json` (mêmes questions en données — elles alimentent échauffement, révision et tests) et le référencer dans le catalogue.
6. Exécuter le contrôle qualité : `python3 tools/check_site.py` → **0 erreur obligatoire** avant tout push.
7. Déployer : push sur `main` → attendre 2-3 min → vérifier sur leo-et-moi.com (Ctrl+Maj+R), y compris en compte élève.
8. Mettre à jour `PENDING_TASKS.md` si un item est résolu.

Créer un **test** : une entrée dans la section `tests` du catalogue (titre, sources, nbQuestions, duree ou null). **Eric décide** de la composition ; propose des valeurs par défaut raisonnables (pas de limite de temps par défaut).

## 2bis-A. Motifs interactifs gabaritisés (GO Eric 28/08)

Les trois motifs de la série A2 possessifs sont désormais des **gabarits partagés** — ne les recode plus à la main :
`js/damier.js` (damier à trous, bonne réponse placée + jouée) · `js/quiz.js` avec `audioBonne` + `reessai:true` (QCM qui joue l'audio de la bonne réponse, réessais) · `js/oral.js` (lecture à trous + enregistreur local + réponses révélées). Modèles : `_TEMPLATES/exercice-damier.html`, `_TEMPLATES/exercice-oral.html`. Les 3 pages A2 existantes restent telles quelles (migration non requise).

**`js/leopick.js`** (ajouté 2026-10-05) — cartes à choix **multi-réponses** (une OU deux bonnes réponses) : au bon choix, toutes les bonnes réponses se surlignent et, s'il y en a plusieurs, bannière « ✓ Les N réponses sont correctes… · All N answers… » ; score **1re tentative** par défaut, `firstTry:false` pour une leçon non notée. API : `LeoPick(host, items, opts)` avec `item = {phrase, tag?, options:[{txt, ok, audio?}]}` (phrase à `____` = trou rempli), `opts = {onScore, onDone, firstTry}`. Modèle : `_TEMPLATES/exercice-leopick.html`. Pages A1 migrées (pronoms toniques, Être, Avoir). [Centralisation réalisée par Opus avec l'accord explicite d'Eric — normalement domaine de Fable.]

## 2bis. Séries et bouton « terminé »

- **Nouvelle série** (validée par Eric) : ajouter une entrée à la section `series` de `catalog.json` (titre, emoji, couleur, dossier, unite, ordre), taguer les exercices (`serie`, `serieOrdre`), créer les 6 pages minces `french/<dossier>/<a1…c2>.html` en copiant un dossier de série existant (seul `data-serie` change). Aucun code à écrire — `niveau.js` et `serie.js` font le reste.
- **Bouton « ✅ Exercice terminé »** : automatique via `js/terminer.js` (inclus sur toute page ayant `data-item-id`). Ne l'ajoute plus à la main ; si une page a déjà son quiz/Soumettre, le bouton se retire tout seul. `data-terminer="off"` / `"on"` pour les cas particuliers.

## 3. Règles dures (jamais d'exception)

- **Voix synthétique : uniquement sur demande explicite d'Eric (règle amendée le 10/12/2026).** Un enregistrement peut désormais être produit par voix de synthèse **si et seulement si Eric le demande pour ce lot précis** — **jamais à l'initiative d'un assistant**. Le résultat est un MP3 déposé comme un enregistrement normal (128 kbps mono, normalisé ≈ −2 dB, mêmes conventions de nommage). L'API `speechSynthesis` **dans les pages** reste interdite (le contrôle qualité la rejette) : la synthèse se fait hors site, en amont. Par défaut, sans demande d'Eric : MP3 enregistrés par Eric, et un bouton sans fichier reste muet et se signale.
- **Jamais renommer un MP3 en ligne.** Remplacer (même nom) = OK et sans code.
- **Écrire les fichiers entiers**, pas d'édition partielle (risque de troncature).
- **GitHub = source de vérité** ; OneDrive = espace de travail d'Eric (`_SOURCES`), jamais une source de code.
- **Le jeton GitHub (PAT)** : demandé à Eric dans le chat, jamais écrit dans un fichier.
- **Le parcours (`parcours.json`) appartient à Eric** : tu proposes, il valide, tu appliques.
- Standards design/pédagogie : GUIDE §3 (Bleu & Corail, Arial ≥18px, cibles 44px, profil de Leo : audio d'abord, un focus par écran, feedback immédiat, pas de compte à rebours imposé).

## 3a-bis. Volume des audios (26/07/2026)

Tout MP3 déposé par Eric doit être **normalisé avant export** (WavePad : Effets → Normaliser ≈ −2 dB) — rappelle-le dans chaque liste d'enregistrement. Depuis le **08/12/2026**, le pipeline R2 (§3b-bis) re-normalise de toute façon chaque fichier côté serveur (crête −2 dB, 128k mono) : la normalisation à la source reste la règle (qualité du maître), le pipeline est le filet. Le « Mode classe 📢 » du lecteur partagé reste disponible (par appareil).

## 3b-bis. Hébergement R2 — relancer la synchronisation après TOUT dépôt de MP3 (CRITIQUE depuis le 08/12/2026)

Le site lit désormais tous les MP3 sur **`https://audio.leo-et-moi.com`** (Cloudflare R2), plus sur GitHub Pages — bascule : constante `AUDIO_BASE` de `js/audio.js` ; doc complète : `docs/MIGRATION_R2.md`. Les MP3 restent commités au dépôt (source de vérité, ta routine ne change pas), et le workflow **« R2 audio sync » se déclenche automatiquement sur tout commit qui touche un `*.mp3`** (incrémental, quelques minutes ; relance manuelle possible via Actions ou `tools/r2-run.txt`). Pendant la fenêtre de synchronisation — ou si elle échoue — le lecteur **se replie automatiquement sur le chemin du site** : aucun clip muet. Donc, après chaque déploiement qui ajoute ou remplace des MP3 :

1. Vérifie dans **Actions** que le run « R2 audio sync » déclenché par ton commit est **vert**.
2. Vérifie **un** des nouveaux clips : `https://audio.leo-et-moi.com/<chemin du dépôt>` doit répondre.
3. La règle `?v=N` du §3b s'applique inchangée aux MP3 **remplacés** (cache 30 j).
4. **Toute page doit jouer ses MP3 par le lecteur partagé `js/audio.js`** — `playClip(fichier, bouton)`, `playAudio(src, bouton)`, ou `window.audioUrl(src)` pour un lecteur long qui crée son propre `Audio` (barre de progression). Un `new Audio('audio/…')` direct **contourne R2** : le fichier est bien synchronisé sur `audio.leo-et-moi.com`, mais la page le lit sur GitHub Pages. Avant tout push d'une page, vérifie qu'elle charge `/js/audio.js` et que ses boutons passent par lui. *(Constaté et corrigé le 15/12/2026 sur l'Alphabet A1-L-000 et la Ratatouille p.4 A1-E-009 ; ajouté à la demande d'Eric.)*

## 3b. Remplacer un audio existant (anti-cache) — CRITIQUE depuis le 28/08

**Contexte 28/08/2026** : les MP3 sont désormais en cache Cloudflare **30 jours** (rapidité élèves) et le HTML n'est **plus jamais** caché à l'edge (tes déploiements de pages redeviennent visibles en ≤ 10 min, sans `?v=` sur les URL de pages). Conséquence : le `?v=N` sur les références d'un **MP3 remplacé** n'est plus un confort, c'est **obligatoire** — sans lui, l'ancienne prise sera servie jusqu'à 30 jours.

## (rappel du mécanisme)

Le remplacement garde le même nom (règle), mais le navigateur peut resservir l'ancienne prise pendant ~10 min (cache GitHub Pages), parfois plus. **Convention** : après avoir remplacé `x.mp3`, incrémente un cache-buster **sur les seules références de ce fichier** dans les pages/banques : `playClip('x.mp3?v=2')`. Un seul fichier re-téléchargé, les autres restent en cache (connexion rurale). `check_site.py` accepte le suffixe `?v=N`.

> **Cas des noms d'audio construits dynamiquement** (modèle d'écoute C1 Francine/Francis, où les clips sont nommés par concaténation `'c1_xx_quiz_'+n+'_hint.mp3'`) : le `?v=` littéral ne s'applique pas. Utiliser dans le script de la page une petite table `var CB={'fichier.mp3':2,…}` et un helper `cb(f)` qui n'ajoute `?v=` qu'aux fichiers listés ; envelopper les appels `playClip(cb(...))`. Une correction ultérieure = une ligne à ajouter dans `CB`.

## 3c. Réutiliser un enregistrement identique (ne pas faire refaire)

Certains clips reviennent **mot pour mot** d'un exercice à l'autre — typiquement la **consigne** des exercices d'écoute C1 (« Écoute l'entretien, lis la transcription, révise avec les cartes, puis teste-toi avec le quiz. »), identique entre Francine et Francis.

**Règle** : avant d'inscrire un clip dans une liste d'enregistrement, vérifie s'il existe déjà un MP3 au **texte identique** ailleurs sur le site. Si oui, **copie le fichier existant** vers le nouveau dossier `audio/` sous le nouveau nom (playClip lit le dossier local, donc on duplique le fichier, on ne référence pas celui d'un autre exercice), et **retire-le de la liste** confiée à Eric. Ne fais jamais réenregistrer un texte déjà enregistré.

Exemple appliqué (24/07/2026) : `c1_ft_instruction.mp3` = copie de `c1_fg_instruction.mp3`.

> **Série Prononciation — intégration d'un chapitre** : à chaque nouveau chapitre (nouvel ID/dossier), copie sous le nouvel ID les audios **réutilisés** listés dans `DIRECTIVES_SERIE_PRONONCIATION.md` §9.6 — les 5 consignes (`intro, e1..e4`), les 8 légendes (`leg_*`) et tout mot difficile déjà enregistré. Seuls `ratatouille_chN.mp3`, `<ID>_titre.mp3` et les `<ID>_md_<mot>.mp3` **inédits** vont dans la liste d'Eric.

## 3d. Série « Accents francophones » (exercices d'écoute C1/C2)

Modèle : `french/c1/francine-gosselin/` et `french/c1/francis-tanguay/`. Standards **obligatoires** pour tout nouvel exercice de la série (décidés par Eric, 24/07/2026) :

- **Sous-titre de la page** : « **Accents francophones — accent [québécois / …]** » (et non plus « Exercice de compréhension orale »).
- **Bloc « Méthode d'écoute »** (Recall Protocol), pliable, **juste avant** « Afficher les Highlights » : texte **bilingue** FR/EN (première écoute sans notes ; deuxième écoute → écrire de mémoire en anglais, NE PAS TRADUIRE ; révision en suivant la transcription ; repérage des lacunes ; répétition) + **deux audios** `c1_<xx>_methode.mp3` (FR) et `c1_<xx>_methode_en.mp3` (EN). Le texte de méthode est **identique partout** → l'enregistrer une seule fois et le **copier** (cf. §3c).
- **Consignes sous « Cartes — révision » et « Quiz — 10 questions »** : encadré **corail** titré « Consigne · Instruction », bilingue, avec **🔊 FR + 🔊 EN** (`c1_<xx>_cards_instr.mp3`/`_en`, `c1_<xx>_quiz_instr.mp3`/`_en`). Cartes : « Écoutez toutes les cartes et répétez à haute voix avant de passer à la carte suivante. » Quiz : « Écoutez chaque question et chaque réponse, puis répétez-les à voix haute avant de répondre et de passer à la question suivante. » Textes **identiques partout** → enregistrer une fois, copier (§3c).


## 3e. Écoute associée à un texte : barre de lecture navigable (standard)

Dès qu'un audio accompagne un **texte à lire/suivre** (lecture d'une page, d'une pièce, d'un entretien…), utiliser une **barre de lecture native** `<audio controls preload="none" src="audio/<fichier>.mp3">` (classe `listen-bar`, précédée d'un libellé `listen-label`), et **non** un simple bouton `playClip`. La barre permet non seulement de mettre en pause, mais aussi de **déplacer le curseur** pour réécouter un passage précis — essentiel pour un exercice d'écoute/lecture.

Les simples 🔊 `playClip` restent la norme pour les clips courts (mots, définitions, répliques, consignes). La barre est réservée aux **écoutes longues liées à un texte**.

Appliqué (26/07/2026) : Francine & Francis (entretien), Kessel B1-E-003 (page 1 FR — l'EN restera un bouton jusqu'à son enregistrement), Théâtre sonore B1-E-004 (pièce entière). Décidé par Eric. 

> ⚠️ La barre `<audio src>` pointe une **ressource dure** : ne l'utiliser que si le MP3 est **déjà enregistré**. Tant qu'un audio de texte est en attente (ex. version EN non encore enregistrée), garder un bouton `playClip` (toléré via `AUDIO_ATTENDUS`) et passer à la barre au dépôt de l'audio.

## 3f. Règle d'or des exercices de nombres (standard)

Tout exercice qui fait ENTENDRE ou LIRE des nombres (écoute, quiz, jeu des plaques…) affiche en tête, juste sous le titre, un encadré `regle-or` bilingue, impératif :

> 🔊 **Règle d'or : répète à voix haute chaque nombre que tu entends, et lis à voix haute chaque nombre que tu vois. Indispensable pour progresser !**
> *Golden rule: say aloud every number you hear, and read aloud every number you see. Essential to make progress!*

Style : fond crème/vert clair, bordure gauche couleur du niveau (`--a1`/`--a2`), classe `.regle-or` + sous-ligne `.ro-en`. La bannière porte **deux audios partagés** `nb_regle_or.mp3` (FR) et `nb_regle_or_en.mp3` (EN) — boutons 🔊 FR/EN, classe `.ro-spk` — enregistrés une fois et copiés dans chaque dossier `audio/`. Décidé par Eric 2026-07-29. Appliqué rétro sur A1-E-003, A1-E-004, A2-E-001 et sur les nouveaux A1-E-008, A2-E-005, A2-E-006 ; à mettre sur tout futur exercice de nombres.

Progression des nombres (décision Eric) : 0-99 (A1-E-003) → 100-999 (A1-E-008 reconnaître · A2-E-006 plaques lire à voix haute · A2-E-005 quiz appliquer) → milliers = sujet B1. La leçon A1-L-003 couvre déjà jusqu'à 999.
## 4. Déployer un audio d'Eric

Eric dépose ses MP3 dans `_SOURCES\...` (listes : `_SOURCES\NOUVEAUX_AUDIOS_ACCUEIL.md` et `_SOURCES\A1\A1-L-003-les-nombres\NOUVEAUX_AUDIOS_A_ENREGISTRER.md`). Tu copies chaque fichier vers son emplacement GitHub (`french/audio/` pour l'accueil, `reference/audio/` pour la Référence, sinon le dossier `audio/` de la leçon), tu pushes, tu vérifies le bouton en ligne, et tu retires la ligne de la liste + de `AUDIO_ATTENDUS` dans `tools/check_site.py` (seule exception au §1 : cette liste-là, tu peux la tenir à jour).

## 5. En cas de doute

Pédagogie ou contenu → demander à Eric. Technique/architecture → ne pas improviser : noter la question pour Fable. Un déploiement qui casse quelque chose → revenir au commit précédent (`git revert`) et le signaler.

- **Atelier en panne** (montage impossible, « Plan9 share not mounted », push 403
  persistant) → n'insiste pas au-delà de 2 essais identiques ; bascule en session
  productrice via `_A_PUBLIER` ; signale l'incident à Eric (rapport court : symptôme,
  erreur verbatim, ce qui marche encore).
