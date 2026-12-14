/* DecaUI-poorten — galerij voor de vanille-poort. */
(() => {
  'use strict';

  const $ = (sel, wortel = document) => wortel.querySelector(sel);
  const $$ = (sel, wortel = document) => [...wortel.querySelectorAll(sel)];
  const componenten = window.DecaVanille || {};
  const index = window.DECA_PORT_INDEX || [];
  const perId = new Map(index.map((c) => [c.id, c]));

  /* ---------- Thema ---------- */
  const themaKnop = $('[data-thema]');
  function zetThema(donker, bewaar = true) {
    document.documentElement.dataset.theme = donker ? 'donker' : '';
    if (themaKnop) {
      themaKnop.textContent = donker ? 'Licht' : 'Donker';
      themaKnop.setAttribute('aria-pressed', donker ? 'true' : 'false');
    }
    if (bewaar) {
      try {
        localStorage.setItem('deca-port-thema', donker ? 'donker' : 'licht');
      } catch {}
    }
  }
  let beginDonker = false;
  try {
    const bewaard = localStorage.getItem('deca-port-thema');
    beginDonker = bewaard ? bewaard === 'donker' : matchMedia('(prefers-color-scheme: dark)').matches;
  } catch {}
  zetThema(beginDonker, false);
  themaKnop?.addEventListener('click', () => {
    zetThema(document.documentElement.dataset.theme !== 'donker');
  });

  /* ---------- Montage ---------- */
  function toonFout(el) {
    if (!el || el.dataset.decaGedrag !== 'fout') return;
    const melding = document.createElement('p');
    melding.className = 'port-fout';
    melding.textContent =
      'Het gedrag kon niet starten' +
      (el.dataset.decaFout ? ': ' + el.dataset.decaFout : '.');
    el.prepend(melding);
  }

  function mount(el) {
    const id = el.dataset.mount;
    const component = componenten[id];
    if (!component) {
      el.textContent = 'Component niet geladen.';
      return;
    }
    try {
      component.maak(el);
    } catch (fout) {
      console.error('[galerij] ' + id, fout);
      el.textContent = 'Deze component kon niet worden geplaatst.';
    }
    toonFout(el);
  }

  function start() {
    for (const el of $$('[data-mount]')) mount(el);
  }

  /* ---------- Filteren ---------- */
  const zoek = $('#port-zoek');
  /* Alleen de chips in de filterbalk. De kaarten dragen ook `data-cat`; met
     `$$('[data-cat]')` kreeg elke kaart een eigen filterhandler, zodat één klik
     in een kaart de hele galerij op die categorie filterde en alle 88 artikelen
     ook nog `aria-pressed` kregen. */
  const chips = $$('.port-chip[data-cat]');
  const kaarten = $$('.port-kaart');
  const telling = $('[data-telling]');
  const leeg = $('[data-leeg]');
  let categorie = '';

  function filter() {
    const q = (zoek?.value || '').trim().toLowerCase();
    let zichtbaar = 0;
    for (const kaart of kaarten) {
      const pastCategorie = !categorie || kaart.dataset.cat === categorie;
      const pastZoek = !q || kaart.dataset.zoek.includes(q);
      const toon = pastCategorie && pastZoek;
      kaart.hidden = !toon;
      if (toon) zichtbaar++;
    }
    if (telling) telling.textContent = `${zichtbaar} van ${kaarten.length} componenten`;
    if (leeg) leeg.hidden = zichtbaar > 0;
  }

  zoek?.addEventListener('input', filter);
  for (const chip of chips) {
    chip.addEventListener('click', () => {
      categorie = chip.dataset.cat || '';
      for (const c of chips) c.setAttribute('aria-pressed', c === chip ? 'true' : 'false');
      filter();
    });
  }

  /* ---------- Code tonen ---------- */
  const codeCache = new Map();
  async function laadCode(id) {
    if (codeCache.has(id)) return codeCache.get(id);
    const antwoord = await fetch(`../spec/componenten/${id}.json`);
    if (!antwoord.ok) throw new Error('HTTP ' + antwoord.status);
    const spec = await antwoord.json();
    const code =
      `/* ${spec.naam} — ${spec.categorie} */\n\n` +
      `<!-- markup (canoniek voorbeeld) -->\n${spec.demonstratie.html}\n\n` +
      `// gedrag (na initialisatie)\n${spec.demonstratie.init || '// geen gedrag'}\n\n` +
      `// props volgens de bron\n${spec.props}`;
    codeCache.set(id, code);
    return code;
  }

  for (const knop of $$('[data-code]')) {
    knop.addEventListener('click', async () => {
      const id = knop.dataset.code;
      const vak = $(`[data-codevak="${CSS.escape(id)}"]`);
      if (!vak) return;
      const open = vak.hidden;
      if (open) {
        knop.disabled = true;
        vak.textContent = 'Laden…';
        vak.hidden = false;
        try {
          vak.textContent = await laadCode(id);
        } catch (fout) {
          vak.textContent = 'Kon de spec niet laden: ' + fout.message;
        }
        knop.disabled = false;
      } else {
        vak.hidden = true;
      }
      knop.setAttribute('aria-expanded', open ? 'true' : 'false');
      knop.textContent = open ? 'Verberg markup' : 'Markup';
    });
  }

  /* ---------- Opnieuw ---------- */
  for (const knop of $$('[data-herstart]')) {
    knop.addEventListener('click', () => {
      const id = knop.dataset.herstart;
      const kaart = knop.closest('.port-kaart');
      const doel = kaart && $('[data-mount]', kaart);
      if (!doel || !componenten[id]) return;
      mount(doel);
      knop.textContent = 'Herstart';
      setTimeout(() => {
        knop.textContent = 'Opnieuw';
      }, 1100);
    });
  }

  filter();
  start();
  if (telling && !telling.textContent) telling.textContent = `${kaarten.length} componenten`;
  void perId;
})();
