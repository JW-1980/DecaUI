/* ==========================================================================
   DecaUI-poorten — gedragskern
   Gegenereerd uit de init-functies van showcase/assets/js/demos-*.js.
   Niet met de hand bewerken: pas tools/bouw-gedrag.mjs aan en genereer opnieuw.
   LET OP: deze kopie is in de review van 2026-12 handmatig herzien (prefix-
   normalisatie, naamgeving voor componenten zonder gedrag, luisteraaropruiming,
   foutdetail). Neem die wijzigingen over in tools/bouw-gedrag.mjs voordat u
   opnieuw genereert; zie ports/review/kern.md.

   Elke poort roept initialiseer('<id>', root) aan na het plaatsen van de markup.
   De kern doet drie dingen:
   1. id's, for/aria-verwijzingen en formuliernamen een prefix per instantie
      geven, zodat twee exemplaren elkaar niet bijten;
   2. de oorspronkelijke initialisatie uitvoeren;
   3. bijhouden dat de root al geïnitialiseerd is.
   ========================================================================== */
(function (global) {
  'use strict';

  let teller = 0;

  /** Stabiele prefix voor één componentroot. */
  function decaNs(root) {
    let prefix = root.dataset.decaPrefix;
    if (!prefix) {
      prefix = 'dc' + (++teller) + '-';
      root.dataset.decaPrefix = prefix;
    }
    return prefix;
  }

  const REF_ATTRS = [
    'for', 'aria-labelledby', 'aria-describedby', 'aria-controls', 'aria-owns',
    'aria-details', 'aria-errormessage', 'aria-activedescendant', 'headers',
    'form', 'list', 'popovertarget', 'commandfor',
  ];

  /**
   * Maakt alle verwijzingen binnen deze root uniek voor dit exemplaar.
   * Idempotent: een prefix die er al op staat, wordt eerst weggehaald. Zo
   * geeft opnieuw() op dezelfde markup nooit dc2-dc1-… en vindt het gedrag
   * zijn velden na een herstart terug.
   */
  function namespaceer(root) {
    if (!root || root.nodeType !== 1) return '';
    const prefix = decaNs(root);
    if (root.dataset.decaGenamespaced === 'ja') return prefix;

    /* Eerste fase: een eerdere prefix strippen (id, for/aria, name, href).
       Daarna is de markup weer precies zoals hij uit de spec kwam. */
    const zonderPrefix = (waarde) =>
      waarde
        .split(/\s+/)
        .map((deel) => (deel.startsWith(prefix) ? deel.slice(prefix.length) : deel))
        .join(' ');
    root.querySelectorAll('[id]').forEach((el) => {
      if (el.id.startsWith(prefix)) el.id = el.id.slice(prefix.length);
    });
    root.querySelectorAll('*').forEach((el) => {
      for (const attr of REF_ATTRS) {
        const waarde = el.getAttribute(attr);
        if (!waarde) continue;
        const nieuw = zonderPrefix(waarde);
        if (nieuw !== waarde) el.setAttribute(attr, nieuw);
      }
      const naam = el.getAttribute('name');
      if (naam && naam.startsWith(prefix)) el.setAttribute('name', naam.slice(prefix.length));
      for (const attr of ['href', 'xlink:href']) {
        const waarde = el.getAttribute(attr);
        if (waarde && waarde.startsWith('#') && waarde.slice(1).startsWith(prefix)) {
          el.setAttribute(attr, '#' + waarde.slice(1).slice(prefix.length));
        }
      }
    });

    /* Tweede fase: de prefix op alle ids zetten en de verwijzingen volgen. */
    const ids = new Set();
    root.querySelectorAll('[id]').forEach((el) => {
      if (el.id) ids.add(el.id);
    });
    root.querySelectorAll('[id]').forEach((el) => {
      el.id = prefix + el.id;
    });

    root.querySelectorAll('*').forEach((el) => {
      for (const attr of REF_ATTRS) {
        const waarde = el.getAttribute(attr);
        if (!waarde) continue;
        const nieuw = waarde
          .split(/\s+/)
          .map((deel) => (ids.has(deel) ? prefix + deel : deel))
          .join(' ');
        if (nieuw !== waarde) el.setAttribute(attr, nieuw);
      }
      const naam = el.getAttribute('name');
      if (naam) el.setAttribute('name', prefix + naam);
      for (const attr of ['href', 'xlink:href']) {
        const waarde = el.getAttribute(attr);
        if (waarde && waarde.startsWith('#')) {
          const id = waarde.slice(1);
          if (ids.has(id)) el.setAttribute(attr, '#' + prefix + id);
        }
      }
    });

    root.dataset.decaGenamespaced = 'ja';
    return prefix;
  }

  /* ---------- Luisteraars van één initialisatie ----------
     Het gedrag bindt listeners rechtstreeks aan knopen in de root. Een tweede
     initialisatie op dezelfde markup (opruimen + initialiseer, of een
     framework dat opnieuw mount) zou ze anders dubbel laten vuren. Tijdens de
     synchrone initialisatie worden ze daarom vastgelegd en bij opruimen of
     opnieuw initialiseren weer verwijderd. */
  const luisteraars = new WeakMap();
  let opname = null;
  const origineelToevoegen =
    typeof EventTarget === 'function' ? EventTarget.prototype.addEventListener : null;
  const origineelVerwijderen =
    typeof EventTarget === 'function' ? EventTarget.prototype.removeEventListener : null;
  if (origineelToevoegen) {
    try {
      EventTarget.prototype.addEventListener = function (type, fn, opties) {
        if (opname) opname.push({ doel: this, type, fn, opties });
        return origineelToevoegen.call(this, type, fn, opties);
      };
    } catch {
      /* een bevroren prototype mag de kern niet tegenhouden; dan geen opruiming */
    }
  }

  function ruimLuisteraarsOp(root) {
    const lijst = luisteraars.get(root);
    if (!lijst) return;
    luisteraars.delete(root);
    if (!origineelVerwijderen) return;
    for (const { doel, type, fn, opties } of lijst) {
      try {
        origineelVerwijderen.call(doel, type, fn, opties);
      } catch {
        /* een losgekoppelde knoop mag een herstart niet tegenhouden */
      }
    }
  }

  function bewaarLuisteraars(root, lijst) {
    if (!lijst.length) return;
    luisteraars.set(root, (luisteraars.get(root) || []).concat(lijst));
  }

  const gedrag = {
    "actiedialoog"(root) {
      const i = globalThis.ICO;
      const e = globalThis.DUI && globalThis.DUI.esc;
      const euro = globalThis.DUI && globalThis.DUI.euro;
      const contrast = globalThis.DUI && globalThis.DUI.contrast;
      const token = globalThis.DUI && globalThis.DUI.token;
      const dlg = root.querySelector('[data-dlg]');
            if (!dlg) return;
            root.querySelector('[data-open]')?.addEventListener('click', () => dlg.showModal());
            dlg.querySelectorAll('[data-sluit]').forEach((b) => b.addEventListener('click', () => dlg.close()));
    },

    "aftelling"(root) {
      const i = globalThis.ICO;
      const e = globalThis.DUI && globalThis.DUI.esc;
      const euro = globalThis.DUI && globalThis.DUI.euro;
      const contrast = globalThis.DUI && globalThis.DUI.contrast;
      const token = globalThis.DUI && globalThis.DUI.token;
      const vak = root.querySelector('[data-aftelling]');
            const start = root.querySelector('[data-start]');
            if (!vak || !start) return;
            let rest = 15;
            let timer = null;
            const teken = () => {
              const m = String(Math.floor(rest / 60)).padStart(2, '0');
              const s = String(rest % 60).padStart(2, '0');
              vak.querySelector('[data-deel="u"]').textContent = '00';
              vak.querySelector('[data-deel="m"]').textContent = m;
              vak.querySelector('[data-deel="s"]').textContent = s;
            };
            start.addEventListener('click', () => {
              if (timer) clearInterval(timer);
              rest = 15;
              teken();
              timer = setInterval(() => {
                rest--;
                teken();
                if (rest <= 0) {
                  clearInterval(timer);
                  timer = null;
                }
              }, 1000);
            });
    },

    "ai-knoppen"(root) {
      const i = globalThis.ICO;
      const e = globalThis.DUI && globalThis.DUI.esc;
      const euro = globalThis.DUI && globalThis.DUI.euro;
      const contrast = globalThis.DUI && globalThis.DUI.contrast;
      const token = globalThis.DUI && globalThis.DUI.token;
      const uit = root.querySelector('[data-uit]');
            root.querySelector('[data-tover]')?.addEventListener('click', () => {
              uit.innerHTML = `<strong style="color:var(--tertiary)">Voorstel:</strong> boek deze mutatie op 4700 · Inkopen kantoor, niet op 4400.`;
            });
            root.querySelector('[data-ai]')?.addEventListener('click', () => {
              uit.textContent = 'Vraag: “Wat is de tegenrekening bij deze leverancier?”';
            });
    },

    "bedragveld"(root) {
      const i = globalThis.ICO;
      const e = globalThis.DUI && globalThis.DUI.esc;
      const euro = globalThis.DUI && globalThis.DUI.euro;
      const contrast = globalThis.DUI && globalThis.DUI.contrast;
      const token = globalThis.DUI && globalThis.DUI.token;
      const veld = root.querySelector('#' + decaNs(root) + 'bv-bedrag');
            const uitleg = root.querySelector('[data-uitleg]');
            if (!veld) return;
            veld.addEventListener('blur', () => {
              const ruw = veld.value.replace(/[^0-9,.-]/g, '');
              const waarde = Number(ruw.replace(/\./g, '').replace(',', '.'));
              if (Number.isFinite(waarde) && waarde > 0) {
                veld.value = new Intl.NumberFormat('nl-NL', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(waarde);
                uitleg.textContent = `Gelezen als ${euro(waarde)}.`;
              }
            });
    },

    "bestandskiezer"(root) {
      const i = globalThis.ICO;
      const e = globalThis.DUI && globalThis.DUI.esc;
      const euro = globalThis.DUI && globalThis.DUI.euro;
      const contrast = globalThis.DUI && globalThis.DUI.contrast;
      const token = globalThis.DUI && globalThis.DUI.token;
      const z = root.querySelector('.bestandskiezer');
            const input = z?.querySelector('input[type="file"]');
            const uit = z?.querySelector('[data-bestand]');
            if (!z) return;
            input?.addEventListener('change', () => {
              uit.textContent = input.files?.[0] ? `Gekozen: ${input.files[0].name}` : '';
            });
            ['dragenter', 'dragover'].forEach((ev) => z.addEventListener(ev, (e2) => { e2.preventDefault(); z.classList.add('is-over'); }));
            ['dragleave', 'drop'].forEach((ev) => z.addEventListener(ev, (e2) => { e2.preventDefault(); z.classList.remove('is-over'); }));
            z.addEventListener('drop', (e2) => {
              const f = e2.dataTransfer?.files?.[0];
              if (f) uit.textContent = `Klaar om te uploaden: ${f.name}`;
            });
    },

    "bewaarstatus"(root) {
      const i = globalThis.ICO;
      const e = globalThis.DUI && globalThis.DUI.esc;
      const euro = globalThis.DUI && globalThis.DUI.euro;
      const contrast = globalThis.DUI && globalThis.DUI.contrast;
      const token = globalThis.DUI && globalThis.DUI.token;
      const knop = root.querySelector('[data-bewaar]');
            const uit = root.querySelector('[data-bewaard]');
            if (!knop) return;
            knop.addEventListener('click', () => {
              uit.textContent = 'Bewaren…';
              knop.disabled = true;
              setTimeout(() => {
                uit.textContent = `Bewaard om ${new Date().toLocaleTimeString('nl-NL', { hour: '2-digit', minute: '2-digit' })}`;
                knop.disabled = false;
              }, 900);
            });
    },

    "bronfilter"(root) {
      const i = globalThis.ICO;
      const e = globalThis.DUI && globalThis.DUI.esc;
      const euro = globalThis.DUI && globalThis.DUI.euro;
      const contrast = globalThis.DUI && globalThis.DUI.contrast;
      const token = globalThis.DUI && globalThis.DUI.token;
      const chips = [...root.querySelectorAll('[data-bron] button')];
            const uit = root.querySelector('[data-uit]');
            chips.forEach((c) =>
              c.addEventListener('click', () => {
                chips.forEach((x) => x.setAttribute('aria-pressed', 'false'));
                c.setAttribute('aria-pressed', 'true');
                uit.textContent = c.textContent === 'Alles' ? 'Alle herkomsten' : `Alleen: ${c.textContent.toLowerCase()}`;
              })
            );
    },

    "codeveld"(root) {
      const i = globalThis.ICO;
      const e = globalThis.DUI && globalThis.DUI.esc;
      const euro = globalThis.DUI && globalThis.DUI.euro;
      const contrast = globalThis.DUI && globalThis.DUI.contrast;
      const token = globalThis.DUI && globalThis.DUI.token;
      const v = root.querySelector('#' + decaNs(root) + 'cv-code');
            if (!v) return;
            v.addEventListener('input', () => {
              v.value = v.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
            });
    },

    "datumveld"(root) {
      const i = globalThis.ICO;
      const e = globalThis.DUI && globalThis.DUI.esc;
      const euro = globalThis.DUI && globalThis.DUI.euro;
      const contrast = globalThis.DUI && globalThis.DUI.contrast;
      const token = globalThis.DUI && globalThis.DUI.token;
      const v = root.querySelector('#' + decaNs(root) + 'dv-datum');
            const hulp = root.querySelector('#' + decaNs(root) + 'dv-hulp');
            if (!v) return;
            v.addEventListener('blur', () => {
              const m = v.value.match(/^(\d{1,2})-(\d{1,2})-(\d{4})$/);
              const bestaanbaar = m && (() => {
                const [d, maand, j] = [Number(m[1]), Number(m[2]), Number(m[3])];
                const dt = new Date(j, maand - 1, d);
                return dt.getDate() === d && dt.getMonth() === maand - 1;
              })();
              if (!bestaanbaar) {
                v.setAttribute('aria-invalid', 'true');
                hulp.textContent = 'Deze datum bestaat niet. Gebruik dd-mm-jjjj.';
                hulp.style.color = 'var(--kritiek-tekst)';
              } else {
                v.removeAttribute('aria-invalid');
                hulp.textContent = `Gelezen als ${new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1])).toLocaleDateString('nl-NL', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}.`;
                hulp.style.color = '';
              }
            });
    },

    "dialoog"(root) {
      const i = globalThis.ICO;
      const e = globalThis.DUI && globalThis.DUI.esc;
      const euro = globalThis.DUI && globalThis.DUI.euro;
      const contrast = globalThis.DUI && globalThis.DUI.contrast;
      const token = globalThis.DUI && globalThis.DUI.token;
      const dlg = root.querySelector('[data-dlg]');
            if (!dlg) return;
            root.querySelector('[data-open]')?.addEventListener('click', () => dlg.showModal());
            dlg.querySelectorAll('[data-sluit]').forEach((b) => b.addEventListener('click', () => dlg.close()));
            dlg.addEventListener('click', (ev) => {
              if (ev.target === dlg) dlg.close();
            });
    },

    "documentviewer"(root) {
      const i = globalThis.ICO;
      const e = globalThis.DUI && globalThis.DUI.esc;
      const euro = globalThis.DUI && globalThis.DUI.euro;
      const contrast = globalThis.DUI && globalThis.DUI.contrast;
      const token = globalThis.DUI && globalThis.DUI.token;
      const vel = root.querySelector('[data-vel]');
            if (!vel) return;
            let zoom = 1;
            let rotatie = 0;
            const teken = () => (vel.style.transform = `scale(${zoom}) rotate(${rotatie}deg)`);
            root.querySelector('[data-in]')?.addEventListener('click', () => { zoom = Math.min(1.9, zoom + 0.2); teken(); });
            root.querySelector('[data-uit]')?.addEventListener('click', () => { zoom = Math.max(0.7, zoom - 0.2); teken(); });
            root.querySelector('[data-draai]')?.addEventListener('click', () => { rotatie = (rotatie + 90) % 360; teken(); });
    },

    "getalveld"(root) {
      const i = globalThis.ICO;
      const e = globalThis.DUI && globalThis.DUI.esc;
      const euro = globalThis.DUI && globalThis.DUI.euro;
      const contrast = globalThis.DUI && globalThis.DUI.contrast;
      const token = globalThis.DUI && globalThis.DUI.token;
      const v = root.querySelector('#' + decaNs(root) + 'gv-aantal');
            if (!v) return;
            const stap = (d) => {
              const n = Math.max(1, (parseInt(v.value, 10) || 0) + d);
              v.value = String(n);
            };
            root.querySelector('[data-min]')?.addEventListener('click', () => stap(-1));
            root.querySelector('[data-plus]')?.addEventListener('click', () => stap(1));
    },

    "handelingregel"(root) {
      const i = globalThis.ICO;
      const e = globalThis.DUI && globalThis.DUI.esc;
      const euro = globalThis.DUI && globalThis.DUI.euro;
      const contrast = globalThis.DUI && globalThis.DUI.contrast;
      const token = globalThis.DUI && globalThis.DUI.token;
      root.querySelector('[data-ongedaan]')?.addEventListener('click', () => {
              const uit = root.querySelector('[data-uit]');
              uit.textContent = 'Teruggezet. De mutatie staat weer in de lijst.';
              uit.style.color = 'var(--succes-tekst)';
            });
    },

    "hulpknop"(root) {
      const i = globalThis.ICO;
      const e = globalThis.DUI && globalThis.DUI.esc;
      const euro = globalThis.DUI && globalThis.DUI.euro;
      const contrast = globalThis.DUI && globalThis.DUI.contrast;
      const token = globalThis.DUI && globalThis.DUI.token;
      const knop = root.querySelector('[data-hulp]');
            const paneel = root.querySelector('[data-paneel]');
            if (!knop || !paneel) return;
            knop.addEventListener('click', () => {
              const open = knop.getAttribute('aria-expanded') === 'true';
              knop.setAttribute('aria-expanded', String(!open));
              paneel.hidden = open;
            });
    },

    "kalender"(root) {
      const i = globalThis.ICO;
      const e = globalThis.DUI && globalThis.DUI.esc;
      const euro = globalThis.DUI && globalThis.DUI.euro;
      const contrast = globalThis.DUI && globalThis.DUI.contrast;
      const token = globalThis.DUI && globalThis.DUI.token;
      const vak = root.querySelector('[data-kalender]');
            if (!vak) return;
            let jaar = 2026;
            let maand = 2; // maart
            let gekozen = 14;
            const namen = ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'];
      
            const teken = () => {
              const eerste = new Date(jaar, maand, 1);
              const start = (eerste.getDay() + 6) % 7;
              const dagen = new Date(jaar, maand + 1, 0).getDate();
              const vorige = new Date(jaar, maand, 0).getDate();
              let cellen = '';
              for (let k = start - 1; k >= 0; k--) cellen += `<button class="kalender__dag kalender__dag--buiten" tabindex="-1">${vorige - k}</button>`;
              for (let d = 1; d <= dagen; d++) {
                const vandaag = jaar === 2026 && maand === 2 && d === 14;
                cellen += `<button class="kalender__dag${vandaag ? ' kalender__dag--vandaag' : ''}" data-dag="${d}" aria-pressed="${d === gekozen}">${d}</button>`;
              }
              const rest = (7 - ((start + dagen) % 7)) % 7;
              for (let d = 1; d <= rest; d++) cellen += `<button class="kalender__dag kalender__dag--buiten" tabindex="-1">${d}</button>`;
              vak.innerHTML = `
                <div class="kalender__kop">
                  <div class="kalender__titel">${namen[maand]} ${jaar}</div>
                  <div class="kalender__nav">
                    <button data-vorige aria-label="Vorige maand">${i('chevronLinks')}</button>
                    <button data-volgende aria-label="Volgende maand">${i('chevronRechts')}</button>
                  </div>
                </div>
                <div class="kalender__dagen" aria-hidden="true"><span>ma</span><span>di</span><span>wo</span><span>do</span><span>vr</span><span>za</span><span>zo</span></div>
                <div class="kalender__raster">${cellen}</div>`;
              vak.querySelectorAll('[data-dag]').forEach((b) => {
                b.addEventListener('click', () => {
                  gekozen = Number(b.dataset.dag);
                  teken();
                });
              });
              vak.querySelector('[data-vorige]').addEventListener('click', () => {
                maand--;
                if (maand < 0) { maand = 11; jaar--; }
                teken();
              });
              vak.querySelector('[data-volgende]').addEventListener('click', () => {
                maand++;
                if (maand > 11) { maand = 0; jaar++; }
                teken();
              });
            };
            teken();
    },

    "kleurkiezer"(root) {
      const i = globalThis.ICO;
      const e = globalThis.DUI && globalThis.DUI.esc;
      const euro = globalThis.DUI && globalThis.DUI.euro;
      const contrast = globalThis.DUI && globalThis.DUI.contrast;
      const token = globalThis.DUI && globalThis.DUI.token;
      const meet = (veld) => {
              const n = veld.dataset.kleur;
              const uit = root.querySelector(`[data-contrast="${n}"]`);
              const achtergrond = token('--surface-lowest');
              const ratio = contrast(veld.value, achtergrond);
              uit.textContent = `${ratio.toFixed(1)}:1`;
              uit.className = `kleurkiezer__contrast ${ratio >= 3 ? 'kleurkiezer__contrast--goed' : 'kleurkiezer__contrast--matig'}`;
              uit.title = ratio >= 3 ? 'Haalt 3:1 voor grafische elementen' : 'Haalt 3:1 niet; kies een donkerder kleur';
              root.querySelectorAll('.grafiek__legenda i')[Number(n) - 1].style.background = veld.value;
            };
            root.querySelectorAll('[data-kleur]').forEach((v) => {
              meet(v);
              v.addEventListener('input', () => meet(v));
            });
    },

    "kleurveld"(root) {
      const i = globalThis.ICO;
      const e = globalThis.DUI && globalThis.DUI.esc;
      const euro = globalThis.DUI && globalThis.DUI.euro;
      const contrast = globalThis.DUI && globalThis.DUI.contrast;
      const token = globalThis.DUI && globalThis.DUI.token;
      const input = root.querySelector('input[type="color"]');
            const waarde = root.querySelector('[data-waarde]');
            const vak = root.querySelector('.kleurveld__vak');
            if (!input) return;
            const zet = (kleur) => {
              input.value = kleur;
              waarde.textContent = kleur.toUpperCase();
              vak.style.background = kleur;
              root.querySelectorAll('.kleurstaal button').forEach((b) => b.setAttribute('aria-pressed', String(b.style.background === hexNaarRgb(kleur))));
            };
            const hexNaarRgb = (hex) => {
              const n = parseInt(hex.slice(1), 16);
              return `rgb(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255})`;
            };
            input.addEventListener('input', () => zet(input.value));
            root.querySelectorAll('.kleurstaal button').forEach((b) => {
              b.addEventListener('click', () => zet(b.style.background.startsWith('#') ? b.style.background : rgbNaarHex(b.style.background)));
            });
            function rgbNaarHex(rgb) {
              const m = rgb.match(/\d+/g);
              return m ? '#' + m.slice(0, 3).map((x) => Number(x).toString(16).padStart(2, '0')).join('') : '#2b3bc4';
            }
    },

    "knop"(root) {
      const i = globalThis.ICO;
      const e = globalThis.DUI && globalThis.DUI.esc;
      const euro = globalThis.DUI && globalThis.DUI.euro;
      const contrast = globalThis.DUI && globalThis.DUI.contrast;
      const token = globalThis.DUI && globalThis.DUI.token;
      const b = root.querySelector('[data-boek]');
            if (!b) return;
            b.addEventListener('click', () => {
              if (b.dataset.bezig) return;
              b.dataset.bezig = 'ja';
              b.disabled = true;
              b.innerHTML = `<span class="knop__spinner"></span>Boeken`;
              setTimeout(() => {
                b.innerHTML = `${i('vink')}Geboekt`;
                b.classList.remove('knop--primair');
                b.classList.add('knop--secundair');
                setTimeout(() => {
                  b.innerHTML = 'Boeken';
                  b.classList.add('knop--primair');
                  b.classList.remove('knop--secundair');
                  b.disabled = false;
                  delete b.dataset.bezig;
                }, 1600);
              }, 1100);
            });
    },

    "knoppengroep"(root) {
      const i = globalThis.ICO;
      const e = globalThis.DUI && globalThis.DUI.esc;
      const euro = globalThis.DUI && globalThis.DUI.euro;
      const contrast = globalThis.DUI && globalThis.DUI.contrast;
      const token = globalThis.DUI && globalThis.DUI.token;
      const knoppen = [...root.querySelectorAll('.knoppengroep button')];
            const uit = root.querySelector('[data-uit]');
            knoppen.forEach((k) =>
              k.addEventListener('click', () => {
                knoppen.forEach((x) => x.setAttribute('aria-pressed', 'false'));
                k.setAttribute('aria-pressed', 'true');
                uit.textContent = `Weergave: ${k.textContent.toLowerCase()}`;
              })
            );
    },

    "maskerveld"(root) {
      const i = globalThis.ICO;
      const e = globalThis.DUI && globalThis.DUI.esc;
      const euro = globalThis.DUI && globalThis.DUI.euro;
      const contrast = globalThis.DUI && globalThis.DUI.contrast;
      const token = globalThis.DUI && globalThis.DUI.token;
      const vakken = [...root.querySelectorAll('.maskerveld__vak')];
            const melding = root.querySelector('[data-melding]');
            vakken.forEach((v, n) => {
              v.addEventListener('input', () => {
                v.value = v.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
                if (v.value && n < vakken.length - 1) vakken[n + 1].focus();
                const klaar = vakken.every((x) => x.value);
                melding.textContent = klaar ? 'Code compleet: ' + vakken.map((x) => x.value).join('') : 'Vier tekens van de controlecode.';
                melding.style.color = klaar ? 'var(--succes-tekst)' : '';
              });
              v.addEventListener('keydown', (ev) => {
                if (ev.key === 'Backspace' && !v.value && n > 0) vakken[n - 1].focus();
              });
            });
            vakken[0].focus();
    },

    "meer-uitleg"(root) {
      const i = globalThis.ICO;
      const e = globalThis.DUI && globalThis.DUI.esc;
      const euro = globalThis.DUI && globalThis.DUI.euro;
      const contrast = globalThis.DUI && globalThis.DUI.contrast;
      const token = globalThis.DUI && globalThis.DUI.token;
      const b = root.querySelector('.meer-uitleg__knop');
            const v = root.querySelector('#' + decaNs(root) + 'mu-inhoud');
            if (!b || !v) return;
            b.addEventListener('click', () => {
              const open = b.getAttribute('aria-expanded') === 'true';
              b.setAttribute('aria-expanded', String(!open));
              v.hidden = open;
            });
    },

    "melding"(root) {
      const i = globalThis.ICO;
      const e = globalThis.DUI && globalThis.DUI.esc;
      const euro = globalThis.DUI && globalThis.DUI.euro;
      const contrast = globalThis.DUI && globalThis.DUI.contrast;
      const token = globalThis.DUI && globalThis.DUI.token;
      root.querySelectorAll('[data-sluit]').forEach((b) => {
              b.addEventListener('click', () => b.closest('.melding')?.remove());
            });
    },

    "paginering"(root) {
      const i = globalThis.ICO;
      const e = globalThis.DUI && globalThis.DUI.esc;
      const euro = globalThis.DUI && globalThis.DUI.euro;
      const contrast = globalThis.DUI && globalThis.DUI.contrast;
      const token = globalThis.DUI && globalThis.DUI.token;
      const pager = root.querySelector('[data-pager]');
            const kop = root.querySelector('[data-paginakop]');
            if (!pager) return;
            const knoppen = [...pager.querySelectorAll('[data-pagina]')];
            let huidig = 1;
            const zet = (n) => {
              huidig = Math.min(5, Math.max(1, n));
              knoppen.forEach((b) => b.setAttribute('aria-current', Number(b.dataset.pagina) === huidig ? 'page' : 'false'));
              if (kop) kop.textContent = `Pagina ${huidig} van 5 · 24 rijen`;
            };
            knoppen.forEach((b) => b.addEventListener('click', () => zet(Number(b.dataset.pagina))));
            pager.querySelectorAll('[data-stap]').forEach((b) =>
              b.addEventListener('click', () => zet(huidig + Number(b.dataset.stap)))
            );
    },

    "periodekiezer"(root) {
      const i = globalThis.ICO;
      const e = globalThis.DUI && globalThis.DUI.esc;
      const euro = globalThis.DUI && globalThis.DUI.euro;
      const contrast = globalThis.DUI && globalThis.DUI.contrast;
      const token = globalThis.DUI && globalThis.DUI.token;
      root.querySelectorAll('.periodekiezer button').forEach((b) => {
              b.addEventListener('click', () => {
                root.querySelectorAll('.periodekiezer button').forEach((x) => x.setAttribute('aria-pressed', 'false'));
                b.setAttribute('aria-pressed', 'true');
              });
            });
    },

    "qr-code"(root) {
      const i = globalThis.ICO;
      const e = globalThis.DUI && globalThis.DUI.esc;
      const euro = globalThis.DUI && globalThis.DUI.euro;
      const contrast = globalThis.DUI && globalThis.DUI.contrast;
      const token = globalThis.DUI && globalThis.DUI.token;
      const vak = root.querySelector('[data-qr]');
            if (!vak) return;
            const grootte = 21;
            const zaad = 'DecaUI-2026';
            let hash = 2166136261;
            for (let c = 0; c < zaad.length; c++) {
              hash ^= zaad.charCodeAt(c);
              hash = Math.imul(hash, 16777619);
            }
            const rand = () => {
              hash ^= hash << 13;
              hash ^= hash >>> 17;
              hash ^= hash << 5;
              return (hash >>> 0) / 4294967296;
            };
            let cellen = '';
            const vind = (r, k, offR, offK) => {
              if (r < 7 && k < 7) {
                const rand2 = r === 0 || r === 6 || k === 0 || k === 6;
                const kern = r >= 2 && r <= 4 && k >= 2 && k <= 4;
                return rand2 || kern;
              }
              return null;
            };
            for (let r = 0; r < grootte; r++) {
              for (let k = 0; k < grootte; k++) {
                let aan = rand() > 0.52;
                const a = vind(r, k);
                if (a !== null) aan = a;
                const b = vind(grootte - 1 - r, grootte - 1 - k);
                if (b !== null) aan = b;
                cellen += `<i data-aan="${aan ? 'ja' : 'nee'}"></i>`;
              }
            }
            vak.innerHTML = `<div class="qr" role="img" aria-label="QR-code met een herstelsleutel">${cellen}</div>`;
    },

    "reactiedraad"(root) {
      const i = globalThis.ICO;
      const e = globalThis.DUI && globalThis.DUI.esc;
      const euro = globalThis.DUI && globalThis.DUI.euro;
      const contrast = globalThis.DUI && globalThis.DUI.contrast;
      const token = globalThis.DUI && globalThis.DUI.token;
      const invoer = root.querySelector('[data-invoer]');
            const knop = root.querySelector('[data-stuur]');
            const draad = root.querySelector('.reactiedraad');
            if (!invoer || !draad) return;
            const stuur = () => {
              const tekst = invoer.value.trim();
              if (!tekst) return;
              const div = document.createElement('div');
              div.className = 'reactie reactie--eigen';
              div.innerHTML = `<span class="reactie__bol">JW</span><div class="reactie__vlak"><div class="reactie__kop"><b>Jan Willem</b><span>nu</span></div><span>${e(tekst)}</span></div>`;
              draad.insertBefore(div, invoer.parentElement);
              invoer.value = '';
            };
            knop?.addEventListener('click', stuur);
            invoer.addEventListener('keydown', (ev) => {
              if (ev.key === 'Enter') stuur();
            });
    },

    "schakelaar"(root) {
      const i = globalThis.ICO;
      const e = globalThis.DUI && globalThis.DUI.esc;
      const euro = globalThis.DUI && globalThis.DUI.euro;
      const contrast = globalThis.DUI && globalThis.DUI.contrast;
      const token = globalThis.DUI && globalThis.DUI.token;
      root.querySelectorAll('.schakelaar input').forEach((inp) => {
              const stand = inp.closest('.schakelaar').querySelector('[data-stand]');
              const bij = () => {
                if (stand) stand.textContent = inp.checked ? 'Aan' : 'Uit';
              };
              inp.addEventListener('change', bij);
              bij();
            });
    },

    "selectievakje"(root) {
      const i = globalThis.ICO;
      const e = globalThis.DUI && globalThis.DUI.esc;
      const euro = globalThis.DUI && globalThis.DUI.euro;
      const contrast = globalThis.DUI && globalThis.DUI.contrast;
      const token = globalThis.DUI && globalThis.DUI.token;
      const alles = root.querySelector('[data-alles]');
            const kinderen = [...root.querySelectorAll('[data-kind]')];
            if (!alles) return;
            const tel = root.querySelector('.selectievakje__tekst small');
            const bij = () => {
              const aan = kinderen.filter((k) => k.checked).length;
              alles.checked = aan === kinderen.length;
              alles.indeterminate = aan > 0 && aan < kinderen.length;
              if (tel) tel.textContent = `${aan} van ${kinderen.length} geselecteerd`;
            };
            alles.addEventListener('change', () => {
              kinderen.forEach((k) => (k.checked = alles.checked));
              bij();
            });
            kinderen.forEach((k) => k.addEventListener('change', bij));
            bij();
    },

    "sleepzones"(root) {
      const i = globalThis.ICO;
      const e = globalThis.DUI && globalThis.DUI.esc;
      const euro = globalThis.DUI && globalThis.DUI.euro;
      const contrast = globalThis.DUI && globalThis.DUI.contrast;
      const token = globalThis.DUI && globalThis.DUI.token;
      const zones = [...root.querySelectorAll('[data-zone]')];
            let gesleept = null;
            const tel = () => zones.forEach((z) => (z.querySelector('[data-tel]').textContent = z.querySelectorAll('.sleepitem').length));
            root.querySelectorAll('.sleepitem').forEach((item) => {
              item.addEventListener('dragstart', () => (gesleept = item));
              item.addEventListener('dragend', () => (gesleept = null));
              item.addEventListener('click', (ev) => {
                const naar = ev.target.closest('[data-naar]');
                if (!naar) return;
                const doel = root.querySelector(`[data-zone="${naar.dataset.naar}"]`);
                doel.appendChild(item);
                naar.dataset.naar = naar.dataset.naar === 'doel' ? 'bron' : 'doel';
                naar.innerHTML = naar.dataset.naar === 'doel' ? i('chevronRechts') : i('chevronLinks');
                naar.setAttribute('aria-label', naar.dataset.naar === 'doel' ? 'Naar gekoppeld' : 'Terug naar niet gekoppeld');
                tel();
              });
            });
            zones.forEach((z) => {
              z.addEventListener('dragover', (ev) => {
                ev.preventDefault();
                z.classList.add('is-over');
              });
              z.addEventListener('dragleave', () => z.classList.remove('is-over'));
              z.addEventListener('drop', (ev) => {
                ev.preventDefault();
                z.classList.remove('is-over');
                if (gesleept) z.appendChild(gesleept);
                tel();
              });
            });
            tel();
    },

    "sorteerbaar"(root) {
      const i = globalThis.ICO;
      const e = globalThis.DUI && globalThis.DUI.esc;
      const euro = globalThis.DUI && globalThis.DUI.euro;
      const contrast = globalThis.DUI && globalThis.DUI.contrast;
      const token = globalThis.DUI && globalThis.DUI.token;
      const lijst = root.querySelector('[data-lijst]');
            const keuze = root.querySelector('#' + decaNs(root) + 'sr-op');
            if (!lijst || !keuze) return;
            const rijen = [
              { naam: 'Bakkerij De Vries', datum: '14-03', bedrag: 84.5 },
              { naam: 'Van Dijk Installaties', datum: '11-03', bedrag: 2180 },
              { naam: 'Studio Noord', datum: '13-03', bedrag: 1250 },
            ];
            const teken = () => {
              const k = keuze.value;
              const gesorteerd = [...rijen].sort((a, b) => {
                if (k === 'bedrag') return b.bedrag - a.bedrag;
                if (k === 'naam') return a.naam.localeCompare(b.naam, 'nl');
                return b.datum.localeCompare(a.datum);
              });
              lijst.innerHTML = gesorteerd
                .map((r) => `<li style="display:flex;justify-content:space-between;gap:.5rem;padding:.3rem .4rem;background:var(--surface-low);border-radius:5px"><span>${r.naam}</span><span class="bedrag">${euro(r.bedrag)}</span></li>`)
                .join('');
            };
            keuze.addEventListener('change', teken);
            teken();
    },

    "syncstatus"(root) {
      const i = globalThis.ICO;
      const e = globalThis.DUI && globalThis.DUI.esc;
      const euro = globalThis.DUI && globalThis.DUI.euro;
      const contrast = globalThis.DUI && globalThis.DUI.contrast;
      const token = globalThis.DUI && globalThis.DUI.token;
      const s = root.querySelector('[data-sync]');
            if (!s) return;
            s.classList.add('syncstatus--bezig');
            setTimeout(() => {
              s.classList.remove('syncstatus--bezig');
              root.querySelector('[data-synctekst]').textContent = 'Bijgewerkt 14:05';
            }, 2600);
    },

    "tabel"(root) {
      const i = globalThis.ICO;
      const e = globalThis.DUI && globalThis.DUI.esc;
      const euro = globalThis.DUI && globalThis.DUI.euro;
      const contrast = globalThis.DUI && globalThis.DUI.contrast;
      const token = globalThis.DUI && globalThis.DUI.token;
      const tabel = root.querySelector('[data-tabel]');
            if (!tabel) return;
            const tbody = tabel.querySelector('tbody');
            let laatste = null;
            let oplopend = true;
            tabel.querySelectorAll('[data-sorteer]').forEach((knop) => {
              knop.addEventListener('click', () => {
                const sleutel = knop.dataset.sorteer;
                oplopend = laatste === sleutel ? !oplopend : true;
                laatste = sleutel;
                tabel.querySelectorAll('th').forEach((th) => th.removeAttribute('aria-sort'));
                knop.closest('th').setAttribute('aria-sort', oplopend ? 'ascending' : 'descending');
                const rijen = [...tbody.querySelectorAll('tr')];
                rijen.sort((a, b) => {
                  const index = { naam: 0, datum: 1, bedrag: 2 }[sleutel];
                  const lees = (r) => {
                    const tekst = r.children[index].textContent.trim();
                    if (sleutel === 'bedrag') return Number(tekst.replace(/[^0-9,-]/g, '').replace(/\./g, '').replace(',', '.'));
                    if (sleutel === 'datum') return tekst.split('-').reverse().join('');
                    return tekst.toLowerCase();
                  };
                  const x = lees(a);
                  const y = lees(b);
                  return (x < y ? -1 : x > y ? 1 : 0) * (oplopend ? 1 : -1);
                });
                rijen.forEach((r) => tbody.appendChild(r));
              });
            });
    },

    "tabelhulp"(root) {
      const i = globalThis.ICO;
      const e = globalThis.DUI && globalThis.DUI.esc;
      const euro = globalThis.DUI && globalThis.DUI.euro;
      const contrast = globalThis.DUI && globalThis.DUI.contrast;
      const token = globalThis.DUI && globalThis.DUI.token;
      const chips = [...root.querySelectorAll('[data-filter]')];
            const telling = root.querySelector('[data-telling]');
            chips.forEach((c) =>
              c.addEventListener('click', () => {
                chips.forEach((x) => x.setAttribute('aria-pressed', 'false'));
                c.setAttribute('aria-pressed', 'true');
                if (telling) telling.textContent = c.textContent === 'Alles' ? '24 rijen' : '9 rijen';
              })
            );
    },

    "takenlijst"(root) {
      const i = globalThis.ICO;
      const e = globalThis.DUI && globalThis.DUI.esc;
      const euro = globalThis.DUI && globalThis.DUI.euro;
      const contrast = globalThis.DUI && globalThis.DUI.contrast;
      const token = globalThis.DUI && globalThis.DUI.token;
      const lijst = root.querySelector('[data-taken]');
            const telling = root.querySelector('[data-taaktelling]');
            if (!lijst) return;
            const bij = () => {
              const rijen = [...lijst.querySelectorAll('.taak')];
              let klaar = 0;
              rijen.forEach((r) => {
                const aan = r.querySelector('input')?.checked;
                r.classList.toggle('taak--klaar', !!aan);
                r.dataset.klaar = aan ? 'ja' : 'nee';
                if (aan) klaar++;
              });
              if (telling) telling.textContent = `${klaar} van ${rijen.length} klaar`;
            };
            lijst.querySelectorAll('input').forEach((c) => c.addEventListener('change', bij));
            bij();
    },

    "terugdraaidialoog"(root) {
      const i = globalThis.ICO;
      const e = globalThis.DUI && globalThis.DUI.esc;
      const euro = globalThis.DUI && globalThis.DUI.euro;
      const contrast = globalThis.DUI && globalThis.DUI.contrast;
      const token = globalThis.DUI && globalThis.DUI.token;
      const dlg = root.querySelector('[data-dlg]');
            if (!dlg) return;
            root.querySelector('[data-open]')?.addEventListener('click', () => dlg.showModal());
            dlg.querySelectorAll('[data-sluit]').forEach((b) => b.addEventListener('click', () => dlg.close()));
    },

    "tijdveld"(root) {
      const i = globalThis.ICO;
      const e = globalThis.DUI && globalThis.DUI.esc;
      const euro = globalThis.DUI && globalThis.DUI.euro;
      const contrast = globalThis.DUI && globalThis.DUI.contrast;
      const token = globalThis.DUI && globalThis.DUI.token;
      const v = root.querySelector('#' + decaNs(root) + 'tv-tijd');
            const uit = root.querySelector('[data-gesproken]');
            if (!v) return;
            v.addEventListener('input', () => {
              const [u, m] = v.value.split(':').map(Number);
              if (Number.isNaN(u)) {
                uit.textContent = 'Vul een tijd in.';
                return;
              }
              const uur12 = u % 12 === 0 ? 12 : u % 12;
              const minuten = m === 0 ? 'uur' : m === 30 ? 'half' : `${m} minuten over`;
              const deel = u < 12 ? "'s ochtends" : u < 18 ? "'s middags" : "'s avonds";
              uit.textContent = m === 30 ? `Half ${uur12 + (u === 0 ? 1 : 0)} ${deel}` : `${uur12} ${minuten} ${deel}`;
            });
    },

    "tipprompt"(root) {
      const i = globalThis.ICO;
      const e = globalThis.DUI && globalThis.DUI.esc;
      const euro = globalThis.DUI && globalThis.DUI.euro;
      const contrast = globalThis.DUI && globalThis.DUI.contrast;
      const token = globalThis.DUI && globalThis.DUI.token;
      const tip = root.querySelector('[data-tip]');
            root.querySelector('[data-toe]')?.addEventListener('click', () => {
              tip.innerHTML = `<div class="tipprompt__kop">${i('vinkCirkel')}Toegepast</div><div class="tipprompt__tekst">Vijf regels zijn ingevuld. Controleer ze voordat u boekt.</div>`;
            });
            root.querySelector('[data-weg]')?.addEventListener('click', () => tip.remove());
    },

    "uitklapper"(root) {
      const i = globalThis.ICO;
      const e = globalThis.DUI && globalThis.DUI.esc;
      const euro = globalThis.DUI && globalThis.DUI.euro;
      const contrast = globalThis.DUI && globalThis.DUI.contrast;
      const token = globalThis.DUI && globalThis.DUI.token;
      root.querySelectorAll('.uitklapper__kop').forEach((k) => {
              k.addEventListener('click', () => {
                k.setAttribute('aria-expanded', k.getAttribute('aria-expanded') === 'true' ? 'false' : 'true');
              });
            });
    },

    "velduitleg"(root) {
      const i = globalThis.ICO;
      const e = globalThis.DUI && globalThis.DUI.esc;
      const euro = globalThis.DUI && globalThis.DUI.euro;
      const contrast = globalThis.DUI && globalThis.DUI.contrast;
      const token = globalThis.DUI && globalThis.DUI.token;
      const b = root.querySelector('[data-tip]');
            const u = root.querySelector('[data-uitleg]');
            if (!b || !u) return;
            b.addEventListener('click', () => {
              u.hidden = !u.hidden;
            });
    },

    "verbindingsstatus"(root) {
      const i = globalThis.ICO;
      const e = globalThis.DUI && globalThis.DUI.esc;
      const euro = globalThis.DUI && globalThis.DUI.euro;
      const contrast = globalThis.DUI && globalThis.DUI.contrast;
      const token = globalThis.DUI && globalThis.DUI.token;
      const knop = root.querySelector('[data-wissel]');
            const item = root.querySelector('[data-verbinding]');
            if (!knop || !item) return;
            knop.addEventListener('click', () => {
              const offline = item.classList.toggle('statusitem--fout');
              item.querySelector('[data-tekst]').textContent = offline ? 'Offline' : 'Online';
              knop.textContent = offline ? 'Simuleer online' : 'Simuleer offline';
            });
    },

    "voortgangsbalk"(root) {
      const i = globalThis.ICO;
      const e = globalThis.DUI && globalThis.DUI.esc;
      const euro = globalThis.DUI && globalThis.DUI.euro;
      const contrast = globalThis.DUI && globalThis.DUI.contrast;
      const token = globalThis.DUI && globalThis.DUI.token;
      const vulling = root.querySelector('[data-vulling]');
            const pct = root.querySelector('[data-pct]');
            const knop = root.querySelector('[data-verder]');
            if (!vulling) return;
            let waarde = 40;
            knop?.addEventListener('click', () => {
              waarde = Math.min(100, waarde + 10);
              vulling.style.width = `${waarde}%`;
              pct.textContent = `${waarde}%`;
              if (waarde === 100) {
                vulling.classList.add('voortgang__vulling--succes');
                pct.textContent = 'Klaar';
                knop.disabled = true;
              }
            });
    },

    "wizard"(root) {
      const i = globalThis.ICO;
      const e = globalThis.DUI && globalThis.DUI.esc;
      const euro = globalThis.DUI && globalThis.DUI.euro;
      const contrast = globalThis.DUI && globalThis.DUI.contrast;
      const token = globalThis.DUI && globalThis.DUI.token;
      const wizard = root.querySelector('[data-wizard]');
            if (!wizard) return;
            const stappen = [...wizard.querySelectorAll('.stapper__stap')];
            const vlak = wizard.querySelector('[data-vlak]');
            const terug = wizard.querySelector('[data-terug]');
            const verder = wizard.querySelector('[data-verder]');
            const teksten = [
              'Stap 1 van 3 · Wie ontvangt de factuur?',
              `Stap 2 van 3 · Welk bedrag? <strong style="display:block;margin-top:.3rem">${euro(1250)}</strong>`,
              'Stap 3 van 3 · Klaar om te boeken.',
            ];
            let nu = 0;
            const teken = () => {
              stappen.forEach((s, n) => {
                s.classList.toggle('stapper__stap--klaar', n < nu);
                s.classList.toggle('stapper__stap--actief', n === nu);
                s.querySelector('.stapper__bol').innerHTML = n < nu ? i('vink') : String(n + 1);
              });
              vlak.innerHTML = nu === 2 ? `<div class="melding melding--succes"><span class="melding__icoon">${i('vinkCirkel')}</span><span class="melding__tekst"><b>Alles ingevuld</b>U kunt de boeking nu afronden.</span></div>` : teksten[nu];
              terug.disabled = nu === 0;
              verder.innerHTML = nu === 2 ? `${i('vink')}Boeken` : `Volgende${i('pijlRechts')}`;
            };
            terug.addEventListener('click', () => { nu = Math.max(0, nu - 1); teken(); });
            verder.addEventListener('click', () => {
              if (nu === 2) {
                verder.innerHTML = `${i('vink')}Geboekt`;
                verder.disabled = true;
                return;
              }
              nu++;
              teken();
            });
            teken();
    },

    "zoekkeuze"(root) {
      const i = globalThis.ICO;
      const e = globalThis.DUI && globalThis.DUI.esc;
      const euro = globalThis.DUI && globalThis.DUI.euro;
      const contrast = globalThis.DUI && globalThis.DUI.contrast;
      const token = globalThis.DUI && globalThis.DUI.token;
      const invoer = root.querySelector('#' + decaNs(root) + 'zk-in');
            const lijst = root.querySelector('#' + decaNs(root) + 'zk-lijst');
            if (!invoer || !lijst) return;
            const relaties = ['Bakkerij De Vries', 'Studio Noord', 'Gemeente Groningen', 'Van Dijk Installaties', 'Kantoor van Zant'];
            const toon = (filter) => {
              const q = filter.toLowerCase().trim();
              const treffers = relaties.filter((r) => r.toLowerCase().includes(q));
              lijst.innerHTML = treffers.length
                ? treffers.map((r) => `<li class="zoekkeuze__optie" role="option" tabindex="-1">${i('gebruiker')}${r}</li>`).join('')
                : `<li class="zoekkeuze__optie" role="option" aria-disabled="true">Geen resultaat</li>`;
              lijst.hidden = false;
              invoer.setAttribute('aria-expanded', 'true');
            };
            invoer.addEventListener('input', () => toon(invoer.value));
            invoer.addEventListener('focus', () => toon(invoer.value));
            lijst.addEventListener('click', (ev) => {
              const optie = ev.target.closest('.zoekkeuze__optie');
              if (!optie || optie.getAttribute('aria-disabled')) return;
              invoer.value = optie.textContent.trim();
              lijst.hidden = true;
              invoer.setAttribute('aria-expanded', 'false');
              invoer.focus();
            });
            invoer.addEventListener('blur', () => setTimeout(() => (lijst.hidden = true), 140));
    },

    "zoekveld"(root) {
      const i = globalThis.ICO;
      const e = globalThis.DUI && globalThis.DUI.esc;
      const euro = globalThis.DUI && globalThis.DUI.euro;
      const contrast = globalThis.DUI && globalThis.DUI.contrast;
      const token = globalThis.DUI && globalThis.DUI.token;
      const veld = root.querySelector('#' + decaNs(root) + 'zv-in');
            const wis = root.querySelector('[data-wis]');
            const telling = root.querySelector('[data-telling]');
            if (!veld) return;
            const bij = () => {
              const q = veld.value.trim();
              wis.style.display = q ? 'grid' : 'none';
              telling.textContent = q ? `Filter op “${q}”` : '24 mutaties';
            };
            veld.addEventListener('input', bij);
            wis.addEventListener('click', () => {
              veld.value = '';
              veld.focus();
              bij();
            });
    }
  };

  const meta = {
  "aantal": {
    "id": "aantal",
    "naam": "Aantal",
    "categorie": "Weergave van getallen",
    "heeftGedrag": false,
    "standaard": "Plus één",
    "accent": null
  },
  "actiedialoog": {
    "id": "actiedialoog",
    "naam": "Actiedialoog",
    "categorie": "Vensters en context",
    "heeftGedrag": true,
    "standaard": "Venster uit zijn knop",
    "accent": null
  },
  "adresveld": {
    "id": "adresveld",
    "naam": "Adresveld",
    "categorie": "Formulieren en invoer",
    "heeftGedrag": false,
    "standaard": "Live envelopvoorbeeld",
    "accent": null
  },
  "afbeelding": {
    "id": "afbeelding",
    "naam": "Afbeelding",
    "categorie": "Formulier- en weergavebouwstenen",
    "heeftGedrag": false,
    "standaard": "Terugval met herstel",
    "accent": null
  },
  "aftelling": {
    "id": "aftelling",
    "naam": "Aftelling",
    "categorie": "Meerstapsformulieren",
    "heeftGedrag": true,
    "standaard": "Laatste minuut in aandacht",
    "accent": null
  },
  "ai-knoppen": {
    "id": "ai-knoppen",
    "naam": "AiKnop",
    "categorie": "AI en begeleiding",
    "heeftGedrag": true,
    "standaard": "Glinsterend pictogram",
    "accent": "Voorstel klaar met teller"
  },
  "ai-statusitem": {
    "id": "ai-statusitem",
    "naam": "AiStatusitem",
    "categorie": "Statusbalkonderdelen",
    "heeftGedrag": false,
    "standaard": "Vullende chip",
    "accent": "Klaar-moment"
  },
  "bannerkaart": {
    "id": "bannerkaart",
    "naam": "BannerKaart",
    "categorie": "AI en begeleiding",
    "heeftGedrag": false,
    "standaard": "Uitleg die openvouwt",
    "accent": null
  },
  "bedrag": {
    "id": "bedrag",
    "naam": "Bedrag",
    "categorie": "Weergave van getallen",
    "heeftGedrag": false,
    "standaard": "Oplichten bij wijziging",
    "accent": null
  },
  "bedragveld": {
    "id": "bedragveld",
    "naam": "Bedragveld",
    "categorie": "Formulieren en invoer",
    "heeftGedrag": true,
    "standaard": "Duizendtallen tijdens typen",
    "accent": null
  },
  "bestandskiezer": {
    "id": "bestandskiezer",
    "naam": "Bestandskiezer",
    "categorie": "Formulieren en invoer",
    "heeftGedrag": true,
    "standaard": "Voortgangsring om het bestandsicoon",
    "accent": null
  },
  "bewaarstatus": {
    "id": "bewaarstatus",
    "naam": "Bewaarstatus",
    "categorie": "Statusbalkonderdelen",
    "heeftGedrag": true,
    "standaard": "Stand vloeit over",
    "accent": "Vinkje na opslaan"
  },
  "briefdocument": {
    "id": "briefdocument",
    "naam": "BriefDocument",
    "categorie": "Documenten en rapporten",
    "heeftGedrag": false,
    "standaard": "Verzenden vraagt bevestiging",
    "accent": null
  },
  "bronfilter": {
    "id": "bronfilter",
    "naam": "Bronfilter",
    "categorie": "Register van handelingen: revisie, ongedaan maken en terugdraaien",
    "heeftGedrag": true,
    "standaard": "Markering glijdt naar de bron",
    "accent": null
  },
  "codeblok": {
    "id": "codeblok",
    "naam": "Codeblok",
    "categorie": "Meerstapsformulieren",
    "heeftGedrag": false,
    "standaard": "Rustig met focusrand",
    "accent": "Groep onder de aanwijzer"
  },
  "codeveld": {
    "id": "codeveld",
    "naam": "Codeveld",
    "categorie": "Formulieren en invoer",
    "heeftGedrag": true,
    "standaard": "Controle met status",
    "accent": null
  },
  "datatabel": {
    "id": "datatabel",
    "naam": "DataTabel",
    "categorie": "Lijsten, tabellen en paginering",
    "heeftGedrag": false,
    "standaard": "Selectie met lopende som",
    "accent": null
  },
  "datumbereik": {
    "id": "datumbereik",
    "naam": "Datumbereik",
    "categorie": "Formulieren en invoer",
    "heeftGedrag": false,
    "standaard": "Dagenteller met periode in woorden",
    "accent": null
  },
  "datumveld": {
    "id": "datumveld",
    "naam": "Datumveld",
    "categorie": "Formulieren en invoer",
    "heeftGedrag": true,
    "standaard": "Lezing in gewone taal",
    "accent": null
  },
  "dialoog": {
    "id": "dialoog",
    "naam": "Dialoog",
    "categorie": "Vensters en context",
    "heeftGedrag": true,
    "standaard": "Schalen vanuit de knop",
    "accent": "Gestapelde vensters"
  },
  "documentviewer": {
    "id": "documentviewer",
    "naam": "Documentviewer",
    "categorie": "Documenten en rapporten",
    "heeftGedrag": true,
    "standaard": "Herkomst van de velden",
    "accent": null
  },
  "formuliervoet": {
    "id": "formuliervoet",
    "naam": "FormulierVoet",
    "categorie": "Basisbediening",
    "heeftGedrag": false,
    "standaard": "Opslaan wordt bevestiging",
    "accent": null
  },
  "formulierwerkvlak": {
    "id": "formulierwerkvlak",
    "naam": "Formulierwerkvlak / FormulierSectie",
    "categorie": "Basisbediening",
    "heeftGedrag": false,
    "standaard": "Sectie met focus tint zacht",
    "accent": null
  },
  "gegevenslijst": {
    "id": "gegevenslijst",
    "naam": "Gegevenslijst",
    "categorie": "Lijsten, tabellen en paginering",
    "heeftGedrag": false,
    "standaard": "Meer tonen",
    "accent": null
  },
  "getalveld": {
    "id": "getalveld",
    "naam": "Getalveld",
    "categorie": "Formulieren en invoer",
    "heeftGedrag": true,
    "standaard": "Pijltoetsen met tik",
    "accent": null
  },
  "grafiek": {
    "id": "grafiek",
    "naam": "Grafiek",
    "categorie": "Visualisatie en indeling",
    "heeftGedrag": false,
    "standaard": "Groeiende staven",
    "accent": null
  },
  "handelingregel": {
    "id": "handelingregel",
    "naam": "Handelingregel",
    "categorie": "Register van handelingen: revisie, ongedaan maken en terugdraaien",
    "heeftGedrag": true,
    "standaard": "Regel die openklapt",
    "accent": "Compensatie schuift onder de handeling"
  },
  "herkomstlabel": {
    "id": "herkomstlabel",
    "naam": "Herkomstlabel",
    "categorie": "Register van handelingen: revisie, ongedaan maken en terugdraaien",
    "heeftGedrag": false,
    "standaard": "Herkomst die uitklapt",
    "accent": null
  },
  "herstelsleutel": {
    "id": "herstelsleutel",
    "naam": "HerstelsleutelBlok",
    "categorie": "Meerstapsformulieren",
    "heeftGedrag": false,
    "standaard": "Rustig met focusrand",
    "accent": "Groep onder de aanwijzer"
  },
  "hulp": {
    "id": "hulp",
    "naam": "HulpPaneel",
    "categorie": "Vensters en context",
    "heeftGedrag": false,
    "standaard": "Paneel dat inschuift",
    "accent": null
  },
  "hulpknop": {
    "id": "hulpknop",
    "naam": "HulpKnop",
    "categorie": "Vensters en context",
    "heeftGedrag": true,
    "standaard": "Vraagteken wordt sluitkruis",
    "accent": null
  },
  "ibanveld": {
    "id": "ibanveld",
    "naam": "IbanVeld / IbanWeergave",
    "categorie": "Formulieren en invoer",
    "heeftGedrag": false,
    "standaard": "Plakken en opschonen",
    "accent": "Vergelijken met de administratie"
  },
  "invoerraster": {
    "id": "invoerraster",
    "naam": "Invoerraster",
    "categorie": "Formulieren en invoer",
    "heeftGedrag": false,
    "standaard": "Focusrij en kolomlicht",
    "accent": null
  },
  "invoerveld": {
    "id": "invoerveld",
    "naam": "Invoerveld",
    "categorie": "Formulieren en invoer",
    "heeftGedrag": false,
    "standaard": "Groeiende onderlijn",
    "accent": "Verloopring bij focus"
  },
  "kaart": {
    "id": "kaart",
    "naam": "Kaart",
    "categorie": "Basisbediening",
    "heeftGedrag": false,
    "standaard": "Hoogteniveaus",
    "accent": null
  },
  "kalender": {
    "id": "kalender",
    "naam": "Kalender",
    "categorie": "Formulieren en invoer",
    "heeftGedrag": true,
    "standaard": "Gekozen dag groeit in",
    "accent": "Maand schuift in de bladerrichting"
  },
  "kbd": {
    "id": "kbd",
    "naam": "Kbd",
    "categorie": "Basisbediening",
    "heeftGedrag": false,
    "standaard": "Rustige toets",
    "accent": null
  },
  "kerncijfer": {
    "id": "kerncijfer",
    "naam": "Kerncijfer / Kerncijfers",
    "categorie": "Meerstapsformulieren",
    "heeftGedrag": false,
    "standaard": "Tegels die optillen",
    "accent": "Uitgelichte tegel"
  },
  "keuzekaarten": {
    "id": "keuzekaarten",
    "naam": "Keuzekaarten",
    "categorie": "Formulieren en invoer",
    "heeftGedrag": false,
    "standaard": "Vinkje dat zich tekent",
    "accent": "Gekozen kaart naar voren"
  },
  "keuzelijst": {
    "id": "keuzelijst",
    "naam": "Keuzelijst",
    "categorie": "Formulieren en invoer",
    "heeftGedrag": false,
    "standaard": "Draaiende pijl",
    "accent": null
  },
  "kleurkiezer": {
    "id": "kleurkiezer",
    "naam": "KleurKiezer",
    "categorie": "Visualisatie en indeling",
    "heeftGedrag": true,
    "standaard": "Contrast dat meerekent",
    "accent": null
  },
  "kleurveld": {
    "id": "kleurveld",
    "naam": "Kleurveld",
    "categorie": "Formulieren en invoer",
    "heeftGedrag": true,
    "standaard": "Rustig kiezer en code",
    "accent": "Met vaste keuzes"
  },
  "knop": {
    "id": "knop",
    "naam": "Knop",
    "categorie": "Basisbediening",
    "heeftGedrag": true,
    "standaard": "Fysieke druk",
    "accent": "Zwevende primaire actie"
  },
  "knoppengroep": {
    "id": "knoppengroep",
    "naam": "Knoppengroep / Knoppenrij",
    "categorie": "Formulier- en weergavebouwstenen",
    "heeftGedrag": true,
    "standaard": "Glijdende pil",
    "accent": null
  },
  "laadindicator": {
    "id": "laadindicator",
    "naam": "Laadindicator",
    "categorie": "Formulier- en weergavebouwstenen",
    "heeftGedrag": false,
    "standaard": "Zachte staart",
    "accent": null
  },
  "lijstregel": {
    "id": "lijstregel",
    "naam": "Lijstregel",
    "categorie": "Formulieren en invoer",
    "heeftGedrag": false,
    "standaard": null,
    "accent": null
  },
  "maskerveld": {
    "id": "maskerveld",
    "naam": "Maskerveld",
    "categorie": "Formulier- en weergavebouwstenen",
    "heeftGedrag": true,
    "standaard": "Spookmasker met resterende tekens",
    "accent": null
  },
  "meer-uitleg": {
    "id": "meer-uitleg",
    "naam": "MeerUitleg",
    "categorie": "Basisbediening",
    "heeftGedrag": true,
    "standaard": "Pijltje dat meedraait",
    "accent": null
  },
  "melding": {
    "id": "melding",
    "naam": "Melding",
    "categorie": "Status, meldingen en toestanden",
    "heeftGedrag": true,
    "standaard": "Stil bijwerkend",
    "accent": "Succes met vonkjes"
  },
  "paginakop": {
    "id": "paginakop",
    "naam": "Paginakop",
    "categorie": "Basisbediening",
    "heeftGedrag": false,
    "standaard": "Kop die bij scrollen loskomt",
    "accent": null
  },
  "paginering": {
    "id": "paginering",
    "naam": "Paginering",
    "categorie": "Lijsten, tabellen en paginering",
    "heeftGedrag": true,
    "standaard": "Verschuivende pil",
    "accent": null
  },
  "percentage": {
    "id": "percentage",
    "naam": "Percentage",
    "categorie": "Weergave van getallen",
    "heeftGedrag": false,
    "standaard": "Met minibalk",
    "accent": null
  },
  "periodekiezer": {
    "id": "periodekiezer",
    "naam": "Periodekiezer",
    "categorie": "Formulieren en invoer",
    "heeftGedrag": true,
    "standaard": "Stapper met glijdend jaartal",
    "accent": null
  },
  "qr-code": {
    "id": "qr-code",
    "naam": "QrCode",
    "categorie": "Meerstapsformulieren",
    "heeftGedrag": true,
    "standaard": "Koppelverloop met stappen",
    "accent": null
  },
  "rapportcontainer": {
    "id": "rapportcontainer",
    "naam": "RapportContainer",
    "categorie": "Documenten en rapporten",
    "heeftGedrag": false,
    "standaard": "Leesliniaal",
    "accent": null
  },
  "reactiedraad": {
    "id": "reactiedraad",
    "naam": "Reactiedraad",
    "categorie": "Lijsten, tabellen en paginering",
    "heeftGedrag": true,
    "standaard": "Antwoordveld klapt uit",
    "accent": "Telefoon: draad als volgend scherm"
  },
  "regeltabel": {
    "id": "regeltabel",
    "naam": "Regeltabel / regelLabel",
    "categorie": "Lijsten, tabellen en paginering",
    "heeftGedrag": false,
    "standaard": "Nieuwe regel schuift in",
    "accent": null
  },
  "revisiehistorie": {
    "id": "revisiehistorie",
    "naam": "Revisiehistorie",
    "categorie": "Revisiehistorie",
    "heeftGedrag": false,
    "standaard": "Tijdlijn met uitklapbare versies",
    "accent": null
  },
  "schakelaar": {
    "id": "schakelaar",
    "naam": "Schakelaar",
    "categorie": "Formulieren en invoer",
    "heeftGedrag": true,
    "standaard": "Standtekst die meeschuift",
    "accent": null
  },
  "sectiekop-met-acties": {
    "id": "sectiekop-met-acties",
    "naam": "Sectiekop",
    "categorie": "Basisbediening",
    "heeftGedrag": false,
    "standaard": "Inklapbare sectie",
    "accent": null
  },
  "selectievakje": {
    "id": "selectievakje",
    "naam": "Selectievakje",
    "categorie": "Formulieren en invoer",
    "heeftGedrag": true,
    "standaard": "Tekenend vinkje",
    "accent": null
  },
  "sleepzones": {
    "id": "sleepzones",
    "naam": "SleepZones",
    "categorie": "Visualisatie en indeling",
    "heeftGedrag": true,
    "standaard": "Oppakken en verzinken",
    "accent": null
  },
  "sorteerbaar": {
    "id": "sorteerbaar",
    "naam": "Sorteerbaar",
    "categorie": "Lijsten, tabellen en paginering",
    "heeftGedrag": true,
    "standaard": "FLIP-sortering",
    "accent": null
  },
  "stapper": {
    "id": "stapper",
    "naam": "Stapper",
    "categorie": "Meerstapsformulieren",
    "heeftGedrag": false,
    "standaard": "Vloeiende verbindingslijn",
    "accent": null
  },
  "statusitem": {
    "id": "statusitem",
    "naam": "Statusitem",
    "categorie": "Statusbalkonderdelen",
    "heeftGedrag": false,
    "standaard": "Toestand vloeit over",
    "accent": null
  },
  "statuslabel": {
    "id": "statuslabel",
    "naam": "Statuslabel",
    "categorie": "Status, meldingen en toestanden",
    "heeftGedrag": false,
    "standaard": "Statuswissel",
    "accent": null
  },
  "syncstatus": {
    "id": "syncstatus",
    "naam": "Syncstatus",
    "categorie": "Statusbalkonderdelen",
    "heeftGedrag": true,
    "standaard": "Stand vloeit over",
    "accent": "Aandacht, twee keer"
  },
  "tabel": {
    "id": "tabel",
    "naam": "Tabel / TabelKop / TabelRij / TabelCel / TabelScroller / TabelSkelet",
    "categorie": "Lijsten, tabellen en paginering",
    "heeftGedrag": true,
    "standaard": "Rij en kolom lichten op",
    "accent": null
  },
  "tabelhulp": {
    "id": "tabelhulp",
    "naam": "SorteerKop / TabelWerkbalk / TabelGeenResultaat",
    "categorie": "Lijsten, tabellen en paginering",
    "heeftGedrag": true,
    "standaard": "Sorteerkop in drie standen",
    "accent": null
  },
  "takenlijst": {
    "id": "takenlijst",
    "naam": "Takenlijst / Taak",
    "categorie": "Lijsten, tabellen en paginering",
    "heeftGedrag": true,
    "standaard": "Afvinken met getekend vinkje",
    "accent": null
  },
  "terugdraaidialoog": {
    "id": "terugdraaidialoog",
    "naam": "Terugdraaidialoog",
    "categorie": "Register van handelingen: revisie, ongedaan maken en terugdraaien",
    "heeftGedrag": true,
    "standaard": "Bevestiging noemt elke handeling",
    "accent": null
  },
  "tijdlijn": {
    "id": "tijdlijn",
    "naam": "Tijdlijn",
    "categorie": "Register van handelingen: revisie, ongedaan maken en terugdraaien",
    "heeftGedrag": false,
    "standaard": "Uitklapbare details",
    "accent": null
  },
  "tijdveld": {
    "id": "tijdveld",
    "naam": "Tijdveld",
    "categorie": "Formulier- en weergavebouwstenen",
    "heeftGedrag": true,
    "standaard": "Uitgesproken tijd",
    "accent": null
  },
  "tipprompt": {
    "id": "tipprompt",
    "naam": "TipPromptKaart",
    "categorie": "AI en begeleiding",
    "heeftGedrag": true,
    "standaard": "Waarom zie ik dit, vloeiend",
    "accent": null
  },
  "toestanden": {
    "id": "toestanden",
    "naam": "LegeToestand / Skelet / Laden / LaadSkelet",
    "categorie": "Status, meldingen en toestanden",
    "heeftGedrag": false,
    "standaard": "Skelet naar inhoud",
    "accent": "Gelukt"
  },
  "trendlijn": {
    "id": "trendlijn",
    "naam": "Trendlijn",
    "categorie": "Meerstapsformulieren",
    "heeftGedrag": false,
    "standaard": "Rustig met focusrand",
    "accent": "Lijn die zichzelf tekent"
  },
  "uitklapper": {
    "id": "uitklapper",
    "naam": "Uitklapper",
    "categorie": "Basisbediening",
    "heeftGedrag": true,
    "standaard": "Zachte hoogte",
    "accent": null
  },
  "veldfout": {
    "id": "veldfout",
    "naam": "VeldFout",
    "categorie": "Formulieren en invoer",
    "heeftGedrag": false,
    "standaard": "Rustig controleren",
    "accent": null
  },
  "veldgroep": {
    "id": "veldgroep",
    "naam": "Veldgroep",
    "categorie": "Formulier- en weergavebouwstenen",
    "heeftGedrag": false,
    "standaard": "Inklapbare groep",
    "accent": null
  },
  "velduitleg": {
    "id": "velduitleg",
    "naam": "VeldUitleg",
    "categorie": "Vensters en context",
    "heeftGedrag": true,
    "standaard": "Rustig met focusrand",
    "accent": "Zachte opkomst"
  },
  "verbindingsstatus": {
    "id": "verbindingsstatus",
    "naam": "Verbindingsstatus",
    "categorie": "Statusbalkonderdelen",
    "heeftGedrag": true,
    "standaard": "Toestand vloeit over",
    "accent": null
  },
  "vergelijkcode": {
    "id": "vergelijkcode",
    "naam": "Vergelijkcode",
    "categorie": "Meerstapsformulieren",
    "heeftGedrag": false,
    "standaard": "Rustig raster",
    "accent": "Groep onder de aanwijzer"
  },
  "vingerafdruk": {
    "id": "vingerafdruk",
    "naam": "VingerafdrukBlok",
    "categorie": "Meerstapsformulieren",
    "heeftGedrag": false,
    "standaard": "Rustig met focusrand",
    "accent": "Groep onder de aanwijzer"
  },
  "voortgangsbalk": {
    "id": "voortgangsbalk",
    "naam": "Voortgangsbalk",
    "categorie": "Meerstapsformulieren",
    "heeftGedrag": true,
    "standaard": "Aandacht bij bijna vol",
    "accent": null
  },
  "watermerk": {
    "id": "watermerk",
    "naam": "Watermerk",
    "categorie": "Documenten en rapporten",
    "heeftGedrag": false,
    "standaard": "Conceptwatermerk",
    "accent": "Van concept naar vastgesteld"
  },
  "wizard": {
    "id": "wizard",
    "naam": "Wizard",
    "categorie": "Meerstapsformulieren",
    "heeftGedrag": true,
    "standaard": "Panelen schuiven met de richting",
    "accent": "Voltooien met bevestiging"
  },
  "zoekkeuze": {
    "id": "zoekkeuze",
    "naam": "Zoekkeuze",
    "categorie": "Formulieren en invoer",
    "heeftGedrag": true,
    "standaard": "Zwevende lijst met contactschaduw",
    "accent": null
  },
  "zoekveld": {
    "id": "zoekveld",
    "naam": "Zoekveld",
    "categorie": "Formulieren en invoer",
    "heeftGedrag": true,
    "standaard": "Aantal als pil in het veld",
    "accent": null
  }
};

  /**
   * Voert de oorspronkelijke initialisatie één keer uit op deze root.
   * De root wordt altijd genamespaced, ook als het component geen gedrag
   * heeft: juist de componenten zonder gedrag (adresveld, keuzekaarten, …)
   * hebben vaste id's en labelverwijzingen die anders bij twee exemplaren
   * botsen.
   * @param {string} id component-id uit de spec
   * @param {HTMLElement} root element dat de markup bevat
   */
  function initialiseer(id, root) {
    if (!root || root.nodeType !== 1) return false;
    if (root.dataset.decaGedrag === 'ja' || root.dataset.decaGedrag === 'bezig') return false;
    try {
      namespaceer(root);
    } catch (fout) {
      root.dataset.decaGedrag = 'fout';
      root.dataset.decaFout = String((fout && fout.message) || fout);
      console.error('[DecaUI-poort] naamgeven van "' + id + '" mislukt', fout);
      return false;
    }
    const fn = gedrag[id];
    if (!fn) {
      root.dataset.decaGedrag = 'geen';
      return false;
    }
    ruimLuisteraarsOp(root);
    root.dataset.decaGedrag = 'bezig';
    delete root.dataset.decaFout;
    const vorigeOpname = opname;
    const eigenOpname = [];
    opname = eigenOpname;
    try {
      fn(root);
      bewaarLuisteraars(root, eigenOpname);
      root.dataset.decaGedrag = 'ja';
      root.dataset.decaComponent = id;
      return true;
    } catch (fout) {
      bewaarLuisteraars(root, eigenOpname);
      root.dataset.decaGedrag = 'fout';
      root.dataset.decaFout = String((fout && fout.message) || fout);
      console.error('[DecaUI-poort] initialisatie van "' + id + '" mislukt', fout);
      return false;
    } finally {
      opname = vorigeOpname;
    }
  }

  /**
   * Maakt herinitialiseren mogelijk. De caller vervangt eerst de markup of
   * roept opnieuw() aan. De luisteraars blijven bewust staan tot de volgende
   * initialisatie ze vervangt: een framework dat een element tijdelijk
   * loskoppelt en weer aanknoopt (Lit) houdt zo een werkende component.
   */
  function opruimen(id, root) {
    if (!root) return;
    delete root.dataset.decaGedrag;
    delete root.dataset.decaComponent;
    delete root.dataset.decaFout;
  }

  /**
   * Initialiseert opnieuw. De caller heeft de inhoud al vervangen (of gaat dat
   * doen); de prefix blijft gelijk en wordt op de markup toegepast. Zonder
   * vervanging is dit idempotent: de prefix wordt gestript en opnieuw gezet,
   * nooit verdubbeld.
   */
  function opnieuw(id, root) {
    if (!root) return false;
    delete root.dataset.decaGenamespaced;
    delete root.dataset.decaGedrag;
    delete root.dataset.decaComponent;
    delete root.dataset.decaFout;
    return initialiseer(id, root);
  }

  global.DecaGedrag = {
    versie: '1.0.0',
    initialiseer,
    opruimen,
    opnieuw,
    namespaceer,
    decaNs,
    gedrag,
    meta,
    aantalMetGedrag: 44,
  };
})(typeof window !== 'undefined' ? window : globalThis);
