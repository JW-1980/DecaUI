// Sectie Tekstvak (bestaand component in packages/ui/src/componenten/Invoer.tsx, export Tekstvak).
// Ontwerpverkenning (CLAUDE.md §2.1): de toestanden tonen het echte gedrag van de code, de varianten zijn een laag erop.
// Echte <textarea> met <label for>, aria-describedby naar hulp en fout, aria-invalid bij een fout.
import { variant, staat } from "../runtime.mjs";

const N = "nw-tekstvak-";
const X = "im-x-tekstvak-";
let teller = 0;

const infoIcoon = `<svg class="${N}ic" viewBox="0 0 20 20" aria-hidden="true" focusable="false" fill="currentColor"><path d="M10 1.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17Zm0 3a1 1 0 0 1 1 1v5a1 1 0 1 1-2 0v-5a1 1 0 0 1 1-1Zm0 11a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5Z"/></svg>`;

// Eén tekstvak zoals de component het opbouwt: labelregel (label, meta, badge), textarea, hulp, fout.
const tv = (label, o = {}) => {
  const { pre = N, meta = "", hulp = "", fout = "", waarde = "", rows = 4, compact = false, uit = false, zichtbaar = true, ph = "", cls = "", wrap = "", data = "", voet = "" } = o;
  const id = `${pre}${++teller}`;
  const d = [hulp && !fout ? `${id}-hulp` : "", fout ? `${id}-fout` : ""].filter(Boolean).join(" ");
  return `<div class="${N}veld ${wrap}"><div class="${zichtbaar ? N + "kop" : N + "sr"}"><label for="${id}" class="${N}label">${label}</label>${zichtbaar && (meta || fout) ? `<span class="${N}rechts">${meta ? `<span class="${N}meta">${meta}</span>` : ""}${fout ? `<span class="${N}badge">Ongeldige invoer</span>` : ""}</span>` : ""}</div><textarea id="${id}" name="${id}" rows="${rows}" class="${N}vak ${compact ? N + "compact " : ""}${cls}"${ph ? ` placeholder="${ph}"` : ""}${uit ? " disabled" : ""}${fout ? ` aria-invalid="true"` : ""}${d ? ` aria-describedby="${d}"` : ""}${data ? " " + data : ""}>${waarde}</textarea>${hulp && !fout ? `<p class="${N}hulp" id="${id}-hulp">${hulp}</p>` : ""}${fout ? `<div class="${N}foutrij" data-tv-fout><p class="${N}fout" id="${id}-fout" role="alert">${infoIcoon}<span>${fout}</span></p><button type="button" class="${N}uitleg" aria-label="Uitleg bij deze fout" aria-expanded="false" aria-controls="${id}-uitleg" data-tv-uitleg-knop><svg viewBox="0 0 20 20" aria-hidden="true" focusable="false" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="10" cy="10" r="7.5"/><path d="M8 7.4a2.2 2.2 0 1 1 2.9 2.1c-.6.2-.9.7-.9 1.3v.5" stroke-linecap="round"/><circle cx="10" cy="14.1" r=".9" fill="currentColor" stroke="none"/></svg></button><p class="${N}uitlegtekst" id="${id}-uitleg" hidden>Een afwijzing zonder reden kan de indiener niet lezen. Schrijf in een zin waarom de declaratie niet klopt.</p></div>` : ""}${voet}</div>`;
};

const memo = "Beste mevrouw Jansen,\nIn uw administratie ontbreken nog twee bonnetjes van oktober.\nWilt u die voor vrijdag uploaden? Dan kan ik de btw-aangifte van het vierde kwartaal klaarzetten.";

export const css = `
.${N}veld { min-width: 0; max-width: 100%; }
.${N}kop { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 4px 8px; margin-bottom: 4px; }
.${N}label { font-size: .78rem; font-weight: 600; color: var(--on-surface); overflow-wrap: break-word; min-width: 0; }
.${N}rechts { display: inline-flex; flex-wrap: wrap; align-items: center; gap: 4px 8px; }
.${N}meta { font-size: .78rem; color: var(--on-surface-variant); }
.${N}badge { white-space: nowrap; border-radius: 999px; padding: 1px 8px; font-size: .72rem; font-weight: 600; color: var(--kritiek-tekst); background: var(--kritiek-vlak); }
.${N}sr { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip-path: inset(50%); white-space: nowrap; border: 0; }
.${N}vak { display: block; box-sizing: border-box; width: 100%; max-width: 100%; min-height: 44px; padding: 8px 12px; border: 1px solid var(--outline); border-radius: 6px; background: var(--surface-low); color: var(--on-surface); font: inherit; font-size: .95rem; line-height: 1.45; resize: vertical; overflow-wrap: anywhere; transition: background-color .15s, border-color .15s; }
.${N}vak::placeholder { color: var(--on-surface-variant); opacity: 1; }
.${N}vak:focus-visible, .${N}focus { outline: 2px solid var(--secondary); outline-offset: 1px; background: var(--surface-lowest); }
.${N}vak[aria-invalid="true"] { border: 2px solid var(--error); background: var(--kritiek-vlak); padding: 7px 11px; }
.${N}vak:disabled { cursor: not-allowed; background: var(--disabled); color: var(--on-disabled); resize: none; }
.${N}compact { padding: 8px 8px; font-size: .85rem; }
.${N}compact[aria-invalid="true"] { padding: 7px 7px; }
.${N}hulp { margin: 4px 0 0; font-size: .78rem; color: var(--on-surface-variant); overflow-wrap: break-word; }
.${N}foutrij { display: flex; flex-wrap: wrap; align-items: flex-start; gap: 0 4px; }
.${N}foutrij .${N}fout { flex: 1 1 0; min-width: 0; }
.${N}uitleg { flex: none; display: inline-grid; place-items: center; width: 44px; height: 44px; margin: -14px -8px -14px 0; border: 0; border-radius: 6px; background: transparent; color: var(--on-surface-variant); cursor: pointer; }
.${N}uitleg:hover { color: var(--primary); }
.${N}uitleg:focus-visible { outline: 2px solid var(--secondary); outline-offset: -2px; }
.${N}uitlegtekst { flex: 0 0 100%; margin: 4px 0 0; padding: 8px 10px; border: 1px solid var(--outline-variant); border-radius: 6px; background: var(--surface-lowest); font-size: .78rem; color: var(--on-surface); overflow-wrap: break-word; }
.${N}uitlegtekst[hidden] { display: none; }
.${N}fout { display: flex; align-items: flex-start; gap: 6px; margin: 4px 0 0; font-size: .78rem; color: var(--kritiek-tekst); overflow-wrap: break-word; }
.${N}ic { flex: none; width: 16px; height: 16px; margin-top: 1px; }
.${N}fout span { min-width: 0; }
.${N}raster { display: grid; gap: 16px; min-width: 0; }
.${N}tabel { width: 100%; border-collapse: collapse; font-size: .85rem; }
.${N}tabel th, .${N}tabel td { padding: 6px 8px; border-bottom: 1px solid var(--outline-variant); text-align: left; vertical-align: top; }
.${N}smal { max-width: 300px; border: 1px dashed var(--outline-variant); border-radius: 8px; padding: 8px; }

/* ===== Varianten ===== */
.${X}vol { width: 100%; min-width: 0; max-width: 100%; }
.${X}vol .${N}vak { transition: background-color .25s, border-color .25s, box-shadow .25s; }

/* 1. Zwevend label */
.${X}zweef { position: relative; }
.${X}zweef::before { content: ""; position: absolute; left: 1px; right: 17px; top: 1px; height: 36px; border-radius: 5px 0 0 0; background: linear-gradient(to bottom, var(--surface-low) 28px, transparent 36px); z-index: 1; pointer-events: none; }
.${X}zweef:focus-within::before { background: linear-gradient(to bottom, var(--surface-lowest) 28px, transparent 36px); }
.${X}zweef .${N}kop { position: absolute; left: 13px; top: 11px; right: 13px; margin: 0; z-index: 2; pointer-events: none; transition: transform .25s cubic-bezier(.2,.8,.2,1); transform-origin: left top; }
.${X}zweef .${N}label { background: transparent; color: var(--on-surface-variant); font-size: .95rem; font-weight: 400; padding: 0 2px; }
.${X}zweef:focus-within .${N}kop, .${X}zweef:has(.${N}vak:not(:placeholder-shown)) .${N}kop { transform: translateY(-7px) scale(.82); }
.${X}zweef:focus-within .${N}label, .${X}zweef:has(.${N}vak:not(:placeholder-shown)) .${N}label { color: var(--primary); font-weight: 600; }
.${X}zweef .${N}vak { padding-top: 36px; scroll-padding-top: 36px; min-height: 104px; }

/* 2. Groeiende focuslijn met zachte glans */
.${X}lijn { position: relative; }
.${X}lijn .${N}vak:focus-visible { outline: none; border-color: var(--outline); box-shadow: 0 0 0 3px rgba(0, 81, 213, .14); }
.${X}lijn .${X}omlijn { position: relative; }
.${X}lijn .${X}omlijn::after { content: ""; position: absolute; left: 1px; right: 1px; bottom: 0; height: 3px; border-radius: 0 0 6px 6px; background: linear-gradient(90deg, var(--primary), var(--secondary), #316bf3); transform: scaleX(0); transform-origin: center; transition: transform .45s cubic-bezier(.2,.8,.2,1); pointer-events: none; }
.${X}lijn .${X}omlijn:focus-within::after { transform: scaleX(1); }

/* 3. Groeit mee met de tekst */
.${X}groei .${N}vak { min-height: 44px; resize: none; overflow-y: auto; max-height: 12rem; transition: height .18s ease-out, background-color .25s; }
.${X}groeitel { display: block; margin-top: 4px; font-size: .78rem; color: var(--on-surface-variant); }

/* 4. Schrijfpapier met regels */
.${X}papier { position: relative; border: 1px solid var(--outline); border-radius: 6px; background: var(--surface-lowest); overflow: hidden; }
.${X}papier::before { content: ""; position: absolute; top: 0; bottom: 0; left: 34px; width: 1px; background: rgba(0, 81, 213, .25); z-index: 1; pointer-events: none; }
.${X}papier .${N}vak { border: 0; border-radius: 0; background-color: transparent; line-height: 26px; padding: 8px 12px 8px 46px; background-image: repeating-linear-gradient(to bottom, transparent 0, transparent 25px, rgba(68, 70, 83, .16) 25px, rgba(68, 70, 83, .16) 26px); background-attachment: local; background-position: 0 8px; background-origin: padding-box; min-height: 130px; }
.${X}papier .${N}vak:focus-visible { outline: 2px solid var(--secondary); outline-offset: -2px; background-color: rgba(239, 244, 255, .5); }
.${X}papier:focus-within { border-color: var(--secondary); }

/* 5. AI-voorstel */
.${X}ai { margin-top: 8px; display: flex; flex-direction: column; gap: 8px; }
.${X}voorstel { position: relative; padding: 10px 12px 10px 14px; border: 1px solid var(--info-rand); border-radius: 8px; background: linear-gradient(135deg, #f4f7ff, #eef3ff); font-size: .88rem; overflow-wrap: anywhere; animation: ${X}in .5s cubic-bezier(.2,.8,.2,1) both; }
.${X}voorstel[hidden] { display: none; }
.${X}voorstel::before { content: ""; position: absolute; left: 0; top: 8px; bottom: 8px; width: 3px; border-radius: 2px; background: linear-gradient(180deg, var(--secondary), #316bf3); }
.${X}voorstel strong { display: block; margin-bottom: 4px; font-size: .74rem; letter-spacing: .04em; text-transform: uppercase; color: var(--primary); }
.${X}voorstel p { margin: 0 0 8px; }
.${X}acties { display: flex; flex-wrap: wrap; gap: 8px; }
.${X}acties .btn { min-height: 44px; }
@keyframes ${X}in { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }

/* 6. Tekstblokken */
.${X}blokken { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px; }
.${X}blok { min-height: 44px; max-width: 100%; padding: 0 14px; border: 1px solid var(--outline-variant); border-radius: 999px; background: var(--surface-lowest); color: var(--primary); font: inherit; font-size: .82rem; font-weight: 600; cursor: pointer; text-align: left; overflow-wrap: anywhere; transition: background-color .2s, border-color .2s, transform .2s; }
.${X}blok:hover { background: var(--surface-low); border-color: var(--secondary); }
.${X}blok:active { transform: scale(.97); }
.${X}blok:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
.${X}blokken-kop { margin: 10px 0 0; font-size: .74rem; font-weight: 700; letter-spacing: .04em; text-transform: uppercase; color: var(--on-surface-variant); }

/* 7. Live controle met statusregel */
.${X}status { display: flex; align-items: center; gap: 8px; min-height: 28px; margin-top: 6px; font-size: .8rem; color: var(--on-surface-variant); }
.${X}pil { flex: none; width: 18px; height: 18px; border-radius: 50%; border: 2px solid var(--outline); display: grid; place-items: center; transition: background-color .3s, border-color .3s, transform .3s cubic-bezier(.2,.8,.2,1); }
.${X}pil svg { width: 12px; height: 12px; fill: none; stroke: #fff; stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; opacity: 0; stroke-dasharray: 20; stroke-dashoffset: 20; transition: stroke-dashoffset .4s ease-out .1s, opacity .1s; }
.${X}ok .${X}pil { background: #047857; border-color: #047857; transform: scale(1.1); }
.${X}ok .${X}pil svg { opacity: 1; stroke-dashoffset: 0; }
.${X}ok .${N}vak { border-color: #047857; }
.${X}ok .${X}status { color: var(--succes-tekst); }

/* 8. Concept wordt bewaard */
.${X}bewaar { display: flex; align-items: center; gap: 8px; margin-top: 6px; min-height: 28px; font-size: .8rem; color: var(--on-surface-variant); }
.${X}punt { flex: none; width: 8px; height: 8px; border-radius: 50%; background: var(--outline); transition: background-color .3s; }
.${X}bezig .${X}punt { background: var(--secondary); animation: ${X}puls 1s ease-in-out infinite; }
.${X}klaar .${X}punt { background: #047857; }
@keyframes ${X}puls { 0%, 100% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.5); opacity: .55; } }
.${X}bezig .${N}vak { border-color: var(--secondary); }
`;

export const js = `(() => {
  const root = (el) => el.closest("[data-tv]");
  const groei = (ta) => {
    ta.style.height = "auto";
    ta.style.height = Math.min(ta.scrollHeight + 2, 192) + "px";
  };
  const timers = new WeakMap();
  const cursor = new WeakMap();
  const bewaarCursor = (ta) => cursor.set(ta, [ta.selectionStart, ta.selectionEnd]);
  ["focusout", "select", "keyup", "pointerup"].forEach((n) => document.addEventListener(n, (e) => {
    const ta = e.target;
    if (ta && ta.tagName === "TEXTAREA" && root(ta)) bewaarCursor(ta);
  }, true));
  const beoordeel = (ta) => {
    const r = root(ta); if (!r) return;
    if (ta.hasAttribute("data-tv-groei")) {
      groei(ta);
      const t = r.querySelector("[data-tv-regels]");
      if (t) { const n = ta.value.split("\\n").length; t.textContent = n + (n === 1 ? " regel" : " regels"); }
    }
    if (ta.hasAttribute("data-tv-eis")) {
      const ok = ta.value.trim() !== "";
      r.classList.toggle("${X}ok", ok);
      const s = r.querySelector("[data-tv-uitleg]");
      if (s) s.textContent = ok ? "Toelichting ingevuld." : "Een toelichting is verplicht bij afwijzen: de reden mag niet leeg zijn.";
    }
    if (ta.hasAttribute("data-tv-bewaar")) {
      r.classList.remove("${X}klaar"); r.classList.add("${X}bezig");
      const s = r.querySelector("[data-tv-bewaarstatus]");
      if (s) s.textContent = "Wijzigingen worden bewaard\\u2026";
      clearTimeout(timers.get(ta));
      timers.set(ta, setTimeout(() => {
        r.classList.remove("${X}bezig"); r.classList.add("${X}klaar");
        if (s) s.textContent = "Concept bewaard in deze administratie.";
      }, 900));
    }
  };
  document.addEventListener("input", (e) => {
    const ta = e.target;
    if (ta && ta.tagName === "TEXTAREA" && root(ta)) beoordeel(ta);
  });
  document.addEventListener("click", (e) => {
    const u = e.target.closest && e.target.closest("[data-tv-uitleg-knop]");
    if (u) {
      const rij = u.closest("[data-tv-fout]"), t = rij && rij.querySelector(".${N}uitlegtekst");
      if (t) { const open = t.hidden; t.hidden = !open; u.setAttribute("aria-expanded", String(open)); }
      return;
    }
    const b = e.target.closest && e.target.closest("[data-tv-blok],[data-tv-neem],[data-tv-weiger]");
    if (!b) return;
    const r = root(b); if (!r) return;
    const ta = r.querySelector("textarea"); if (!ta || ta.disabled) return;
    if (b.hasAttribute("data-tv-blok")) {
      const tekst = b.getAttribute("data-tv-blok");
      const opgeslagen = document.activeElement === ta ? [ta.selectionStart, ta.selectionEnd] : cursor.get(ta);
      const lengte = ta.value.length;
      const van = opgeslagen ? Math.min(opgeslagen[0], lengte) : lengte, tot = opgeslagen ? Math.min(opgeslagen[1], lengte) : van;
      const voor = ta.value.slice(0, van), na = ta.value.slice(tot);
      const sep = voor && !/\\s$/.test(voor) ? " " : "";
      const ach = na && !/^\\s/.test(na) ? " " : "";
      ta.value = voor + sep + tekst + ach + na;
      const pos = (voor + sep + tekst).length;
      ta.focus(); ta.setSelectionRange(pos, pos);
      beoordeel(ta);
    } else if (b.hasAttribute("data-tv-neem")) {
      const v = r.querySelector("[data-tv-voorstel]");
      ta.value = (ta.value.trim() ? ta.value.trimEnd() + "\\n" : "") + b.getAttribute("data-tv-neem");
      if (v) v.hidden = true;
      ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length);
      beoordeel(ta);
      const s = r.querySelector("[data-tv-aistatus]"); if (s) s.textContent = "Voorstel overgenomen; u kunt de tekst nog aanpassen.";
    } else {
      const v = r.querySelector("[data-tv-voorstel]"); if (v) v.hidden = true;
      const s = r.querySelector("[data-tv-aistatus]"); if (s) s.textContent = "Voorstel genegeerd.";
      ta.focus();
    }
  });
  document.addEventListener("im-herspeel", (e) => {
    const r = e.target.querySelector && e.target.querySelector("[data-tv]");
    if (!r) return;
    const v = r.querySelector("[data-tv-voorstel]"); if (v) v.hidden = false;
    const s = r.querySelector("[data-tv-aistatus]"); if (s) s.textContent = "";
  });
  document.querySelectorAll("textarea[data-tv-groei]").forEach(groei);
})();`;

export const sectie = {
  titel: "Tekstvak",
  doel: "Een invoerveld van meerdere regels (`<textarea>`) met dezelfde label-, hulp- en foutkoppeling als het Invoerveld, voor memo's, toelichtingen en berichten. Bestaand component in packages/ui (packages/ui/src/componenten/Invoer.tsx, export `Tekstvak`), maar het wordt nauwelijks gebruikt: 55 bestanden bouwen nog een losse `<textarea>` (o.a. apps/web/src/paginas/DeclaratiesPagina.tsx, apps/web/src/gemeenschap/RoomPage.tsx, apps/mobiel/src/Codes.tsx), waaronder 4 met een eigen lokale functie `Tekstvak` (BriefEnMemoPagina, CloudbindingPagina, JaarrekeningPagina, PraktijkControledossier). Het gedeelde `Tekstvak` wordt in geen enkel appbestand geïmporteerd; alleen de test packages/ui/src/verfijningen-componenten.test.tsx gebruikt het. Voor één regel is er het Invoerveld; voor een bericht met verzendknop het chatbericht.",
  kandidaat: false,
  bronbestand: "packages/ui/src/componenten/Invoer.tsx",
  exports: ["Tekstvak"],
  props: [
    ["label", "string", "Verplicht. Vormt de toegankelijke naam (`label for`)."],
    ["labelMeta", "ReactNode", "Korte meta rechts naast het label, bijvoorbeeld *Optioneel*."],
    ["labelZichtbaar", "boolean (true)", "Bij `false` is het label alleen voor schermlezers zichtbaar (tabelrij, filterbalk)."],
    ["hulptekst", "ReactNode", "Uitleg onder het vak; gekoppeld met `aria-describedby`. Bij een fout verborgen, tenzij `hulpBijFout`."],
    ["hulpBijFout", "boolean", "Standaard `false`: de hulptekst verdwijnt zolang er een fout is, zodat de foutmelding niet wordt herhaald (PASSKEY-COMP-2, F27)."],
    ["fout", "string | null", "Nederlandse foutmelding; zet `aria-invalid`, toont de badge *Ongeldige invoer* naast het label en koppelt de melding met `aria-describedby`."],
    ["grootte", "'normaal' | 'compact' (normaal)", "Compact verkleint tekst en opvulling, maar houdt de minimale hoogte van 44 px."],
    ["rows", "number (4)", "Aantal zichtbare regels. De hoogte groeit niet vanzelf met de tekst; de gebruiker kan hem wel uitrekken."],
    ["className", "string", "Klassen op de omhullende `div`."],
    ["ref", "Ref<HTMLTextAreaElement>", "Doorgegeven via `forwardRef`."],
    ["…textarea-props", "TextareaHTMLAttributes (zonder id)", "Alle overige eigenschappen (`value`, `onChange`, `disabled`, `placeholder`, `readOnly` …); let op: een eigen `aria-describedby` of `aria-invalid` vervangt nu de koppeling met hulp en fout, omdat `{...rest}` in `Tekstvak` na de samengevoegde waarde staat (bij `Invoerveld` staat `aria-describedby` na `{...rest}`)."],
  ],
  staten: [
    staat("Leeg met hulptekst", `<div class="${N}raster">${tv("Opmerking bij de factuur", { meta: "Optioneel", hulp: "Deze tekst staat op de factuur onder de regels. Houd het kort.", ph: "Bijvoorbeeld: levering in twee delen" })}</div>`, "Standaard `rows=4`, minimaal 44 px hoog. De hulptekst hangt via `aria-describedby` aan het vak."),
    staat("Gevuld met meerdere regels", `<div class="${N}raster">${tv("Toelichting op de afwijking", { waarde: memo, hulp: "Wordt bewaard bij de boeking." })}</div>`, "Regeleinden blijven behouden; lange woorden breken af in plaats van uit het vak te lopen."),
    staat("Fout", `<div class="${N}raster">${tv("Reden van afwijzing", { fout: "Vul een reden in; zonder toelichting kan de declaratie niet worden afgewezen.", hulp: "De indiener ziet deze tekst.", rows: 3 })}</div>`, "Rode rand van 2 px en lichte rode vulling, de badge *Ongeldige invoer* naast het label en de melding met icoon; `aria-invalid` en `aria-describedby` naar de fout; de hulptekst is bij een fout verborgen en staat niet in `aria-describedby` (`hulpBijFout`, standaard uit, PASSKEY-COMP-2). `role=\"alert\"` op de melding en de knop *Uitleg bij deze fout* (44 px, `aria-expanded`) zoals `VeldFout`; de popover is hier vereenvoudigd tot een uitklapregel."),
    staat("Compact", `<div class="${N}raster">${tv("Notitie bij de regel", { compact: true, rows: 2, waarde: "Controleer de btw-code bij deze post." })}</div>`, "`grootte=\"compact\"`: kleinere tekst (verticale opvulling blijft 8 px, zoals `py-2` in de code) voor tabelrijen en zijpanelen; de hoogte blijft minstens 44 px."),
    staat("Uitgeschakeld", `<div class="${N}raster">${tv("Toelichting (alleen lezen voor uw rol)", { uit: true, waarde: "Deze periode is afgesloten; de toelichting kan niet meer worden aangepast.", hulp: "Vraag de eigenaar om de periode te heropenen." })}</div>`, "Gedempte vulling en tekst, `cursor: not-allowed`, niet focusbaar en niet uitrekbaar; de reden staat in de hulptekst."),
    staat("Focus (toetsenbord)", `<div class="${N}raster">${tv("Memo bij de klant", { cls: N + "focus", waarde: "Bel na 1 december over de openstaande offerte.", rows: 3 })}</div>`, "Zichtbare focusring van 2 px in de secundaire kleur en een lichtere vulling; contrast voldoet aan AA."),
    staat("Label verborgen (tabelrij)", `<table class="${N}tabel"><thead><tr><th scope="col">Factuur</th><th scope="col">Opmerking</th></tr></thead><tbody><tr><td>2026-0114</td><td>${tv("Opmerking bij factuur 2026-0114", { zichtbaar: false, compact: true, rows: 2, waarde: "Betaald via de bank." })}</td></tr><tr><td>2026-0115</td><td>${tv("Opmerking bij factuur 2026-0115", { zichtbaar: false, compact: true, rows: 2 })}</td></tr></tbody></table>`, "`labelZichtbaar=false`: het label blijft voor schermlezers bestaan (`sr-only`), de kolomkop doet het zichtbare werk."),
    staat("Smal scherm (320 px)", `<div class="${N}smal">${tv("Opmerking bij de betaalopdracht aan een leverancier", { meta: "Optioneel", hulp: "Lange hulpteksten breken af binnen het vak van de ouder.", waarde: "Graag betalen vóór de eerste werkdag van het nieuwe kwartaal, anders vervalt de korting." })}</div>`, "Altijd de volle breedte van de ouder; het label staat boven het vak en meta en badge schuiven naar een tweede regel. Geen horizontaal scrollen."),
  ],
  verbeterpunten: [
    "Voorstel: de 55 losse `<textarea>`-bouwsels vervangen door het gedeelde `Tekstvak`. De vier lokale kopieën (BriefEnMemoPagina, CloudbindingPagina, JaarrekeningPagina, PraktijkControledossier) wijken af in randkleur, opvulling en lettertype, en geen van de vier heeft de badge *Ongeldige invoer* of de volledige koppeling van hulp en fout (BriefEnMemoPagina en JaarrekeningPagina hebben geen hulp- of foutkoppeling); het gedeelde component heeft label, hulp, fout en 44 px al goed.",
    "Voorstel: een optionele `automatischeHoogte` (het vak groeit tot een maximum mee met de tekst) en een optionele `maxTekens` met teller (*character count*, GOV.UK) als bewuste, aparte props; nu bestaat geen van beide in `Tekstvak`.",
    "Voorstel: de bestaande regel `tekstvak` in `controleer-gebruik.mjs` (blokkeert al een nieuwe losse `<textarea>` in apps/web/src; de basislijn mag alleen krimpen) uitbreiden naar `packages/ui` (o.a. TipPromptKaart.tsx) en naar apps/mobiel, en de basislijn actief afbouwen.",
    "Voorstel: in `Tekstvak` `{...rest}` vóór `aria-describedby` en `aria-invalid` zetten, zoals `Invoerveld` doet; nu verdwijnt de koppeling met hulp en fout zodra een aanroeper zelf `aria-describedby` meegeeft (defect in Invoer.tsx, buiten deze sectie).",
  ],
};

const jv = (v) => `<div class="${X}vol">${v}</div>`;

export const varianten = [
  variant("Zwevend label", `<div class="${X}vol ${X}zweef" data-tv>${tv("Toelichting bij de boeking", { pre: X, ph: " ", rows: 4, hulp: "Het label schuift omhoog zodra u typt of het vak aanraakt." })}</div>`, "Het label ligt als aanwijzing in het lege vak en schuift bij focus of tekst rustig omhoog (transform). Het blijft een echt `label for`, ook met schermlezer."),
  variant("Groeiende focuslijn", `<div class="${X}vol ${X}lijn" data-tv>${tv("Opmerking voor de klant", { pre: X, rows: 3, hulp: "Een lijn groeit vanuit het midden onder het vak.", waarde: "", ph: "Schrijf hier uw opmerking" }).replace(`<textarea`, `<div class="${X}omlijn"><textarea`).replace(`</textarea>`, `</textarea></div>`)}</div>`, "Bij focus loopt een blauwe lijn van het midden naar de randen en komt een zachte ring om het vak. Alleen transform en kleur; ook zichtbaar met het toetsenbord."),
  variant("Groeit mee met de tekst", `<div class="${X}vol ${X}groei" data-tv>${tv("Memo bij de dossiercontrole", { pre: X, rows: 1, data: "data-tv-groei", waarde: "Eerst de bankmutaties van oktober afstemmen.\nDaarna de openstaande inkoopfacturen nalopen.", hulp: "Begint op één regel en groeit tot ongeveer acht regels, daarna scrolt het vak.", voet: `<span class="${X}groeitel" data-tv-regels aria-live="polite">2 regels</span>` })}</div>`, "Voorstel voor `automatischeHoogte`: de hoogte volgt de inhoud tot een maximum. De regelteller meldt het aantal regels; dit is geen tekenteller."),
  variant("Schrijfpapier met regels", `<div class="${X}vol" data-tv>${tv("Aantekeningen bij het gesprek", { pre: X, rows: 5, waarde: "Klant wil per 1 januari overstappen op maandelijkse btw-aangifte.\nBank- en kasstukken komen via de scaninbox.\nOfferte volgt na akkoord op het werkplan." }).replace(`<textarea`, `<div class="${X}papier"><textarea`).replace(`</textarea>`, `</textarea></div>`)}</div>`, "Voor memo's en dossieraantekeningen: lichte regels lopen mee met de tekst (de achtergrond scrolt mee) en een dunne kantlijn geeft rust. De tekst blijft gewone invoer."),
  variant("AI-voorstel overnemen", `<div class="${X}vol" data-tv>${tv("Brief aan de klant", { pre: X, rows: 3, hulp: "De assistent stelt een tekst voor; u beslist en verstuurt zelf.", ph: "Schrijf of neem het voorstel over" })}<div class="${X}ai"><div class="${X}voorstel" data-tv-voorstel><strong>Voorstel van de assistent</strong><p>Beste klant, voor de btw-aangifte missen nog twee bonnetjes. Kunt u die deze week aanleveren?</p><div class="${X}acties"><button type="button" class="btn btn-primary" data-tv-neem="Beste klant, voor de btw-aangifte missen nog twee bonnetjes. Kunt u die deze week aanleveren?">Overnemen</button><button type="button" class="btn btn-secondary" data-tv-weiger>Negeren</button></div></div><p class="note" data-tv-aistatus aria-live="polite"></p></div></div>`, "De assistent stelt alleen een tekst voor; niets wordt zelf ingevuld of verzonden. Overnemen zet de tekst in het vak, waar u hem kunt aanpassen. Het voorstel bevat geen bedragen."),
  variant("Tekstblokken invoegen", `<div class="${X}vol" data-tv>${tv("Bericht bij de herinnering", { pre: X, rows: 3, waarde: "Beste meneer De Boer,", hulp: "Kies een standaardzin; die komt op de plek van de cursor (of achteraan als u er nog niet in hebt geklikt)." })}<p class="${X}blokken-kop">Standaardzinnen</p><div class="${X}blokken" role="group" aria-label="Standaardzinnen invoegen"><button type="button" class="${X}blok" data-tv-blok="Wij ontvangen graag uw reactie binnen veertien dagen.">Reactietermijn</button><button type="button" class="${X}blok" data-tv-blok="Bij vragen kunt u contact met ons opnemen.">Vragen</button><button type="button" class="${X}blok" data-tv-blok="Met vriendelijke groet,">Afsluiting</button></div></div>`, "Chips van 44 px voegen een vaste zin in op de plek van de cursor en zetten de focus terug in het vak; werkt met aanraking, muis en toetsenbord."),
  variant("Verplichte toelichting met live controle", `<div class="${X}vol" data-tv>${tv("Reden van afwijzing", { pre: X, rows: 3, data: "data-tv-eis", meta: "Verplicht", ph: "Waarom wijst u deze declaratie af?", voet: `<p class="${X}status" aria-live="polite"><span class="${X}pil" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M3.5 8.5l3 3 6-7"/></svg></span><span data-tv-uitleg>Een toelichting is verplicht bij afwijzen: de reden mag niet leeg zijn.</span></p>` })}</div>`, "De statusregel volgt de regel van het product (de reden mag na `trim` niet leeg zijn; zie AfkeurDialoog) en meldt tijdens het typen of de toelichting is ingevuld; het vinkje komt erbij en de rand wordt groen, de tekst zegt het ook. Er verschijnt geen foutmelding voordat u iets hebt gedaan."),
  variant("Concept bewaren", `<div class="${X}vol" data-tv>${tv("Dossiermemo", { pre: X, rows: 4, data: "data-tv-bewaar", waarde: "Jaarrekening 2025 is besproken; de klant wil een voorstel voor de toelichting.", hulp: "Stop even met typen en het concept wordt bewaard.", voet: `<p class="${X}bewaar ${X}klaar"><span class="${X}punt" aria-hidden="true"></span><span data-tv-bewaarstatus role="status">Concept bewaard in deze administratie.</span></p>` })}</div>`, "Een stip en een regel tonen de stand: bezig met bewaren terwijl u typt (de stip pulseert alleen dan), daarna *Concept bewaard*. De tekst zegt het ook; niets wordt verzonden."),
];
