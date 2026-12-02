// Sorteerbaar: zeven aanvullende varianten waarin het effect van sorteren of filteren bij elke klik duidelijk
// zichtbaar is. Echte sortering van de rijen (FLIP); alleen transform, opacity en een korte achtergrondtint.
import { variant } from "../runtime.mjs";

export const css = `
.im-x-sorteerbaar-w { width: 100%; min-width: 0; font-size: .86rem; container-type: inline-size; }
.im-x-sorteerbaar-w :focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.im-x-sorteerbaar-w .table th { padding: 0; vertical-align: middle; }
.im-x-sorteerbaar-w .table td.amount, .im-x-sorteerbaar-w .mono { font-family: inherit; font-variant-numeric: tabular-nums; white-space: nowrap; overflow-wrap: normal; }
.im-x-sorteerbaar-w table[hidden] { display: none; }
.im-x-sorteerbaar-w .table { border-collapse: collapse; }
/* eigen scrollcontainer met schaduwhint aan de randen (VB-03) */
.im-x-sorteerbaar-sc .table { background: transparent; }
.im-x-sorteerbaar-sc { max-width: 100%; overflow-x: auto; background: linear-gradient(90deg, var(--surface-lowest, #fff) 30%, transparent) 0 0 / 24px 100% no-repeat local, linear-gradient(270deg, var(--surface-lowest, #fff) 30%, transparent) 100% 0 / 24px 100% no-repeat local, linear-gradient(90deg, #0f2a5c22, transparent) 0 0 / 10px 100% no-repeat scroll, linear-gradient(270deg, #0f2a5c22, transparent) 100% 0 / 10px 100% no-repeat scroll; }
.im-x-sorteerbaar-sc .im-x-sorteerbaar-k:focus-visible { outline-offset: -3px; }
.im-x-sorteerbaar-band .table td { padding-left: 6px; padding-right: 6px; font-size: .82rem; } .im-x-sorteerbaar-band .im-x-sorteerbaar-k { padding: 0 6px; gap: 3px; letter-spacing: 0; font-size: .7rem; }
@container (max-width: 300px) { .im-x-sorteerbaar-band .table td { padding-left: 3px; padding-right: 3px; font-size: .78rem; } .im-x-sorteerbaar-band .im-x-sorteerbaar-k { padding: 0 3px; gap: 2px; font-size: .64rem; } }
.im-x-sorteerbaar-w .table td { overflow-wrap: break-word; }
.im-x-sorteerbaar-w .table td.amount { white-space: nowrap; overflow-wrap: normal; }
.im-x-sorteerbaar-w tbody tr { position: relative; }
.im-x-sorteerbaar-k { display: flex; align-items: center; gap: 6px; width: 100%; min-height: 44px; padding: 0 10px; border: 0; background: transparent; font: inherit; font-size: .76rem; text-align: left; font-weight: 700; text-transform: uppercase; letter-spacing: .04em; color: var(--on-surface-variant); cursor: pointer; }
.im-x-sorteerbaar-k:hover { background: var(--surface-low); }
.amount > .im-x-sorteerbaar-k { justify-content: flex-end; }
.im-x-sorteerbaar-p { display: inline-block; opacity: .3; transition: transform .4s cubic-bezier(.2,.8,.2,1), opacity .3s; }
th[aria-sort="ascending"] .im-x-sorteerbaar-k, th[aria-sort="descending"] .im-x-sorteerbaar-k { color: var(--primary); }
th[aria-sort="ascending"] .im-x-sorteerbaar-p { opacity: 1; }
th[aria-sort="descending"] .im-x-sorteerbaar-p { opacity: 1; transform: rotate(180deg); }
.im-x-sorteerbaar-status { margin: 6px 0 0; min-height: 1.2em; font-size: .76rem; color: var(--on-surface-variant); }
/* 2 kolomband */
.im-x-sorteerbaar-band td, .im-x-sorteerbaar-band th { transition: background-color .45s ease; }
.im-x-sorteerbaar-band .im-x-sorteerbaar-aan { background: #eef3ff; }
.im-x-sorteerbaar-band th.im-x-sorteerbaar-aan { box-shadow: inset 0 -2px 0 #316bf3; }
/* 3 rangnummers */
.im-x-sorteerbaar-rang { display: inline-grid; place-items: center; width: 24px; height: 24px; border-radius: 50%; background: var(--surface-low); border: 1px solid var(--outline-variant); font-size: .74rem; font-weight: 700; color: var(--primary); font-variant-numeric: tabular-nums; }
.im-x-sorteerbaar-w td.im-x-sorteerbaar-rc { width: 32px; padding-right: 0; }
/* 4 staafjes */
.im-x-sorteerbaar-staaf { display: grid; gap: 3px; justify-items: end; }
.im-x-sorteerbaar-staaf i { display: block; height: 4px; width: 100%; max-width: 110px; border-radius: 2px; background: linear-gradient(90deg, #c9d8fb, #6f95ee); transform-origin: right; transform: scaleX(var(--s)); }
/* 5 zoeken */
.im-x-sorteerbaar-zoek { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-bottom: 8px; }
.im-x-sorteerbaar-zoek .input { flex: 1 1 140px; min-width: 0; }
.im-x-sorteerbaar-w tr[hidden] { display: none; }
.im-x-sorteerbaar-leeg[hidden] { display: none; }
.im-x-sorteerbaar-leeg { margin: 6px 0 0; padding: 12px; text-align: center; border: 1px dashed var(--outline-variant); border-radius: 8px; color: var(--on-surface-variant); }
/* 6 segment en kaarten */
.im-x-sorteerbaar-seg { position: relative; display: grid; grid-template-columns: repeat(3, 1fr); padding: 3px; margin-bottom: 10px; border-radius: 12px; background: var(--surface-low); border: 1px solid var(--outline-variant); }
.im-x-sorteerbaar-seg button { position: relative; z-index: 1; min-height: 44px; min-width: 0; border: 0; background: transparent; border-radius: 9px; font: inherit; font-size: .8rem; font-weight: 600; color: var(--on-surface-variant); cursor: pointer; transition: color .3s; }
.im-x-sorteerbaar-seg button[aria-pressed="true"] { color: var(--primary); }
.im-x-sorteerbaar-pil { position: absolute; top: 3px; bottom: 3px; left: 3px; width: calc((100% - 6px) / 3); border-radius: 9px; background: var(--surface-lowest); box-shadow: 0 1px 3px #0f2a5c26; transform: translateX(calc(var(--i, 0) * 100%)); transition: transform .45s cubic-bezier(.2,.8,.2,1); }
.im-x-sorteerbaar-kaarten { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; }
.im-x-sorteerbaar-kaarten li { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 2px 10px; padding: 8px 10px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); min-width: 0; }
.im-x-sorteerbaar-kaarten li span:first-child { font-weight: 600; overflow-wrap: anywhere; min-width: 0; }
.im-x-sorteerbaar-seg :focus-visible { outline-offset: -3px; }
.im-x-sorteerbaar-kaarten small { flex-basis: 100%; color: var(--on-surface-variant); }
/* 7 omkeren */
.im-x-sorteerbaar-om { display: inline-flex; align-items: center; gap: 8px; }
.im-x-sorteerbaar-om svg { width: 18px; height: 18px; transition: transform .5s cubic-bezier(.2,.8,.2,1); }
.im-x-sorteerbaar-om[aria-pressed="true"] svg { transform: rotate(180deg); }
.im-x-sorteerbaar-3d tbody { perspective: 600px; }
`;

export const js = `
(() => {
  const rustig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const nl = { ascending: "oplopend", descending: "aflopend" };
  const ease = "cubic-bezier(.2,.8,.2,1)";
  const items = (w) => [...w.querySelectorAll("[data-sk]")];
  // FLIP: meet, sorteer, zet terug en laat glijden.
  function sorteer(w, sleutel, richting, opts = {}) {
    const lijst = items(w), ouder = lijst[0].parentNode;
    const voor = new Map(lijst.map((r) => [r, r.getBoundingClientRect().top]));
    const oudeIndex = new Map(lijst.map((r, i) => [r, i]));
    const v = (r) => r.dataset["k" + sleutel];
    lijst.sort((a, b) => { const x = v(a), y = v(b); const c = isNaN(x) ? x.localeCompare(y, "nl") : x - y; return richting === "descending" ? -c : c; });
    lijst.forEach((r) => ouder.appendChild(r));
    lijst.forEach((r, i) => {
      const rang = r.querySelector("[data-rang]");
      if (rang && rang.textContent !== String(i + 1)) { rang.textContent = i + 1; if (!rustig) rang.animate([{ transform: "scale(.5)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 400, delay: 200 + i * 60, easing: ease, fill: "backwards" }); }
    });
    if (rustig) return;
    lijst.forEach((r, i) => {
      const d = voor.get(r) - r.getBoundingClientRect().top;
      if (opts.draai) { r.animate([{ transform: "rotateX(-75deg)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 480, delay: i * 70, easing: ease, fill: "backwards" }); return; }
      if (d) r.animate([{ transform: "translateY(" + d + "px)" }, { transform: "none" }], { duration: 520, delay: opts.trap ? i * 50 : 0, easing: ease, fill: "backwards" });
      if (opts.licht && oudeIndex.get(r) !== i) r.animate([{ backgroundColor: "#dfe8ff" }, { backgroundColor: "#dfe8ff", offset: .45 }, { backgroundColor: "rgba(223,232,255,0)" }], { duration: 1300, easing: "ease-out" });
    });
  }
  function meld(w, tekst) { const s = w.querySelector("[role=status]"); if (s) s.textContent = tekst; }
  document.addEventListener("click", (e) => {
    const k = e.target.closest && e.target.closest("[data-im-x-sorteerbaar-k]");
    if (k) {
      const th = k.closest("th"), w = k.closest(".im-x-sorteerbaar-w"), sleutel = k.dataset.imXSorteerbaarK;
      const nieuw = th.getAttribute("aria-sort") === "ascending" ? "descending" : "ascending";
      th.closest("tr").querySelectorAll("th").forEach((h) => h.setAttribute("aria-sort", "none"));
      th.setAttribute("aria-sort", nieuw);
      const modus = w.dataset.modus || "";
      if (modus === "band") {
        const kol = [...th.parentNode.children].indexOf(th);
        w.querySelectorAll(".im-x-sorteerbaar-aan").forEach((c) => c.classList.remove("im-x-sorteerbaar-aan"));
        w.querySelectorAll("tr").forEach((r) => r.children[kol] && r.children[kol].classList.add("im-x-sorteerbaar-aan"));
      }
      sorteer(w, sleutel, nieuw, { licht: modus === "licht", trap: modus === "rang" || modus === "staaf" });
      meld(w, "Gesorteerd op " + th.dataset.label + ", " + nl[nieuw] + ".");
      return;
    }
    const s = e.target.closest && e.target.closest("[data-im-x-sorteerbaar-seg]");
    if (s) {
      const w = s.closest(".im-x-sorteerbaar-w"), seg = s.parentNode, knoppen = [...seg.querySelectorAll("button")];
      knoppen.forEach((b) => b.setAttribute("aria-pressed", String(b === s)));
      seg.style.setProperty("--i", knoppen.indexOf(s));
      sorteer(w, s.dataset.imXSorteerbaarSeg, s.dataset.richting, {});
      meld(w, "Gesorteerd op " + s.textContent.trim().toLowerCase() + ".");
      return;
    }
    const o = e.target.closest && e.target.closest("[data-im-x-sorteerbaar-om]");
    if (o) {
      const w = o.closest(".im-x-sorteerbaar-w"), aan = o.getAttribute("aria-pressed") !== "true";
      o.setAttribute("aria-pressed", String(aan));
      o.querySelector("[data-l]").textContent = aan ? "Oudste eerst" : "Nieuwste eerst";
      sorteer(w, "datum", aan ? "ascending" : "descending", { draai: true });
      meld(w, aan ? "Oudste boeking bovenaan." : "Nieuwste boeking bovenaan.");
      return;
    }
    const wis = e.target.closest && e.target.closest("[data-im-x-sorteerbaar-wis]");
    if (wis) { const i = wis.closest(".im-x-sorteerbaar-w").querySelector("[data-im-x-sorteerbaar-zoek]"); i.value = ""; i.dispatchEvent(new Event("input", { bubbles: true })); i.focus({ preventScroll: true }); }
  });
  // Zoeken: niet-passende rijen vervagen en klappen weg, de rest schuift aan.
  document.addEventListener("input", (e) => {
    const i = e.target.closest && e.target.closest("[data-im-x-sorteerbaar-zoek]");
    if (!i) return;
    const w = i.closest(".im-x-sorteerbaar-w"), q = i.value.trim().toLowerCase(), lijst = items(w);
    const zichtbaar = lijst.filter((r) => !r.hidden), voor = new Map(zichtbaar.map((r) => [r, r.getBoundingClientRect().top]));
    let n = 0;
    lijst.forEach((r) => {
      const raak = !q || r.dataset.kklant.toLowerCase().includes(q);
      if (raak) n++;
      if (raak && r.hidden) { r.hidden = false; if (!rustig) r.animate([{ opacity: 0, transform: "scale(.97)" }, { opacity: 1, transform: "none" }], { duration: 380, easing: ease }); }
      else if (!raak && !r.hidden) {
        if (rustig) r.hidden = true;
        else r.animate([{ opacity: 1 }, { opacity: 0, transform: "translateX(12px)" }], { duration: 260, easing: "ease-in" }).onfinish = () => {
          if (!(!q || r.dataset.kklant.toLowerCase().includes(i.value.trim().toLowerCase()))) {
            const rest = items(w).filter((x) => !x.hidden && x !== r), voor2 = new Map(rest.map((x) => [x, x.getBoundingClientRect().top]));
            r.hidden = true;
            rest.forEach((x) => { const d = voor2.get(x) - x.getBoundingClientRect().top; if (d) x.animate([{ transform: "translateY(" + d + "px)" }, { transform: "none" }], { duration: 380, easing: ease }); });
          }
        };
      }
    });
    w.querySelector(".im-x-sorteerbaar-leeg").hidden = n > 0;
    w.querySelector("table").hidden = n === 0;
    meld(w, n + " van " + lijst.length + " rijen");
  });
  const kaders = [...document.querySelectorAll(".im-x-sorteerbaar-sc")];
  if (window.ResizeObserver) { const ro = new ResizeObserver((lijst) => { const m = lijst.map((l) => [l.target, l.target.scrollWidth > l.target.clientWidth + 1]); m.forEach(([el, scrolt]) => { if (scrolt) { el.tabIndex = 0; el.setAttribute("role", "region"); el.setAttribute("aria-label", el.dataset.naam + ", horizontaal te scrollen"); } else { el.removeAttribute("tabindex"); el.removeAttribute("role"); el.removeAttribute("aria-label"); } }); }); kaders.forEach((k) => ro.observe(k)); }
  document.addEventListener("im-herspeel", (e) => {
    const w = e.target.querySelector && e.target.querySelector(".im-x-sorteerbaar-w");
    if (!w) return;
    const k = w.querySelector("[data-im-x-sorteerbaar-k], [data-im-x-sorteerbaar-seg]:not([aria-pressed=true]), [data-im-x-sorteerbaar-om]");
    if (k) k.click();
  });
})();
`;

const data = [
  { klant: "Bakkerij De Vries", kort: "De Vries", bedrag: 124550, datum: "2026-11-12", d: "12-11" },
  { klant: "Installatiebedrijf Smit", kort: "Smit", bedrag: 873000, datum: "2026-11-14", d: "14-11" },
  { klant: "Studio Jansen", kort: "Jansen", bedrag: 31225, datum: "2026-11-15", d: "15-11" },
  { klant: "Fietsenmaker Bos", kort: "Bos", bedrag: 206480, datum: "2026-11-18", d: "18-11" },
];
// Bedragen in gehele centen (I1); alleen opmaak, geen rekenregels.
const euro = (c) => `€&nbsp;${Math.floor(c / 100).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")},${String(c % 100).padStart(2, "0")}`;
const sk = (r) => `data-sk data-kklant="${r.klant}" data-kbedrag="${r.bedrag}" data-kdatum="${r.datum.replaceAll("-", "")}"`;
const th = (label, sleutel, stand = "none", bedrag = false) => `<th scope="col" data-label="${label.toLowerCase()}" aria-sort="${stand}"${bedrag ? ' class="amount"' : ""}><button type="button" class="im-x-sorteerbaar-k" data-im-x-sorteerbaar-k="${sleutel}">${label} <span class="im-x-sorteerbaar-p" aria-hidden="true">▲</span></button></th>`;
const status = (t = "") => `<p class="im-x-sorteerbaar-status" role="status">${t}</p>`;
const tabel = (modus, cellen, koppen, extra = "", naam = "Openstaande facturen") => `<div class="im-x-sorteerbaar-w" data-modus="${modus}"><div class="im-x-sorteerbaar-sc" data-naam="${naam}"><table class="table ${extra}"><caption class="sr-only">${naam}</caption><thead><tr>${koppen}</tr></thead><tbody>${data.map((r) => `<tr ${sk(r)}>${cellen(r)}</tr>`).join("")}</tbody></table></div>${status()}</div>`;
const max = Math.max(...data.map((r) => r.bedrag));
const pijlOm = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 4v16M3 16l4 4 4-4M17 20V4M13 8l4-4 4 4"/></svg>`;

export const varianten = [
  variant("Verschoven rijen lichten op", tabel("licht", (r) => `<td>${r.klant}</td><td class="amount">${euro(r.bedrag)}</td>`, th("Klant", "klant") + th("Bedrag", "bedrag", "none", true), "", "Openstaande facturen, rijen lichten op"), "Klik een kolomkop: de rijen glijden naar hun nieuwe plek en elke rij die van plaats veranderde, licht ruim een seconde zacht blauw op. Zo zie je precies wat er verschoof."),
  variant("Kolomband volgt de sortering", tabel("band", (r) => `<td>${r.d}</td><td>${r.kort}</td><td class="amount">${euro(r.bedrag)}</td>`, th("Datum", "datum") + th("Klant", "klant") + th("Bedrag", "bedrag", "none", true), "im-x-sorteerbaar-band", "Openstaande facturen, kolomband"), "De kolom waarop je sorteert krijgt een zachte band over de hele hoogte en een lijn onder de kop; bij een andere kolom schuift de band mee terwijl de rijen verplaatsen."),
  variant("Rangnummers tellen opnieuw", tabel("rang", (r) => `<td class="im-x-sorteerbaar-rc"><span class="im-x-sorteerbaar-rang" data-rang aria-hidden="true">${data.indexOf(r) + 1}</span></td><td>${r.kort}</td><td class="amount">${euro(r.bedrag)}</td>`, `<th scope="col" style="padding:8px 4px"><span class="sr-only">Rang</span></th>` + th("Klant", "klant") + th("Bedrag", "bedrag", "none", true), "", "Openstaande facturen, met rangnummers"), "Elke rij draagt zijn plaats in de volgorde. Na het sorteren glijden de rijen een voor een naar hun plek en springen de rangnummers opnieuw in, van boven naar beneden."),
  variant("Staafjes maken de volgorde zichtbaar", tabel("staaf", (r) => `<td>${r.klant}</td><td class="amount"><span class="im-x-sorteerbaar-staaf">${euro(r.bedrag)}<i style="--s:${(r.bedrag / max).toFixed(3)}" aria-hidden="true"></i></span></td>`, th("Klant", "klant", "ascending") + th("Bedrag", "bedrag", "none", true), "", "Openstaande facturen, met staafjes"), "Onder elk bedrag staat een smal staafje naar verhouding. Sorteer op bedrag en de staafjes vormen een trap; sorteer op klant en ze springen weer door elkaar. De bedragen blijven leidend."),
  variant("Zoekfilter klapt rijen weg", `<div class="im-x-sorteerbaar-w"><div class="im-x-sorteerbaar-zoek"><label class="sr-only" for="im-x-sorteerbaar-q">Zoeken in de tabel</label><input class="input" id="im-x-sorteerbaar-q" type="search" placeholder="Zoek op klant, bijv. bo" data-im-x-sorteerbaar-zoek></div><table class="table"><caption class="sr-only">Openstaande facturen</caption><thead><tr>${th("Klant", "klant")}${th("Bedrag", "bedrag", "none", true)}</tr></thead><tbody>${data.map((r) => `<tr ${sk(r)}><td>${r.klant}</td><td class="amount">${euro(r.bedrag)}</td></tr>`).join("")}</tbody></table><div class="im-x-sorteerbaar-leeg" hidden><p style="margin:0 0 8px">Geen rijen die aan het filter voldoen.</p><button type="button" class="btn btn-secondary" data-im-x-sorteerbaar-wis>Filter wissen</button></div>${status("4 van 4 rijen")}</div>`, "Rijen die niet passen schuiven opzij en verdwijnen, de rest sluit rustig aan. Blijft er niets over, dan komt de lege toestand met Filter wissen. Typ bijvoorbeeld bo of xyz."),
  variant("Segmentknop met kaarten", `<div class="im-x-sorteerbaar-w"><div class="im-x-sorteerbaar-seg" role="group" aria-label="Sorteren op"><span class="im-x-sorteerbaar-pil" aria-hidden="true"></span><button type="button" aria-pressed="true" data-im-x-sorteerbaar-seg="datum" data-richting="descending">Datum</button><button type="button" aria-pressed="false" data-im-x-sorteerbaar-seg="klant" data-richting="ascending">Klant</button><button type="button" aria-pressed="false" data-im-x-sorteerbaar-seg="bedrag" data-richting="descending">Bedrag</button></div><ul class="im-x-sorteerbaar-kaarten" aria-label="Openstaande facturen">${[...data].reverse().map((r) => `<li ${sk(r)}><span>${r.klant}</span><span class="mono">${euro(r.bedrag)}</span><small>Factuurdatum ${r.d}-2026</small></li>`).join("")}</ul>${status()}</div>`, "Op een telefoon wordt de tabel een kaartenlijst. Een segmentknop kiest de sortering; het witte blokje glijdt naar de keuze en de kaarten schuiven naar hun nieuwe plek."),
  variant("Omkeren met draai", `<div class="im-x-sorteerbaar-w"><div class="toolbar"><button type="button" class="btn btn-secondary im-x-sorteerbaar-om" data-im-x-sorteerbaar-om aria-pressed="false">${pijlOm}<span data-l>Nieuwste eerst</span></button></div><table class="table im-x-sorteerbaar-3d"><caption class="sr-only">Boekingen</caption><thead><tr><th scope="col" style="padding:8px 10px">Datum</th><th scope="col" style="padding:8px 10px">Klant</th></tr></thead><tbody>${[...data].reverse().map((r) => `<tr ${sk(r)}><td>${r.d}</td><td>${r.klant}</td></tr>`).join("")}</tbody></table>${status()}</div>`, "Eén knop draait de volgorde om. Het pijlenpaar draait mee en de rijen kantelen een voor een in hun nieuwe volgorde. Voor lijsten die je meestal op datum leest."),
];
