/* DecaUI-poorten — pictogrammen en notatiehulpjes.
   Kopie van showcase/assets/js/ui.js; aan de bron niets gewijzigd. */
/* DecaUI showcase — gedeelde hulpjes: pictogrammen, getalnotatie, contrast, klembord. */
(() => {
  'use strict';

  /* Eén pictogrammenset, getekend als Lucide-lijnen (24×24, stroke). */
  const PADEN = {
    vink: '<path d="M20 6 9 17l-5-5"/>',
    kruis: '<path d="M18 6 6 18M6 6l12 12"/>',
    chevronBeneden: '<path d="m6 9 6 6 6-6"/>',
    chevronRechts: '<path d="m9 6 6 6-6 6"/>',
    chevronLinks: '<path d="m15 6-6 6 6 6"/>',
    pijlRechts: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    pijlLinks: '<path d="M19 12H5M11 18l-6-6 6-6"/>',
    zoeken: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M12 3v12M7 8l5-5 5 5"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M12 15V3M7 10l5 5 5-5"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    waarschuwing: '<path d="M10.3 3.9 2 18a2 2 0 0 0 1.7 3h16.6A2 2 0 0 0 22 18L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/>',
    fout: '<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/>',
    vinkCirkel: '<circle cx="12" cy="12" r="9"/><path d="m8.5 12.5 2.5 2.5 4.5-5"/>',
    cirkel: '<circle cx="12" cy="12" r="8"/>',
    klok: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    kalender: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 11h18"/>',
    document: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
    grafiek: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    slot: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    gebruiker: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    afbeelding: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>',
    vonk: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/>',
    ster: '<path d="m12 3 2.6 5.6 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L3.4 9.4l6-.8Z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    min: '<path d="M5 12h14"/>',
    grip: '<circle cx="9" cy="7" r="1"/><circle cx="15" cy="7" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="17" r="1"/><circle cx="15" cy="17" r="1"/>',
    vergroot: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5M11 8v6M8 11h6"/>',
    verklein: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5M8 11h6"/>',
    draai: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
    herstel: '<path d="M3 12a9 9 0 1 0 9-9 9 9 0 0 0-6.4 2.6L3 8"/><path d="M3 3v5h5"/>',
    kopieer: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    extern: '<path d="M15 3h6v6M10 14 21 3M19 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h6"/>',
    fles: '<path d="M9 3h6v4l2 3v9a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-9l2-3Z"/><path d="M7 13h10"/>',
    wolk: '<path d="M17 18a4 4 0 0 0 .6-8A6 6 0 0 0 6 9a3.5 3.5 0 0 0 .5 9Z"/>',
    wifiUit: '<path d="m2 2 20 20"/><path d="M8.5 16.5a5 5 0 0 1 7 0"/><path d="M5 12.9a10 10 0 0 1 3.2-2M19 12.9a10 10 0 0 0-1.6-1.2"/><path d="M12 20h.01"/>',
    sleutel: '<circle cx="7.5" cy="15.5" r="4.5"/><path d="m11 12 9-9 3 3-3 3-2-2-3 3 2 2"/>',
    herhaal: '<path d="M17 2l4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>',
    tandwiel: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2V21a2 2 0 1 1-4 0v-.1A1.7 1.7 0 0 0 7 19.4a1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 3 15H3a2 2 0 1 1 0-4h.1A1.7 1.7 0 0 0 4.6 7a1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 9 3V3a2 2 0 1 1 4 0v.1A1.7 1.7 0 0 0 17 4.6l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A1.7 1.7 0 0 0 21 9h.1a2 2 0 1 1 0 4H21a1.7 1.7 0 0 0-1.6 1Z"/>',
    lijst: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    vinger: '<path d="M12 3a8 8 0 0 0-8 8v3"/><path d="M12 7a4 4 0 0 0-4 4v5"/><path d="M12 11a1 1 0 0 0-1 1v6"/><path d="M16 11v3a9 9 0 0 1-1 4"/><path d="M20 11a8 8 0 0 0-3-6"/>',
    map: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',
  };

  function ico(naam, extra = '') {
    const p = PADEN[naam];
    if (!p) return '';
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${extra ? ' ' + extra : ''}>${p}</svg>`;
  }

  /* Getallen: Nederlands, met vaste spatie en non-breaking spatie. */
  const eur = new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR' });
  const num = new Intl.NumberFormat('nl-NL');

  const h = {
    ico,
    esc(s) {
      return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
    },
    euro(n) {
      return eur.format(n);
    },
    getal(n) {
      return num.format(n);
    },
    /* Relatieve luminantie en contrastratio volgens WCAG 2.x. */
    luminantie(hex) {
      const schoon = hex.replace('#', '');
      const vol = schoon.length === 3 ? schoon.split('').map((c) => c + c).join('') : schoon;
      const [r, g, b] = [0, 2, 4].map((i) => parseInt(vol.slice(i, i + 2), 16) / 255);
      const lin = (c) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
      return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
    },
    contrast(a, b) {
      const l1 = h.luminantie(a);
      const l2 = h.luminantie(b);
      return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
    },
    /* Kleur van het echte token, zodat gemeten wordt wat de browser toont. */
    token(naam) {
      const v = getComputedStyle(document.documentElement).getPropertyValue(naam).trim();
      if (v.startsWith('#')) return v;
      const probe = document.createElement('span');
      probe.style.color = `var(${naam})`;
      document.body.appendChild(probe);
      const rgb = getComputedStyle(probe).color;
      probe.remove();
      const m = rgb.match(/\d+/g);
      if (!m) return '#000000';
      return '#' + m.slice(0, 3).map((n) => Number(n).toString(16).padStart(2, '0')).join('');
    },
    async kopieer(tekst) {
      try {
        await navigator.clipboard.writeText(tekst);
        return true;
      } catch {
        try {
          const t = document.createElement('textarea');
          t.value = tekst;
          t.setAttribute('readonly', '');
          t.style.position = 'fixed';
          t.style.opacity = '0';
          document.body.appendChild(t);
          t.select();
          const ok = document.execCommand('copy');
          t.remove();
          return ok;
        } catch {
          return false;
        }
      }
    },
  };

  window.ICO = ico;
  window.DUI = h;
})();
