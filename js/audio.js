/* audio.js — Lecteur MP3 unique du site leo-et-moi (gabarit partagé, Phase 1).
   Comportement standard (GUIDE §3) : re-clic = pause ; re-clic = reprise ;
   un autre bouton arrête le précédent ; jamais deux sons en même temps.
   API (globale, compatible avec les pages existantes) :
     playClip(fichier, bouton)  → joue  <dossier de la page>/audio/<fichier>
     playAudio(src, bouton)     → joue  src tel quel (pages Être/Avoir)
   Le bouton reçoit la classe CSS 'speaking' pendant la lecture. */
(function () {
  'use strict';
  var _clip = null, _btn = null, _key = null;

  /* ── Hébergement externe des MP3 — Cloudflare R2 (ajout 08/12/2026, Fable) ──
     AUDIO_BASE = ''  → comportement historique : MP3 servis par GitHub Pages.
     AUDIO_BASE = 'https://audio.leo-et-moi.com'  → chaque chemin same-origin
     est réécrit vers R2 (clé = chemin du dépôt, ?v=N conservé).
     Rollback instantané : repasser AUDIO_BASE à ''. Doc : docs/MIGRATION_R2.md */
  var AUDIO_BASE = 'https://audio.leo-et-moi.com';

  function _audioUrl(u) {
    if (!AUDIO_BASE) return u;
    try {
      var o = new URL(u, location.href);
      if (o.origin !== location.origin) return u;   // déjà externe : ne pas toucher
      return AUDIO_BASE + o.pathname + o.search;
    } catch (e) { return u; }
  }

  function _off() { if (_btn) _btn.classList.remove('speaking'); }

  /* Retrouve le bouton même si la page ne l'a pas transmis (demande Opus 20/07 :
     robustesse par défaut — pause/reprise fonctionnent sans le 2e argument). */
  function _resolveBtn(btn) {
    if (btn) return btn;
    try {
      var e = window.event;
      if (e) {
        var t = (e.currentTarget && e.currentTarget.tagName) ? e.currentTarget : e.target;
        if (t && t.closest) { var b = t.closest('button'); if (b) return b; }
      }
    } catch (err) {}
    var a = document.activeElement;
    return (a && a.tagName === 'BUTTON') ? a : null;
  }

  function _play(url, btn, key) {
    btn = _resolveBtn(btn);
    if (_clip && _key === key) {                            // même son (bouton connu ou non)
      if (!_clip.paused) { _clip.pause(); _off(); return; } // → pause
      if (btn) _btn = btn;
      _clip.play().catch(function () {});                   // → reprise
      if (_btn) _btn.classList.add('speaking');
      return;
    }
    try { if (_clip) _clip.pause(); } catch (e) {}          // arrêt du précédent
    _off();
    var src = _audioUrl(url);
    var ext = AUDIO_BASE && src.indexOf(AUDIO_BASE) === 0;
    _clip = new Audio(); _btn = btn || null; _key = key;
    /* Le Mode classe 📢 (createMediaElementSource) exige CORS en cross-origin :
       on ne le demande que si l'amplification est active. En cas d'échec
       (CORS mal configuré côté R2), repli automatique : relecture sans CORS,
       son garanti, amplification simplement inopérante sur ce clip. */
    if (ext && _boost.on) _clip.crossOrigin = 'anonymous';
    _clip.src = src;
    _wireBoost(_clip);
    if (_btn) _btn.classList.add('speaking');
    _clip.onended = _off;
    /* Replis en cascade si la source externe échoue :
       1) même URL sans CORS (politique CORS manquante → le son passe, boost inactif) ;
       2) même chemin sur le site (GitHub Pages) — couvre un MP3 commité mais pas
          encore synchronisé vers R2, ou une panne R2. Zéro clip muet. */
    _clip.onerror = ext ? function () {
      var cors = _clip.crossOrigin, u2 = _clip.src;
      _clip = new Audio(cors ? u2 : url);
      _clip.onended = _off;
      _clip.onerror = cors ? function () {
        _clip = new Audio(url);
        _clip.onended = _clip.onerror = _off;
        if (_btn) _btn.classList.add('speaking');
        _clip.play().catch(_off);
      } : _off;
      if (_btn) _btn.classList.add('speaking');
      _clip.play().catch(_off);
    } : _off;
    _clip.play().catch(_off);
  }

  /* ── Mode classe 📢 (demande Eric, 26/07/2026) ─────────────────────────
     Amplifie tous les audios (~2×, compresseur anti-saturation) pour la salle
     de classe. Bouton visible seulement pour le professeur ; préférence
     mémorisée PAR APPAREIL (localStorage) : l'ordinateur de la classe reste
     amplifié, les appareils des élèves ne changent pas. */
  var _boost = { on: false, ctx: null, comp: null, gain: null };
  try { _boost.on = localStorage.getItem('lemModeClasse') === '1'; } catch (e) {}

  function _wireBoost(clip) {
    if (!_boost.on) return;
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!_boost.ctx) {
        _boost.ctx = new AC();
        _boost.comp = _boost.ctx.createDynamicsCompressor();
        _boost.gain = _boost.ctx.createGain();
        _boost.gain.gain.value = 2.2;
        _boost.comp.connect(_boost.gain);
        _boost.gain.connect(_boost.ctx.destination);
      }
      _boost.ctx.createMediaElementSource(clip).connect(_boost.comp);
      if (_boost.ctx.state === 'suspended') _boost.ctx.resume();
    } catch (e) {}
  }

  function _boostBtnUI(btn) {
    btn.textContent = _boost.on ? '📢 Son amplifié · Loud ON' : '🔈 Amplifier le son · Louder';
    btn.style.background = _boost.on ? '#E8503A' : '#FFFFFF';
    btn.style.color = _boost.on ? '#fff' : '#4A6580';
  }
  function _mountBoostBtn() {
    if (document.getElementById('lemModeClasse')) return;
    var b = document.createElement('button');
    b.id = 'lemModeClasse';
    b.title = 'Amplifie tous les audios sur cet appareil · Boosts all audio on this device. ⚠️ Baisse le volume si tu portes un casque · Lower the volume if you wear headphones.';
    b.style.cssText = 'position:fixed;left:12px;bottom:80px;z-index:90;border:1.5px solid #D8DFE8;' +
      'border-radius:20px;padding:8px 14px;font-size:13px;font-weight:bold;cursor:pointer;' +
      'font-family:Arial,sans-serif;box-shadow:0 2px 8px rgba(0,0,0,0.15);min-height:40px;';
    _boostBtnUI(b);
    b.onclick = function () {
      _boost.on = !_boost.on;
      try { localStorage.setItem('lemModeClasse', _boost.on ? '1' : '0'); } catch (e) {}
      if (_boost.gain) _boost.gain.gain.value = 2.2;   // le réglage s'applique aux lectures suivantes
      _boostBtnUI(b);
    };
    document.body.appendChild(b);
  }
  // Ouvert à tous depuis le 26/07 (décision Eric) : élèves compris, par appareil.
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', _mountBoostBtn);
  else _mountBoostBtn();

  window.playClip = function (file, btn) { _play('audio/' + file, btn, 'clip:' + file); };
  window.playAudio = function (src, btn) { _play(src, btn, 'src:' + src); };
  window.stopAudio = function () { try { if (_clip) _clip.pause(); } catch (e) {} _off(); };
  /* Résolveur d'adresse exposé (12/2026, Opus avec l'accord d'Eric) : pour les lecteurs
     longs avec barre de progression qui créent leur propre Audio (ex. Ratatouille p.4).
     Un seul point de bascule R2 reste AUDIO_BASE ci-dessus. */
  window.audioUrl = _audioUrl;
})();
