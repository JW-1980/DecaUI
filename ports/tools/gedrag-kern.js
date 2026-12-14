/* ==========================================================================
   DecaUI-poorten — gedragskern
   Gegenereerd door tools/bouw-gedrag.mjs uit tools/gedrag-kern.js en de
   init-functies van showcase/assets/js/demos-*.js.
   Pas de sjabloon of de generator aan, niet dit bestand.

   De kern doet vier dingen:
   1. id's, for/aria-verwijzingen en formuliernamen een prefix per instantie
      geven, ook voor componenten zonder gedrag;
   2. de oorspronkelijke initialisatie uitvoeren;
   3. init-luisteraars bijhouden, zodat opnieuw initialiseren geen dubbele
      handlers oplevert;
   4. bijhouden dat de root al geïnitialiseerd is.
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
/*__FUNCTIES__*/
  };

  const meta = /*__META__*/;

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
    aantalMetGedrag: /*__AANTAL__*/,
  };
})(typeof window !== 'undefined' ? window : globalThis);
