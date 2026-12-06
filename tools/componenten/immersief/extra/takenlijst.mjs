// Takenlijst en Taak: vijf aanvullende varianten op de lijst met .tasks/.task. Echte selectievakjes; elke
// beweging volgt op afvinken, uitklappen of verplaatsen. Alleen transform en opacity.
import { variant } from "../runtime.mjs";

export const css = `
.im-x-takenlijst-w { width: 100%; min-width: 0; font-size: .86rem; }
.im-x-takenlijst-w :focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.im-x-takenlijst-w .task { align-items: flex-start; background: var(--surface-lowest); }
.im-x-takenlijst-w .task > div { flex: 1; min-width: 0; }
.im-x-takenlijst-w .task-title, .im-x-takenlijst-w .task-desc { overflow-wrap: anywhere; }
.im-x-takenlijst-w .task-check input { flex: none; accent-color: var(--succes-tekst); }
.im-x-takenlijst-w .task-check input:checked { animation: im-x-takenlijst-pop .35s cubic-bezier(.2,.8,.2,1); }
@keyframes im-x-takenlijst-pop { 40% { transform: scale(1.25); } }
.im-x-takenlijst-w .task-title { transition: color .3s; }
.im-x-takenlijst-w .task:has(input:checked) .task-title { color: var(--on-surface-variant); text-decoration: line-through; text-decoration-color: var(--outline); }
/* 1 groepen */
.im-x-takenlijst-groep { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; margin: 10px 0 4px; font-size: .74rem; font-weight: 700; text-transform: uppercase; letter-spacing: .05em; color: var(--on-surface-variant); }
.im-x-takenlijst-groep:first-child { margin-top: 0; }
.im-x-takenlijst-groep span { display: inline-block; text-transform: none; letter-spacing: 0; font-weight: 600; }
.im-x-takenlijst-groep .im-x-takenlijst-af { color: var(--succes-tekst); }
/* 3 uitklappen */
.im-x-takenlijst-meer { min-height: 44px; margin: 0 0 0 -6px; padding: 0 6px; border: 0; border-radius: 6px; background: transparent; color: var(--secondary); font: inherit; font-size: .8rem; font-weight: 600; cursor: pointer; display: inline-flex; align-items: center; gap: 4px; position: relative; }
.im-x-takenlijst-meer::after { content: ""; position: absolute; inset: 0 -4px; }
.im-x-takenlijst-meer span { display: inline-block; transition: transform .4s cubic-bezier(.2,.8,.2,1); }
.im-x-takenlijst-meer[aria-expanded="true"] span { transform: rotate(180deg); }
.im-x-takenlijst-extra { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .45s cubic-bezier(.2,.8,.2,1); }
.im-x-takenlijst-extra > div { overflow: hidden; min-height: 0; visibility: hidden; transition: visibility 0s .45s; }
.im-x-takenlijst-open > div { visibility: visible; transition-delay: 0s; }
.im-x-takenlijst-extra p { margin: 6px 0 2px; padding: 8px 10px; border-radius: 8px; background: var(--surface-low); font-size: .8rem; opacity: 0; transform: translateY(-4px); transition: opacity .3s .08s, transform .4s .08s cubic-bezier(.2,.8,.2,1); }
.im-x-takenlijst-extra.im-x-takenlijst-open { grid-template-rows: 1fr; }
.im-x-takenlijst-open p { opacity: 1; transform: none; }
/* 4 voet */
.im-x-takenlijst-voet { margin-top: 10px; display: grid; gap: 6px; }
.im-x-takenlijst-voet .progress > span { width: 100%; transform-origin: left; transform: scaleX(var(--p, 0)); transition: transform .6s cubic-bezier(.2,.8,.2,1), background-color .4s; }
.im-x-takenlijst-voet[data-klaar="true"] .progress > span { background: var(--succes-tekst); }
.im-x-takenlijst-feest { display: flex; align-items: center; gap: 8px; color: var(--succes-tekst); font-weight: 600; opacity: 0; transform: translateY(4px); visibility: hidden; transition: opacity .4s, transform .45s cubic-bezier(.2,.8,.2,1), visibility 0s .45s; }
.im-x-takenlijst-voet[data-klaar="true"] .im-x-takenlijst-feest { opacity: 1; transform: none; visibility: visible; transition-delay: 0s; }
/* 5 volgorde */
.im-x-takenlijst-volg { display: flex; gap: 4px; flex: none; }
.im-x-takenlijst-volg button { width: 44px; height: 44px; margin: 0; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); color: var(--primary); font: inherit; cursor: pointer; position: relative; }
.im-x-takenlijst-volg button:disabled { opacity: .35; cursor: default; }
.im-x-takenlijst-volg button:hover:not(:disabled) { background: var(--surface-low); }
.im-x-takenlijst-w .task:has(.im-x-takenlijst-volg) { flex-wrap: wrap; }
.im-x-takenlijst-w .task:has(.im-x-takenlijst-volg) > div { flex: 1 1 8rem; }
.im-x-takenlijst-nr { display: inline-grid; place-items: center; flex: none; width: 22px; height: 22px; border-radius: 50%; background: var(--surface-low); color: var(--primary); font-size: .75rem; font-weight: 700; margin-top: 2px; }
`;

export const js = `
(() => {
  const rustig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ease = "cubic-bezier(.2,.8,.2,1)";
  const tik = (el, t) => { el.textContent = t; if (!rustig) el.animate([{ opacity: 0, transform: "translateY(-5px)" }, { opacity: 1, transform: "none" }], { duration: 400, easing: ease }); };
  const flip = (lijst, doe) => {
    const items = [...lijst.children], voor = new Map(items.map((li) => [li, li.getBoundingClientRect().top]));
    doe();
    if (rustig) return;
    const delta = items.map((li) => voor.get(li) - li.getBoundingClientRect().top);
    items.forEach((li, i) => { if (delta[i]) li.animate([{ transform: "translateY(" + delta[i] + "px)" }, { transform: "none" }], { duration: 520, easing: ease }); });
  };
  const bijwerken = (w) => {
    // 1 Groepen: tellers per groep.
    w.querySelectorAll("[data-im-x-takenlijst-groep]").forEach((kop) => {
      const ul = kop.nextElementSibling, n = ul.querySelectorAll("input:not(:checked)").length, s = kop.querySelector("span");
      tik(s, n ? n + " open" : "✓ alles klaar"); s.classList.toggle("im-x-takenlijst-af", !n);
    });
    // 4 Voet: voortgang.
    const v = w.querySelector(".im-x-takenlijst-voet");
    if (v) {
      const alle = w.querySelectorAll(".task input").length, af = w.querySelectorAll(".task input:checked").length;
      v.style.setProperty("--p", (af / alle).toFixed(3));
      v.querySelector("[role=progressbar]").setAttribute("aria-valuenow", Math.round(af / alle * 100));
      tik(v.querySelector("[data-tel]"), af + " van " + alle + " klaar");
      v.dataset.klaar = String(af === alle);
    }
  };
  document.addEventListener("change", (e) => {
    const c = e.target.closest && e.target.closest(".im-x-takenlijst-w .task input[type=checkbox]");
    if (!c) return;
    const w = c.closest(".im-x-takenlijst-w"), li = c.closest(".task");
    const b = li.querySelector(".badge");
    if (b) { if (!b.dataset.oud) { b.dataset.oud = b.textContent; b.dataset.oudk = b.className; }
      b.textContent = c.checked ? "Klaar" : b.dataset.oud; b.className = c.checked ? "badge badge-succes" : b.dataset.oudk;
      if (!rustig) b.animate([{ opacity: 0, transform: "scale(.85)" }, { opacity: 1, transform: "none" }], { duration: 350, easing: ease }); }
    // 2 Afgevinkt zakt naar onder, terug naar boven bij weghalen.
    if (w.hasAttribute("data-im-x-takenlijst-zak")) {
      const ul = li.parentNode;
      flip(ul, () => { if (c.checked) ul.appendChild(li); else ul.insertBefore(li, ul.firstChild); });
    }
    bijwerken(w);
  });
  document.addEventListener("click", (e) => {
    const m = e.target.closest && e.target.closest("[data-im-x-takenlijst-meer]");
    if (m) {
      const open = m.getAttribute("aria-expanded") !== "true";
      m.setAttribute("aria-expanded", String(open));
      m.firstChild.textContent = open ? "Minder " : "Meer uitleg ";
      document.getElementById(m.getAttribute("aria-controls")).classList.toggle("im-x-takenlijst-open", open);
      return;
    }
    const k = e.target.closest && e.target.closest("[data-im-x-takenlijst-verplaats]");
    if (k && !k.disabled) {
      const li = k.closest(".task"), ul = li.parentNode, op = k.dataset.imXTakenlijstVerplaats === "-1";
      const buur = op ? li.previousElementSibling : li.nextElementSibling;
      if (!buur) return;
      flip(ul, () => { if (op) ul.insertBefore(li, buur); else ul.insertBefore(buur, li); });
      [...ul.children].forEach((x, i) => { x.querySelector(".im-x-takenlijst-nr").textContent = i + 1; x.querySelector("[data-im-x-takenlijst-verplaats='-1']").disabled = i === 0; x.querySelector("[data-im-x-takenlijst-verplaats='1']").disabled = i === ul.children.length - 1; });
      if (!rustig) li.animate([{ backgroundColor: "#e3ebff" }, { backgroundColor: "#ffffff" }], { duration: 900, easing: ease });
      const pos = [...ul.children].indexOf(li) + 1;
      ul.closest(".im-x-takenlijst-w").querySelector("[role=status]").textContent = li.querySelector(".task-title").textContent + " staat nu op plaats " + pos + ".";
      (k.disabled ? li.querySelector("[data-im-x-takenlijst-verplaats]:not(:disabled)") : k).focus({ preventScroll: true });
    }
  });
  document.querySelectorAll(".im-x-takenlijst-w").forEach((w) => { w._begin = w.innerHTML; });
  document.addEventListener("im-herspeel", (e) => {
    const w = e.target.querySelector && e.target.querySelector(".im-x-takenlijst-w");
    if (!w) return;
    w.innerHTML = w._begin;
    // Toon het effect: vink de eerste open taak af.
    setTimeout(() => { const c = w.querySelector(".task input:not(:checked)"); if (c) { c.checked = true; c.dispatchEvent(new Event("change", { bubbles: true })); } }, 350);
  });
})();
`;

const badge = (toon, tekst) => `<span class="badge badge-${toon}">${tekst}</span>`;
let teller = 0;
const taak = (titel, desc, toon, status, klaar = false, extra = "") => {
  const id = `im-x-takenlijst-c${++teller}`;
  return `<li class="task"><div><div class="task-head"><label class="task-check" for="${id}"><input type="checkbox" id="${id}"${klaar ? " checked" : ""}><span class="task-title">${titel}</span></label>${badge(toon, status)}</div><p class="task-desc">${desc}</p>${extra}</div></li>`;
};

export const varianten = [
  variant("Groepen met tellers", `<div class="im-x-takenlijst-w"><h4 class="im-x-takenlijst-groep" data-im-x-takenlijst-groep>Vandaag <span>2 open</span></h4><ul class="tasks" aria-label="Taken vandaag">${taak("Bankmutaties koppelen", "12 mutaties wachten op een boeking.", "aandacht", "Open")}${taak("Inkoopfactuur goedkeuren", "Smit, €&nbsp;8.730,00.", "info", "Bezig")}</ul><h4 class="im-x-takenlijst-groep" data-im-x-takenlijst-groep>Deze week <span>1 open</span></h4><ul class="tasks" aria-label="Taken deze week">${taak("Btw-aangifte Q4 voorbereiden", "Deadline 31-01-2027.", "neutraal", "Later")}</ul></div>`, "Kopjes Vandaag en Deze week met een eigen telling die bij elk vinkje meetikt; is een groep leeg, dan meldt het kopje dat alles klaar is."),
  variant("Afgevinkt zakt naar onder", `<div class="im-x-takenlijst-w" data-im-x-takenlijst-zak><ul class="tasks" aria-label="Checklist maandafsluiting">${taak("Kas tellen", "Kasboek november.", "aandacht", "Open")}${taak("Bank aansluiten", "Saldo per 30-11.", "aandacht", "Open")}${taak("Grootboek bijwerken", "Mutaties verwerkt.", "succes", "Klaar", true)}</ul></div>`, "Een afgevinkte taak glijdt rustig naar onderen, zodat de open taken bovenaan blijven; haal je het vinkje weg, dan komt hij terug naar boven."),
  variant("Uitleg klapt uit", `<div class="im-x-takenlijst-w"><ul class="tasks" aria-label="Taken">${taak("Btw-aangifte controleren", "De aangifte is nog niet verzonden.", "aandacht", "Open", false, `<button type="button" class="im-x-takenlijst-meer" data-im-x-takenlijst-meer aria-expanded="false" aria-controls="im-x-takenlijst-x1">Meer uitleg <span aria-hidden="true">▾</span></button><div class="im-x-takenlijst-extra" id="im-x-takenlijst-x1"><div><p>Loop de 21 controlepunten na. Verzenden doe je zelf, na bevestiging; de app verstuurt niets.</p></div></div>`)}${taak("Jaarrekening opstellen", "Wacht op de accountant.", "info", "Bezig")}</ul></div>`, "Het veld extra van een taak klapt vloeiend open onder de beschrijving, zonder dat de lijst verspringt. Klik op Meer uitleg."),
  variant("Voortgang in de voet", `<div class="im-x-takenlijst-w"><ul class="tasks" aria-label="Jaarafsluiting 2025">${taak("Inventaris tellen", "Voorraad per 31-12.", "aandacht", "Open")}${taak("Afschrijvingen boeken", "Vaste activa.", "aandacht", "Open")}${taak("Grootboek bijwerken", "Mutaties verwerkt.", "succes", "Klaar", true)}</ul><div class="im-x-takenlijst-voet" style="--p:.333" data-klaar="false"><div class="task-head"><span data-tel>1 van 3 klaar</span></div><div class="progress" role="progressbar" aria-label="Voortgang jaarafsluiting" aria-valuemin="0" aria-valuemax="100" aria-valuenow="33"><span></span></div><p class="im-x-takenlijst-feest" aria-live="polite" style="margin:0"><span aria-hidden="true">✓</span> Alles is klaar voor de jaarafsluiting.</p></div></div>`, "De voet van de lijst toont de voortgang; de balk groeit vloeiend bij elk vinkje en kleurt groen als alles klaar is, met een korte bevestiging in tekst."),
  variant("Volgorde aanpassen", `<div class="im-x-takenlijst-w"><ul class="tasks" aria-label="Taken op prioriteit">${[["Loonaangifte indienen", "Deadline morgen.", "kritiek", "Hoog"], ["Herinnering Bos versturen", "Factuur 2026-0144.", "aandacht", "Middel"], ["Archief opruimen", "Geen haast.", "neutraal", "Laag"]].map(([t, d, toon, s], i, a) => `<li class="task"><span class="im-x-takenlijst-nr" aria-hidden="true">${i + 1}</span><div><div class="task-head"><span class="task-title">${t}</span>${badge(toon, s)}</div><p class="task-desc">${d}</p></div><span class="im-x-takenlijst-volg"><button type="button" data-im-x-takenlijst-verplaats="-1" aria-label="${t} omhoog"${i === 0 ? " disabled" : ""}>↑</button><button type="button" data-im-x-takenlijst-verplaats="1" aria-label="${t} omlaag"${i === a.length - 1 ? " disabled" : ""}>↓</button></span></li>`).join("")}</ul><p class="sr-only" role="status"></p></div>`, "Een prioriteitsvolgorde die je met de pijlknoppen aanpast: de taken wisselen vloeiend van plaats, de nummers lopen mee en de schermlezer hoort de nieuwe plaats. Ook met het toetsenbord."),
];
