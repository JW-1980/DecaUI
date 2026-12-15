/* DecaUI showcase — sitegedrag: thema, beweging, tekstgrootte, menu, onthullen, kopiëren. */
(() => {
  'use strict';

  const root = document.documentElement;
  const bewaar = {
    lees(sleutel, standaard) {
      try {
        return localStorage.getItem(sleutel) ?? standaard;
      } catch {
        return standaard;
      }
    },
    schrijf(sleutel, waarde) {
      try {
        localStorage.setItem(sleutel, waarde);
      } catch {
        /* private mode: de keuze geldt alleen deze sessie */
      }
    },
  };

  /* ---------- Thema ---------- */
  const themaOrde = ['licht', 'donker', 'contrast'];
  const themaNaam = { licht: 'licht', donker: 'donker', contrast: 'hoog contrast' };

  function zetThema(thema, opslaan = true) {
    root.dataset.theme = thema;
    document.querySelectorAll('[data-thema-keuze]').forEach((b) => {
      const aan = b.dataset.themaKeuze === thema;
      b.setAttribute('aria-pressed', String(aan));
      if (aan) b.setAttribute('aria-current', 'true');
      else b.removeAttribute('aria-current');
    });
    document.querySelectorAll('[data-thema-naam]').forEach((s) => (s.textContent = themaNaam[thema] ?? thema));
    document.querySelectorAll('[data-thema-cyclus]').forEach((b) => {
      b.dataset.actief = thema;
      b.setAttribute('aria-label', `Thema: ${themaNaam[thema] ?? thema}. Klik voor het volgende thema.`);
      b.title = `Thema: ${themaNaam[thema] ?? thema}`;
    });
    if (opslaan) bewaar.schrijf('deca-thema', thema);
    document.dispatchEvent(new CustomEvent('deca:thema', { detail: thema }));
  }

  /* ---------- Beweging ---------- */
  function zetAnimaties(aan, opslaan = true) {
    root.classList.toggle('animaties-uit', !aan);
    document.querySelectorAll('[data-animatie-schakelaar]').forEach((b) => {
      b.setAttribute('aria-pressed', String(aan));
      const label = b.querySelector('[data-animatie-label]');
      if (label) label.textContent = aan ? 'Beweging aan' : 'Beweging uit';
    });
    document.querySelectorAll('[data-animatie-om]').forEach((b) => {
      b.setAttribute('aria-pressed', String(aan));
      b.textContent = aan ? b.dataset.tekstUit ?? 'Beweging uitzetten' : b.dataset.tekstAan ?? 'Beweging aanzetten';
    });
    if (opslaan) bewaar.schrijf('deca-animatie', aan ? 'aan' : 'uit');
    document.dispatchEvent(new CustomEvent('deca:animaties', { detail: aan }));
  }

  /* ---------- Tekstgrootte ---------- */
  const tekstOrde = ['normaal', 'groot', 'groter'];
  function zetTekst(stand, opslaan = true) {
    if (stand === 'normaal') root.removeAttribute('data-tekst');
    else root.dataset.tekst = stand;
    document.querySelectorAll('[data-tekst-schakelaar]').forEach((b) => {
      b.setAttribute('aria-label', `Tekstgrootte: ${stand}. Klik voor de volgende stand.`);
      const label = b.querySelector('[data-tekst-label]');
      if (label) label.textContent = stand === 'normaal' ? 'Tekst 100%' : stand === 'groot' ? 'Tekst 112%' : 'Tekst 125%';
    });
    if (opslaan) bewaar.schrijf('deca-tekst', stand);
  }

  /* ---------- Opstarten ---------- */
  const startThema = bewaar.lees('deca-thema', root.dataset.theme || 'licht');
  const startAnimatie = bewaar.lees('deca-animatie', 'aan') !== 'uit';
  const startTekst = bewaar.lees('deca-tekst', 'normaal');

  zetThema(themaOrde.includes(startThema) ? startThema : 'licht', false);
  zetAnimaties(startAnimatie, false);
  zetTekst(tekstOrde.includes(startTekst) ? startTekst : 'normaal', false);

  document.addEventListener('click', (ev) => {
    const doel = ev.target.closest('[data-thema-keuze], [data-thema-cyclus], [data-animatie-schakelaar], [data-animatie-om], [data-tekst-schakelaar], [data-menu], [data-kopieer]');
    if (!doel) return;

    if (doel.hasAttribute('data-thema-cyclus')) {
      const nu = themaOrde.indexOf(root.dataset.theme || 'licht');
      if (nu === -1) zetThema('licht');
      else zetThema(themaOrde[(nu + 1) % themaOrde.length]);
      return;
    }

    if (doel.hasAttribute('data-thema-keuze')) {
      zetThema(doel.dataset.themaKeuze);
      return;
    }

    if (doel.hasAttribute('data-animatie-schakelaar') || doel.hasAttribute('data-animatie-om')) {
      zetAnimaties(doel.getAttribute('aria-pressed') !== 'true');
      return;
    }

    if (doel.hasAttribute('data-tekst-schakelaar')) {
      const nu = tekstOrde.indexOf(root.dataset.tekst || 'normaal');
      zetTekst(tekstOrde[(nu + 1) % tekstOrde.length]);
      return;
    }

    if (doel.hasAttribute('data-menu')) {
      const nav = document.getElementById('mobielnav');
      const open = doel.getAttribute('aria-expanded') === 'true';
      doel.setAttribute('aria-expanded', String(!open));
      if (nav) nav.dataset.open = open ? 'nee' : 'ja';
      return;
    }

    if (doel.hasAttribute('data-kopieer')) {
      const waarde = doel.dataset.kopieer;
      window.DUI.kopieer(waarde).then((ok) => {
        const oud = doel.textContent;
        doel.textContent = ok ? 'Gekopieerd' : 'Mislukt';
        setTimeout(() => (doel.textContent = oud), 1400);
      });
    }
  });

  /* Menu sluit na een klik op een link. */
  document.querySelectorAll('#mobielnav a').forEach((a) =>
    a.addEventListener('click', () => {
      const nav = document.getElementById('mobielnav');
      const knop = document.querySelector('[data-menu]');
      if (nav) nav.dataset.open = 'nee';
      if (knop) knop.setAttribute('aria-expanded', 'false');
    })
  );

  /* ---------- Onthullen (regel 5: alleen bij het eerste tonen, samen < 600 ms) ---------- */
  const reduceert = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const kandidaten = [...document.querySelectorAll('[data-onthul]')];
  if (!reduceert && kandidaten.length && 'IntersectionObserver' in window) {
    let index = 0;
    const kijker = new IntersectionObserver(
      (rijen) => {
        rijen.forEach((rij) => {
          if (!rij.isIntersecting) return;
          const el = rij.target;
          el.style.setProperty('--onthul-vertraging', `${Math.min(index++ * 40, 240)}ms`);
          el.classList.add('is-in');
          kijker.unobserve(el);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
    );
    kandidaten.forEach((k) => kijker.observe(k));
  } else {
    kandidaten.forEach((k) => k.classList.add('is-in'));
  }

  /* ---------- Actieve plek in de navigatie ---------- */
  const pad = location.pathname.replace(/\/index\.html$/, '/').split('/').pop() || 'index.html';
  document.querySelectorAll('.d-nav a, .d-mobielnav a').forEach((a) => {
    const doel = a.getAttribute('href');
    if (doel === pad || (pad === '' && doel === 'index.html')) a.setAttribute('aria-current', 'page');
  });

  /* ---------- Toetsenbord: "/" naar zoeken ---------- */
  document.addEventListener('keydown', (ev) => {
    const zoek = document.querySelector('[data-zoek]');
    if (!zoek) return;
    if (ev.key === '/' && document.activeElement !== zoek && !/input|textarea|select/i.test(document.activeElement.tagName)) {
      ev.preventDefault();
      zoek.focus();
    }
  });

  window.DECA_SITE = { zetThema, zetAnimaties, zetTekst };
})();
