// Aanvullende immersieve varianten van Keuzekaarten (radiokaarten). Klassen: .im-x-keuzekaarten-
import { variant } from "../runtime.mjs";

const p = "im-x-keuzekaarten-";
const zacht = "cubic-bezier(.2,.8,.2,1)";

export const css = `
@property --${p}hoek { syntax: "<angle>"; inherits: false; initial-value: 0deg; }
.${p}set { width: 100%; max-width: 420px; border: 0; margin: 0; padding: 0; min-width: 0; text-align: left; }
.${p}set legend { font-weight: 700; margin-bottom: 8px; color: var(--on-surface); }
.${p}rooster { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(150px, 100%), 1fr)); gap: 10px; }
.${p}kaart { position: relative; display: block; min-width: 0; padding: 12px 12px 12px 40px; border: 2px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); cursor: pointer; overflow-wrap: break-word; transition: border-color .45s ${zacht}, background-color .45s ${zacht}; }
.${p}kaart:hover { border-color: var(--outline); }
.${p}kaart input { position: absolute; left: 12px; top: 14px; width: 18px; height: 18px; margin: 0; accent-color: var(--primary); }
.${p}kaart strong { display: block; font-size: .9rem; color: var(--on-surface); }
.${p}kaart p { margin: 2px 0 0; font-size: .8rem; color: var(--on-surface-variant); }
.${p}kaart:has(input:focus-visible) { outline: 3px solid var(--secondary); outline-offset: 2px; }
.${p}kaart:has(input:checked) { border-color: var(--primary); background: var(--surface-low); }
/* 1. Rand tekent zich */
.${p}rand:has(input:checked) { border-color: transparent; }
.${p}rand::before { content: ""; position: absolute; inset: -2px; border-radius: 8px; padding: 2px; background: conic-gradient(from -90deg, var(--primary) var(--${p}hoek), transparent 0); -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask-composite: exclude; opacity: 0; pointer-events: none; }
.${p}rand:has(input:checked)::before { opacity: 1; animation: ${p}omtrek .7s ${zacht} forwards; }
@keyframes ${p}omtrek { from { --${p}hoek: 0deg; } to { --${p}hoek: 360deg; } }
/* 2. Getekend vinkje */
.${p}vk { padding-left: 12px; padding-right: 44px; }
.${p}vk input { left: auto; right: 12px; opacity: 0; }
.${p}vk svg { position: absolute; right: 12px; top: 12px; width: 22px; height: 22px; }
.${p}vk svg circle { fill: var(--surface-lowest); stroke: var(--outline); stroke-width: 1.5; transition: fill .45s ${zacht}, stroke .45s ${zacht}; }
.${p}vk svg path { fill: none; stroke: #fff; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 14; stroke-dashoffset: 14; transition: stroke-dashoffset .45s ${zacht} .1s; }
.${p}vk:has(input:checked) svg circle { fill: var(--primary); stroke: var(--primary); }
.${p}vk:has(input:checked) svg path { stroke-dashoffset: 0; }
/* 3. Toelichting verschijnt */
.${p}meer { display: block; margin-top: 8px; padding-top: 8px; border-top: 1px solid var(--outline-variant); font-size: .78rem; color: var(--on-surface-variant); opacity: .0; transform: translateY(-4px); transition: opacity .45s ease, transform .5s ${zacht}; }
.${p}kaart:has(input:checked) .${p}meer { opacity: 1; transform: none; }
/* 4. Aanbevolen */
.${p}lint { display: inline-block; margin-left: 6px; padding: 1px 7px; border-radius: 4px; background: var(--succes-vlak); border: 1px solid var(--succes-rand); color: var(--succes-tekst); font-size: .75rem; font-weight: 700; vertical-align: 1px; position: relative; overflow: hidden; }
.${p}lint::after { content: ""; position: absolute; inset: 0; background: linear-gradient(100deg, transparent 30%, rgba(255,255,255,.9) 50%, transparent 70%); transform: translateX(-110%); transition: transform 0s; }
.${p}kaart:hover .${p}lint::after, .${p}kaart:has(input:focus-visible) .${p}lint::after { transform: translateX(110%); transition: transform .9s ${zacht}; }
/* 5. Pictogram */
.${p}pic { padding-left: 12px; display: grid; grid-template-columns: 40px minmax(0, 1fr); gap: 2px 10px; align-items: center; }
.${p}pic input { left: auto; right: 10px; top: 10px; }
.${p}pic .${p}ico { grid-row: span 2; display: grid; place-items: center; width: 40px; height: 40px; border-radius: 10px; background: var(--surface-container); color: var(--primary); transition: transform .5s ${zacht}, background-color .45s ${zacht}, color .45s ${zacht}; }
.${p}pic strong, .${p}pic p { padding-right: 22px; }
.${p}pic .${p}ico svg { width: 22px; height: 22px; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }
.${p}pic:has(input:checked) .${p}ico { background: var(--primary); color: #fff; transform: rotate(-6deg) scale(1.06); }
/* 6. Fout */
.${p}fout { margin: 8px 0 0; color: var(--error); font-size: .82rem; opacity: 0; transform: translateY(-4px); transition: opacity .4s ease, transform .45s ${zacht}; }
.${p}set.${p}mis .${p}fout, .${p}set.${p}ok .${p}fout { opacity: 1; transform: none; }
.${p}set.${p}mis .${p}kaart:not(:has(input:checked)) { border-color: var(--kritiek-rand); }
.${p}set.${p}mis .${p}rooster { animation: ${p}duw .5s ${zacht}; }
@keyframes ${p}duw { 30% { transform: translateX(-3px); } 60% { transform: translateX(2px); } }
.${p}voet { display: flex; justify-content: flex-end; margin-top: 10px; }
.${p}uit { cursor: not-allowed; border-style: dashed; background: var(--surface); }
.${p}uit strong { color: var(--on-surface-variant); }
`;

export const js = `
(() => {
  const P = "${p}";
  document.addEventListener("click", (e) => {
    const k = e.target.closest && e.target.closest("[data-" + P + "volgende]");
    if (!k) return;
    const set = document.getElementById(k.getAttribute("aria-controls"));
    const gekozen = set.querySelector("input:checked");
    set.classList.remove(P + "mis", P + "ok"); void set.offsetWidth;
    const st = set.querySelector("[role=status]");
    if (gekozen) { st.textContent = "Gekozen: " + gekozen.closest("label").querySelector("strong").textContent + ". Je kunt verder."; st.style.color = "var(--succes-tekst)"; set.classList.add(P + "ok"); }
    else { set.classList.add(P + "mis"); st.textContent = "Kies een methode."; st.style.color = ""; }
  });
  document.addEventListener("change", (e) => {
    const set = e.target.closest && e.target.closest("." + P + "set." + P + "mis");
    if (set) { set.classList.remove(P + "mis"); set.querySelector("[role=status]").textContent = ""; }
    const s2 = e.target.closest && e.target.closest("." + P + "set." + P + "ok"); if (s2) s2.classList.remove(P + "ok");
  });
  document.addEventListener("im-herspeel", (e) => {
    e.target.querySelectorAll("." + P + "set").forEach((s) => { s.classList.remove(P + "mis", P + "ok"); const st = s.querySelector("[role=status]"); if (st) st.textContent = ""; });
  });
})();
`;

const k = (naam, id, titel, tekst, { extra = "", checked = false, voor = "", na = "", disabled = false } = {}) =>
  `<label class="${p}kaart ${extra}" for="${id}">${voor}<input type="radio" name="${naam}" id="${id}"${checked ? " checked" : ""}${disabled ? " disabled" : ""}><strong>${titel}</strong><p>${tekst}</p>${na}</label>`;
const vink = `<svg viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="10"/><path d="M6.5 11.5l3 3 6-6.5"/></svg>`;

export const varianten = [
  variant(
    "Rand die zich omtrekt",
    `<fieldset class="${p}set"><legend>Boekingsmethode</legend><div class="${p}rooster">${k(`${p}a`, `${p}a1`, "Vier stappen", "Eerst bruto op 2310.", { extra: `${p}rand`, checked: true })}${k(`${p}a`, `${p}a2`, "Netto op 2310", "Direct netto.", { extra: `${p}rand` })}</div></fieldset>`,
    "Bij een keuze trekt een donkerblauwe lijn in een vloeiende beweging de rand van de kaart rond. Voor een keuze die de gebruiker bewust moet maken."
  ),
  variant(
    "Vinkje dat zich tekent",
    `<fieldset class="${p}set"><legend>Btw-afronding</legend><div class="${p}rooster">${k(`${p}b`, `${p}b1`, "Per regel", "Standaard.", { extra: `${p}vk`, checked: true, na: vink })}${k(`${p}b`, `${p}b2`, "Per factuurtotaal", "Per tarief.", { extra: `${p}vk`, na: vink })}</div></fieldset>`,
    "Het rondje rechtsboven vult zich en het vinkje wordt getekend; de radioknop zelf blijft voor toetsenbord en schermlezer. Voor instellingen met precies één juiste keuze."
  ),
  variant(
    "Toelichting bij de keuze",
    `<fieldset class="${p}set"><legend>Btw-tijdvak</legend><div class="${p}rooster">${k(`${p}c`, `${p}c1`, "Per kwartaal", "Meest gekozen.", { checked: true, na: `<span class="${p}meer">Aangifte uiterlijk een maand na het kwartaal.</span>` })}${k(`${p}c`, `${p}c2`, "Per maand", "Bij teruggave.", { na: `<span class="${p}meer">Twaalf aangiften per jaar; snellere teruggave.</span>` })}</div></fieldset>`,
    "De gekozen kaart toont rustig een regel extra uitleg; de ruimte is al gereserveerd, zodat de kaarten niet verspringen. Voor keuzes met een gevolg dat de gebruiker moet kennen."
  ),
  variant(
    "Aanbevolen keuze",
    `<fieldset class="${p}set"><legend>Boekingsmethode</legend><div class="${p}rooster">${k(`${p}d`, `${p}d1`, `Vier stappen<span class="${p}lint">Aanbevolen</span>`, "Eerst bruto op 2310.", { checked: true })}${k(`${p}d`, `${p}d2`, "Netto op 2310", "Direct netto.")}</div></fieldset>`,
    "Een groen label Aanbevolen krijgt één lichtstreep bij aanwijzen of focus; de kleur zegt het niet alleen, de tekst ook. Voor een keuze met een voorkeursoptie."
  ),
  variant(
    "Kaarten met pictogram",
    `<fieldset class="${p}set"><legend>Rechtsvorm</legend><div class="${p}rooster">${k(`${p}e`, `${p}e1`, "Eenmanszaak", "IB-ondernemer.", { extra: `${p}pic`, voor: `<span class="${p}ico" aria-hidden="true"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.5"/><path d="M5 20c0-3.6 3-6 7-6s7 2.4 7 6"/></svg></span>` })}${k(`${p}e`, `${p}e2`, "BV", "Eigen rechtspersoon.", { extra: `${p}pic`, checked: true, voor: `<span class="${p}ico" aria-hidden="true"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 20V5h9v15M14 10h5v10M3 20h18M8 9h3M8 13h3"/></svg></span>` })}</div></fieldset>`,
    "Het pictogram van de gekozen kaart kleurt in en kantelt een fractie; op een telefoon staan de kaarten onder elkaar. Voor onboarding met herkenbare opties."
  ),
  variant(
    "Verplichte keuze met fout",
    `<fieldset class="${p}set" id="${p}f"><legend>Boekingsmethode</legend><div class="${p}rooster">${k(`${p}f`, `${p}f1`, "Vier stappen", "Eerst bruto op 2310.")}${k(`${p}f`, `${p}f2`, "Netto op 2310", "Direct netto.")}${k(`${p}f`, `${p}f3`, "Zelf boeken", "Niet beschikbaar voor deze administratie.", { extra: `${p}uit`, disabled: true })}</div><p class="${p}fout" role="status" aria-live="polite"></p><div class="${p}voet"><button type="button" class="btn btn-primary" data-${p}volgende aria-controls="${p}f">Volgende</button></div></fieldset>`,
    "Volgende zonder keuze geeft een kleine duw en een foutregel die rustig inschuift; een keuze haalt de fout weer weg. De uitgeschakelde kaart is gestippeld en noemt de reden. Voor stappen in een wizard."
  ),
];
