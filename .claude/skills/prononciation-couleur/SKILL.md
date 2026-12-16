---
name: prononciation-couleur
description: Applique le codage couleur de prononciation « Léo-et-moi » (système
  Mona) à un texte français choisi — mots, phrases, nombres, expressions.
  À utiliser quand Eric colle ou pointe un texte français et demande de le
  « coder », « baliser » ou « appliquer le codage couleur / prononciation »
  (leçons être, avoir, alphabet, série Prononciation, etc.). Norme de référence :
  français standard/international.
---

# Codage couleur de prononciation — Léo-et-moi (système Mona)

## Ce que je produis (format constant)
1. Le TEXTE BALISÉ en notation Léo-et-moi, ligne par ligne, prêt à coller dans
   le moteur du site (c'est lui qui applique les couleurs).
2. Une liste « ⚠️ À vérifier » — finales incertaines et cas douteux, laissés NON
   marqués, pour qu'Eric tranche à l'oreille sur l'audio. Les liaisons
   facultatives n'y figurent PAS (elles ne sont jamais codées — voir Liaisons).
3. La liste des mots difficiles repérés, avec leur prononciation.

## Notation d'entrée (étapes, dans l'ordre)
1. Accents : vrais caractères « é è ê ë à â ù û ç » — ne rien baliser, le moteur
   colore selon le caractère.
2. Consonne finale muette → {x} (voir règle CaReFuL). JAMAIS le « e » muet final.
2bis. Consonne finale PRONONCÉE C/R/F/L → [x] (rouge, classe `.cf`). Voir CaReFuL.
2ter. Finale-EXCEPTION (ex. « but ») → classe `.exc` (rouge/gras + SOULIGNÉ).
   Voir « Glossaire des exceptions ».
3. Liaison → ^C‿^mot : la consonne de liaison ET la voyelle qui la reçoit passent
   en rouge/gras (voir « Couleur de la liaison » dans la section Liaisons).
4. Mot difficile → <mot|pro·non·cia·tion> (phonétique française simplifiée, PAS
   l'API ; syllabes séparées par « · »).
5. Cumul possible : « le^s‿^<yeux|zieu> ».
6. Enchaînement → mot~mot : signe ‿ NOIR entre les deux mots, aucune lettre
   recolorée (« ave[c]~elle », « cet~espace »). Voir « Enchaînements ».

## Noms propres — JAMAIS codés
- Ne jamais baliser un nom propre : prénoms, noms de famille, marques, produits,
  entreprises, noms de villes/villages, de rues, avenues, boulevards, etc.
- Leur prononciation est idiosyncrasique — AUCUNE règle (CaReFuL, liaison, mot
  difficile) ne s'y applique. Les laisser exactement tels qu'écrits.
- Ex. « Dantès » (le « s » se prononce → PAS « Dantè{s} ») ; « Paris »,
  « Renault », « boulevard Haussmann » : non codés.
- Ne pas coder une liaison qui impliquerait un nom propre ; dans le doute → ⚠️.

## Lettres muettes — règle CaReFuL
- Finales le plus souvent MUETTES → marquer en vert {} : **D, P, S, T, X, Z**.
  Ex. « étudian{t} », « françai{s} », « deu{x} », « ne{z} », « profon{d} ».
- Finales prononcées **C, R, F, L** (mnémo : Ca-Re-Fu-L) → **MARQUER EN ROUGE**,
  classe `.cf`, notation `[x]` (décision d'Eric : montrer que ces finales SE
  PRONONCENT, comme dans les leçons). Ex. « ave[c] », « i[l] », « me[r] »,
  « cie[l] », « mouri[r] », « d'avoi[r] ».
  - **Seulement la DERNIÈRE lettre du mot.** Si le mot finit par une muette
    D/P/S/T/X/Z précédée d'un C/R/F/L prononcé, on marque la muette en vert et on
    ne colore PAS le C/R/F/L interne : « for{t} » (t muet, r prononcé non final),
    « ver{s} » (s muet). Un C/R/F/L devant « e » muet final n'est pas final non
    plus → non marqué (« encore », « terre », « obstacle »).
  - **Terminaisons d'INFINITIF (-er, -ir, -oir) : NON CODÉES** — ni vert muet, ni
    rouge CaReFuL → rester en NOIR (décision d'Eric). Leur prononciation est fixe
    et connue : -er = [é] (« avancer, succomber »), -ir = [iʁ] (« finir,
    mourir »), -oir = [waʁ] (« avoir »). Idem pour les noms en -er à r muet
    (« rocher, boulanger »). Le rouge CaReFuL ne vaut donc que pour un C/R/F/L
    final prononcé HORS terminaison d'infinitif : « me[r] », « pou[r] »,
    « ai[r] », « cie[l] », « i[l] ».
- « G » final = muet (« lon{g} », « san{g} ») ; ailleurs le g se prononce
  (gare, girafe, montagne) → ne pas marquer.
- Marquer TOUTES les finales muettes, y compris sur les petits mots
  grammaticaux : « Nou{s} », « Vou{s} », « Il{s} », « e{t} » (CaReFuL strict —
  décision d'Eric).
- **EXCEPTION — déterminants/possessifs en -es** (les, des, mes, tes, ses, ces) :
  finale « -s » **NON codée** → en NOIR. Ces mots se lisent comme un **bloc-son
  fixe** sur le son é/è ([le], [de], [se]…, comme le nom de la lettre « c » [se]) ;
  le « s » final n'est donc PAS une « lettre muette à repérer » (même logique que
  les terminaisons d'infinitif). Décision d'Eric. NB : ce « s » reparaît en
  **liaison [z]** devant voyelle/h muet (« le^s‿^amis », « se^s‿^enfants »,
  « ce^s‿^eaux ») — là on code la liaison (rouge), pas la muette.
- **Terminaisons verbales muettes de la 3e personne du pluriel** : marquer TOUTE
  la terminaison « -ent » (et « -aient »), pas seulement le « t ».
  Ex. « étai{ent} », « passai{ent} », « s'appell{ent} ».
- **Infinitifs (-er, -ir, -oir)** : terminaison NON codée → en noir (ni {r} vert,
  ni [r] rouge). Voir la sous-règle CaReFuL ci-dessus.
- Jamais le « e » muet final.
- « h » ne se prononce jamais.

## Glossaire des exceptions (à alimenter au fil de l'eau)
Mots qui DÉROGENT à la règle des finales (CaReFuL / muettes). On marque la lettre
exceptionnelle en **rouge/gras + SOULIGNÉE** (classe `.exc`) : le soulignement
signale l'exception et la distingue de la finale CaReFuL normale (rouge SANS
soulignement).
**Consigne** : dès qu'une exception est rencontrée, l'AJOUTER ici pour qu'elle
s'applique systématiquement aux textes futurs.
- **but** — le « t » final SE PRONONCE [byt] (alors qu'un T final est normalement
  muet) → « bu[t] » avec le t rouge/gras SOULIGNÉ (`.exc`).

## H muet vs h aspiré — listes de référence
- h MUET (liaison + élision NORMALES, « l' », liaison [z]) : homme, heure, hôtel,
  hôpital, habiter, heureux, histoire, hiver, honneur, hier, herbe, + huile,
  huître (hu- exceptionnels).
- h ASPIRÉ (liaison INTERDITE + PAS d'élision : « le », pas « l' ») : haricot,
  héros, honte, hibou, hockey, hache, hall, hamac, hamster, hasard, hauteur/haut,
  hérisson, hêtre, homard, hoquet, hors-d'œuvre, hurler.
  → Ex. « le{s} / haricot{s} » (pas de [z]) ; « le hibou » (pas « l'hibou »).
- « huit » et « onze » se comportent comme un h aspiré : « le huit mai »,
  « le onze » (pas d'élision, pas de liaison).
- Doute sur un mot en h- : vérifier (Wiktionnaire marque le h aspiré ; CNRTL
  donne l'étymologie).

## Liaisons — lesquelles coder + quel son
- Obligatoires (coder) : déterminant + nom (le^s‿^amis, u^n‿^ami) ; pronom sujet
  + verbe (nou^s‿^avon{s}, il^s‿^ont, o^n‿^a) ; **adjectif antéposé + nom, y
  compris devant un h muet** (de petit^s‿^enfants, haute^s‿^herbe{s}) ;
  préposition/adverbe monosyllabique + mot (e^n‿^échange, trè^s‿^aimable,
  che^z‿^eux, tan^t‿^attendu{s}).
- Interdites : après « et » (jamais) ; après un nom singulier ; devant un
  h aspiré ; après une ponctuation.
- Facultatives : après « être » (il est‿allé, je suis‿obligé, c'est‿important),
  verbe + complément, adverbe + mot (beaucoup‿aimé, trop‿heureux) → **NE JAMAIS
  les coder dans le texte**, même si elles sont entendues sur l'audio, et ne pas
  les signaler dans « ⚠️ À vérifier » (décision d'Eric, 12/12/2026). Elles
  peuvent servir d'EXEMPLES dans la légende.
- **Inversion verbe-pronom** (dit-elle, vont-ils, prend-il) : liaison
  obligatoire → coder en GARDANT le trait d'union, le signe ‿ après le tiret :
  `di^t-‿^elle` (affiché « dit-‿elle »), `von^t-‿^ils`, `pren^d-‿^il` (d → [t]).
  Le « t » euphonique écrit (a-t-il, va-t-elle) se prononce déjà : non codé.
- L'enchaînement (consonne déjà prononcée) n'est PAS une liaison : il se code
  avec ~ (‿ noir), jamais en rouge — voir « Enchaînements consonantiques ».
- Devant h muet : liaison faite (elle^s‿^son^t‿^heureuses, sur le t).
- Son de la liaison : S, X, Z → « z » (nou^s‿^avons, deu^x‿^enfants) · T, D →
  « t » (c'es^t‿^important ; un gran^d‿^homme, le d devient toujours [t]) ·
  N → « n » (u^n‿^ami, mo^n‿^école) · R → « r » (le dernie^r‿^hiver,
  le premie^r‿^étage : adjectif + nom) · F → « v », SEULEMENT dans
  neu^f‿^heures et neu^f‿^ans (ailleurs, « neuf » + voyelle = enchaînement en
  [f] : neuf enfants) · P → « p », seulement avec trop et beaucoup
  (tro^p‿^heureux, beaucou^p‿^aimé — facultatives) · G → « k » (rare).
- **Nombres** : 8 (huit) et 11 (onze) se comportent comme un h aspiré — PAS de
  liaison ni d'élision (« les | huit », « le | onze »). Liaison normale devant
  « un » pronom (le^s‿^uns) et devant un h muet (troi^s‿^heures).
  Un nombre écrit en CHIFFRES n'est pas codé ; on ajoute sa forme en lettres
  entre parenthèses, SANS trait d'union entre le nombre et le nom
  (« 40 ans (quarante ans) »).
- **Couleur de la liaison (décision d'Eric)** : la consonne de liaison ET la
  **voyelle qui la reçoit** (1re lettre du mot suivant) sont TOUTES DEUX en
  **rouge/gras**. Ex. les‿**a**mis, les‿**a**bîmes, un‿**o**bstacle. Si cette
  voyelle porte un accent, le rouge de liaison PRIME (les‿**é**toiles → é rouge).
  - **Mot difficile qui suit** : la règle de la liaison rouge s'applique quand
    même — la **voyelle reçue passe en ROUGE** ; le RESTE du mot difficile garde
    l'orange `.diff` (+ respelling). Ex. d'un‿**o**iseau (o rouge, « iseau »
    orange), ce^s‿^**e**aux.
  - **Devant un h muet** : la liaison se fait avec la voyelle QUI SUIT le « h » ;
    le **« h » muet est marqué en VERT** (lettre muette) et cette voyelle en
    ROUGE. Ex. les‿horizons → « s‿ » rouge, « h » vert, « o » rouge, « rizons »
    orange (le^s‿^<horizons|o·ri·zon>).
- Règle d'or : ne coder que les liaisons réellement prononcées, seulement devant
  voyelle ou h muet ; trancher à l'oreille sur l'audio d'Eric.

## Enchaînements consonantiques — signe ‿ NOIR dans le texte
Décision d'Eric (12/12/2026, révisée le 15/12/2026 : on les marque dans le texte). **Critère** : la consonne finale SE PRONONCE DÉJÀ
quand le mot est dit seul, et elle glisse sur la voyelle du mot suivant. À
distinguer de la liaison, où la consonne est MUETTE dans le mot seul.
- Exemples : ave**c‿e**lle, i**l‿a**, e**lle‿é**tudie, ce**tte‿a**nnée,
  quaran**te‿a**ns, neu**f‿e**nfants [f], ce**t‿e**space / ce**t‿h**omme
  (« cet » : le t se prononce toujours [sèt]).
- **Dans le texte : les marquer avec ~** → le moteur affiche un ‿ NOIR (gras),
  sans recolorer aucune lettre (ni la consonne, ni la voyelle reçue). La règle
  CaReFuL continue de s'appliquer : « ave[c]~elle », « i[l]~a »,
  « Elle~étudie », « quarante~an{s} », « voyage~en ».
- **« cet » + voyelle ou h muet = ENCHAÎNEMENT** (‿ noir), PAS une liaison [t]
  rouge : « cet~espace », « cet~homme » (le h reste non coloré).
- **Nom propre** : pas d'enchaînement marqué avec un nom propre, ni avant ni
  après (« Mon père Arthur est » : aucun ‿). Règle « Noms propres — JAMAIS
  codés ».
- Pas après une ponctuation ; pas sur une liaison facultative non faite
  (« pas encore », « suis obligé » restent sans signe).
- Ils sont expliqués dans la **légende** (section à part, après les liaisons) et
  travaillés dans les **exercices**.

## Mots difficiles — critères (les cas clairement trompeurs seulement)
Graphie qui trompe vraiment un lecteur A1 : yeux→zieu, sœur→seur,
aujourd'hui→o·jour·dwi, femme→fam, monsieur→me·sieu, second→se·gon,
oignon→o·gnon, paysage→pé·i·zaj. Viser ~1 mot difficile / 2–3 lignes ; ne pas
surcharger (laisser plain les mots seulement un peu irréguliers).
Nombres : mot difficile quand la prononciation dépend du contexte —
<six|sis> (isolé) vs liaison si^x‿^ · <vingt|vin> · <cinq|sink>.

## Répertoire des mots difficiles (à appliquer systématiquement)
Tout mot difficile repéré est INSCRIT ici ; dès qu'il réapparaît dans un texte
codé, on le rend visible (mot en orange `.diff` + respelling), sans se reposer la
question. **Consigne** : compléter ce répertoire au fil de l'eau.
- oiseau → wa·zo (oi = [wa], s intervocalique = [z])
- prodigieux → pro·di·jieu (gi = [j], -eux = [eu], x muet)
- horizon → o·ri·zon (h muet)
- eaux → o (e-a-u-x → [o])

## Respelling des mots difficiles — de l'IPA vers la phonétique simplifiée
Lire l'IPA d'un dictionnaire de référence (CNRTL/TLFi, Le Robert, Wiktionnaire),
puis réécrire en graphies françaises intuitives (syllabes séparées par « · ») :
  ø/œ → « eu » · ʒ → « j » · ʃ → « ch » · ɛ̃ → « in » · ɑ̃ → « an » · ɔ̃ → « on » ·
  ɲ → « gn » · j → « y/i » (yeux /jø/ → zieu) · z (liaison) → « z ».
Jamais l'API dans la sortie élève — seulement la phonétique simplifiée.

## Vérification (ne pas deviner)
- Finale douteuse (surtout une exception CaReFuL) ou mot difficile incertain →
  vérifier l'IPA dans un dictionnaire de référence AVANT de coder.
- Si le doute persiste → laisser NON marqué et lister sous « ⚠️ À vérifier ».

**Dictionnaires IPA de référence** (pour trancher une finale douteuse ou un mot
difficile avant de coder) :
- **CNRTL / TLFi** — https://www.cnrtl.fr (savant, gratuit ; IPA + étymologie,
  utile pour trancher un h aspiré).
- **Le Robert** — https://dictionnaire.lerobert.com (gratuit ; IPA + audio).
- **Wiktionnaire** — https://fr.wiktionary.org (large couverture ; IPA, souvent
  audio, marque le h aspiré).

**Audio natif / norme québécoise — PAS pour la vérification IPA** :
- **Forvo** — https://forvo.com (prononciations audio par des locuteurs ; pas d'IPA).
- **Usito** — https://usito.usherbrooke.ca et **Vitrine linguistique de l'OQLF** —
  https://vitrinelinguistique.oqlf.gouv.qc.ca (norme québécoise).

## Correspondance couleurs (appliquée par le moteur) + sons
aigu = jaune (é = son fermé « é ») · grave = rose (è) · circonflexe =
turquoise (ê) · à, ù, â, ô, î, û = non colorés (orthographe) · tréma = violet (ë, ï, ü, ÿ — sépare les syllabes) ·
cédille = orange (ç = « s ») · lettre muette = vert gras · liaison = rouge gras ·
CaReFuL (C/R/F/L prononcé, .cf) = rouge gras · exception (.exc) = rouge gras
SOULIGNÉ · mot difficile = orange.
- **à, ù, â, ô, î, û : JAMAIS colorés** (décision d'Eric, 12/12/2026) — au
  niveau A1 ils ne changent pas la prononciation, c'est une question
  d'orthographe. Ils restent à placer à l'étape 1, dans une case en pointillé
  **neutre** (sans couleur) : l'élève comprend qu'il doit trouver la bonne
  orthographe.
- **Toutes les autres couleurs de la légende sont posées sur les lettres du
  texte**, à toutes les étapes. À l'étape 1, chaque accent à placer est une case
  en pointillé **de la couleur de son accent** (rouge s'il reçoit une liaison).
- **Moteur** : `js/mona.js` (notation complète ci-dessus).
Variables : --aigu:#B8820A; --grave:#B5367A; --circ:#1A8A7A; --trema:#7B3FB5;
--cedille:#E8503A; --muet:#1E7B45; --liaison:#C0392B; --cf:#C0392B; --diff:#C4640A.

## Élision (déjà dans l'orthographe — non colorée)
je/ne/le/la/de/que + voyelle → j'/n'/l'/d'/qu' (j'ai, j'aime). Coder le texte
élidé tel qu'il s'écrit.

## Auto-contrôle avant de rendre
- [ ] Finales muettes D/P/S/T/X/Z en vert {} ; finales prononcées C/R/F/L
      (dernière lettre) en rouge .cf [] ; terminaisons d'infinitif -er/-ir/-oir
      NON codées (noir) ;
      « G » final muet ; « -ent »/« -aient » marqués en entier ; aucun « e » muet
      final.
- [ ] Liaisons OBLIGATOIRES seulement, devant voyelle/h muet ; aucune après
      « et » ; aucune liaison facultative ; inversions codées avec le tiret
      (di^t-‿^elle) ; enchaînements (cet, avec, il, quarante…) codés ~ (‿ noir),
      jamais en rouge, jamais avec un nom propre.
- [ ] Nombres en chiffres non codés, forme en lettres ajoutée entre parenthèses.
- [ ] Liaison : consonne ET voyelle reçue en rouge (accent surclassé ; mot
      difficile qui suit → voyelle reçue rouge + reste orange ; devant h muet →
      « h » vert, voyelle suivante rouge).
- [ ] Exceptions du glossaire appliquées (rouge SOULIGNÉ, ex. but) ; mots du
      répertoire rendus visibles s'ils apparaissent dans le texte.
- [ ] Aucun nom propre balisé (prénoms, noms, marques, villes, rues, etc.).
- [ ] Chaque <mot|pron> vient de l'IPA, en syllabes « · », cas trompeurs seulement.
- [ ] Cas douteux listés sous « ⚠️ À vérifier ».
