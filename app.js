/* Volo-App RK Seiersberg – App-Kern (Stufe 2)
 * Version siehe APP_VERSION. Keine Daten im Code: alles kommt über die Schnittstelle (config.js).
 */
(function () {
  'use strict';

  const APP_VERSION = '0.2.0';
  const NEU_IN_VERSION = [
    'Erste Version der App: Aktuell, Volontäre mit Personenkarte, Übungsabend mit Unterschrift, Stunden, Aufgaben im Team, Verlauf.',
    'Funktioniert auch ohne Internet. Änderungen werden abgeglichen, sobald wieder Netz da ist.',
    'PDF-Export, QR-Check-in, Zusage-Link und Push-Benachrichtigungen kommen mit dem nächsten Update.',
  ];
  const LS = { server: 'volo.server', queue: 'volo.queue', auth: 'volo.auth', pin: 'volo.pin', schrift: 'volo.schrift', version: 'volo.version', sync: 'volo.sync', fehler: 'volo.fehler' };
  const SCHLUESSEL = { Taetigkeit_Personen: ['Taetigkeit_ID', 'Nutzer_ID'] };
  const ARTEN = ['Block 1', 'Block 2', 'Übungstag', 'Prüfung'];
  const ERFOLG = { 'Block 1': ['teilgenommen', 'bestanden'], 'Block 2': ['teilgenommen', 'bestanden'], 'Übungstag': ['teilgenommen', 'bestanden'], 'Prüfung': ['bestanden'] };
  const KURZ = { 'DSGVO/KI-Schulung': 'DSGVO/KI', 'Uniform bestellt': 'Uniform', 'Schnupperdienste': 'Schnupperdienste', 'Lichtbildausweis': 'Ausweis', 'Letztes Zeugnis': 'Zeugnis', 'Strafregisterbescheinigung': 'Strafregister', 'Ärztliches Attest': 'Attest' };
  const SYM = { ok: '✓', reg: '✓', due: '!', miss: '✕', open: '–' };
  const PRIO = { miss: 0, due: 1, open: 2, reg: 3, ok: 4 };
  const GRUENDE = ['Kein Interesse', 'Zeitmangel', 'Umzug', 'Sonstiges'];
  const WOCHENTAG = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
  const MONATE = ['Jänner', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];

  const $app = document.getElementById('app');
  const S = {
    server: null, daten: null, idx: null, queue: [], fehlerOps: [], auth: null, online: navigator.onLine,
    syncing: false, letzterSync: null, syncFehler: '', entsperrt: false, modal: null, toastText: '',
    filter: { ausb: false, int: false, offen: false, suche: '' }, monat: '', stdPerson: '', aufgabenTab: 'meine',
    histJahr: '', histWh: false, verlaufFilter: '', pinEingabe: '', pinErst: '', pinFehler: 0, einladung: '',
  };

  // ── Hilfsfunktionen ──────────────────────────────────────────
  function esc(v) {
    return String(v === null || v === undefined ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function lade(k, std) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : std; } catch (e) { return std; } }
  function speichere(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { toast('Speicher am Gerät voll oder gesperrt.'); } }
  function pad(n) { return String(n).padStart(2, '0'); }
  function isoDatum(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function heute() { return isoDatum(new Date()); }
  function jetztIso() { const d = new Date(); return isoDatum(d) + 'T' + pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds()); }
  function alsDatum(s) { const m = String(s || '').match(/^(\d{4})-(\d{2})-(\d{2})/); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; }
  function addTage(s, n) { const d = alsDatum(s); if (!d) return ''; d.setDate(d.getDate() + n); return isoDatum(d); }
  function tageBis(s) { const d = alsDatum(s); if (!d) return null; return Math.round((d - alsDatum(heute())) / 86400000); }
  function kurz(s) { const d = alsDatum(s); return d ? pad(d.getDate()) + '.' + pad(d.getMonth() + 1) + '.' : ''; }
  function lang(s) { const d = alsDatum(s); return d ? pad(d.getDate()) + '.' + pad(d.getMonth() + 1) + '.' + d.getFullYear() : ''; }
  function wochentag(s) { const d = alsDatum(s); return d ? WOCHENTAG[d.getDay()] : ''; }
  function zeitstempel(s) { const m = String(s || '').match(/^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?/); return m ? m[3] + '.' + m[2] + '.' + m[1] + (m[4] ? ' ' + m[4] + ':' + m[5] : '') : ''; }
  function wann(frist) {
    const t = tageBis(frist);
    if (t === null) return 'jetzt';
    if (t < 0) return 'über­fällig';
    if (t === 0) return 'Heute';
    if (t === 1) return 'Morgen';
    if (t < 7) return wochentag(frist);
    return kurz(frist);
  }
  function uid(p) { return p + '-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function zahl(v) { const n = parseFloat(String(v).replace(',', '.')); return isNaN(n) ? 0 : n; }
  function stundenText(n) { return (Math.round(n * 100) / 100).toLocaleString('de-AT') + ' h'; }
  function minuten(hhmm) { const m = String(hhmm || '').match(/^(\d{1,2}):(\d{2})/); return m ? +m[1] * 60 + +m[2] : null; }
  async function sha256(text) {
    try {
      const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
      return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
    } catch (e) {
      let h = 0; for (let i = 0; i < text.length; i++) h = (h * 31 + text.charCodeAt(i)) | 0; return 'x' + h;
    }
  }
  function telefonWa(t) {
    let n = String(t || '').replace(/[^0-9+]/g, '');
    if (!n) return '';
    if (n.startsWith('+')) n = n.slice(1);
    else if (n.startsWith('00')) n = n.slice(2);
    else if (n.startsWith('0')) n = '43' + n.slice(1);
    return n;
  }
  let toastTimer = null;
  function toast(text) {
    S.toastText = text;
    let el = document.querySelector('.toast');
    if (!el) { el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
    el.textContent = text;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.remove(); }, 3200);
  }

  // ── Icons ────────────────────────────────────────────────────
  const ICON = {
    haus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
    leute: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5"/><circle cx="17" cy="9" r="2.5"/><path d="M17.5 14.5c2 .3 3.5 1.9 4 4.5"/></svg>',
    kalender: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4M9 15l2 2 4-4"/></svg>',
    uhr: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
    menue: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    zurueck: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
    lupe: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#555" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',
    plus: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="none" stroke="#1D6B34" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z"/><path d="M9.5 9.5c.3 1.8 2.2 3.8 4 4.2l1-1 1.8.8"/></svg>',
    tel: '<svg viewBox="0 0 24 24" fill="none" stroke="#1F4E8C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
    stift: '<svg viewBox="0 0 24 24" fill="none" stroke="#555" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>',
  };

  // ── Daten: Server-Stand + Warteschlange ─────────────────────
  function leer() {
    return { Personen: [], Anforderungen: [], Erledigungen: [], Termine: [], Zuteilungen: [], Uebungsabende: [], Anwesenheiten: [], Taetigkeiten: [], Taetigkeit_Personen: [], Vorlagen: [], Aufgaben: [], Zusagen: [], Einstellungen: [], Nutzer: [], Protokoll: [] };
  }
  function schluessel(blatt) { return SCHLUESSEL[blatt] || ['ID']; }
  function passt(blatt, a, b) { return schluessel(blatt).every((k) => String(a[k]) === String(b[k])); }

  function anwenden(daten, op) {
    const liste = daten[op.blatt] || (daten[op.blatt] = []);
    if (op.typ === 'upsert') {
      const i = liste.findIndex((r) => passt(op.blatt, r, op.row));
      if (i >= 0) liste[i] = Object.assign({}, liste[i], op.row, { _wartet: true });
      else liste.push(Object.assign({ Angelegt_am: op.ts, Angelegt_von: S.auth ? S.auth.ich.Name : '' }, op.row, { _wartet: true }));
    } else if (op.typ === 'delete') {
      const i = liste.findIndex((r) => passt(op.blatt, r, op.row));
      if (i >= 0) liste.splice(i, 1);
    } else if (op.typ === 'signatur') {
      const a = (daten.Anwesenheiten || []).find((r) => r.ID === op.anwesenheitId);
      if (a) { a.Unterschrift_Datei = 'lokal'; a._wartet = true; }
    }
  }

  function aufbauen() {
    const d = JSON.parse(JSON.stringify(S.server || leer()));
    Object.keys(leer()).forEach((k) => { if (!d[k]) d[k] = []; });
    S.queue.forEach((op) => anwenden(d, op));
    S.daten = d;
    const idx = { person: {}, termin: {}, nutzer: {}, abend: {}, taet: {} };
    d.Personen.forEach((p) => { idx.person[p.ID] = p; });
    d.Termine.forEach((t) => { idx.termin[t.ID] = t; });
    d.Nutzer.forEach((n) => { idx.nutzer[n.ID] = n; });
    d.Uebungsabende.forEach((a) => { idx.abend[a.ID] = a; });
    d.Taetigkeiten.forEach((t) => { idx.taet[t.ID] = t; });
    S.idx = idx;
  }

  function kannSchreiben() { return S.auth && S.auth.ich.Rolle !== 'Ortsstellenleitung'; }
  function istAdmin() { return S.auth && S.auth.ich.Rolle === 'Admin'; }

  function aendern(blatt, row, typ) {
    if (!kannSchreiben()) { toast('Deine Rolle darf nur lesen.'); return false; }
    const op = { opId: uid('op'), typ: typ || 'upsert', blatt: blatt, row: row, ts: jetztIso() };
    S.queue.push(op);
    speichere(LS.queue, S.queue);
    aufbauen();
    abgleichBald();
    return true;
  }
  function signaturSpeichern(anwesenheitId, dataUrl) {
    if (!kannSchreiben()) return;
    S.queue.push({ opId: uid('op'), typ: 'signatur', anwesenheitId: anwesenheitId, dataUrl: dataUrl, ts: jetztIso() });
    speichere(LS.queue, S.queue);
    aufbauen();
    abgleichBald();
  }

  // ── Schnittstelle und Abgleich ──────────────────────────────
  function apiUrl() { return (window.VOLO_CONFIG && window.VOLO_CONFIG.apiUrl) || ''; }
  async function api(body) {
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const t = setTimeout(() => ctrl && ctrl.abort(), 45000);
    try {
      const r = await fetch(apiUrl(), { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body), signal: ctrl ? ctrl.signal : undefined });
      return await r.json();
    } finally {
      clearTimeout(t);
    }
  }

  let abgleichTimer = null;
  function abgleichBald() { clearTimeout(abgleichTimer); abgleichTimer = setTimeout(abgleich, 1200); }
  // Neu zeichnen, ohne ein offenes Formular oder eine laufende Eingabe zu zerstören
  function sanftRendern() {
    const a = document.activeElement;
    if (S.modal || (a && ['INPUT', 'TEXTAREA', 'SELECT'].indexOf(a.tagName) >= 0)) { renderStatus(); return; }
    render();
  }

  async function abgleich() {
    if (S.syncing || !S.auth || !apiUrl()) return;
    S.syncing = true; renderStatus();
    try {
      while (S.queue.length) {
        const paket = S.queue.slice(0, 25);
        const res = await api({ action: 'ops', key: S.auth.key, ops: paket });
        if (!res.ok) { pruefeAnmeldung(res); throw new Error(res.fehler || 'Abgleich fehlgeschlagen'); }
        const erledigt = {};
        (res.ergebnisse || []).forEach((e) => {
          erledigt[e.opId] = true;
          if (!e.ok) {
            const op = paket.find((o) => o.opId === e.opId);
            S.fehlerOps.push({ zeit: jetztIso(), fehler: e.fehler, blatt: op && op.blatt, row: op && op.row });
          } else if (e.konflikt) {
            toast('Eine Änderung war schon überholt, die neuere bleibt.');
          }
        });
        S.queue = S.queue.filter((o) => !erledigt[o.opId]);
        speichere(LS.queue, S.queue);
        speichere(LS.fehler, S.fehlerOps.slice(-30));
        if (!Object.keys(erledigt).length) break;
      }
      const s = await api({ action: 'sync', key: S.auth.key });
      if (!s.ok) { pruefeAnmeldung(s); throw new Error(s.fehler || 'Laden fehlgeschlagen'); }
      S.server = s.daten;
      S.auth.ich = s.ich;
      speichere(LS.auth, S.auth);
      speichere(LS.server, S.server);
      S.letzterSync = jetztIso();
      speichere(LS.sync, S.letzterSync);
      S.online = true; S.syncFehler = '';
      aufbauen();
    } catch (e) {
      S.online = navigator.onLine && !/fetch|network|abort/i.test(String(e && e.message));
      S.syncFehler = S.online ? String(e.message || e) : '';
    } finally {
      S.syncing = false;
      sanftRendern();
    }
  }
  function pruefeAnmeldung(res) {
    if (res && res.fehler === 'nicht_angemeldet') {
      toast('Dieses Gerät ist nicht mehr freigeschaltet. Bitte neue Einladung anfordern.');
      abmelden(true);
    }
  }
  function abmelden(still) {
    if (!still && !confirm('Dieses Gerät abmelden? Noch nicht abgeglichene Änderungen gehen verloren.')) return;
    Object.values(LS).forEach((k) => { if (k !== LS.schrift) localStorage.removeItem(k); });
    sessionStorage.clear();
    location.hash = '';
    location.reload();
  }

  // ── Fachlogik ────────────────────────────────────────────────
  const D = () => S.daten;
  const termin = (id) => S.idx.termin[id];
  const person = (id) => S.idx.person[id];
  function nutzerName(id) { const n = S.idx.nutzer[id]; return n ? n.Name : id; }
  function name(p) { return (p.Vorname || '') + ' ' + (p.Nachname || ''); }
  function aktivePersonen() { return D().Personen.filter((p) => p.Status === 'Interessent' || p.Status === 'In Ausbildung'); }
  function aktiveNutzer() { return D().Nutzer.filter((n) => n.Aktiv !== 'nein' && n.Rolle !== 'Ortsstellenleitung'); }
  function einstellung(k, std) { const e = D().Einstellungen.find((x) => x.Schluessel === k); return e && e.Wert !== '' ? String(e.Wert) : std; }
  function anfFuer(status) {
    return D().Anforderungen.filter((a) => a.Aktiv !== 'nein' && a.Gilt_fuer_Status === status)
      .sort((a, b) => zahl(a.Reihenfolge) - zahl(b.Reihenfolge));
  }
  function erledigung(pid, aid) { return D().Erledigungen.find((e) => e.Person_ID === pid && e.Anforderung_ID === aid && e.Erledigt_am); }
  function zutFuer(pid, art) {
    return D().Zuteilungen.filter((z) => z.Person_ID === pid && termin(z.Termin_ID) && termin(z.Termin_ID).Art === art)
      .sort((a, b) => String(termin(a.Termin_ID).Beginn).localeCompare(String(termin(b.Termin_ID).Beginn)));
  }
  function abwesend(p) { return p.Abwesend_von && p.Abwesend_bis && p.Abwesend_von <= heute() && heute() <= p.Abwesend_bis; }

  function anfStand(p, a) {
    const k = KURZ[a.Name] || a.Name;
    if (erledigung(p.ID, a.ID)) return { st: 'ok', kurz: k, text: a.Name + ' erledigt', anf: a };
    if (zahl(a.Frist_Tage) && p.Community_Eintritt) {
      const start = (a.Bezugsdatum && p[a.Bezugsdatum]) || p.Community_Eintritt;
      const frist = p.Daten_weitergeleitet ? addTage(p.Daten_weitergeleitet, zahl(a.Frist_Tage)) : addTage(start, zahl(a.Frist_Tage));
      const warn = addTage(start, zahl(a.Erinnerung_Tage));
      if (heute() > frist) return { st: 'miss', kurz: k, text: a.Name + ' überfällig (Frist ' + kurz(frist) + ')', frist: frist, anf: a };
      if (heute() >= warn) return { st: 'due', kurz: k, text: a.Name + ' offen · bis ' + kurz(frist), frist: frist, anf: a };
      return { st: 'open', kurz: k, text: a.Name + ' bis ' + kurz(frist), frist: frist, anf: a };
    }
    return { st: 'open', kurz: k, text: a.Name + ' offen', anf: a };
  }

  function terminStand(p, art) {
    const zs = zutFuer(p.ID, art);
    const basis = { art: art, kurz: art, alle: zs };
    const fertig = zs.find((z) => ERFOLG[art].indexOf(z.Ergebnis) >= 0);
    if (fertig) return Object.assign(basis, { st: 'ok', text: art + (art === 'Prüfung' ? ' bestanden' : ' erledigt'), zut: fertig });
    const cur = zs.slice().reverse().find((z) => ['verschoben', 'verpasst', 'nicht bestanden'].indexOf(z.Ergebnis) < 0);
    if (cur) {
      const t = termin(cur.Termin_ID);
      const ende = t.Ende || t.Beginn;
      if (ende && ende < heute()) return Object.assign(basis, { st: 'due', text: art + ' vorbei · Ergebnis eintragen', zut: cur, ergebnisFehlt: true, frist: ende });
      const wh = art === 'Prüfung' && zahl(cur.Antritt) > 1 ? ' (WH' + (zahl(cur.Antritt) - 1) + ')' : '';
      if (cur.Angemeldet_am) return Object.assign(basis, { st: 'reg', text: art + wh + ' am ' + kurz(t.Beginn) + ' · angemeldet', zut: cur });
      const ad = t.Anmeldeschluss;
      if (ad && ad < heute()) return Object.assign(basis, { st: 'miss', text: art + wh + ': Anmeldeschluss ' + kurz(ad) + ' verpasst', zut: cur, frist: ad, verpasst: true });
      if (ad && tageBis(ad) <= 14) return Object.assign(basis, { st: 'due', text: art + wh + ' · Anmeldung bis ' + kurz(ad), zut: cur, frist: ad });
      return Object.assign(basis, { st: 'open', text: art + wh + ' am ' + kurz(t.Beginn) + (ad ? ' · Anmeldung bis ' + kurz(ad) : ''), zut: cur, frist: ad });
    }
    if (art === 'Block 1') {
      if (p.Community_Eintritt && tageBis(p.Community_Eintritt) <= -7) return Object.assign(basis, { st: 'due', text: 'Block 1: Kurstermin zuweisen', zuweisen: true });
      return Object.assign(basis, { st: 'open', text: 'Block 1: noch kein Termin', zuweisen: true });
    }
    if (art === 'Block 2') {
      const b1 = terminStand(p, 'Block 1');
      if (b1.st === 'ok' || b1.st === 'reg') return Object.assign(basis, { st: 'due', text: 'Block 2: Termin zuweisen', zuweisen: true });
      return Object.assign(basis, { st: 'open', text: 'Block 2: nach Block 1', zuweisen: true });
    }
    if (art === 'Prüfung') {
      const nb = zs.filter((z) => z.Ergebnis === 'nicht bestanden').length;
      if (nb >= 3) return Object.assign(basis, { st: 'miss', text: 'Prüfung 3× nicht bestanden – wie geht es weiter?' });
      const b1 = terminStand(p, 'Block 1'), b2 = terminStand(p, 'Block 2');
      if (b1.st === 'ok' && b2.st === 'ok') return Object.assign(basis, { st: 'due', text: nb ? 'Prüfung: WH' + nb + ' zuweisen' : 'Bereit für die Prüfung · Termin zuweisen', zuweisen: true, bereit: !nb });
      return Object.assign(basis, { st: 'open', text: 'Prüfung: nach Block 1 und 2', zuweisen: true });
    }
    return Object.assign(basis, { st: 'open', text: 'Übungstag (optional)', zuweisen: true });
  }

  function punkte(p) {
    if (p.Status === 'Interessent') return anfFuer('Interessent').map((a) => anfStand(p, a));
    if (p.Status === 'In Ausbildung') return anfFuer('In Ausbildung').map((a) => anfStand(p, a)).concat(['Block 1', 'Block 2', 'Prüfung'].map((art) => terminStand(p, art)));
    return [];
  }
  function naechster(pk) {
    const offen = pk.filter((x) => x.st !== 'ok').sort((a, b) => PRIO[a.st] - PRIO[b.st]);
    return offen[0] || { st: 'ok', text: 'alles erledigt' };
  }
  function anwesenheit(p) {
    const ab = D().Uebungsabende.filter((a) => a.Datum && a.Datum <= heute() && (!p.Community_Eintritt || a.Datum >= p.Community_Eintritt));
    const ids = {}; ab.forEach((a) => { ids[a.ID] = a; });
    const da = D().Anwesenheiten.filter((w) => w.Person_ID === p.ID && ids[w.Abend_ID]);
    const letzte = da.map((w) => ids[w.Abend_ID].Datum).sort().pop() || '';
    return { da: da.length, von: ab.length, letzte: letzte };
  }

  function vorlage(anlass) { const v = D().Vorlagen.find((x) => x.Anlass === anlass && x.Aktiv !== 'nein'); return v ? v.Text : ''; }
  function vorlageFuer(punkt) {
    if (punkt.anf) return punkt.anf.ID === 'A07' || /Uniform/.test(punkt.anf.Name) ? 'Uniform' : (/DSGVO/.test(punkt.anf.Name) ? 'DSGVO/KI-Schulung' : '');
    if (punkt.art === 'Prüfung') return 'Prüfung';
    if (punkt.art) return 'Kursanmeldung';
    return '';
  }
  function nachricht(p, punkt) {
    let text = vorlage(vorlageFuer(punkt || {})) || 'Hallo {Vorname}, ';
    const z = punkt && punkt.zut, t = z && termin(z.Termin_ID);
    const ersatz = {
      Vorname: p.Vorname || '', Termin: t ? (t.Art + (t.Variante ? ' ' + t.Variante.replace(/\s*\(.*\)/, '') : '')) : (punkt && punkt.art) || '',
      Beginn: t ? lang(t.Beginn) : '', Anmeldeschluss: t ? lang(t.Anmeldeschluss) : '', Antritt: z && zahl(z.Antritt) > 1 ? 'WH' + (zahl(z.Antritt) - 1) : 'Erstantritt',
    };
    return text.replace(/\{(\w+)\}/g, (m, k) => (k in ersatz ? ersatz[k] : m));
  }
  function waLink(p, text) { const n = telefonWa(p.Telefon); return n ? 'https://wa.me/' + n + '?text=' + encodeURIComponent(text) : ''; }
  function smsLink(p, text) { const n = String(p.Telefon || '').replace(/[^0-9+]/g, ''); return n ? 'sms:' + n + '?body=' + encodeURIComponent(text) : ''; }

  function aufgabenAktuell() {
    const liste = [];
    aktivePersonen().forEach((p) => {
      if (abwesend(p)) return;
      const pk = punkte(p);
      if (p.Status === 'Interessent' && pk.length && pk.every((x) => x.st === 'ok')) {
        liste.push({ p: p, st: 'due', wann: 'jetzt', titel: 'Bereit für die Community', sub: name(p) + ' · Schnupperdienste und Dokumente erledigt', typ: 'community', frist: heute() });
      }
      pk.forEach((x, i) => {
        if (x.st !== 'due' && x.st !== 'miss') return;
        if (x.bereit) return; // eigener Hinweis "bereit für die Prüfung"
        liste.push({ p: p, st: x.st, punkt: x, nr: i, wann: x.st === 'miss' ? 'über­fällig' : wann(x.frist), titel: x.text, sub: name(p) + (x.zut && !x.zut.Angemeldet_am && !x.ergebnisFehlt ? ' · nicht angemeldet' : ''), frist: x.frist || heute() });
      });
    });
    return liste.sort((a, b) => PRIO[a.st] - PRIO[b.st] || String(a.frist).localeCompare(String(b.frist)));
  }
  function meineAufgaben() { return D().Aufgaben.filter((a) => a.An_Nutzer === S.auth.ich.ID && !a.Erledigt_am).sort((a, b) => String(a.Faellig_am || '9').localeCompare(String(b.Faellig_am || '9'))); }

  // ── Router und Grundgerüst ──────────────────────────────────
  function route() { const h = location.hash.replace(/^#\/?/, ''); return h.split('/'); }

  function statusHtml() {
    const wartet = S.queue.length;
    let farbe = '#7CE38B', text = 'aktuell';
    if (S.syncing) { farbe = '#FFE08A'; text = 'gleicht ab …'; }
    else if (!S.online) { farbe = '#D6D6D6'; text = 'offline' + (wartet ? ' · ' + wartet + ' warten' : ''); }
    else if (S.syncFehler) { farbe = '#FFB4B4'; text = 'Fehler beim Abgleich'; }
    else if (wartet) { farbe = '#FFE08A'; text = wartet + ' Änderung' + (wartet > 1 ? 'en' : '') + ' warten'; }
    return '<i style="background:' + farbe + '"></i>' + esc(text);
  }
  function kopf(titel, unter, opts) {
    opts = opts || {};
    return '<header class="kopf">' +
      (opts.zurueck ? '<a class="knopf-rund zurueck" href="' + opts.zurueck + '" aria-label="Zurück">' + ICON.zurueck + '</a>' : '') +
      '<div class="titel">' + (unter ? '<div class="unter">' + esc(unter) + '</div>' : '') + '<h1>' + esc(titel) + '</h1>' +
      '<button class="syncpunkt" data-act="abgleich" id="syncstatus">' + statusHtml() + '</button></div>' +
      '<button class="knopf-rund" data-act="hilfe" data-bereich="' + esc(opts.hilfe || 'allgemein') + '" aria-label="Hilfe">?</button>' +
      (opts.zurueck ? '' : '<a class="knopf-rund" href="#/mehr" aria-label="Mehr">' + ICON.menue + '</a>') +
      '</header>';
  }
  function leiste(aktiv) {
    const n = aufgabenAktuell().length + meineAufgaben().length;
    const eintrag = (r, ic, label, badge) => '<a href="#/' + r + '" class="' + (aktiv === r ? 'an' : '') + '"' + (aktiv === r ? ' aria-current="page"' : '') + '><span class="sym">' + ic + (badge ? '<span class="badge">' + badge + '</span>' : '') + '</span>' + label + '</a>';
    return '<nav class="leiste" aria-label="Hauptnavigation">' +
      eintrag('aktuell', ICON.haus, 'Aktuell', n || '') + eintrag('volontaere', ICON.leute, 'Volontäre') +
      eintrag('abend', ICON.kalender, 'Abend') + eintrag('stunden', ICON.uhr, 'Stunden') + '</nav>';
  }
  function info(text) { return '<button class="info" data-act="hint" data-text="' + esc(text) + '" aria-label="Hinweis">i</button>'; }
  function pill(st, text) { return '<span class="pill s-' + st + '"><span aria-hidden="true">' + SYM[st] + '</span>' + esc(text) + '</span>'; }

  function render() {
    if (!apiUrl() || /HIER_WEB_APP_URL/.test(apiUrl())) { $app.innerHTML = '<div class="anmelden"><h1>Fast fertig</h1><p>In <b>config.js</b> fehlt noch die Web-App-URL aus Apps Script.</p></div>'; return; }
    if (!S.auth) { $app.innerHTML = S.einladung ? seiteEinladung() : seiteOhneEinladung(); return; }
    if (!S.entsperrt) { $app.innerHTML = seitePin(); return; }
    if (!S.daten) aufbauen();
    const r = route();
    let html;
    try {
      switch (r[0]) {
        case 'volontaere': html = seiteVolontaere(); break;
        case 'person': html = seitePerson(r[1]); break;
        case 'abend': html = r[1] ? seiteAbend(r[1]) : seiteAbende(); break;
        case 'stunden': html = seiteStunden(); break;
        case 'aufgaben': html = seiteAufgaben(); break;
        case 'historie': html = seiteHistorie(); break;
        case 'verlauf': html = seiteVerlauf(); break;
        case 'termine': html = seiteTermine(); break;
        case 'nutzer': html = seiteNutzer(); break;
        case 'mehr': html = seiteMehr(); break;
        default: html = seiteAktuell();
      }
    } catch (e) {
      html = kopf('Fehler') + '<div class="inhalt"><div class="karte">Diese Ansicht konnte nicht geladen werden: ' + esc(e.message) + '</div><a class="knopf" href="#/aktuell">Zu „Aktuell“</a></div>';
      if (window.console) console.error(e);
    }
    $app.innerHTML = html + (S.modal ? fensterHtml() : '');
    nachRender();
  }
  function renderStatus() {
    const el = document.getElementById('syncstatus');
    if (el) el.innerHTML = statusHtml();
  }

  // ── Anmeldung ───────────────────────────────────────────────
  function logo() { return '<div class="logo" aria-hidden="true"><svg width="36" height="36" viewBox="0 0 20 20"><rect x="7" y="2" width="6" height="16" fill="#fff"/><rect x="2" y="7" width="16" height="6" fill="#fff"/></svg></div>'; }
  function seiteOhneEinladung() {
    return '<div class="anmelden">' + logo() + '<h1>Volo-App RK Seiersberg</h1><p>Diese App ist nur für eingeladene Übungsleiter.<br>Bitte öffne den Einladungslink, den du vom Admin bekommen hast.</p></div>';
  }
  function seiteEinladung() {
    const zweiter = !!S.pinErst;
    return '<div class="anmelden">' + logo() + '<h1>Willkommen!</h1>' +
      '<p>' + (zweiter ? 'Bitte PIN zur Bestätigung noch einmal eingeben.' : 'Lege eine 4-stellige PIN fest. Damit öffnest du die App auf diesem Handy.') + '</p>' + pinFeld() + '</div>';
  }
  function seitePin() {
    return '<div class="anmelden">' + logo() + '<h1>Hallo ' + esc(S.auth.ich.Name) + '</h1><p>PIN eingeben</p>' + pinFeld() +
      (S.pinFehler >= 3 ? '<button class="knopf" style="flex:none" data-act="abmelden">PIN vergessen? Gerät abmelden</button>' : '') + '</div>';
  }
  function pinFeld() {
    let punkte = '';
    for (let i = 0; i < 4; i++) punkte += '<i class="' + (i < S.pinEingabe.length ? 'voll' : '') + '"></i>';
    let tasten = '';
    ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'].forEach((t) => {
      tasten += t ? '<button data-act="pin" data-t="' + t + '" aria-label="' + (t === '⌫' ? 'Löschen' : t) + '">' + t + '</button>' : '<span></span>';
    });
    return '<div class="pinpunkte" aria-label="' + S.pinEingabe.length + ' von 4 Ziffern">' + punkte + '</div><div class="tastatur">' + tasten + '</div>';
  }
  async function pinTaste(t) {
    if (t === '⌫') S.pinEingabe = S.pinEingabe.slice(0, -1);
    else if (S.pinEingabe.length < 4) S.pinEingabe += t;
    render();
    if (S.pinEingabe.length < 4) return;
    const pin = S.pinEingabe; S.pinEingabe = '';
    if (!S.auth) {
      if (!S.pinErst) { S.pinErst = pin; render(); return; }
      if (S.pinErst !== pin) { S.pinErst = ''; toast('Die PINs stimmen nicht überein. Bitte neu festlegen.'); render(); return; }
      try {
        $app.innerHTML = '<div class="anmelden">' + logo() + '<h1>Verbinde …</h1></div>';
        const res = await api({ action: 'einladung', code: S.einladung, geraet: navigator.userAgent.slice(0, 80) });
        if (!res.ok) { S.pinErst = ''; S.einladung = ''; history.replaceState(null, '', location.pathname); $app.innerHTML = '<div class="anmelden">' + logo() + '<h1>Das hat nicht geklappt</h1><p>' + esc(res.fehler) + '</p></div>'; return; }
        S.auth = { key: res.key, ich: res.ich };
        speichere(LS.auth, S.auth);
        speichere(LS.pin, await sha256('volo:' + pin));
        S.entsperrt = true; sessionStorage.setItem('volo.offen', '1');
        speichere(LS.version, APP_VERSION);
        history.replaceState(null, '', location.pathname + '#/aktuell');
        S.einladung = '';
        aufbauen(); render(); abgleich();
      } catch (e) {
        S.pinErst = '';
        $app.innerHTML = '<div class="anmelden">' + logo() + '<h1>Keine Verbindung</h1><p>Zum Einlösen der Einladung braucht das Handy einmal Internet. Bitte später erneut öffnen.</p></div>';
      }
      return;
    }
    if ((await sha256('volo:' + pin)) === lade(LS.pin, '')) {
      S.entsperrt = true; S.pinFehler = 0; sessionStorage.setItem('volo.offen', '1');
      render(); abgleich(); neuInVersion();
    } else {
      S.pinFehler++; toast('Falsche PIN'); render();
    }
  }

  // ── Aktuell ─────────────────────────────────────────────────
  function seiteAktuell() {
    const d = new Date();
    const aufg = aufgabenAktuell();
    const mein = meineAufgaben();
    const bereit = aktivePersonen().filter((p) => !abwesend(p) && terminStand(p, 'Prüfung').bereit);
    const lange = aktivePersonen().filter((p) => p.Status === 'In Ausbildung' && !abwesend(p)).filter((p) => { const a = anwesenheit(p); return a.von >= 3 && (!a.letzte || tageBis(a.letzte) < -42); });
    const tag = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'][d.getDay()] + ', ' + d.getDate() + '. ' + MONATE[d.getMonth()];
    let h = kopf('Aktuell', tag, { hilfe: 'aktuell' }) + '<main class="inhalt">';
    h += '<div class="abschnitt">Zu erledigen · ' + aufg.length + info('Fristen werden pro Person aus dem zugeteilten Termin und dem Eintritt in die Community berechnet. Abwesende sind ausgeblendet.') + '</div>';
    if (!aufg.length) h += '<div class="karte gruen"><span class="fett">Alles erledigt.</span><span class="klein">Keine offenen Fristen.</span></div>';
    aufg.slice(0, 25).forEach((a) => { h += aufgabeKarte(a); });
    if (aufg.length > 25) h += '<a class="knopf" href="#/volontaere">Alle ' + aufg.length + ' Punkte in der Liste ansehen</a>';
    if (bereit.length) {
      h += '<a class="karte gruen" style="text-decoration:none;color:inherit" href="#/volontaere"><div class="zeile"><span class="kreis an" aria-hidden="true">✓</span><div class="wachsen"><div class="fett">' + bereit.length + ' bereit für die Prüfung</div><div class="klein" style="color:#1D4F2A">' + esc(bereit.map(name).join(', ')) + '</div></div></div></a>';
    }
    h += '<div class="abschnitt">Meine Aufgaben · ' + mein.length + '</div>';
    if (!mein.length) h += '<div class="klein">Keine offenen Aufgaben. <a href="#/aufgaben">Alle Aufgaben</a></div>';
    mein.forEach((a) => { h += aufgabeZeile(a); });
    h += '<div class="abschnitt">Demnächst</div><div class="karte" style="padding:0.25rem 0.875rem">';
    const kommend = [];
    D().Uebungsabende.filter((a) => a.Datum >= heute()).sort((a, b) => a.Datum.localeCompare(b.Datum)).slice(0, 2).forEach((a) => {
      kommend.push({ datum: a.Datum, titel: 'Übungsabend' + (a.Thema ? ' · ' + a.Thema : ''), sub: (a.Von || '') + (a.Bis ? '–' + a.Bis : '') + (a.Kursleiter ? ' · ' + a.Kursleiter : ''), link: '#/abend/' + a.ID, knopf: 'Starten' });
    });
    D().Termine.filter((t) => t.Beginn >= heute() && tageBis(t.Beginn) <= 45).forEach((t) => {
      const wer = D().Zuteilungen.filter((z) => z.Termin_ID === t.ID && ['verschoben', 'verpasst'].indexOf(z.Ergebnis) < 0).map((z) => person(z.Person_ID)).filter(Boolean);
      if (wer.length) kommend.push({ datum: t.Beginn, titel: t.Art + ' beginnt' + (t.Variante ? ' · ' + t.Variante : ''), sub: wer.map((p) => p.Vorname).join(', ') });
    });
    D().Personen.filter((p) => p.Abwesend_bis && p.Abwesend_bis >= heute() && (p.Status === 'In Ausbildung' || p.Status === 'Interessent')).forEach((p) => {
      kommend.push({ datum: p.Abwesend_von > heute() ? p.Abwesend_von : heute(), titel: p.Vorname + ' abwesend bis ' + kurz(p.Abwesend_bis), sub: (p.Abwesend_Grund ? p.Abwesend_Grund + ' · ' : '') + 'Erinnerungen pausiert', link: '#/person/' + p.ID });
    });
    lange.forEach((p) => { const a = anwesenheit(p); kommend.push({ datum: heute(), titel: p.Vorname + ' länger nicht da', sub: 'zuletzt ' + (a.letzte ? lang(a.letzte) : 'noch nie') + ' · ' + a.da + ' von ' + a.von + ' Abenden', link: '#/person/' + p.ID }); });
    kommend.sort((a, b) => a.datum.localeCompare(b.datum));
    if (!kommend.length) h += '<div class="leer">Nichts in den nächsten Wochen.</div>';
    kommend.forEach((k, i) => {
      h += '<div class="zeile" style="padding:0.6rem 0;' + (i < kommend.length - 1 ? 'border-bottom:1px solid #EEE' : '') + '"><div class="datum-box"><span>' + wochentag(k.datum).toUpperCase() + '</span><b>' + kurz(k.datum) + '</b></div>' +
        '<div class="wachsen">' + (k.link && !k.knopf ? '<a href="' + k.link + '" style="color:inherit;text-decoration:none">' : '') + '<div class="fett">' + esc(k.titel) + '</div><div class="klein">' + esc(k.sub) + '</div>' + (k.link && !k.knopf ? '</a>' : '') + '</div>' +
        (k.knopf ? '<a class="knopf dunkel klein-k" href="' + k.link + '">' + k.knopf + '</a>' : '') + '</div>';
    });
    h += '</div></main>' + leiste('aktuell');
    return h;
  }

  function aufgabeKarte(a) {
    const p = a.p, x = a.punkt;
    let haupt = '', neben = '';
    const text = nachricht(p, x);
    const wa = waLink(p, text);
    if (a.typ === 'community') {
      haupt = kannSchreiben() ? '<button class="knopf haupt" data-act="community" data-id="' + p.ID + '">Aufgenommen ✓</button>' : '';
      neben = '<a class="knopf" href="#/person/' + p.ID + '">Karte</a>';
    } else if (x.ergebnisFehlt) {
      haupt = kannSchreiben() ? '<button class="knopf haupt" data-act="ergebnis" data-zid="' + x.zut.ID + '">Ergebnis eintragen</button>' : '';
      neben = '<a class="knopf" href="#/person/' + p.ID + '">Karte</a>';
    } else if (x.zuweisen) {
      haupt = kannSchreiben() ? '<button class="knopf haupt" data-act="zuteilen" data-id="' + p.ID + '" data-art="' + esc(x.art) + '">Termin zuweisen</button>' : '';
      neben = '<a class="knopf" href="#/person/' + p.ID + '">Karte</a>';
    } else {
      haupt = wa ? '<a class="knopf haupt" href="' + wa + '" target="_blank" rel="noopener">WhatsApp</a>' : '<a class="knopf" href="#/person/' + p.ID + '">Karte</a>';
      if (kannSchreiben()) {
        if (x.anf) neben = '<button class="knopf" data-act="anf" data-id="' + p.ID + '" data-aid="' + x.anf.ID + '">Erledigt ✓</button>';
        else if (x.zut && x.verpasst) neben = '<button class="knopf" data-act="zuteilen" data-id="' + p.ID + '" data-art="' + esc(x.art) + '">Neu zuordnen</button>';
        else if (x.zut) neben = '<button class="knopf" data-act="angemeldet" data-zid="' + x.zut.ID + '">Angemeldet ✓</button>';
      }
    }
    return '<div class="karte"><div class="zeile oben"><span class="pill s-' + a.st + '" style="min-width:3.4rem">' + esc(a.wann) + '</span>' +
      '<div class="wachsen"><div class="gross" style="font-size:1.05rem">' + esc(a.titel) + '</div><div class="klein"><a href="#/person/' + p.ID + '" style="color:inherit">' + esc(a.sub) + '</a></div></div></div>' +
      '<div class="knopfreihe">' + haupt + neben + '</div></div>';
  }
  function aufgabeZeile(a) {
    const faellig = a.Faellig_am ? ' · bis ' + wochentag(a.Faellig_am) + ' ' + kurz(a.Faellig_am) : '';
    const von = a.Von_Nutzer ? 'von ' + nutzerName(a.Von_Nutzer) : '';
    const an = a.An_Nutzer && a.An_Nutzer !== S.auth.ich.ID ? 'für ' + nutzerName(a.An_Nutzer) : '';
    return '<div class="karte" style="flex-direction:row;align-items:center;gap:0.75rem">' +
      '<button class="haken ' + (a.Erledigt_am ? 'an' : '') + '" data-act="aufgabe-erledigt" data-id="' + a.ID + '" aria-label="' + (a.Erledigt_am ? 'Als offen markieren' : 'Als erledigt markieren') + '">' + (a.Erledigt_am ? '✓' : '') + '</button>' +
      '<div class="wachsen"><div class="fett" style="' + (a.Erledigt_am ? 'text-decoration:line-through;color:#555' : '') + '">' + esc(a.Titel) + '</div>' +
      '<div class="klein">' + esc([von, an].filter(Boolean).join(' · ') + faellig) + (a.Erledigt_am ? ' · erledigt ' + kurz(a.Erledigt_am) + (a.Erledigt_von ? ' von ' + esc(a.Erledigt_von) : '') : '') + '</div>' +
      (a.Beschreibung ? '<div class="klein" style="color:#3D3D3D;margin-top:0.2rem">' + esc(a.Beschreibung) + '</div>' : '') + '</div></div>';
  }

  // ── Volontäre ───────────────────────────────────────────────
  function seiteVolontaere() {
    const f = S.filter;
    const ausb = aktivePersonen().filter((p) => p.Status === 'In Ausbildung').length;
    const inter = aktivePersonen().filter((p) => p.Status === 'Interessent').length;
    let h = kopf('Volontäre', '', { hilfe: 'volontaere' }).replace('</div><button class="knopf-rund" data-act="hilfe"', '<label class="suche">' + ICON.lupe + '<input type="search" id="suche" placeholder="Name suchen" aria-label="Name suchen" value="' + esc(f.suche) + '"></label></div><button class="knopf-rund" data-act="hilfe"');
    h += '<main class="inhalt"><div class="auswahl" role="group" aria-label="Filter">' +
      '<button class="chip ' + (f.ausb ? 'an' : '') + '" aria-pressed="' + f.ausb + '" data-act="filter" data-f="ausb">' + (f.ausb ? '✓ ' : '') + 'In Ausbildung · ' + ausb + '</button>' +
      '<button class="chip ' + (f.int ? 'an' : '') + '" aria-pressed="' + f.int + '" data-act="filter" data-f="int">' + (f.int ? '✓ ' : '') + 'Interessenten · ' + inter + '</button>' +
      '<button class="chip ' + (f.offen ? 'an' : '') + '" aria-pressed="' + f.offen + '" data-act="filter" data-f="offen">' + (f.offen ? '✓ ' : '') + 'Offene Punkte</button></div>' +
      '<div id="liste" style="display:flex;flex-direction:column;gap:0.625rem">' + listeHtml() + '</div>' +
      '<a class="knopf" href="#/historie" style="margin-top:0.5rem">Historie: Abgeschlossene und Ausgeschiedene</a></main>' +
      (kannSchreiben() ? '<button class="fab" data-act="person-neu">' + ICON.plus + 'Person</button>' : '') + leiste('volontaere');
    return h;
  }
  function gefiltertePersonen() {
    const f = S.filter;
    let liste = aktivePersonen().map((p) => ({ p: p, pk: punkte(p) }));
    if (f.ausb !== f.int) liste = liste.filter((x) => (f.ausb ? x.p.Status === 'In Ausbildung' : x.p.Status === 'Interessent'));
    if (f.offen) liste = liste.filter((x) => x.pk.some((k) => k.st === 'due' || k.st === 'miss'));
    if (f.suche) { const q = f.suche.toLowerCase(); liste = liste.filter((x) => name(x.p).toLowerCase().indexOf(q) >= 0 || String(x.p.Bemerkung_kurz || '').toLowerCase().indexOf(q) >= 0); }
    return liste.sort((a, b) => PRIO[naechster(a.pk).st] - PRIO[naechster(b.pk).st] || name(a.p).localeCompare(name(b.p)));
  }
  function listeHtml() {
    const f = S.filter;
    const liste = gefiltertePersonen();
    let h = '<div class="klein">' + (f.ausb === f.int ? 'Alle' : f.ausb ? 'In Ausbildung' : 'Interessenten') + ' · ' + liste.length + (liste.length === 1 ? ' Person' : ' Personen') + '</div>';
    if (!liste.length) h += '<div class="leer">Keine Personen für diesen Filter.</div>';
    liste.forEach((x) => {
      const p = x.p, pk = x.pk, n = naechster(pk);
      const done = pk.filter((k) => k.st === 'ok' || k.st === 'reg').length;
      const farbe = { ok: '#2E8B4A', reg: '#2E6FB8', due: '#D99A00', miss: '#C8001A', open: '#9A9A9A' }[n.st];
      const wa = (n.st === 'due' || n.st === 'miss') ? waLink(p, nachricht(p, n)) : '';
      h += '<div class="karte" style="flex-direction:row;align-items:center"><a href="#/person/' + p.ID + '" class="wachsen" style="text-decoration:none;color:inherit;display:flex;flex-direction:column;gap:0.35rem">' +
        '<div style="display:flex;align-items:baseline;gap:0.5rem;flex-wrap:wrap"><span class="gross">' + esc(name(p)) + '</span><span class="klein" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%">' + esc(p.Bemerkung_kurz || '') + '</span>' +
        (abwesend(p) ? '<span class="pill s-open">abwesend bis ' + kurz(p.Abwesend_bis) + '</span>' : '') + (p.Status === 'Interessent' ? '<span class="pill s-open">Interessent</span>' : '') + '</div>' +
        '<div class="zeile" style="gap:0.5rem"><div class="balken"><div style="width:' + (pk.length ? Math.round(done / pk.length * 100) : 0) + '%;background:' + farbe + '"></div></div><span class="klein" style="font-weight:600">' + done + ' von ' + pk.length + '</span></div>' +
        '<span class="t-' + n.st + '" style="font-weight:600;font-size:0.95rem"><span aria-hidden="true">' + SYM[n.st] + '</span> ' + esc(n.text) + '</span></a>' +
        (wa ? '<a class="rund-icon" style="background:#E3F2E7" href="' + wa + '" target="_blank" rel="noopener" aria-label="' + esc(p.Vorname) + ' per WhatsApp erinnern">' + ICON.wa + '</a>' : '') + '</div>';
    });
    return h;
  }

  // ── Personenkarte ───────────────────────────────────────────
  function seitePerson(id) {
    const p = person(id);
    if (!p) return kopf('Nicht gefunden', '', { zurueck: '#/volontaere' }) + '<main class="inhalt"><div class="leer">Diese Person gibt es nicht (mehr).</div></main>';
    const pk = punkte(p);
    const schreib = kannSchreiben();
    let h = kopf(name(p), p.Status + (p.Bemerkung_kurz ? ' · ' + p.Bemerkung_kurz : ''), { zurueck: p.Status === 'Abgeschlossen' || p.Status === 'Ausgeschieden' ? '#/historie' : '#/volontaere', hilfe: 'person' }) + '<main class="inhalt">';
    const wa = waLink(p, nachricht(p, naechster(pk)));
    h += '<div class="knopfreihe">' +
      (p.Telefon ? '<a class="knopf" href="tel:' + esc(String(p.Telefon).replace(/[^0-9+]/g, '')) + '">' + ICON.tel.replace('<svg', '<svg width="20" height="20"') + 'Anrufen</a>' : '') +
      (wa ? '<button class="knopf gruen" data-act="erinnern" data-id="' + p.ID + '">' + ICON.wa.replace('<svg', '<svg width="20" height="20"') + 'Erinnern</button>' : '') +
      (schreib ? '<button class="knopf" data-act="person-bearbeiten" data-id="' + p.ID + '">' + ICON.stift.replace('<svg', '<svg width="20" height="20"') + 'Bearbeiten</button>' : '') + '</div>';
    if (abwesend(p) || (p.Abwesend_von && p.Abwesend_von > heute())) h += '<div class="hinweis-box">Abwesend ' + lang(p.Abwesend_von) + ' bis ' + lang(p.Abwesend_bis) + (p.Abwesend_Grund ? ' · ' + esc(p.Abwesend_Grund) : '') + '. Erinnerungen sind in dieser Zeit pausiert.</div>';
    if (p.Status === 'Abgeschlossen' || p.Status === 'Ausgeschieden') {
      h += '<div class="karte ' + (p.Status === 'Abgeschlossen' ? 'gruen' : '') + '"><div class="fett">' + esc(p.Status) + ' am ' + lang(p.Ende_am) + '</div>' +
        (p.Ende_Grund ? '<div>Grund: ' + esc(p.Ende_Grund) + (p.Ende_Kommentar ? ' · ' + esc(p.Ende_Kommentar) : '') + '</div>' : '') + '</div>';
    }
    if (schreib && p.Status === 'Interessent') h += '<button class="knopf haupt breit" data-act="community" data-id="' + p.ID + '">In Community aufgenommen</button>';
    // Punkte
    if (pk.length) {
      h += '<div class="abschnitt">' + (p.Status === 'Interessent' ? 'Vor der Community (Stütze)' : 'Ausbildung') + info('Haken setzen mit einem Tipp, das Datum wird automatisch eingetragen. Termine teilst du aus dem Katalog zu.') + '</div><div class="karte" style="gap:0">';
      pk.forEach((x, i) => {
        const trenn = i < pk.length - 1 ? 'border-bottom:1px solid #EEE;' : '';
        if (x.anf) {
          const e = erledigung(p.ID, x.anf.ID);
          h += '<div class="zeile" style="padding:0.55rem 0;' + trenn + '"><button class="haken ' + (e ? 'an' : '') + '" ' + (schreib ? 'data-act="anf" data-id="' + p.ID + '" data-aid="' + x.anf.ID + '"' : 'disabled') + ' aria-label="' + esc(x.anf.Name) + (e ? ' erledigt' : ' offen') + '">' + (e ? '✓' : '') + '</button>' +
            '<div class="wachsen"><div class="fett">' + esc(x.anf.Name) + '</div><div class="klein t-' + x.st + '">' + (e ? 'erledigt am ' + lang(e.Erledigt_am) : esc(x.text)) + '</div></div></div>';
        } else {
          h += terminBlock(p, x, trenn, schreib);
        }
      });
      h += '</div>';
    }
    if (p.Status === 'In Ausbildung') {
      const ut = terminStand(p, 'Übungstag');
      h += '<div class="karte" style="gap:0">' + terminBlock(p, ut, '', schreib) + '</div>';
    }
    // Anwesenheit
    const a = anwesenheit(p);
    if (p.Status !== 'Interessent') {
      h += '<div class="abschnitt">Anwesenheit</div><div class="karte"><div class="zeile"><span class="gross">' + a.da + ' von ' + a.von + ' Übungsabenden</span></div>' +
        '<div class="klein">zuletzt ' + (a.letzte ? lang(a.letzte) : 'noch nie') + '</div>' + verlaufDiagramm(p) + '</div>';
    }
    if (p.Bemerkung) h += '<div class="abschnitt">Notiz</div><div class="karte" style="white-space:pre-wrap">' + esc(p.Bemerkung) + '</div>';
    h += '<div class="abschnitt">Kontakt</div><div class="karte" style="gap:0.25rem"><div>Telefon: ' + esc(p.Telefon || '–') + '</div><div>Dienstnummer: ' + esc(p.Dienstnummer || '–') + '</div>' +
      (p.Community_Eintritt ? '<div>In der Community seit ' + lang(p.Community_Eintritt) + '</div>' : '') +
      (p.Daten_weitergeleitet ? '<div>Daten weitergeleitet am ' + lang(p.Daten_weitergeleitet) + '</div>' : '') + '</div>';
    if (schreib && (p.Status === 'In Ausbildung' || p.Status === 'Interessent')) {
      h += '<div class="knopfreihe" style="margin-top:0.5rem">' + (p.Status === 'In Ausbildung' ? '<button class="knopf gruen" data-act="abschliessen" data-id="' + p.ID + '">Abschließen</button>' : '') +
        '<button class="knopf" data-act="ausscheiden" data-id="' + p.ID + '">Ausscheiden</button></div>';
    }
    h += '<div class="abschnitt">Verlauf</div><div class="karte" style="padding:0.25rem 0.875rem">' + verlaufListe(protokollFuerPerson(p), 15) + '</div>';
    h += '</main>' + leiste('volontaere');
    return h;
  }

  function terminBlock(p, x, trenn, schreib) {
    let h = '<div style="padding:0.6rem 0;' + trenn + 'display:flex;flex-direction:column;gap:0.5rem"><div class="zeile"><span class="pill s-' + x.st + '" style="min-width:5.2rem">' + SYM[x.st] + ' ' + esc(x.art) + '</span><div class="wachsen klein t-' + x.st + '" style="font-weight:600">' + esc(x.text) + '</div></div>';
    const z = x.zut;
    if (z) {
      const t = termin(z.Termin_ID);
      h += '<div class="klein" style="padding-left:0.25rem">' + esc((t.Variante ? t.Variante + ' · ' : '') + lang(t.Beginn) + (t.Ende && t.Ende !== t.Beginn ? '–' + lang(t.Ende) : '')) + ' · Anmeldeschluss ' + lang(t.Anmeldeschluss) + (z.Nachmeldung === 'ja' ? ' · Nachmeldung' : '') + (z.Angemeldet_am ? ' · angemeldet am ' + lang(z.Angemeldet_am) : '') + '</div>';
    }
    if (schreib) {
      h += '<div class="knopfreihe">';
      if (z && x.ergebnisFehlt) h += '<button class="knopf haupt" data-act="ergebnis" data-zid="' + z.ID + '">Ergebnis eintragen</button>';
      else if (z && !z.Angemeldet_am && !x.verpasst && x.st !== 'ok') h += '<button class="knopf" data-act="angemeldet" data-zid="' + z.ID + '">Angemeldet ✓</button>';
      if (z && x.st === 'reg') h += '<button class="knopf" data-act="ergebnis" data-zid="' + z.ID + '">Ergebnis</button>';
      if (x.st !== 'ok' && !(x.art === 'Prüfung' && x.st === 'miss' && !z)) h += '<button class="knopf" data-act="zuteilen" data-id="' + p.ID + '" data-art="' + esc(x.art) + '">' + (z ? 'Neu zuordnen' : 'Termin zuweisen') + '</button>';
      h += '</div>';
    }
    const frueher = (x.alle || []).filter((y) => y !== z && (!x.zut || y.ID !== x.zut.ID));
    if (frueher.length) {
      h += '<div class="klein">Frühere: ' + frueher.map((y) => { const t = termin(y.Termin_ID); return esc(kurz(t.Beginn) + ' ' + (y.Ergebnis || 'offen') + (zahl(y.Antritt) > 1 ? ' (WH' + (zahl(y.Antritt) - 1) + ')' : '')); }).join(' · ') + '</div>';
    }
    return h + '</div>';
  }

  function verlaufDiagramm(p) {
    const monate = [];
    const d = new Date(); d.setDate(1);
    for (let i = 5; i >= 0; i--) { const m = new Date(d.getFullYear(), d.getMonth() - i, 1); monate.push(m.getFullYear() + '-' + pad(m.getMonth() + 1)); }
    const werte = monate.map((m) => {
      const ab = D().Uebungsabende.filter((a) => a.Datum && a.Datum.slice(0, 7) === m && a.Datum <= heute());
      const da = D().Anwesenheiten.filter((w) => w.Person_ID === p.ID && ab.some((a) => a.ID === w.Abend_ID)).length;
      return { m: m, da: da, von: ab.length };
    });
    if (!werte.some((w) => w.von)) return '';
    return '<div class="mini-diagramm" role="img" aria-label="Anwesenheit der letzten 6 Monate">' + werte.map((w) =>
      '<div><span>' + w.da + '/' + w.von + '</span><i style="height:' + (w.von ? Math.max(4, Math.round(w.da / w.von * 100)) : 2) + '%;' + (w.von ? '' : 'background:#E2E2E2') + '"></i><span>' + MONATE[+w.m.slice(5) - 1].slice(0, 3) + '</span></div>').join('') + '</div>';
  }

  function protokollFuerPerson(p) {
    const ids = {}; ids[p.ID] = true;
    D().Erledigungen.forEach((e) => { if (e.Person_ID === p.ID) ids[e.ID] = true; });
    D().Zuteilungen.forEach((z) => { if (z.Person_ID === p.ID) ids[z.ID] = true; });
    D().Anwesenheiten.forEach((w) => { if (w.Person_ID === p.ID) ids[w.ID] = true; });
    const ausQueue = S.queue.filter((o) => o.row && (ids[o.row.ID] || o.row.Person_ID === p.ID)).map(opAlsProtokoll);
    return ausQueue.concat(D().Protokoll.filter((e) => ids[e.Datensatz_ID] || String(e.Datensatz_ID).indexOf(p.ID) >= 0));
  }
  function opAlsProtokoll(o) {
    const felder = o.row ? Object.keys(o.row).filter((k) => schluessel(o.blatt).indexOf(k) < 0) : [];
    return { Zeitpunkt: o.ts, Nutzer: S.auth.ich.Name, Aktion: o.typ === 'delete' ? 'gelöscht' : o.typ === 'signatur' ? 'Unterschrift' : 'geändert', Blatt: o.blatt || 'Anwesenheiten', Datensatz_ID: o.row ? o.row.ID : o.anwesenheitId, Feld: felder.join(', '), Alt: '', Neu: felder.length === 1 ? o.row[felder[0]] : '', _wartet: true };
  }
  const FELDNAMEN = { Erledigt_am: 'erledigt', Angemeldet_am: 'angemeldet', Community_Eintritt: 'Community-Eintritt', Bemerkung_kurz: 'Kurzbemerkung', Abwesend_von: 'abwesend von', Abwesend_bis: 'abwesend bis', Ende_am: 'Ende', Ende_Grund: 'Grund', Unterschrift_Datei: 'Unterschrift', Uebermittelt_am: 'übermittelt' };
  function datensatzName(e) {
    const id = String(e.Datensatz_ID || '');
    const p = person(id); if (p) return name(p);
    const z = D().Zuteilungen.find((x) => x.ID === id); if (z) { const t = termin(z.Termin_ID); return (person(z.Person_ID) ? name(person(z.Person_ID)) : '') + (t ? ' · ' + t.Art + ' ' + kurz(t.Beginn) : ''); }
    const er = D().Erledigungen.find((x) => x.ID === id); if (er) { const a = D().Anforderungen.find((x) => x.ID === er.Anforderung_ID); return (person(er.Person_ID) ? name(person(er.Person_ID)) : '') + (a ? ' · ' + a.Name : ''); }
    const w = D().Anwesenheiten.find((x) => x.ID === id); if (w) { const ab = S.idx.abend[w.Abend_ID]; return (person(w.Person_ID) ? name(person(w.Person_ID)) : '') + (ab ? ' · Abend ' + kurz(ab.Datum) : ''); }
    const ab = S.idx.abend[id]; if (ab) return 'Übungsabend ' + kurz(ab.Datum);
    const t = S.idx.taet[id]; if (t) return 'Tätigkeit ' + kurz(t.Datum) + (t.Bemerkung ? ' · ' + t.Bemerkung : '');
    const tm = termin(id); if (tm) return tm.Art + ' ' + kurz(tm.Beginn);
    const au = D().Aufgaben.find((x) => x.ID === id); if (au) return 'Aufgabe · ' + au.Titel;
    return e.Blatt + ' ' + id;
  }
  function verlaufListe(liste, max) {
    if (!liste.length) return '<div class="leer">Noch keine Einträge.</div>';
    return liste.slice(0, max || 100).map((e, i) => {
      const feld = FELDNAMEN[e.Feld] || e.Feld;
      const aenderung = e.Aktion === 'geändert' && e.Feld ? esc(feld) + ': ' + esc(e.Alt || '–') + ' → ' + esc(e.Neu || '–') : esc(e.Aktion) + (feld ? ' · ' + esc(feld) + (e.Neu ? ' ' + esc(e.Neu) : '') : '');
      const zurueck = !e._wartet && kannSchreiben() && e.Aktion === 'geändert' && e.Feld && ['Personen', 'Zuteilungen', 'Uebungsabende', 'Taetigkeiten', 'Aufgaben', 'Termine', 'Erledigungen'].indexOf(e.Blatt) >= 0;
      return '<div class="verlauf-eintrag"><div class="klein">' + (e._wartet ? 'wartet auf Abgleich' : esc(zeitstempel(e.Zeitpunkt))) + ' · ' + esc(e.Nutzer) + '</div><div><span class="fett">' + esc(datensatzName(e)) + '</span> · ' + aenderung + '</div>' +
        (zurueck ? '<button class="knopf klein-k" style="margin-top:0.35rem;min-height:2.5rem" data-act="zuruecksetzen" data-i="' + i + '" data-blatt="' + esc(e.Blatt) + '" data-id="' + esc(e.Datensatz_ID) + '" data-feld="' + esc(e.Feld) + '" data-alt="' + esc(e.Alt) + '">Zurücksetzen</button>' : '') + '</div>';
    }).join('');
  }

  // ── Historie ────────────────────────────────────────────────
  function seiteHistorie() {
    const jahre = {};
    D().Personen.forEach((p) => { [p.Ende_am, p.Community_Eintritt].forEach((d) => { if (d) jahre[d.slice(0, 4)] = true; }); });
    const liste = Object.keys(jahre).sort().reverse();
    const j = S.histJahr || '';
    const mitWh = (p) => D().Zuteilungen.some((z) => z.Person_ID === p.ID && zahl(z.Antritt) > 1);
    let pers = D().Personen.filter((p) => p.Status === 'Abgeschlossen' || p.Status === 'Ausgeschieden');
    if (j) pers = pers.filter((p) => String(p.Ende_am).slice(0, 4) === j);
    if (S.histWh) pers = pers.filter(mitWh);
    pers.sort((a, b) => String(b.Ende_am).localeCompare(String(a.Ende_am)));
    let h = kopf('Historie', '', { zurueck: '#/volontaere', hilfe: 'historie' }) + '<main class="inhalt"><div class="auswahl"><button class="chip ' + (!j ? 'an' : '') + '" data-act="hist-jahr" data-j="">Alle</button>' +
      liste.map((y) => '<button class="chip ' + (j === y ? 'an' : '') + '" data-act="hist-jahr" data-j="' + y + '">' + y + '</button>').join('') +
      '<button class="chip ' + (S.histWh ? 'an' : '') + '" data-act="hist-wh">' + (S.histWh ? '✓ ' : '') + 'mit Wiederholung</button></div>';
    if (j) {
      const begonnen = D().Personen.filter((p) => String(p.Community_Eintritt).slice(0, 4) === j);
      const abg = D().Personen.filter((p) => p.Status === 'Abgeschlossen' && String(p.Ende_am).slice(0, 4) === j);
      const aus = D().Personen.filter((p) => p.Status === 'Ausgeschieden' && String(p.Ende_am).slice(0, 4) === j);
      h += '<div class="karte"><div class="fett">' + j + ' in Zahlen</div><div>' + begonnen.length + ' begonnen · ' + abg.length + ' abgeschlossen (davon ' + abg.filter(mitWh).length + ' mit WH) · ' + aus.length + ' ausgeschieden · ' + aktivePersonen().filter((p) => p.Status === 'In Ausbildung').length + ' laufen aktuell</div></div>';
    }
    if (!pers.length) h += '<div class="leer">Keine Einträge.</div>';
    pers.forEach((p) => {
      h += '<a class="karte" href="#/person/' + p.ID + '" style="text-decoration:none;color:inherit"><div class="zeile"><div class="wachsen"><div class="gross">' + esc(name(p)) + '</div><div class="klein">' +
        esc((p.Community_Eintritt ? lang(p.Community_Eintritt) + ' – ' : '') + lang(p.Ende_am)) + (p.Ende_Grund ? ' · ' + esc(p.Ende_Grund) : '') + (mitWh(p) ? ' · mit WH' : '') + '</div></div>' +
        pill(p.Status === 'Abgeschlossen' ? 'ok' : 'open', p.Status) + '</div></a>';
    });
    return h + '</main>' + leiste('volontaere');
  }

  // ── Übungsabende ────────────────────────────────────────────
  function seiteAbende() {
    const ab = D().Uebungsabende.slice().sort((a, b) => String(b.Datum).localeCompare(String(a.Datum)));
    const kommend = ab.filter((a) => a.Datum >= heute()).reverse();
    const vergangen = ab.filter((a) => a.Datum < heute());
    let h = kopf('Übungsabende', '', { hilfe: 'abend' }) + '<main class="inhalt">';
    const zeile = (a) => {
      const n = D().Anwesenheiten.filter((w) => w.Abend_ID === a.ID).length;
      return '<a class="karte" href="#/abend/' + a.ID + '" style="text-decoration:none;color:inherit;flex-direction:row;align-items:center"><div class="datum-box"><span>' + wochentag(a.Datum).toUpperCase() + '</span><b>' + kurz(a.Datum) + '</b></div>' +
        '<div class="wachsen"><div class="fett">' + esc(a.Thema || 'Übungsabend') + '</div><div class="klein">' + esc((a.Von || '') + (a.Bis ? '–' + a.Bis : '') + (a.Kursleiter ? ' · ' + a.Kursleiter : '')) + ' · ' + n + ' anwesend</div></div>' +
        (a.Abgeschlossen_am ? pill('ok', 'abgeschlossen') : '') + '</a>';
    };
    h += '<div class="abschnitt">Geplant</div>' + (kommend.length ? kommend.map(zeile).join('') : '<div class="klein">Kein Abend geplant.</div>');
    h += '<div class="abschnitt">Vergangen</div>' + (vergangen.length ? vergangen.slice(0, 30).map(zeile).join('') : '<div class="klein">Noch keine Abende erfasst.</div>');
    return h + '</main>' + (kannSchreiben() ? '<button class="fab" data-act="abend-neu">' + ICON.plus + 'Abend</button>' : '') + leiste('abend');
  }
  function anwesenheitVon(abendId, pid) { return D().Anwesenheiten.find((w) => w.Abend_ID === abendId && w.Person_ID === pid); }
  function seiteAbend(id) {
    const a = S.idx.abend[id];
    if (!a) return kopf('Nicht gefunden', '', { zurueck: '#/abend' }) + '<main class="inhalt"><div class="leer">Dieser Abend existiert nicht.</div></main>';
    const zu = a.Abgeschlossen_am;
    const schreib = kannSchreiben() && !zu;
    const haeufig = {};
    D().Anwesenheiten.forEach((w) => { haeufig[w.Person_ID] = (haeufig[w.Person_ID] || 0) + 1; });
    const da = D().Anwesenheiten.filter((w) => w.Abend_ID === id);
    const idsDa = {}; da.forEach((w) => { idsDa[w.Person_ID] = w; });
    let pers = aktivePersonen().slice();
    da.forEach((w) => { const p = person(w.Person_ID); if (p && pers.indexOf(p) < 0) pers.push(p); });
    pers.sort((x, y) => (y.Status === 'In Ausbildung') - (x.Status === 'In Ausbildung') || (haeufig[y.ID] || 0) - (haeufig[x.ID] || 0) || name(x).localeCompare(name(y)));
    const fehlend = da.filter((w) => !w.Unterschrift_Datei).length;
    let h = kopf((wochentag(a.Datum) + ' ' + lang(a.Datum)), 'Übungsabend', { zurueck: '#/abend', hilfe: 'abend' }) + '<main class="inhalt">';
    h += '<div class="karte"><div class="zeile"><div class="wachsen"><div class="gross">' + esc(a.Thema || 'Ohne Thema') + '</div><div class="klein">' + esc((a.Von || '') + (a.Bis ? '–' + a.Bis : '') + (a.Kursleiter ? ' · Leitung: ' + a.Kursleiter : '')) + '</div></div>' +
      (kannSchreiben() ? '<button class="rund-icon" style="background:#F0F0F0" data-act="abend-bearbeiten" data-id="' + id + '" aria-label="Abend bearbeiten">' + ICON.stift + '</button>' : '') + '</div>' +
      '<div class="zeile"><span class="gross" style="font-size:1.6rem">' + da.length + '</span><span class="klein">anwesend' + (fehlend ? ' · ' + fehlend + ' Unterschrift' + (fehlend > 1 ? 'en fehlen' : ' fehlt') : '') + '</span></div></div>';
    if (zu) h += '<div class="hinweis-box">Abgeschlossen am ' + lang(zu) + '. PDF und Versand an die Kollegin kommen mit dem nächsten Update.' + (kannSchreiben() ? ' <button class="knopf klein-k" data-act="abend-oeffnen" data-id="' + id + '">Wieder öffnen</button>' : '') + '</div>';
    h += '<div class="abschnitt">' + (schreib ? 'Antippen, wer da ist' : 'Anwesend') + info('Tippe eine Person an, um sie als anwesend zu markieren. Danach unterschreibt sie mit dem Finger auf deinem Handy. Erst wenn alle unterschrieben haben, lässt sich der Abend abschließen.') + '</div>';
    pers.forEach((p) => {
      const w = idsDa[p.ID];
      if (!schreib && !w) return;
      const sig = w && w.Unterschrift_Datei;
      h += '<div class="anw ' + (w ? 'an' : '') + '"' + (schreib ? ' role="button" tabindex="0" data-act="anwesend" data-abend="' + id + '" data-id="' + p.ID + '"' : '') + ' aria-pressed="' + !!w + '">' +
        '<span class="kreis ' + (w ? 'an' : '') + '" aria-hidden="true">' + (w ? '✓' : '') + '</span><span class="wachsen"><span class="fett" style="display:block">' + esc(name(p)) + '</span><span class="klein">' + esc(p.Status === 'Interessent' ? 'Interessent' : (haeufig[p.ID] || 0) + ' Abende bisher') + (w && (w.Von_abweichend || w.Bis_abweichend) ? ' · ' + esc((w.Von_abweichend || a.Von) + '–' + (w.Bis_abweichend || a.Bis)) : '') + '</span></span>' +
        (w ? (sig ? '<span class="klein t-ok" style="font-weight:700">unterschrieben</span>' : (schreib ? '<button class="knopf haupt klein-k" data-act="unterschrift" data-wid="' + w.ID + '">Unterschreiben</button>' : '<span class="klein t-miss" style="font-weight:700">Unterschrift fehlt</span>')) : '') +
        (w && schreib ? '<button class="rund-icon" style="width:2.5rem;height:2.5rem;background:#F0F0F0" data-act="zeit-abweichend" data-wid="' + w.ID + '" aria-label="Abweichende Zeit">' + ICON.uhr.replace('currentColor', '#555') + '</button>' : '') + '</div>';
    });
    if (schreib) {
      h += '<div class="klein" style="text-align:center">' + (da.length ? (fehlend ? fehlend + ' Unterschrift' + (fehlend > 1 ? 'en fehlen' : ' fehlt') + ' noch' : 'Alle Anwesenden haben unterschrieben') : 'Noch niemand eingetragen') + '</div>' +
        '<button class="knopf haupt breit" data-act="abend-abschliessen" data-id="' + id + '" ' + (!da.length || fehlend ? 'disabled' : '') + '>Abend abschließen</button>';
    }
    return h + '</main>' + leiste('abend');
  }

  // ── Stunden ─────────────────────────────────────────────────
  function seiteStunden() {
    if (!S.monat) S.monat = heute().slice(0, 7);
    const m = S.monat;
    const nutzer = aktiveNutzer();
    const tp = D().Taetigkeit_Personen;
    let eintraege = D().Taetigkeiten.filter((t) => String(t.Datum).slice(0, 7) === m);
    if (S.stdPerson) eintraege = eintraege.filter((t) => tp.some((x) => x.Taetigkeit_ID === t.ID && x.Nutzer_ID === S.stdPerson));
    eintraege.sort((a, b) => String(b.Datum).localeCompare(String(a.Datum)) || String(b.Von).localeCompare(String(a.Von)));
    const [jj, mm] = m.split('-');
    let h = kopf('Stunden', 'Zusatz-Tätigkeiten', { hilfe: 'stunden' }) + '<main class="inhalt">';
    h += '<div class="monat"><button data-act="monat" data-d="-1" aria-label="Vormonat">‹</button><span class="gross">' + MONATE[+mm - 1] + ' ' + jj + '</span><button data-act="monat" data-d="1" aria-label="Nächster Monat">›</button></div>';
    h += '<div class="auswahl"><button class="chip ' + (!S.stdPerson ? 'an' : '') + '" data-act="std-person" data-id="">Alle</button>' + nutzer.map((n) => '<button class="chip ' + (S.stdPerson === n.ID ? 'an' : '') + '" data-act="std-person" data-id="' + n.ID + '">' + esc(n.Name) + '</button>').join('') + '</div>';
    // Summen pro Person
    h += '<div class="abschnitt">Summe ' + MONATE[+mm - 1] + info('Jeder kann die Stunden jeder Person als übermittelt markieren, z. B. du für Doris. Das PDF zum Versenden kommt mit dem nächsten Update.') + '</div><div class="karte" style="gap:0">';
    const sichtbar = S.stdPerson ? nutzer.filter((n) => n.ID === S.stdPerson) : nutzer;
    sichtbar.forEach((n, i) => {
      const rows = tp.filter((x) => x.Nutzer_ID === n.ID && S.idx.taet[x.Taetigkeit_ID] && String(S.idx.taet[x.Taetigkeit_ID].Datum).slice(0, 7) === m);
      const summe = rows.reduce((s, x) => s + zahl(S.idx.taet[x.Taetigkeit_ID].Stunden), 0);
      const alle = rows.length && rows.every((x) => x.Uebermittelt_am);
      h += '<div class="zeile" style="padding:0.6rem 0;' + (i < sichtbar.length - 1 ? 'border-bottom:1px solid #EEE' : '') + '"><div class="wachsen"><div class="fett">' + esc(n.Name) + '</div><div class="klein">' + rows.length + ' Tätigkeit' + (rows.length === 1 ? '' : 'en') + (alle ? ' · übermittelt ' + kurz(rows[0].Uebermittelt_am) + (rows[0].Uebermittelt_von ? ' von ' + esc(rows[0].Uebermittelt_von) : '') : '') + '</div></div>' +
        '<span class="gross">' + stundenText(summe) + '</span>' +
        (rows.length && !alle && kannSchreiben() ? '<button class="knopf klein-k" data-act="uebermittelt" data-id="' + n.ID + '">Übermittelt</button>' : '') + (alle ? pill('ok', 'erledigt') : '') + '</div>';
    });
    h += '</div><div class="abschnitt">Einträge · ' + eintraege.length + '</div>';
    if (!eintraege.length) h += '<div class="leer">Keine Einträge in diesem Monat.</div>';
    eintraege.forEach((t) => {
      const wer = tp.filter((x) => x.Taetigkeit_ID === t.ID).map((x) => nutzerName(x.Nutzer_ID));
      h += '<button class="liste-eintrag" ' + (kannSchreiben() ? 'data-act="taet-bearbeiten" data-id="' + t.ID + '"' : '') + '><div class="datum-box"><span>' + wochentag(t.Datum).toUpperCase() + '</span><b>' + kurz(t.Datum) + '</b></div>' +
        '<div class="wachsen"><div class="fett">' + esc(t.Bemerkung || 'Tätigkeit') + '</div><div class="klein">' + esc((t.Von || '') + (t.Bis ? '–' + t.Bis : '') + ' · ' + wer.join(' & ')) + '</div></div><span class="gross">' + stundenText(zahl(t.Stunden)) + '</span></button>';
    });
    return h + '</main>' + (kannSchreiben() ? '<button class="fab" data-act="taet-neu">' + ICON.plus + 'Tätigkeit</button>' : '') + leiste('stunden');
  }

  // ── Aufgaben ────────────────────────────────────────────────
  function seiteAufgaben() {
    const tab = S.aufgabenTab;
    let liste = D().Aufgaben.slice();
    if (tab === 'meine') liste = liste.filter((a) => a.An_Nutzer === S.auth.ich.ID && !a.Erledigt_am);
    else if (tab === 'offen') liste = liste.filter((a) => !a.Erledigt_am);
    else liste = liste.filter((a) => a.Erledigt_am);
    liste.sort((a, b) => tab === 'erledigt' ? String(b.Erledigt_am).localeCompare(String(a.Erledigt_am)) : String(a.Faellig_am || '9').localeCompare(String(b.Faellig_am || '9')));
    let h = kopf('Aufgaben im Team', '', { zurueck: '#/mehr', hilfe: 'aufgaben' }) + '<main class="inhalt"><div class="auswahl">' +
      [['meine', 'Meine'], ['offen', 'Alle offenen'], ['erledigt', 'Erledigt']].map((t) => '<button class="chip ' + (tab === t[0] ? 'an' : '') + '" data-act="aufg-tab" data-t="' + t[0] + '">' + t[1] + '</button>').join('') + '</div>';
    if (!liste.length) h += '<div class="leer">Keine Aufgaben.</div>';
    liste.forEach((a) => { h += aufgabeZeile(a); });
    return h + '</main>' + (kannSchreiben() ? '<button class="fab" data-act="aufgabe-neu">' + ICON.plus + 'Aufgabe</button>' : '') + leiste('aktuell');
  }

  // ── Verlauf, Termine, Nutzer, Mehr ──────────────────────────
  function seiteVerlauf() {
    const q = S.verlaufFilter.toLowerCase();
    let liste = S.queue.map(opAlsProtokoll).concat(D().Protokoll);
    if (q) liste = liste.filter((e) => (datensatzName(e) + ' ' + e.Nutzer + ' ' + e.Feld + ' ' + e.Neu + ' ' + e.Alt).toLowerCase().indexOf(q) >= 0);
    return kopf('Verlauf', 'Alle Änderungen', { zurueck: '#/mehr', hilfe: 'verlauf' }) + '<main class="inhalt"><label class="suche" style="margin-top:0">' + ICON.lupe + '<input type="search" id="verlauf-suche" placeholder="Name, Person, Feld …" aria-label="Verlauf durchsuchen" value="' + esc(S.verlaufFilter) + '"></label>' +
      '<div class="karte" style="padding:0.25rem 0.875rem" id="verlauf-liste">' + verlaufListe(liste, 150) + '</div><div class="klein">Gezeigt werden die letzten Einträge. Der vollständige Verlauf steht im Blatt „Protokoll“.</div></main>' + leiste('');
  }
  function seiteTermine() {
    let h = kopf('Terminkatalog', '', { zurueck: '#/mehr', hilfe: 'termine' }) + '<main class="inhalt">';
    ARTEN.forEach((art) => {
      const ts = D().Termine.filter((t) => t.Art === art && t.Aktiv !== 'nein').sort((a, b) => String(a.Beginn).localeCompare(String(b.Beginn)));
      h += '<div class="abschnitt">' + esc(art) + '</div>';
      if (!ts.length) h += '<div class="klein">Keine Termine.</div>';
      ts.forEach((t) => {
        const n = D().Zuteilungen.filter((z) => z.Termin_ID === t.ID && ['verschoben', 'verpasst'].indexOf(z.Ergebnis) < 0).length;
        h += '<div class="karte" style="flex-direction:row;align-items:center' + (t.Beginn < heute() ? ';opacity:0.6' : '') + '"><div class="wachsen"><div class="fett">' + esc(lang(t.Beginn) + (t.Ende && t.Ende !== t.Beginn ? ' – ' + lang(t.Ende) : '')) + '</div><div class="klein">' + esc((t.Variante ? t.Variante + ' · ' : '') + 'Anmeldeschluss ' + lang(t.Anmeldeschluss)) + '</div></div>' + (n ? pill('reg', n + ' zugeteilt') : '') + '</div>';
      });
    });
    return h + '</main>' + (kannSchreiben() ? '<button class="fab" data-act="termin-neu">' + ICON.plus + 'Termin</button>' : '') + leiste('');
  }
  function seiteNutzer() {
    if (!istAdmin()) return kopf('Nutzer', '', { zurueck: '#/mehr' }) + '<main class="inhalt"><div class="leer">Nur für den Admin.</div></main>';
    let h = kopf('Nutzerkonten', '', { zurueck: '#/mehr', hilfe: 'nutzer' }) + '<main class="inhalt">';
    if (S.einladungLink) {
      h += '<div class="karte gelb"><div class="fett">Einladung für ' + esc(S.einladungLink.name) + '</div><div class="klein">Gültig bis ' + esc(zeitstempel(S.einladungLink.bis)) + ', nur einmal verwendbar.</div><div style="word-break:break-all;font-size:0.9rem">' + esc(S.einladungLink.link) + '</div>' +
        '<div class="knopfreihe"><a class="knopf haupt" target="_blank" rel="noopener" href="https://wa.me/?text=' + encodeURIComponent('Deine Einladung zur Volo-App RK Seiersberg (48 h gültig): ' + S.einladungLink.link) + '">Per WhatsApp schicken</a><button class="knopf" data-act="kopieren" data-text="' + esc(S.einladungLink.link) + '">Kopieren</button></div></div>';
    }
    D().Nutzer.forEach((n) => {
      h += '<div class="karte"><div class="zeile"><div class="wachsen"><div class="gross">' + esc(n.Name) + '</div><div class="klein">' + esc(n.Rolle) + (n.Aktiv === 'nein' ? ' · gesperrt' : '') + '</div></div></div>' +
        '<div class="knopfreihe"><button class="knopf" data-act="einladen" data-id="' + n.ID + '">' + (n.Aktiv === 'nein' ? 'Neu einladen' : 'Gerät hinzufügen') + '</button>' +
        (n.ID !== S.auth.ich.ID && n.Aktiv !== 'nein' ? '<button class="knopf" data-act="sperren" data-id="' + n.ID + '">Sperren</button>' : '') + '</div></div>';
    });
    h += '<div class="klein">Einladungen und Sperren brauchen eine Internetverbindung.</div>';
    return h + '</main><button class="fab" data-act="nutzer-neu">' + ICON.plus + 'Nutzer</button>' + leiste('');
  }
  function seiteMehr() {
    const schrift = lade(LS.schrift, 1);
    const eintrag = (href, text, extra) => '<a href="' + href + '">' + text + (extra ? '<span class="klein" style="margin-left:auto">' + extra + '</span>' : '<span class="pfeil">›</span>') + '</a>';
    let h = kopf('Mehr', S.auth.ich.Name + ' · ' + S.auth.ich.Rolle, { hilfe: 'mehr' }) + '<main class="inhalt"><div class="karte menue" style="padding:0 0.875rem">' +
      eintrag('#/aufgaben', 'Aufgaben im Team', meineAufgaben().length ? meineAufgaben().length + ' für mich' : '') +
      eintrag('#/historie', 'Historie und Statistik') + eintrag('#/verlauf', 'Verlauf aller Änderungen') + eintrag('#/termine', 'Terminkatalog') +
      (istAdmin() ? eintrag('#/nutzer', 'Nutzerkonten') : '') + '</div>';
    h += '<div class="abschnitt">Schriftgröße</div><div class="auswahl">' + [1, 2, 3].map((s) => '<button class="chip ' + (schrift === s ? 'an' : '') + '" data-act="schrift" data-s="' + s + '" style="font-size:' + (0.85 + s * 0.12) + 'rem">' + ['Normal', 'Groß', 'Sehr groß'][s - 1] + '</button>').join('') + '</div>';
    h += '<div class="abschnitt">Abgleich</div><div class="karte"><div>' + (S.letzterSync ? 'Zuletzt abgeglichen: ' + esc(zeitstempel(S.letzterSync)) : 'Noch nicht abgeglichen') + '</div>' +
      '<div class="klein">' + S.queue.length + ' Änderung' + (S.queue.length === 1 ? '' : 'en') + ' warten' + (S.syncFehler ? ' · Fehler: ' + esc(S.syncFehler) : '') + '</div>' +
      '<button class="knopf" data-act="abgleich">Jetzt abgleichen</button>' +
      (S.fehlerOps.length ? '<div class="hinweis-box" style="background:#FCE4E4;color:#7A1018">' + S.fehlerOps.length + ' Änderung(en) wurden abgelehnt, zuletzt: ' + esc(S.fehlerOps[S.fehlerOps.length - 1].fehler) + ' <button class="knopf klein-k" data-act="fehler-leeren">Ausblenden</button></div>' : '') + '</div>';
    h += '<div class="abschnitt">App</div><div class="karte menue" style="padding:0 0.875rem"><button data-act="hilfe" data-bereich="allgemein">Anleitung<span class="pfeil">›</span></button><button data-act="neu-in-version">Version ' + APP_VERSION + ' · Was ist neu?<span class="pfeil">›</span></button>' +
      '<button data-act="abmelden" style="color:#A3141E">Dieses Gerät abmelden</button></div></main>' + leiste('');
    return h;
  }

  // ── Fenster (Formulare) ─────────────────────────────────────
  function fenster(titel, inhalt) {
    return '<div class="ueberlagerung" data-act="fenster-zu-hintergrund"><div class="fenster" role="dialog" aria-modal="true" aria-label="' + esc(titel) + '"><div class="fenster-kopf"><h2>' + esc(titel) + '</h2><button class="schliessen" data-act="fenster-zu" aria-label="Schließen">×</button></div>' + inhalt + '</div></div>';
  }
  function feld(label, name, wert, typ, extra) {
    return '<label class="feld">' + esc(label) + '<input name="' + name + '" type="' + (typ || 'text') + '" value="' + esc(wert || '') + '" ' + (extra || '') + '></label>';
  }
  function auswahlFeld(label, name, optionen, wert, extra) {
    return '<label class="feld">' + esc(label) + '<select name="' + name + '" ' + (extra || '') + '>' + optionen.map((o) => { const v = Array.isArray(o) ? o[0] : o, t = Array.isArray(o) ? o[1] : o; return '<option value="' + esc(v) + '"' + (String(v) === String(wert) ? ' selected' : '') + '>' + esc(t) + '</option>'; }).join('') + '</select></label>';
  }
  function fensterHtml() {
    const m = S.modal;
    const d = D();
    switch (m.typ) {
      case 'hint': return fenster('Hinweis', '<p style="margin:0;font-size:1.05rem">' + esc(m.text) + '</p><button class="knopf" data-act="fenster-zu">OK</button>');
      case 'hilfe': return fenster('Anleitung', hilfeHtml(m.bereich));
      case 'neu': return fenster('Neu in Version ' + APP_VERSION, '<ul style="margin:0;padding-left:1.2rem;display:flex;flex-direction:column;gap:0.5rem">' + NEU_IN_VERSION.map((t) => '<li>' + esc(t) + '</li>').join('') + '</ul><button class="knopf haupt" data-act="fenster-zu">Verstanden</button>');
      case 'person': {
        const p = m.id ? person(m.id) : { Status: 'Interessent' };
        return fenster(m.id ? 'Person bearbeiten' : 'Neue Person', '<form data-form="person" style="display:flex;flex-direction:column;gap:0.75rem">' +
          '<div class="felder2">' + feld('Vorname', 'Vorname', p.Vorname, 'text', 'required') + feld('Nachname', 'Nachname', p.Nachname, 'text', 'required') + '</div>' +
          feld('Telefon', 'Telefon', p.Telefon, 'tel', 'placeholder="0664 …"') +
          (m.id ? '' : auswahlFeld('Status', 'Status', ['Interessent', 'In Ausbildung'], p.Status)) +
          feld('Kurzbemerkung (für die Übersicht, max. 40 Zeichen)', 'Bemerkung_kurz', p.Bemerkung_kurz, 'text', 'maxlength="40"') +
          '<label class="feld">Notiz (ausführlich, nur auf der Karte)<textarea name="Bemerkung">' + esc(p.Bemerkung || '') + '</textarea></label>' +
          (m.id ? feld('Dienstnummer (optional)', 'Dienstnummer', p.Dienstnummer) + '<div class="felder2">' + feld('In Community seit', 'Community_Eintritt', p.Community_Eintritt, 'date') + feld('Daten weitergeleitet am', 'Daten_weitergeleitet', p.Daten_weitergeleitet, 'date') + '</div>' +
            '<div class="abschnitt">Abwesenheit</div><div class="felder2">' + feld('von', 'Abwesend_von', p.Abwesend_von, 'date') + feld('bis', 'Abwesend_bis', p.Abwesend_bis, 'date') + '</div>' + feld('Grund (z. B. Prüfungszeit, Urlaub)', 'Abwesend_Grund', p.Abwesend_Grund) : '') +
          '<button class="knopf haupt breit" type="submit">Speichern</button></form>');
      }
      case 'community': {
        const p = person(m.id);
        return fenster('In Community aufgenommen', '<p style="margin:0">' + esc(name(p)) + ' wird auf „In Ausbildung“ gesetzt. Ab diesem Datum laufen die Fristen.</p><form data-form="community" style="display:flex;flex-direction:column;gap:0.75rem">' + feld('Aufgenommen am', 'datum', heute(), 'date', 'required') + '<button class="knopf haupt breit" type="submit">Bestätigen</button></form>');
      }
      case 'abschliessen': {
        const p = person(m.id);
        return fenster('Abschließen', '<p style="margin:0">' + esc(name(p)) + ' hat die Ausbildung abgeschlossen. Die Person wandert in die Historie, die Telefonnummer wird gelöscht.</p><form data-form="abschliessen" style="display:flex;flex-direction:column;gap:0.75rem">' + feld('Abgeschlossen am (Prüfungsdatum)', 'datum', heute(), 'date', 'required') + '<button class="knopf haupt breit" type="submit">Abschließen</button></form>');
      }
      case 'ausscheiden': {
        const p = person(m.id);
        return fenster('Ausscheiden', '<p style="margin:0">' + esc(name(p)) + ' ist nicht mehr tätig. Die Person wandert in die Historie, die Telefonnummer wird gelöscht. Eine nicht bestandene Prüfung ist kein Ausscheiden.</p><form data-form="ausscheiden" style="display:flex;flex-direction:column;gap:0.75rem">' +
          auswahlFeld('Grund', 'grund', GRUENDE, 'Kein Interesse') + '<label class="feld">Kommentar (bei „Sonstiges“ Pflicht)<textarea name="kommentar"></textarea></label>' + feld('Datum', 'datum', heute(), 'date', 'required') + '<button class="knopf haupt breit" type="submit">Ausscheiden</button></form>');
      }
      case 'zuteilen': {
        const p = person(m.id);
        const art = m.art;
        const stand = terminStand(p, art);
        const b1 = zutFuer(p.ID, 'Block 1').filter((z) => ['verschoben', 'verpasst'].indexOf(z.Ergebnis) < 0).pop();
        const abB1 = art === 'Block 2' && b1 ? termin(b1.Termin_ID).Beginn : '';
        const ts = d.Termine.filter((t) => t.Art === art && t.Aktiv !== 'nein' && t.Beginn >= heute() && (!abB1 || t.Beginn > abB1)).sort((a, b) => String(a.Beginn).localeCompare(String(b.Beginn)));
        const varianteB1 = b1 ? termin(b1.Termin_ID).Variante : '';
        const nb = art === 'Prüfung' ? zutFuer(p.ID, 'Prüfung').filter((z) => z.Ergebnis === 'nicht bestanden').length : 0;
        let inhalt = '<p style="margin:0">' + esc(name(p)) + (stand.zut ? ' · bisher: ' + esc(termin(stand.zut.Termin_ID).Art + ' ' + lang(termin(stand.zut.Termin_ID).Beginn)) + ' (wird als ' + (termin(stand.zut.Termin_ID).Beginn < heute() ? '„verpasst“' : '„verschoben“') + ' vermerkt)' : '') + '</p>';
        if (art === 'Prüfung' && nb) inhalt += '<div class="hinweis-box">Das wird Antritt ' + (nb + 1) + ' von 3 (WH' + nb + ').</div>';
        if (!ts.length) inhalt += '<div class="leer">Keine passenden Termine im Katalog. <a href="#/termine">Termin anlegen</a></div>';
        const hatVorschlag = art === 'Block 2' && varianteB1 && ts.some((t) => t.Variante === varianteB1);
        inhalt += '<form data-form="zuteilen" style="display:flex;flex-direction:column;gap:0.5rem">' + ts.map((t, i) => {
          const spaet = t.Anmeldeschluss && t.Anmeldeschluss < heute();
          const vorschlag = art === 'Block 2' && varianteB1 && t.Variante === varianteB1;
          return '<label class="karte" style="flex-direction:row;align-items:center;cursor:pointer"><input type="radio" name="termin" value="' + t.ID + '" ' + ((vorschlag || (!hatVorschlag && i === 0)) ? 'checked' : '') + ' style="width:1.4rem;height:1.4rem;accent-color:#C8001A"><div class="wachsen"><div class="fett">' + esc(lang(t.Beginn) + (t.Ende && t.Ende !== t.Beginn ? ' – ' + lang(t.Ende) : '')) + (vorschlag ? ' · Vorschlag' : '') + '</div><div class="klein">' + esc((t.Variante ? t.Variante + ' · ' : '') + 'Anmeldeschluss ' + lang(t.Anmeldeschluss)) + (spaet ? ' · <b class="t-miss">vorbei, nur als Nachmeldung</b>' : '') + '</div></div></label>';
        }).join('') + (ts.length ? '<label class="zeile" style="font-weight:600"><input type="checkbox" name="nachmeldung" style="width:1.4rem;height:1.4rem;accent-color:#C8001A"> Ausnahme: Nachmeldung</label><button class="knopf haupt breit" type="submit">Zuteilen</button>' : '') + '</form>';
        return fenster(art + ' zuteilen', inhalt);
      }
      case 'ergebnis': {
        const z = d.Zuteilungen.find((x) => x.ID === m.zid);
        const t = termin(z.Termin_ID);
        const opt = t.Art === 'Prüfung' ? ['bestanden', 'nicht bestanden', 'verpasst'] : ['teilgenommen', 'verpasst'];
        return fenster('Ergebnis · ' + t.Art, '<p style="margin:0">' + esc(name(person(z.Person_ID))) + ' · ' + esc(lang(t.Beginn)) + '</p><div class="knopfreihe" style="flex-direction:column">' +
          opt.map((o) => '<button class="knopf ' + (o === 'bestanden' || o === 'teilgenommen' ? 'gruen' : '') + '" style="min-height:3.25rem" data-act="ergebnis-setzen" data-zid="' + z.ID + '" data-e="' + o + '">' + esc(o) + '</button>').join('') + '</div>');
      }
      case 'erinnern': {
        const p = person(m.id);
        const offen = punkte(p).filter((x) => x.st !== 'ok' && x.st !== 'reg');
        const text = m.text !== undefined ? m.text : nachricht(p, offen.sort((a, b) => PRIO[a.st] - PRIO[b.st])[0] || {});
        return fenster(p.Vorname + ' erinnern', '<div class="auswahl">' + offen.map((x, i) => '<button class="chip" data-act="erinnern-punkt" data-id="' + p.ID + '" data-i="' + i + '">' + esc(x.kurz) + '</button>').join('') + '</div>' +
          '<label class="feld">Nachricht<textarea id="erinnern-text" style="min-height:8rem">' + esc(text) + '</textarea></label><div class="knopfreihe"><button class="knopf haupt" data-act="senden-wa" data-id="' + p.ID + '">WhatsApp</button><button class="knopf" data-act="senden-sms" data-id="' + p.ID + '">SMS</button></div>');
      }
      case 'abend': {
        const a = m.id ? S.idx.abend[m.id] : { Datum: heute(), Von: einstellung('Uebungsabend_Von', '18:00'), Bis: einstellung('Uebungsabend_Bis', '20:00'), Kursleiter: S.auth.ich.Name };
        return fenster(m.id ? 'Abend bearbeiten' : 'Neuer Übungsabend', '<form data-form="abend" style="display:flex;flex-direction:column;gap:0.75rem">' + feld('Datum', 'Datum', a.Datum, 'date', 'required') +
          '<div class="felder2">' + feld('Von', 'Von', a.Von, 'time') + feld('Bis', 'Bis', a.Bis, 'time') + '</div>' + feld('Thema', 'Thema', a.Thema, 'text', 'placeholder="z. B. Reanimation"') +
          auswahlFeld('Kursleiter', 'Kursleiter', aktiveNutzer().map((n) => n.Name), a.Kursleiter) + '<button class="knopf haupt breit" type="submit">Speichern</button></form>');
      }
      case 'zeit': {
        const w = d.Anwesenheiten.find((x) => x.ID === m.wid);
        const a = S.idx.abend[w.Abend_ID];
        return fenster('Abweichende Zeit', '<p style="margin:0">' + esc(name(person(w.Person_ID))) + ' · Abend ' + esc((a.Von || '') + '–' + (a.Bis || '')) + '</p><form data-form="zeit" style="display:flex;flex-direction:column;gap:0.75rem"><div class="felder2">' + feld('Von', 'Von_abweichend', w.Von_abweichend || a.Von, 'time') + feld('Bis', 'Bis_abweichend', w.Bis_abweichend || a.Bis, 'time') + '</div><button class="knopf haupt breit" type="submit">Speichern</button></form>');
      }
      case 'unterschrift': {
        const w = d.Anwesenheiten.find((x) => x.ID === m.wid);
        return fenster('Unterschrift · ' + name(person(w.Person_ID)), '<div class="zeile"><span class="wachsen fett">Bitte mit dem Finger unterschreiben</span><button class="knopf klein-k" data-act="sig-loeschen">Löschen</button></div><div class="unterschrift-feld"><canvas id="sig" width="700" height="300" aria-label="Unterschriftsfeld"></canvas><span id="sig-hinweis">Hier unterschreiben</span></div><button class="knopf haupt breit" data-act="sig-speichern" data-wid="' + w.ID + '" id="sig-ok" disabled>Unterschrift speichern</button>');
      }
      case 'taet': {
        const t = m.id ? S.idx.taet[m.id] : { Datum: heute(), Von: '', Bis: '' };
        const wer = m.id ? d.Taetigkeit_Personen.filter((x) => x.Taetigkeit_ID === m.id).map((x) => x.Nutzer_ID) : [S.auth.ich.ID];
        return fenster(m.id ? 'Tätigkeit bearbeiten' : 'Neue Tätigkeit', '<form data-form="taet" style="display:flex;flex-direction:column;gap:0.75rem">' + feld('Datum', 'Datum', t.Datum, 'date', 'required') +
          '<div class="felder2">' + feld('Von', 'Von', t.Von, 'time', 'data-calc') + feld('Bis', 'Bis', t.Bis, 'time', 'data-calc') + '</div>' + feld('Stunden', 'Stunden', t.Stunden !== undefined && t.Stunden !== '' ? String(t.Stunden).replace('.', ',') : '', 'text', 'inputmode="decimal" required') +
          feld('Was wurde gemacht?', 'Bemerkung', t.Bemerkung, 'text', 'required') + '<div class="feld">Wer war dabei?<div class="auswahl">' + aktiveNutzer().map((n) => '<label class="chip" style="display:inline-flex;align-items:center;gap:0.4rem"><input type="checkbox" name="wer" value="' + n.ID + '" ' + (wer.indexOf(n.ID) >= 0 ? 'checked' : '') + ' style="accent-color:#C8001A">' + esc(n.Name) + '</label>').join('') + '</div></div>' +
          '<button class="knopf haupt breit" type="submit">Speichern</button></form>');
      }
      case 'aufgabe': {
        const kommend = d.Uebungsabende.filter((a) => a.Datum >= heute()).sort((a, b) => a.Datum.localeCompare(b.Datum));
        return fenster('Neue Aufgabe', '<form data-form="aufgabe" style="display:flex;flex-direction:column;gap:0.75rem">' + feld('Was ist zu tun?', 'Titel', '', 'text', 'required') +
          '<div class="feld">Für wen?<div class="auswahl">' + aktiveNutzer().map((n) => '<label class="chip" style="display:inline-flex;align-items:center;gap:0.4rem"><input type="radio" name="An_Nutzer" value="' + n.ID + '" ' + (n.ID === S.auth.ich.ID ? 'checked' : '') + ' style="accent-color:#C8001A">' + esc(n.Name + (n.ID === S.auth.ich.ID ? ' (ich)' : '')) + '</label>').join('') + '</div></div>' +
          feld('Bis wann? (optional)', 'Faellig_am', kommend[0] ? kommend[0].Datum : '', 'date') +
          auswahlFeld('Gehört zu (optional)', 'Abend_ID', [['', '–']].concat(kommend.map((a) => [a.ID, 'Übungsabend ' + wochentag(a.Datum) + ' ' + kurz(a.Datum) + (a.Thema ? ' · ' + a.Thema : '')])), '') +
          '<label class="feld">Notiz (optional)<textarea name="Beschreibung"></textarea></label><button class="knopf haupt breit" type="submit">Aufgabe zuweisen</button></form>');
      }
      case 'termin': {
        return fenster('Neuer Termin', '<form data-form="termin" style="display:flex;flex-direction:column;gap:0.75rem">' + auswahlFeld('Art', 'Art', ARTEN, 'Block 1') + feld('Variante (z. B. Frühjahrs-Kurs)', 'Variante', '') +
          '<div class="felder2">' + feld('Beginn', 'Beginn', '', 'date', 'required') + feld('Ende', 'Ende', '', 'date') + '</div>' + feld('Anmeldeschluss', 'Anmeldeschluss', '', 'date', 'required') +
          feld('Ort', 'Ort', 'Bildungszentrum Graz, Hergottwiesgasse 281, 8055 Graz') + '<button class="knopf haupt breit" type="submit">Speichern</button></form>');
      }
      case 'nutzer-neu': {
        return fenster('Neuer Nutzer', '<form data-form="nutzer-neu" style="display:flex;flex-direction:column;gap:0.75rem">' + feld('Name', 'name', '', 'text', 'required') + auswahlFeld('Rolle', 'rolle', ['Übungsleiter', 'Ortsstellenleitung', 'Admin'], 'Übungsleiter') + '<button class="knopf haupt breit" type="submit">Einladung erstellen</button></form>');
      }
      default: return '';
    }
  }

  // ── Hilfe ───────────────────────────────────────────────────
  const HILFE = {
    allgemein: [['Die vier Bereiche', 'Unten wechselst du zwischen Aktuell (was ansteht), Volontäre (alle Personen), Abend (Übungsabende) und Stunden (Zusatz-Tätigkeiten). Oben rechts unter ☰ findest du Aufgaben, Historie, Verlauf, Termine und Einstellungen.'],
      ['Ohne Internet', 'Alles, was du einträgst, wird sofort am Handy gespeichert. Der Punkt oben zeigt, ob noch Änderungen auf den Abgleich warten. Sobald Netz da ist, geht alles automatisch raus.'],
      ['Hinweise', 'Das kleine „i“ neben einer Überschrift erklärt kurz, was dort passiert.']],
    aktuell: [['Zu erledigen', 'Hier stehen alle Fristen der Volontäre, die bald fällig oder überfällig sind. Mit den Knöpfen erledigst du den Punkt direkt, z. B. „Angemeldet ✓“ oder „WhatsApp“ zum Erinnern.'], ['Meine Aufgaben', 'Aufgaben, die dir jemand aus dem Team zugewiesen hat. Abhaken mit einem Tipp.'], ['Demnächst', 'Nächster Übungsabend, Kursbeginne und Abwesenheiten.']],
    volontaere: [['Filter', '„In Ausbildung“ und „Interessenten“ sind Schalter. Ist keiner aktiv, siehst du alle. „Offene Punkte“ zeigt nur Personen mit fälligen Fristen.'], ['Fortschritt', 'Der Balken zeigt, wie viele Punkte erledigt sind. Darunter steht der wichtigste offene Punkt.'], ['Ampel', '✓ erledigt, ! bald fällig, ✕ überfällig oder fehlt, – noch nicht dran.']],
    person: [['Haken', 'Tippe ein Kästchen an, um einen Punkt als erledigt zu markieren. Nochmal tippen macht ihn wieder offen.'], ['Termine', '„Termin zuweisen“ wählt einen Termin aus dem Katalog. „Neu zuordnen“ ersetzt einen verpassten oder verschobenen Termin. Nach einem Termin trägst du das Ergebnis ein. Bei nicht bestandener Prüfung folgt WH1, dann WH2 (höchstens 3 Antritte).'], ['Status', '„In Community aufgenommen“ macht aus einem Interessenten einen Volontär in Ausbildung. „Abschließen“ und „Ausscheiden“ verschieben die Person in die Historie.'], ['Abwesenheit', 'Unter „Bearbeiten“ trägst du eine Abwesenheit ein. Solange pausieren Erinnerungen.']],
    abend: [['Abend anlegen', 'Mit „+ Abend“ legst du Datum, Zeit, Thema und Kursleiter fest.'], ['Anwesenheit', 'Tippe an, wer da ist. Danach unterschreibt die Person mit dem Finger auf deinem Handy. Erst wenn alle unterschrieben haben, lässt sich der Abend abschließen.'], ['Abweichende Zeit', 'Das Uhr-Symbol neben einer Person setzt eine andere Zeit, z. B. wenn jemand später kam.']],
    stunden: [['Eintragen', 'Mit „+ Tätigkeit“ trägst du Datum, Zeit und was gemacht wurde ein. Gemeinsame Tätigkeiten: einfach mehrere Personen anhaken.'], ['Übermittelt', 'Sobald die Stunden eines Monats an die Kollegin geschickt sind, tippe bei der Person auf „Übermittelt“. Das geht auch für andere, z. B. du für Doris.']],
    aufgaben: [['Aufgaben im Team', 'Jeder kann jedem eine Aufgabe zuweisen, auch sich selbst. Die Person sieht sie unter „Aktuell → Meine Aufgaben“.']],
    historie: [['Historie', 'Alle Abgeschlossenen und Ausgeschiedenen, nach Jahr gefiltert. Der Filter „mit Wiederholung“ zeigt, wer WH1 oder WH2 hatte.']],
    verlauf: [['Verlauf', 'Jede Änderung wird mit Zeit und Person gespeichert und nie gelöscht. Mit „Zurücksetzen“ machst du eine Feldänderung rückgängig, das wird ebenfalls vermerkt.']],
    termine: [['Terminkatalog', 'Kurse, Übungstage und Prüfungen mit fixem Anmeldeschluss. Aus diesem Katalog werden Termine den Volontären zugeteilt.']],
    nutzer: [['Einladen', 'Für eine neue Person oder ein neues Handy erstellst du eine Einladung. Der Link gilt 48 Stunden und nur einmal. Die Person öffnet ihn am Handy und legt eine PIN fest.'], ['Sperren', 'Ein verlorenes Handy oder jemand, der das Team verlässt: „Sperren“ trennt sofort alle Geräte dieser Person.']],
    mehr: [['Schriftgröße', 'Wenn dir die Schrift zu klein ist, stell hier „Groß“ oder „Sehr groß“ ein.'], ['Abmelden', 'Löscht die App-Daten auf diesem Handy. Danach brauchst du eine neue Einladung.']],
  };
  function hilfeHtml(bereich) {
    const teile = (HILFE[bereich] || []).concat(bereich !== 'allgemein' ? HILFE.allgemein : []);
    return teile.map((t) => '<div class="karte"><div class="fett">' + esc(t[0]) + '</div><div>' + esc(t[1]) + '</div></div>').join('') + '<div class="klein">Version ' + APP_VERSION + '</div><button class="knopf" data-act="fenster-zu">Schließen</button>';
  }
  function neuInVersion() {
    if (lade(LS.version, '') !== APP_VERSION) { speichere(LS.version, APP_VERSION); S.modal = { typ: 'neu' }; render(); }
  }

  // ── Unterschrift zeichnen ───────────────────────────────────
  function nachRender() {
    const c = document.getElementById('sig');
    if (c && !c._bereit) {
      c._bereit = true;
      const ctx = c.getContext('2d');
      ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#1A1A1A';
      let zeichnet = false;
      const pos = (e) => { const r = c.getBoundingClientRect(); return { x: (e.clientX - r.left) * c.width / r.width, y: (e.clientY - r.top) * c.height / r.height }; };
      c.addEventListener('pointerdown', (e) => { zeichnet = true; c.setPointerCapture(e.pointerId); const p = pos(e); ctx.beginPath(); ctx.moveTo(p.x, p.y); });
      c.addEventListener('pointermove', (e) => {
        if (!zeichnet) return;
        const p = pos(e); ctx.lineTo(p.x, p.y); ctx.stroke();
        c._gezeichnet = true;
        const ok = document.getElementById('sig-ok'); if (ok) ok.disabled = false;
        const hw = document.getElementById('sig-hinweis'); if (hw) hw.style.display = 'none';
      });
      const ende = () => { zeichnet = false; };
      c.addEventListener('pointerup', ende); c.addEventListener('pointercancel', ende);
    }
    const s = document.getElementById('suche');
    if (s && S._sucheFokus) { s.focus(); s.setSelectionRange(s.value.length, s.value.length); }
  }
  function signaturDaten(c) {
    // auf weißen Hintergrund verkleinern, damit die Datei klein bleibt
    const z = document.createElement('canvas'); z.width = 420; z.height = 180;
    const ctx = z.getContext('2d'); ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, z.width, z.height); ctx.drawImage(c, 0, 0, z.width, z.height);
    return z.toDataURL('image/png');
  }

  // ── Aktionen ────────────────────────────────────────────────
  function anfUmschalten(pid, aid) {
    const vorhanden = D().Erledigungen.find((e) => e.Person_ID === pid && e.Anforderung_ID === aid);
    if (vorhanden && vorhanden.Erledigt_am) aendern('Erledigungen', { ID: vorhanden.ID }, 'delete');
    else aendern('Erledigungen', { ID: vorhanden ? vorhanden.ID : 'E-' + pid + '-' + aid, Person_ID: pid, Anforderung_ID: aid, Erledigt_am: heute(), Eingetragen_von: S.auth.ich.Name });
  }

  const AKTION = {
    abgleich: () => { if (!navigator.onLine) toast('Kein Internet. Änderungen bleiben am Handy gespeichert.'); abgleich(); },
    hilfe: (el) => { S.modal = { typ: 'hilfe', bereich: el.dataset.bereich || 'allgemein' }; render(); },
    hint: (el) => { S.modal = { typ: 'hint', text: el.dataset.text }; render(); },
    'neu-in-version': () => { S.modal = { typ: 'neu' }; render(); },
    'fenster-zu': () => { S.modal = null; render(); },
    'fenster-zu-hintergrund': (el, e) => { if (e.target === el) { S.modal = null; render(); } },
    pin: (el) => pinTaste(el.dataset.t),
    abmelden: () => abmelden(false),
    filter: (el) => { S.filter[el.dataset.f] = !S.filter[el.dataset.f]; render(); },
    schrift: (el) => { const s = +el.dataset.s; speichere(LS.schrift, s); schriftSetzen(s); render(); },
    'person-neu': () => { S.modal = { typ: 'person' }; render(); },
    'person-bearbeiten': (el) => { S.modal = { typ: 'person', id: el.dataset.id }; render(); },
    community: (el) => { S.modal = { typ: 'community', id: el.dataset.id }; render(); },
    abschliessen: (el) => { S.modal = { typ: 'abschliessen', id: el.dataset.id }; render(); },
    ausscheiden: (el) => { S.modal = { typ: 'ausscheiden', id: el.dataset.id }; render(); },
    anf: (el) => { anfUmschalten(el.dataset.id, el.dataset.aid); render(); },
    angemeldet: (el) => { aendern('Zuteilungen', { ID: el.dataset.zid, Angemeldet_am: heute() }); toast('Als angemeldet vermerkt.'); render(); },
    zuteilen: (el) => { S.modal = { typ: 'zuteilen', id: el.dataset.id, art: el.dataset.art }; render(); },
    ergebnis: (el) => { S.modal = { typ: 'ergebnis', zid: el.dataset.zid }; render(); },
    'ergebnis-setzen': (el) => {
      const e = el.dataset.e;
      aendern('Zuteilungen', { ID: el.dataset.zid, Ergebnis: e });
      const z = D().Zuteilungen.find((x) => x.ID === el.dataset.zid);
      S.modal = null;
      if (e === 'bestanden' && z && termin(z.Termin_ID).Art === 'Prüfung') { S.modal = { typ: 'abschliessen', id: z.Person_ID }; }
      else if (e === 'nicht bestanden') toast('Vermerkt. Als Nächstes einen WH-Termin zuweisen.');
      else if (e === 'verpasst') toast('Vermerkt. Bitte einen neuen Termin zuordnen.');
      render();
    },
    erinnern: (el) => { S.modal = { typ: 'erinnern', id: el.dataset.id }; render(); },
    'erinnern-punkt': (el) => {
      const p = person(el.dataset.id);
      const offen = punkte(p).filter((x) => x.st !== 'ok' && x.st !== 'reg');
      const ta = document.getElementById('erinnern-text');
      if (ta) ta.value = nachricht(p, offen[+el.dataset.i]);
    },
    'senden-wa': (el) => { const p = person(el.dataset.id); const t = document.getElementById('erinnern-text').value; const l = waLink(p, t); if (l) window.open(l, '_blank'); else toast('Keine Telefonnummer hinterlegt.'); },
    'senden-sms': (el) => { const p = person(el.dataset.id); const t = document.getElementById('erinnern-text').value; const l = smsLink(p, t); if (l) location.href = l; else toast('Keine Telefonnummer hinterlegt.'); },
    'abend-neu': () => { S.modal = { typ: 'abend' }; render(); },
    'abend-bearbeiten': (el) => { S.modal = { typ: 'abend', id: el.dataset.id }; render(); },
    anwesend: (el, e) => {
      if (e.target.closest('[data-act="unterschrift"],[data-act="zeit-abweichend"]')) return;
      const abend = el.dataset.abend, pid = el.dataset.id;
      const w = anwesenheitVon(abend, pid);
      if (w) {
        if (w.Unterschrift_Datei && !confirm(name(person(pid)) + ' hat schon unterschrieben. Trotzdem als nicht anwesend markieren?')) return;
        aendern('Anwesenheiten', { ID: w.ID }, 'delete');
      } else {
        const wid = 'W-' + abend + '-' + pid;
        aendern('Anwesenheiten', { ID: wid, Abend_ID: abend, Person_ID: pid, Quelle: 'Übungsleiter', Bestaetigt_von: S.auth.ich.Name, Erfasst_am: jetztIso() });
        S.modal = { typ: 'unterschrift', wid: wid };
      }
      render();
    },
    unterschrift: (el) => { S.modal = { typ: 'unterschrift', wid: el.dataset.wid }; render(); },
    'sig-loeschen': () => { const c = document.getElementById('sig'); if (c) { c.getContext('2d').clearRect(0, 0, c.width, c.height); c._gezeichnet = false; document.getElementById('sig-ok').disabled = true; document.getElementById('sig-hinweis').style.display = ''; } },
    'sig-speichern': (el) => { const c = document.getElementById('sig'); if (!c || !c._gezeichnet) return; signaturSpeichern(el.dataset.wid, signaturDaten(c)); S.modal = null; toast('Unterschrift gespeichert.'); render(); },
    'zeit-abweichend': (el) => { S.modal = { typ: 'zeit', wid: el.dataset.wid }; render(); },
    'abend-abschliessen': (el) => { aendern('Uebungsabende', { ID: el.dataset.id, Abgeschlossen_am: heute() }); toast('Abend abgeschlossen.'); render(); },
    'abend-oeffnen': (el) => { aendern('Uebungsabende', { ID: el.dataset.id, Abgeschlossen_am: '' }); render(); },
    monat: (el) => { const [j, m] = S.monat.split('-').map(Number); const d = new Date(j, m - 1 + Number(el.dataset.d), 1); S.monat = d.getFullYear() + '-' + pad(d.getMonth() + 1); render(); },
    'std-person': (el) => { S.stdPerson = el.dataset.id; render(); },
    uebermittelt: (el) => {
      const nid = el.dataset.id, n = S.idx.nutzer[nid];
      if (!confirm('Stunden von ' + (n ? n.Name : '') + ' für ' + MONATE[+S.monat.slice(5) - 1] + ' als übermittelt markieren?')) return;
      D().Taetigkeit_Personen.filter((x) => x.Nutzer_ID === nid && S.idx.taet[x.Taetigkeit_ID] && String(S.idx.taet[x.Taetigkeit_ID].Datum).slice(0, 7) === S.monat && !x.Uebermittelt_am)
        .forEach((x) => aendern('Taetigkeit_Personen', { Taetigkeit_ID: x.Taetigkeit_ID, Nutzer_ID: nid, Uebermittelt_am: heute(), Uebermittelt_von: S.auth.ich.Name }));
      render();
    },
    'taet-neu': () => { S.modal = { typ: 'taet' }; render(); },
    'taet-bearbeiten': (el) => { S.modal = { typ: 'taet', id: el.dataset.id }; render(); },
    'aufgabe-neu': () => { S.modal = { typ: 'aufgabe' }; render(); },
    'aufgabe-erledigt': (el) => {
      const a = D().Aufgaben.find((x) => x.ID === el.dataset.id);
      if (!a) return;
      aendern('Aufgaben', a.Erledigt_am ? { ID: a.ID, Erledigt_am: '', Erledigt_von: '' } : { ID: a.ID, Erledigt_am: heute(), Erledigt_von: S.auth.ich.Name });
      render();
    },
    'aufg-tab': (el) => { S.aufgabenTab = el.dataset.t; render(); },
    'hist-jahr': (el) => { S.histJahr = el.dataset.j; render(); },
    'hist-wh': () => { S.histWh = !S.histWh; render(); },
    zuruecksetzen: (el) => {
      if (!confirm('Feld „' + el.dataset.feld + '“ auf „' + (el.dataset.alt || 'leer') + '“ zurücksetzen?')) return;
      const row = { ID: el.dataset.id }; row[el.dataset.feld] = el.dataset.alt;
      aendern(el.dataset.blatt, row); toast('Zurückgesetzt.'); render();
    },
    'termin-neu': () => { S.modal = { typ: 'termin' }; render(); },
    'nutzer-neu': () => { S.modal = { typ: 'nutzer-neu' }; render(); },
    einladen: async (el) => { await einladungHolen({ nutzerId: el.dataset.id }); },
    sperren: async (el) => {
      const n = S.idx.nutzer[el.dataset.id];
      if (!confirm(n.Name + ' sperren? Alle Geräte dieser Person verlieren sofort den Zugang.')) return;
      try { const r = await api({ action: 'nutzer_sperren', key: S.auth.key, nutzerId: n.ID }); if (!r.ok) throw new Error(r.fehler); toast(n.Name + ' gesperrt.'); abgleich(); } catch (e) { toast('Nicht möglich: ' + e.message); }
    },
    kopieren: (el) => { try { navigator.clipboard.writeText(el.dataset.text); toast('Link kopiert.'); } catch (e) { toast('Kopieren nicht möglich.'); } },
    'fehler-leeren': () => { S.fehlerOps = []; speichere(LS.fehler, []); render(); },
  };

  async function einladungHolen(body) {
    if (!navigator.onLine) { toast('Dafür braucht es Internet.'); return; }
    try {
      toast('Einladung wird erstellt …');
      const r = await api(Object.assign({ action: 'einladung_erstellen', key: S.auth.key }, body));
      if (!r.ok) throw new Error(r.fehler);
      S.einladungLink = r; S.modal = null; render(); abgleich();
    } catch (e) { toast('Nicht möglich: ' + e.message); }
  }

  const FORMULAR = {
    person: (f) => {
      const m = S.modal;
      const row = { ID: m.id || uid('P') };
      ['Vorname', 'Nachname', 'Telefon', 'Bemerkung_kurz', 'Bemerkung', 'Dienstnummer', 'Community_Eintritt', 'Daten_weitergeleitet', 'Abwesend_von', 'Abwesend_bis', 'Abwesend_Grund', 'Status'].forEach((k) => { if (f.has(k)) row[k] = String(f.get(k)).trim(); });
      if (row.Abwesend_von && row.Abwesend_bis && row.Abwesend_bis < row.Abwesend_von) { toast('„bis“ liegt vor „von“.'); return false; }
      if (!m.id && row.Status === 'In Ausbildung') row.Community_Eintritt = heute();
      if (m.id) { const alt = person(m.id); Object.keys(row).forEach((k) => { if (k !== 'ID' && String(alt[k] || '') === row[k]) delete row[k]; }); }
      aendern('Personen', row);
      if (!m.id) location.hash = '#/person/' + row.ID;
      toast('Gespeichert.');
    },
    community: (f) => { aendern('Personen', { ID: S.modal.id, Status: 'In Ausbildung', Community_Eintritt: f.get('datum') }); toast('Status: In Ausbildung'); },
    abschliessen: (f) => { aendern('Personen', { ID: S.modal.id, Status: 'Abgeschlossen', Ende_am: f.get('datum'), Telefon: '' }); toast('Abgeschlossen. Glückwunsch!'); },
    ausscheiden: (f) => {
      const grund = f.get('grund'), k = String(f.get('kommentar')).trim();
      if (grund === 'Sonstiges' && !k) { toast('Bei „Sonstiges“ bitte einen Kommentar angeben.'); return false; }
      aendern('Personen', { ID: S.modal.id, Status: 'Ausgeschieden', Ende_am: f.get('datum'), Ende_Grund: grund, Ende_Kommentar: k, Telefon: '' });
      toast('In die Historie verschoben.');
    },
    zuteilen: (f) => {
      const tid = f.get('termin'); if (!tid) { toast('Bitte einen Termin wählen.'); return false; }
      const p = person(S.modal.id), art = S.modal.art, t = termin(tid);
      const stand = terminStand(p, art);
      if (t.Anmeldeschluss && t.Anmeldeschluss < heute() && !f.get('nachmeldung')) { toast('Anmeldeschluss vorbei. Nur als Ausnahme mit „Nachmeldung“.'); return false; }
      if (stand.zut) aendern('Zuteilungen', { ID: stand.zut.ID, Ergebnis: termin(stand.zut.Termin_ID).Beginn < heute() ? 'verpasst' : 'verschoben' });
      const nb = art === 'Prüfung' ? zutFuer(p.ID, 'Prüfung').filter((z) => z.Ergebnis === 'nicht bestanden').length : 0;
      if (nb >= 3) { toast('Höchstens 3 Antritte.'); return false; }
      aendern('Zuteilungen', { ID: uid('Z'), Person_ID: p.ID, Termin_ID: tid, Antritt: String(nb + 1), Ergebnis: 'offen', Nachmeldung: f.get('nachmeldung') ? 'ja' : 'nein' });
      toast(art + ' zugeteilt.');
    },
    abend: (f) => {
      const row = { ID: S.modal.id || uid('A') };
      ['Datum', 'Von', 'Bis', 'Thema', 'Kursleiter'].forEach((k) => { row[k] = String(f.get(k) || ''); });
      aendern('Uebungsabende', row);
      if (!S.modal.id) location.hash = '#/abend/' + row.ID;
    },
    zeit: (f) => { aendern('Anwesenheiten', { ID: S.modal.wid, Von_abweichend: f.get('Von_abweichend'), Bis_abweichend: f.get('Bis_abweichend') }); },
    taet: (f) => {
      const wer = f.getAll('wer');
      if (!wer.length) { toast('Bitte mindestens eine Person wählen.'); return false; }
      const id = S.modal.id || uid('TA');
      aendern('Taetigkeiten', { ID: id, Datum: f.get('Datum'), Von: f.get('Von'), Bis: f.get('Bis'), Stunden: zahl(f.get('Stunden')), Bemerkung: String(f.get('Bemerkung')).trim() });
      const bisher = D().Taetigkeit_Personen.filter((x) => x.Taetigkeit_ID === id).map((x) => x.Nutzer_ID);
      wer.forEach((n) => { if (bisher.indexOf(n) < 0) aendern('Taetigkeit_Personen', { Taetigkeit_ID: id, Nutzer_ID: n }); });
      bisher.forEach((n) => { if (wer.indexOf(n) < 0) aendern('Taetigkeit_Personen', { Taetigkeit_ID: id, Nutzer_ID: n }, 'delete'); });
      S.monat = String(f.get('Datum')).slice(0, 7);
      toast('Gespeichert.');
    },
    aufgabe: (f) => {
      aendern('Aufgaben', { ID: uid('AU'), Titel: String(f.get('Titel')).trim(), Beschreibung: String(f.get('Beschreibung') || '').trim(), Von_Nutzer: S.auth.ich.ID, An_Nutzer: f.get('An_Nutzer') || S.auth.ich.ID, Faellig_am: f.get('Faellig_am') || '', Abend_ID: f.get('Abend_ID') || '' });
      toast('Aufgabe zugewiesen.');
    },
    termin: (f) => {
      const row = { ID: uid('TM'), Aktiv: 'ja' };
      ['Art', 'Variante', 'Beginn', 'Ende', 'Anmeldeschluss', 'Ort'].forEach((k) => { row[k] = String(f.get(k) || ''); });
      if (!row.Ende) row.Ende = row.Beginn;
      aendern('Termine', row); toast('Termin angelegt.');
    },
    'nutzer-neu': (f) => { einladungHolen({ name: String(f.get('name')).trim(), rolle: f.get('rolle') }); return false; },
  };

  // ── Ereignisse ──────────────────────────────────────────────
  $app.addEventListener('click', (e) => {
    const el = e.target.closest('[data-act]');
    if (!el || !$app.contains(el)) return;
    const fn = AKTION[el.dataset.act];
    if (!fn) return;
    if (el.tagName === 'A' && el.getAttribute('href') === '#') e.preventDefault();
    fn(el, e);
  });
  $app.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.getAttribute && e.target.getAttribute('role') === 'button') { e.preventDefault(); e.target.click(); }
  });
  $app.addEventListener('submit', (e) => {
    const form = e.target.closest('[data-form]');
    if (!form) return;
    e.preventDefault();
    const fn = FORMULAR[form.dataset.form];
    const ergebnis = fn ? fn(new FormData(form)) : false;
    if (ergebnis !== false) { S.modal = null; }
    render();
  });
  $app.addEventListener('input', (e) => {
    if (e.target.id === 'suche') {
      S.filter.suche = e.target.value;
      const l = document.getElementById('liste'); if (l) l.innerHTML = listeHtml();
    } else if (e.target.id === 'verlauf-suche') {
      S.verlaufFilter = e.target.value;
      const l = document.getElementById('verlauf-liste');
      if (l) { const q = S.verlaufFilter.toLowerCase(); let liste = S.queue.map(opAlsProtokoll).concat(D().Protokoll); if (q) liste = liste.filter((x) => (datensatzName(x) + ' ' + x.Nutzer + ' ' + x.Feld + ' ' + x.Neu + ' ' + x.Alt).toLowerCase().indexOf(q) >= 0); l.innerHTML = verlaufListe(liste, 150); }
    } else if (e.target.hasAttribute && e.target.hasAttribute('data-calc')) {
      const f = e.target.form;
      const v = minuten(f.Von.value), b = minuten(f.Bis.value);
      if (v !== null && b !== null && b > v) f.Stunden.value = String(Math.round((b - v) / 15) / 4).replace('.', ',');
    }
  });
  window.addEventListener('hashchange', () => { S.modal = null; render(); window.scrollTo(0, 0); });
  window.addEventListener('online', () => { S.online = true; abgleich(); });
  window.addEventListener('offline', () => { S.online = false; render(); });
  let versteckt = 0;
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { versteckt = Date.now(); return; }
    if (S.auth && S.entsperrt && versteckt && Date.now() - versteckt > 10 * 60 * 1000) { S.entsperrt = false; sessionStorage.removeItem('volo.offen'); render(); return; }
    if (S.auth && S.entsperrt) abgleich();
  });

  function schriftSetzen(s) { document.documentElement.classList.remove('schrift-2', 'schrift-3'); if (s > 1) document.documentElement.classList.add('schrift-' + s); }

  // ── Start ───────────────────────────────────────────────────
  function start() {
    schriftSetzen(lade(LS.schrift, 1));
    const m = location.hash.match(/einladung=([a-z0-9]+)/i);
    S.auth = lade(LS.auth, null);
    if (m && !S.auth) S.einladung = m[1];
    else if (m && S.auth) { toast('Dieses Handy ist schon angemeldet.'); history.replaceState(null, '', location.pathname + '#/aktuell'); }
    S.server = lade(LS.server, null);
    S.queue = lade(LS.queue, []);
    S.fehlerOps = lade(LS.fehler, []);
    S.letzterSync = lade(LS.sync, null);
    S.entsperrt = sessionStorage.getItem('volo.offen') === '1';
    if (S.auth) aufbauen();
    render();
    if (S.auth && S.entsperrt) { abgleich(); neuInVersion(); }
    setInterval(() => { if (S.auth && S.entsperrt && !document.hidden) abgleich(); }, 60000);
    if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
  }
  window.VOLO_DEBUG = { S: S, punkte: (id) => punkte(person(id)) };
  start();
})();
