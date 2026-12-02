// Avatar: twee varianten met diepte (verzoek operator 25-11-2026). 1. Een overlappende groep waarin elke avatar in een
// ring van het vlak zit (de ring scheidt ze van elkaar) en bij aanwijzen, focus of keuze naar voren komt. 2. Een
// profielkaart die uit de avatar opkomt en boven de lopende tekst zweeft. Schaduwen zijn tweelaags met #0f2a5c op lage
// dekking (de themalaag maakt er --immersie-schaduw van); de hogere schaduw staat vooraf op ::after en alleen
// opacity en transform bewegen. Dezelfde basis als de toestanden van Avatar (nw-avatar-*, nieuw/avatar.mjs).
import { diepte } from "../runtime.mjs";

const initialen = (naam) => {
  const w = String(naam || "").trim().split(/\s+/).filter(Boolean);
  if (!w.length) return "";
  if (w.length === 1) return w[0].slice(0, 2).toUpperCase();
  return (w[0][0] + w[w.length - 1][0]).toUpperCase();
};
const STAND = { online: "online", afwezig: "afwezig", bezig: "niet storen", offline: "offline" };
const TONEN = ["t1", "t2", "t3", "t4"];
const toon = (naam) => TONEN[[...String(naam || "")].reduce((a, c) => a + c.charCodeAt(0), 0) % TONEN.length];
const av = (naam, { s = 40, status = "", decor = false } = {}) =>
  `<span class="nw-avatar-av nw-avatar-${toon(naam)}" style="--s:${s}px" ${decor ? 'aria-hidden="true"' : `role="img" aria-label="${naam}${status ? `, ${STAND[status]}` : ""}"`}><span class="nw-avatar-tekst" aria-hidden="true">${initialen(naam)}</span>${status ? `<i class="nw-avatar-dot nw-avatar-${status}" aria-hidden="true"></i>` : ""}</span>`;

export const css = `
.im-d-avatar-bord {
  --im-d-avatar-grond: light-dark(var(--surface-low), var(--surface-lowest));
  --im-d-avatar-vlak: light-dark(var(--surface-lowest), var(--surface-high));
  --im-d-avatar-rand: light-dark(transparent, color-mix(in srgb, var(--on-surface) 12%, transparent));
  position: relative; box-sizing: border-box; width: 100%; min-width: 0; min-height: 330px; padding: 14px; overflow: hidden;
  border: 1px solid var(--outline-variant); border-radius: 12px; background: var(--im-d-avatar-grond); font-size: .86rem; text-align: left;
}
.im-d-avatar-bord.im-d-avatar-kompakt { min-height: 0; }
.im-d-avatar-bord :focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.im-d-avatar-bord p { margin: 0; }
.im-d-avatar-kop { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 6px 10px; margin-bottom: 12px; }
.im-d-avatar-kop strong { font-size: .95rem; }

/* De ring: een schijf in de kleur van het vlak rond elke avatar. Hij scheidt de overlappende avatars en draagt de schaduw. */
.im-d-avatar-ring { position: relative; display: inline-flex; flex: none; padding: 3px; border-radius: 50%; background: var(--im-d-avatar-vlak); box-shadow: 0 1px 2px #0f2a5c26, 0 2px 6px #0f2a5c1f; pointer-events: none; }
.im-d-avatar-ring::after { content: ""; position: absolute; inset: 0; border-radius: 50%; box-shadow: 0 4px 8px #0f2a5c1f, 0 12px 28px #0f2a5c26; opacity: 0; transition: opacity .25s ease; pointer-events: none; }

/* Variant 1: de groep. */
.im-d-avatar-paneel { padding: 14px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--im-d-avatar-vlak); box-shadow: inset 0 1px 0 var(--im-d-avatar-rand), 0 1px 2px #0f2a5c15, 0 1px 3px #0f2a5c1a; }
.im-d-avatar-groep { display: flex; align-items: center; margin: 0; padding: 10px 4px 12px; list-style: none; max-width: 100%; }
.im-d-avatar-groep > li { position: relative; z-index: 1; flex: none; }
/* De klikvlakken (44 px) liggen naast elkaar; alleen de ring van 52 px overlapt de buurman en vangt geen aanwijzer. */
.im-d-avatar-groep > li:has(.im-d-avatar-pil:hover), .im-d-avatar-groep > li:has(.im-d-avatar-pil:focus-visible), .im-d-avatar-groep > li:has(.im-d-avatar-pil[aria-pressed="true"]) { z-index: 5; }
.im-d-avatar-pil { display: inline-flex; align-items: center; justify-content: center; width: 44px; height: 44px; padding: 0; border: 0; border-radius: 50%; background: transparent; color: inherit; font: inherit; cursor: pointer; transition: transform .25s cubic-bezier(.2,.8,.2,1); }
.im-d-avatar-pil:hover, .im-d-avatar-pil:focus-visible, .im-d-avatar-pil[aria-pressed="true"] { transform: translateY(-4px); }
.im-d-avatar-pil:hover .im-d-avatar-ring::after, .im-d-avatar-pil:focus-visible .im-d-avatar-ring::after, .im-d-avatar-pil[aria-pressed="true"] .im-d-avatar-ring::after { opacity: 1; }
.im-d-avatar-pil:active { transform: translateY(0) scale(.96); }
.im-d-avatar-pil:active .im-d-avatar-ring::after { opacity: 0; }
.im-d-avatar-pil[aria-pressed="true"] .im-d-avatar-ring { outline: 2px solid var(--primary); outline-offset: 0; }
.im-d-avatar-teller { display: inline-flex; align-items: center; justify-content: center; width: 44px; height: 44px; }
.im-d-avatar-vh { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.im-d-avatar-wie { display: grid; gap: 2px; min-height: 2.8em; padding-top: 8px; border-top: 1px solid var(--outline-variant); overflow-wrap: break-word; }
.im-d-avatar-wie small { color: var(--on-surface-variant); font-size: .78rem; }

/* Variant 2: rijen met profielkaart. */
.im-d-avatar-rijen { margin: 0; padding: 0; list-style: none; display: grid; gap: 2px; }
.im-d-avatar-rijen > li { position: relative; }
.im-d-avatar-rijknop { display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: center; gap: 12px; width: 100%; min-height: 56px; box-sizing: border-box; padding: 6px 8px; border: 1px solid transparent; border-radius: 10px; background: transparent; color: var(--on-surface); font: inherit; text-align: left; cursor: pointer; transition: background-color .2s ease; }
.im-d-avatar-rijknop:hover, .im-d-avatar-rijknop[aria-expanded="true"] { background: var(--im-d-avatar-vlak); border-color: var(--outline-variant); }
.im-d-avatar-rijknop .im-d-avatar-ring { transition: transform .25s cubic-bezier(.2,.8,.2,1); }
.im-d-avatar-rijknop:hover .im-d-avatar-ring, .im-d-avatar-rijknop:focus-visible .im-d-avatar-ring, .im-d-avatar-rijknop[aria-expanded="true"] .im-d-avatar-ring { transform: translateY(-2px); }
.im-d-avatar-rijknop:hover .im-d-avatar-ring::after, .im-d-avatar-rijknop:focus-visible .im-d-avatar-ring::after, .im-d-avatar-rijknop[aria-expanded="true"] .im-d-avatar-ring::after { opacity: 1; }
.im-d-avatar-tekst { display: grid; gap: 1px; min-width: 0; line-height: 1.3; }
.im-d-avatar-tekst strong { font-size: .9rem; overflow-wrap: break-word; }
.im-d-avatar-tekst span { color: var(--on-surface-variant); font-size: .78rem; overflow-wrap: break-word; }
.im-d-avatar-kaart { position: absolute; left: 0; z-index: 6; box-sizing: border-box; width: min(300px, 100%); padding: 14px; border: 1px solid var(--outline-variant); border-radius: 12px; background: var(--im-d-avatar-vlak); box-shadow: inset 0 1px 0 var(--im-d-avatar-rand), 0 4px 8px #0f2a5c1a, 0 12px 28px #0f2a5c26; transform-origin: 30px 0; animation: im-d-avatar-kom .38s cubic-bezier(.2,.8,.2,1); }
.im-d-avatar-kaart[hidden] { display: none; }
.im-d-avatar-kaart.im-d-avatar-boven { transform-origin: 30px 100%; animation-name: im-d-avatar-komboven; }
.im-d-avatar-kaart::before { content: ""; position: absolute; left: 30px; top: -7px; width: 12px; height: 12px; box-sizing: border-box; background: var(--im-d-avatar-vlak); border-left: 1px solid var(--outline-variant); border-top: 1px solid var(--outline-variant); transform: translateX(-50%) rotate(45deg); }
.im-d-avatar-kaart.im-d-avatar-boven::before { top: auto; bottom: -7px; transform: translateX(-50%) rotate(225deg); }
.im-d-avatar-kaart-kop { display: flex; align-items: center; gap: 12px; margin-bottom: 10px; }
.im-d-avatar-kaart-kop > span:last-child { display: grid; gap: 1px; min-width: 0; line-height: 1.3; }
.im-d-avatar-kaart-kop strong { font-size: .95rem; overflow-wrap: break-word; }
.im-d-avatar-kaart-kop small { color: var(--on-surface-variant); font-size: .78rem; overflow-wrap: break-word; }
.im-d-avatar-kaart-stand { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 8px; margin-bottom: 12px; color: var(--on-surface-variant); font-size: .8rem; }
.im-d-avatar-kaart-acties { display: flex; flex-wrap: wrap; gap: 6px 8px; }
.im-d-avatar-kaart-acties .btn { flex: 1 1 auto; }
.im-d-avatar-voet { margin-top: 12px; color: var(--on-surface-variant); font-size: .8rem; }
@keyframes im-d-avatar-kom { from { opacity: 0; transform: translateY(-8px) scale(.94); } to { opacity: 1; transform: none; } }
@keyframes im-d-avatar-komboven { from { opacity: 0; transform: translateY(8px) scale(.94); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) {
  .im-d-avatar-kaart { animation: none; }
  .im-d-avatar-pil, .im-d-avatar-ring::after, .im-d-avatar-rijknop .im-d-avatar-ring { transition: none; }
}
`;

export const js = `
(() => {
  // Variant 1: een avatar kiezen toont wie het is; een tweede klik heft de keuze op.
  document.addEventListener("click", (e) => {
    const pil = e.target.closest(".im-d-avatar-pil");
    if (!pil) return;
    const bord = pil.closest(".im-d-avatar-bord");
    const aan = pil.getAttribute("aria-pressed") !== "true";
    bord.querySelectorAll(".im-d-avatar-pil[aria-pressed='true']").forEach((p) => p.setAttribute("aria-pressed", "false"));
    pil.setAttribute("aria-pressed", String(aan));
    const uit = bord.querySelector("[data-im-d-avatar-wie]");
    uit.innerHTML = "";
    const a = document.createElement("strong");
    const b = document.createElement("small");
    a.textContent = aan ? pil.dataset.naam : "Kies een deelnemer";
    b.textContent = aan ? pil.dataset.rol : "Elke avatar ligt in een eigen ring boven zijn voorganger.";
    uit.append(a, b);
  });

  // Variant 2: de profielkaart komt op onder of boven de rij, waar zij past (met ruimte voor de schaduw), en sluit met Escape of een klik ernaast.
  const kijkers = new WeakMap();
  const sluit = (bord, terug) => {
    const open = bord.querySelector(".im-d-avatar-rijknop[aria-expanded='true']");
    if (!open) return;
    open.setAttribute("aria-expanded", "false");
    bord.querySelector("#" + open.getAttribute("aria-controls")).hidden = true;
    bord.style.minHeight = "";
    if (terug) open.focus({ preventScroll: true });
  };
  const plaats = (bord, knop) => {
    const kaart = bord.querySelector("#" + knop.getAttribute("aria-controls"));
    bord.style.minHeight = "";
    const li = knop.parentElement;
    const b = bord.getBoundingClientRect(), l = li.getBoundingClientRect(), h = kaart.offsetHeight;
    const onder = l.bottom - b.top + 6 + h + 32 <= bord.clientHeight;
    const boven = l.top - b.top - 6 - h >= 20;
    const naarBoven = !onder && boven;
    const tekort = Math.ceil(l.bottom - b.top + 6 + h + 32 - bord.clientHeight);
    if (!onder && !boven && tekort > 0) bord.style.minHeight = bord.offsetHeight + tekort + "px";
    kaart.classList.toggle("im-d-avatar-boven", naarBoven);
    kaart.style.top = naarBoven ? -(h + 6) + "px" : li.offsetHeight + 6 + "px";
  };
  const toon = (bord, knop) => {
    sluit(bord, false);
    bord.querySelector("#" + knop.getAttribute("aria-controls")).hidden = false;
    plaats(bord, knop);
    knop.setAttribute("aria-expanded", "true");
    const f = bord.querySelector("#" + knop.getAttribute("aria-controls") + " button");
    if (f) f.focus({ preventScroll: true });
    if (window.ResizeObserver && !kijkers.has(bord)) {
      let breed = bord.clientWidth;
      const ro = new ResizeObserver(() => {
        if (bord.clientWidth === breed) return;
        breed = bord.clientWidth;
        const open = bord.querySelector(".im-d-avatar-rijknop[aria-expanded='true']");
        if (open) plaats(bord, open);
      });
      ro.observe(bord);
      kijkers.set(bord, ro);
    }
  };
  const sluitAlle = (behalve, terug) => {
    document.querySelectorAll(".im-d-avatar-profiel").forEach((bord) => {
      if (bord !== behalve) sluit(bord, terug && bord.contains(document.activeElement));
    });
  };
  document.addEventListener("click", (e) => {
    const bord = e.target.closest(".im-d-avatar-profiel");
    sluitAlle(bord, false);
    if (!bord) return;
    const knop = e.target.closest(".im-d-avatar-rijknop");
    if (knop) {
      if (knop.getAttribute("aria-expanded") === "true") sluit(bord, true); else toon(bord, knop);
      return;
    }
    if (e.target.closest("[data-im-d-avatar-sluit]")) { sluit(bord, true); return; }
    if (!e.target.closest(".im-d-avatar-kaart")) sluit(bord, false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const open = document.querySelector(".im-d-avatar-rijknop[aria-expanded='true']");
    if (!open) return;
    const bord = open.closest(".im-d-avatar-profiel");
    e.preventDefault();
    sluit(bord, bord.contains(document.activeElement) || document.activeElement === document.body);
  });
  document.addEventListener("im-herspeel", (e) => {
    const bord = e.target.querySelector && e.target.querySelector(".im-d-avatar-profiel");
    if (!bord) return;
    sluit(bord, false);
    const eerste = bord.querySelector(".im-d-avatar-rijknop");
    setTimeout(() => { if (e.target.classList.contains("im-actief")) toon(bord, eerste); }, 350);
  });
})();
`;

const MENSEN = [
  ["Sanne de Vries", "Accountant, Van der Heijden Administratie", "online"],
  ["Mehmet Yıldız", "Boekhouder, Bakkerij De Korenschoof BV", "afwezig"],
  ["Fleur Bakker", "Eigenaar, Bakkerij De Korenschoof BV", "online"],
  ["Jeroen Smit", "Fiscalist, Van der Heijden Administratie", "offline"],
];

const groep = `<div class="im-d-avatar-bord im-d-avatar-kompakt">
<div class="im-d-avatar-paneel">
<div class="im-d-avatar-kop"><strong>Deelnemers Experthulp</strong><span class="badge badge-neutraal">7 personen</span></div>
<ul class="im-d-avatar-groep" aria-label="Deelnemers: 7 personen">${MENSEN.map(
  ([n, r, s], i) =>
    `<li style="--i:${i}"><button type="button" class="im-d-avatar-pil" aria-pressed="false" aria-label="${n}, ${STAND[s]}" data-naam="${n}" data-rol="${r}, ${STAND[s]}"><span class="im-d-avatar-ring">${av(n, { s: 46, status: s })}</span></button></li>`,
).join("")}<li style="--i:4"><span class="im-d-avatar-teller"><span class="im-d-avatar-ring"><span class="nw-avatar-av nw-avatar-plus" style="--s:46px" role="img" aria-label="en 3 anderen"><span aria-hidden="true">+3</span></span></span></span></li></ul>
<div class="im-d-avatar-wie" data-im-d-avatar-wie aria-live="polite"><strong>Kies een deelnemer</strong><small>Elke avatar ligt in een eigen ring boven zijn voorganger.</small></div>
</div>
</div>`;

const RIJEN = [
  ["Thijs de Boer", "Boekhouder, Bakkerij De Korenschoof BV", "online", "Online", "09:41 · Heeft factuur 2026-0145 beoordeeld en laten staan als voorstel.", "Antwoordt meestal binnen een uur."],
  ["Anouk Visser", "Controller, Visser Techniek B.V.", "afwezig", "Afwezig tot 14:00", "09:12 · Vraagt om de bankmutaties van oktober te controleren.", "Reageert vanmiddag weer op berichten."],
  ["Lotte Mulder", "Medewerker administratie", "bezig", "Niet storen", "08:50 · Heeft de btw-aangifte als concept klaargezet voor akkoord.", "Meldingen staan uit tot 12:00."],
];

const kaarten = `<div class="im-d-avatar-bord im-d-avatar-profiel">
<div class="im-d-avatar-kop"><strong>Berichten van vandaag</strong><span class="badge badge-info">3 nieuw</span></div>
<ul class="im-d-avatar-rijen">${RIJEN.map(
  ([n, r, s, st, bericht, antw], i) =>
    `<li><button type="button" class="im-d-avatar-rijknop" aria-haspopup="dialog" aria-expanded="false" aria-controls="im-d-avatar-k${i}"><span class="im-d-avatar-ring">${av(n, { s: 40, status: s, decor: true })}</span><span class="im-d-avatar-tekst"><strong>${n}<span class="im-d-avatar-vh">, ${STAND[s]}</span></strong><span>${bericht}</span></span></button>
<div class="im-d-avatar-kaart" id="im-d-avatar-k${i}" role="dialog" aria-labelledby="im-d-avatar-n${i}" hidden><div class="im-d-avatar-kaart-kop"><span class="im-d-avatar-ring">${av(n, { s: 48, status: s, decor: true })}</span><span><strong id="im-d-avatar-n${i}">${n}</strong><small>${r}</small></span></div><p class="im-d-avatar-kaart-stand"><span class="badge ${s === "online" ? "badge-succes" : "badge-aandacht"}">${st}</span><span>${antw}</span></p><div class="im-d-avatar-kaart-acties"><button type="button" class="btn btn-secondary">Bericht schrijven</button><button type="button" class="btn btn-text" data-im-d-avatar-sluit>Sluiten</button></div></div></li>`,
).join("")}</ul>
<p class="im-d-avatar-voet">Voorstellen wachten op akkoord van een mens; er is niets geboekt of verzonden.</p>
</div>`;

export const varianten = [
  diepte(
    "Groep in ringen",
    groep,
    "Elke avatar ligt in een ring in de kleur van het paneel, met een zachte tweelaagse schaduw: zo staan de overlappende gezichten los van elkaar en ligt elke avatar boven de vorige. Aanwijzen, focus of kiezen tilt de avatar op met een hogere schaduw en toont naam en rol in tekst; indrukken zakt terug. Gebruik haar voor deelnemerslijsten waar overlap ruimte spaart.",
  ),
  diepte(
    "Profielkaart die opkomt",
    kaarten,
    "De avatar tilt op en een profielkaart komt eronder of erboven op (waar ruimte is), met de schaduw van een zwevend paneel boven de lopende tekst; de kaart is dicht en niet doorzichtig, zodat de tekst leesbaar blijft. De stand staat ook in woorden. Escape of een klik ernaast sluit en de focus keert terug naar de avatar. Gebruik haar voor een snel profiel zonder de pagina te verlaten.",
  ),
];
