/* ═══════════════════════════════════════════════════════════════════
   MONA — moteur d'affichage du codage couleur de prononciation
   Léo-et-moi · série « PRO-NON-CIA-TION avec LÉO » et leçons associées.
   Règles : .claude/skills/prononciation-couleur/SKILL.md (le skill produit
   le texte balisé, ce moteur l'affiche). Styles : css/mona.css.

   Notation lue :
     é è ê ë ç …     accent coloré par type (étape « place » : case de la même
                     couleur) ; à ù â ô î û = orthographe : ni couleur, case neutre
     {x}             lettre(s) muette(s)                       → .muet
     [x]             finale C/R/F/L prononcée                  → .cf
                     (mot du glossaire des exceptions)         → .exc
     ^C‿^            liaison (consonne + ‿) ; la voyelle reçue passe en
                     rouge ; un h muet qui suit reste vert     → .liaison
     ^t-‿^           liaison d'inversion, tiret conservé (dit-‿elle)
     mot~mot         enchaînement : signe ‿ noir, lettres inchangées → .ench
     <mot|pro·non>   mot difficile + prononciation simplifiée  → .diff
   Aucune voix synthétique : le moteur ne produit que du HTML.

   API :
     MONA.render(texte, {mode:'read'|'place', audio:{mot:'audio/x.mp3'}})
     MONA.tap(id)       fait tourner une case (étape « place »)
     MONA.verify()      → {ok, total} et marque les cases .ok / .wrong
     MONA.correct()     met toutes les cases sur la bonne réponse
     MONA.reset()       vide le registre des cases (avant un nouveau rendu)
   ═══════════════════════════════════════════════════════════════════ */
(function (root) {
  'use strict';
  var AC = {
    'é':'aigu','É':'aigu',
    'è':'grave','à':'grave','ù':'grave','È':'grave','À':'grave','Ù':'grave',
    'ê':'circ','â':'circ','î':'circ','ô':'circ','û':'circ',
    'Ê':'circ','Â':'circ','Î':'circ','Ô':'circ','Û':'circ',
    'ë':'trema','ï':'trema','ü':'trema','ÿ':'trema','Ë':'trema','Ï':'trema',
    'ç':'cedille','Ç':'cedille'
  };
  /* Accents d'ORTHOGRAPHE (ne changent pas la prononciation) : jamais colorés ;
     à l'étape « place », case en pointillé neutre (décision d'Eric, 12/12/2026). */
  var ORTHO = { 'à':1,'ù':1,'â':1,'ô':1,'î':1,'û':1,'À':1,'Ù':1,'Â':1,'Ô':1,'Î':1,'Û':1 };
  var CYCLE = {
    'é':['è','ê','e','é'], 'è':['é','ê','e','è'], 'ê':['é','è','e','ê'],
    'É':['È','Ê','E','É'], 'È':['É','Ê','E','È'], 'Ê':['É','È','E','Ê'],
    'à':['a','â','à'], 'â':['à','a','â'], 'À':['A','Â','À'],
    'ù':['u','û','ù'], 'û':['u','ù','û'], 'î':['i','ï','î'], 'ï':['i','î','ï'],
    'ô':['o','ô'], 'ë':['e','é','ë'], 'ü':['u','ü'], 'ÿ':['y','ÿ'],
    'ç':['c','ç'], 'Ç':['C','Ç']
  };
  /* Glossaire des exceptions du skill : la finale [x] est soulignée. */
  var EXC = { 'but': 1 };
  var LETTER = /[A-Za-zÀ-ÖØ-öø-ÿœŒ]/;
  var slots = {}, n = 0;

  function esc(s) {
    return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')
      .replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }
  function plain(s) { return s.replace(/[{}\[\]^~]/g,''); }
  function key(s) { return plain(s).toLowerCase().replace(/^[a-z]'/,'').trim(); }

  /* Une lettre accentuée : colorée (lecture) ou case neutre (« place »). */
  function accent(ch, mode, recv) {
    var t = AC[ch];
    if (mode === 'place' && CYCLE[ch]) {
      var c = CYCLE[ch], good = c.indexOf(ch), start;
      do { start = Math.floor(Math.random() * c.length); }
      while (start === good && c.length > 1);
      var id = 'mona' + (n++);
      slots[id] = { ok: ch, c: c, i: start };
      /* Case colorée comme la légende (rouge si elle reçoit une liaison) ;
         neutre pour un accent d'orthographe. */
      var cls = recv ? ' liaison' : (ORTHO[ch] ? '' : ' ac-' + t);
      return '<span class="acc-slot' + cls + '" id="' + id + '" role="button" tabindex="0"'
        + ' aria-label="Lettre à accentuer">' + esc(c[start]) + '</span>';
    }
    if (recv) return '<span class="liaison">' + esc(ch) + '</span>';
    if (ORTHO[ch]) return esc(ch);
    return t ? '<span class="ac-' + t + '">' + esc(ch) + '</span>' : esc(ch);
  }

  function wordAround(s, i) {
    var a = i, b = i;
    while (a > 0 && (LETTER.test(s[a-1]) || '{}[]'.indexOf(s[a-1]) >= 0)) a--;
    while (b < s.length && (LETTER.test(s[b]) || '{}[]'.indexOf(s[b]) >= 0)) b++;
    return plain(s.slice(a, b)).toLowerCase();
  }

  function render(s, opt, st) {
    opt = opt || {}; st = st || { recv: false };
    var mode = opt.mode || 'read', h = '', i = 0;
    while (i < s.length) {
      var ch = s[i];
      if (ch === '<') {
        var p = s.indexOf('|', i), q = s.indexOf('>', i);
        if (p > i && q > p) {
          var mot = s.slice(i + 1, p);
          var src = opt.audio && opt.audio[key(mot)];
          h += '<span class="diff"' + (src ? ' data-audio="' + esc(src) + '" role="button" tabindex="0"' : '') + '>'
            + render(mot, opt, st)
            + '<span class="d-pron"> [' + esc(s.slice(p + 1, q)) + ']</span></span>';
          i = q + 1; continue;
        }
      }
      if (ch === '{') {
        var j = s.indexOf('}', i);
        if (j > i) { h += '<span class="muet">' + esc(s.slice(i + 1, j)) + '</span>'; i = j + 1; continue; }
      }
      if (ch === '[') {
        var k = s.indexOf(']', i);
        if (k > i) {
          h += '<span class="' + (EXC[wordAround(s, i)] ? 'exc' : 'cf') + '">'
            + esc(s.slice(i + 1, k)) + '</span>';
          i = k + 1; continue;
        }
      }
      if (ch === '^') {
        var m = s.indexOf('^', i + 1);
        if (m > i) {
          h += '<span class="liaison">' + esc(s.slice(i + 1, m)) + '</span>';
          st.recv = true; i = m + 1; continue;
        }
      }
      if (ch === '~') {
        /* Enchaînement : signe ‿ noir, aucune lettre recolorée (décision d'Eric, 15/12/2026) */
        h += '<span class="ench">‿</span>'; i++; continue;
      }
      if (st.recv && LETTER.test(ch)) {
        if (ch === 'h' || ch === 'H') { h += '<span class="muet">' + ch + '</span>'; i++; continue; }
        st.recv = false;
        h += accent(ch, mode, true); i++; continue;
      }
      h += accent(ch, mode, false); i++;
    }
    return h;
  }

  function tap(id) {
    var sl = slots[id], el = document.getElementById(id);
    if (!sl || !el || el.classList.contains('fixed')) return;
    sl.i = (sl.i + 1) % sl.c.length;
    el.textContent = sl.c[sl.i];
    el.classList.remove('ok', 'wrong');
  }
  function verify() {
    var ok = 0, total = 0;
    Object.keys(slots).forEach(function (id) {
      var sl = slots[id], el = document.getElementById(id);
      if (!el) return;
      total++;
      var good = sl.c[sl.i] === sl.ok;
      if (good) ok++;
      el.classList.toggle('ok', good);
      el.classList.toggle('wrong', !good);
    });
    return { ok: ok, total: total };
  }
  function correct() {
    Object.keys(slots).forEach(function (id) {
      var sl = slots[id], el = document.getElementById(id);
      if (!el) return;
      sl.i = sl.c.indexOf(sl.ok);
      el.textContent = sl.ok;
      el.classList.remove('ok', 'wrong');
      el.classList.add('fixed');
    });
  }
  function reset() { Object.keys(slots).forEach(function (id) { delete slots[id]; }); }

  root.MONA = {
    /* Chaque mot (avec ses balises) est insécable : une case ou une couleur
       ne doit jamais couper un mot en fin de ligne (« beaut / é »). */
    render: function (s, opt) {
      var st = { recv: false };
      return s.split(' ').map(function (w) {
        return w ? '<span class="mw">' + render(w, opt, st) + '</span>' : '';
      }).join(' ');
    },
    tap: tap, verify: verify, correct: correct, reset: reset, slots: slots
  };
})(window);
