/* DecaUI × DeepSeek — lablogica. */
(() => {
  'use strict';

  const data = window.DEEPSEEK_VARIANTEN;
  if (!data) return;
  const { neu, obj, componenten } = data;
  const perId = new Map(componenten.map((c) => [c.id, c]));

  const $ = (sel, wortel = document) => wortel.querySelector(sel);
  const $$ = (sel, wortel = document) => [...wortel.querySelectorAll(sel)];

  const lijst = $('#ds-lijst');
  const zoek = $('#ds-zoek');
  const titel = $('#ds-titel');
  const categorie = $('#ds-categorie');
  const meta = $('#ds-meta');
  const uitleg = $('#ds-uitleg');
  const grid = $('#ds-varianten');
  const tabNeu = $('#ds-tab-neu');
  const tabObj = $('#ds-tab-obj');
  const vorige = $('#ds-vorige');
  const volgende = $('#ds-volgende');
  const breedKnop = $('#ds-breed');

  let huidig = 'knop';
  let familie = 'neu';
  let laatsteMount = null;

  function leesHash() {
    const ruw = (location.hash || '').replace(/^#/, '');
    const [id, fam] = ruw.split('/');
    if (id && perId.has(id)) huidig = id;
    if (fam === 'obj' || fam === 'neu') familie = fam;
  }

  function schrijfHash() {
    try {
      history.replaceState(null, '', '#' + huidig + '/' + familie);
    } catch {
      location.hash = huidig + '/' + familie;
    }
  }

  function kies(id, fam = familie) {
    if (!perId.has(id)) return;
    huidig = id;
    familie = fam;
    schrijfHash();
    teken();
  }

  function teken() {
    const c = perId.get(huidig);
    if (!c) return;

    for (const knop of $$('[data-kies]', lijst)) {
      knop.setAttribute('aria-current', knop.dataset.kies === huidig ? 'true' : 'false');
    }

    titel.textContent = c.naam;
    categorie.textContent = c.categorie;
    meta.textContent = '10 varianten · 5 Sun Neumorphism + 5 echte voorwerpen';
    document.title = `${c.naam} — Sun Neumorphism & echte voorwerpen — DecaUI`;

    tabNeu.setAttribute('aria-selected', familie === 'neu' ? 'true' : 'false');
    tabObj.setAttribute('aria-selected', familie === 'obj' ? 'true' : 'false');

    if (familie === 'neu') {
      uitleg.innerHTML =
        'Vijf behandelingen van hetzelfde onderdeel. <b>Zonverhoogd</b> en <b>Zonverdiept</b> spelen met ' +
        'lichtrichting, <b>Dubbele inkeping</b> snijdt een ring uit, <b>Zonklei</b> kleurt de schaduw en ' +
        '<b>Zonring</b> voegt een amberen focusring toe.';
    } else {
      uitleg.innerHTML =
        'Vijf materialen, elk met een eigen voorwerpnaam voor deze component: ' +
        '<b>' +
        obj.map((o) => (c.objecten && c.objecten[o.id]) || o.kort).join('</b>, <b>') +
        '</b>. De markup en bediening blijven die van DecaUI.';
    }

    tekenVarianten(c);
    markeerPositie();
  }

  function zetBreed(breed, bewaar = true) {
    grid.classList.toggle('ds-varianten--breed', breed);
    if (breedKnop) {
      breedKnop.setAttribute('aria-pressed', breed ? 'true' : 'false');
      breedKnop.textContent = breed ? 'Compact bekijken' : 'Breed bekijken';
    }
    if (bewaar) {
      try {
        localStorage.setItem('deca-ds-breed', breed ? 'ja' : 'nee');
      } catch {}
    }
  }

  function tekenVarianten(c) {
    grid.textContent = '';
    laatsteMount = [];

    if (familie === 'neu') {
      for (const variant of neu) {
        const kaart = document.createElement('article');
        kaart.className = 'ds-kaart';
        kaart.innerHTML = `
          <header class="ds-kaart__kop">
            <h3 class="ds-kaart__naam">${variant.naam}</h3>
            <span class="ds-kaart__nummer">0${variant.id}</span>
          </header>
          <div class="ds-kaart__vak">
            <div class="ds-neu" data-neu="${variant.id}">
              <div class="ds-neu__vak" data-vak></div>
            </div>
          </div>
          <footer class="ds-kaart__voet">
            <p class="ds-kaart__plaatje">${variant.ondertitel}</p>
            <p class="ds-kaart__beschrijving">${variant.beschrijving}</p>
          </footer>`;
        grid.append(kaart);
        laatsteMount.push([$('[data-vak]', kaart), variant.naam]);
      }
    } else {
      for (const materiaal of obj) {
        const voorwerp = (c.objecten && c.objecten[materiaal.id]) || materiaal.naam;
        const kaart = document.createElement('article');
        kaart.className = 'ds-kaart';
        kaart.innerHTML = `
          <header class="ds-kaart__kop">
            <h3 class="ds-kaart__naam">${voorwerp}</h3>
            <span class="ds-kaart__nummer">0${materiaal.nummer}</span>
          </header>
          <div class="ds-kaart__vak">
            <div class="ds-obj" data-obj="${materiaal.id}">
              <div class="ds-obj__vak" data-vak></div>
              <div class="ds-obj__plaat">
                <b>${voorwerp}</b>
                <span>${materiaal.kort}</span>
              </div>
            </div>
          </div>
          <footer class="ds-kaart__voet">
            <p class="ds-kaart__plaatje">${materiaal.naam}</p>
            <p class="ds-kaart__beschrijving">${materiaal.beschrijving}</p>
          </footer>`;
        grid.append(kaart);
        laatsteMount.push([$('[data-vak]', kaart), voorwerp]);
      }
    }

    // Pas na het invoegen monteren: de skins hebben hun definitieve breedte.
    const component = window.DecaVanille && window.DecaVanille[c.id];
    for (const [vak] of laatsteMount) {
      if (!vak) continue;
      if (!component) {
        vak.textContent = 'Component niet geladen.';
        continue;
      }
      try {
        component.maak(vak);
        // De kernel namespacet sinds de kernfix elke root, ook componenten
        // zonder gedrag; deze stap is dan een no-op (data-deca-genamespaced).
        // Hij blijft als vangnet voor een oudere gedrag.js staan en krijgt
        // bewust dezelfde root als maak() gebruikte, zodat er nooit een tweede
        // prefix op de id's komt.
        if (vak.dataset.decaGenamespaced !== 'ja') window.DecaGedrag?.namespaceer?.(vak);
      } catch (fout) {
        console.error('[deepseek-lab] ' + c.id, fout);
        vak.textContent = 'Deze variant kon niet worden geplaatst.';
      }
    }
  }

  function markeerPositie() {
    const i = componenten.findIndex((c) => c.id === huidig);
    vorige.disabled = i <= 0;
    volgende.disabled = i >= componenten.length - 1;
  }

  function filterLijst() {
    const q = (zoek.value || '').trim().toLowerCase();
    let zichtbaar = 0;
    for (const knop of $$('[data-kies]', lijst)) {
      const c = perId.get(knop.dataset.kies);
      const tekst = (c.naam + ' ' + c.id + ' ' + c.categorie).toLowerCase();
      const toon = !q || tekst.includes(q);
      knop.hidden = !toon;
      if (toon) zichtbaar++;
    }
    for (const kop of $$('.ds-lijst__kop', lijst)) {
      let broer = kop.nextElementSibling;
      let heeft = false;
      while (broer && broer.matches('[data-kies]')) {
        if (!broer.hidden) heeft = true;
        broer = broer.nextElementSibling;
      }
      kop.hidden = !heeft;
    }
    if (!zichtbaar && q) {
      // Niets gevonden: niets bijzonders, de lijst is gewoon leeg.
    }
  }

  lijst.addEventListener('click', (e) => {
    const knop = e.target.closest('[data-kies]');
    if (knop) kies(knop.dataset.kies);
  });

  zoek.addEventListener('input', filterLijst);

  tabNeu.addEventListener('click', () => kies(huidig, 'neu'));
  tabObj.addEventListener('click', () => kies(huidig, 'obj'));

  vorige.addEventListener('click', () => {
    const i = componenten.findIndex((c) => c.id === huidig);
    if (i > 0) kies(componenten[i - 1].id);
  });

  volgende.addEventListener('click', () => {
    const i = componenten.findIndex((c) => c.id === huidig);
    if (i >= 0 && i < componenten.length - 1) kies(componenten[i + 1].id);
  });

  window.addEventListener('hashchange', () => {
    leesHash();
    teken();
  });

  breedKnop?.addEventListener('click', () => {
    zetBreed(!grid.classList.contains('ds-varianten--breed'));
  });
  try {
    zetBreed(localStorage.getItem('deca-ds-breed') === 'ja', false);
  } catch {}

  leesHash();
  teken();

  // De gekozen component in beeld brengen in de zijbalk. Alleen de lijst zelf
  // scrollt; de pagina blijft staan.
  const actief = $(`[data-kies="${huidig}"]`, lijst);
  if (actief) {
    const lijstRuw = lijst.getBoundingClientRect();
    const ruw = actief.getBoundingClientRect();
    if (ruw.top < lijstRuw.top) lijst.scrollTop += ruw.top - lijstRuw.top - 4;
    else if (ruw.bottom > lijstRuw.bottom) lijst.scrollTop += ruw.bottom - lijstRuw.bottom + 4;
  }
})();
