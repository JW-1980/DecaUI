// SorteerKop, TabelWerkbalk en TabelGeenResultaat: acht nieuwe, rustige varianten (drie sorteerkoppen, drie
// werkbalken, twee lege toestanden). Alleen transform en opacity bewegen; alles reageert op klik of focus.
import { variant } from "../runtime.mjs";

export const css = `
.im-x-tabelhulp-w { position: relative; width: 100%; min-width: 0; font-size: .86rem; }
.im-x-tabelhulp-w :focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.im-x-tabelhulp-w .table th { padding: 0; }
.im-x-tabelhulp-w .table td { overflow-wrap: break-word; }
.im-x-tabelhulp-w .table td.amount { white-space: nowrap; overflow-wrap: normal; font-variant-numeric: tabular-nums; }
.im-x-tabelhulp-w .table th.im-x-tabelhulp-pk { padding: 0 10px; height: 44px; vertical-align: middle; }
.im-x-tabelhulp-bedrag { font-variant-numeric: tabular-nums; white-space: nowrap; }
.im-x-tabelhulp-rechts { margin-left: auto; }
.im-x-tabelhulp-scroll .table th.im-x-tabelhulp-pk { padding: 0 6px; }
.im-x-tabelhulp-scroll .table td { padding-left: 6px; padding-right: 6px; }
/* een brede tabel scrollt in een eigen kader, met een schaduw aan de rand waar nog meer te zien is */
.im-x-tabelhulp-scroll { max-width: 100%; overflow-x: auto; overscroll-behavior-x: contain; background: linear-gradient(90deg, var(--surface-lowest) 30%, #fff0) 0 0 / 28px 100% no-repeat local, linear-gradient(270deg, var(--surface-lowest) 30%, #fff0) 100% 0 / 28px 100% no-repeat local, radial-gradient(farthest-side at 0 50%, #0f2a5c2e, #0f2a5c00) 0 0 / 12px 100% no-repeat scroll, radial-gradient(farthest-side at 100% 50%, #0f2a5c2e, #0f2a5c00) 100% 0 / 12px 100% no-repeat scroll; }
.im-x-tabelhulp-scroll > .table { background: transparent; }
.im-x-tabelhulp-sk { display: flex; align-items: center; gap: 8px; width: 100%; min-height: 44px; padding: 0 10px; border: 0; background: transparent; font: inherit; font-size: .76rem; font-weight: 700; text-transform: uppercase; letter-spacing: .04em; color: var(--on-surface-variant); cursor: pointer; transition: background-color .3s, color .3s; }
.im-x-tabelhulp-sk:hover { background: var(--surface-low); }
th[aria-sort="ascending"] .im-x-tabelhulp-sk, th[aria-sort="descending"] .im-x-tabelhulp-sk { color: var(--primary); }
.im-x-tabelhulp-r .im-x-tabelhulp-sk { justify-content: flex-end; }
/* 1 twee driehoekjes */
.im-x-tabelhulp-dubbel { display: inline-grid; gap: 2px; }
.im-x-tabelhulp-dubbel i { width: 0; height: 0; border-left: 4px solid transparent; border-right: 4px solid transparent; opacity: .3; transition: opacity .3s, transform .35s cubic-bezier(.2,.8,.2,1); }
.im-x-tabelhulp-dubbel i:first-child { border-bottom: 5px solid currentColor; }
.im-x-tabelhulp-dubbel i:last-child { border-top: 5px solid currentColor; }
th[aria-sort="ascending"] .im-x-tabelhulp-dubbel i:first-child { opacity: 1; transform: translateY(-1px) scale(1.25); }
th[aria-sort="descending"] .im-x-tabelhulp-dubbel i:last-child { opacity: 1; transform: translateY(1px) scale(1.25); }
.im-x-tabelhulp-stand { font-size: .74rem; color: var(--on-surface-variant); margin: 6px 0 0; min-height: 1.2em; }
/* 2 glijdende onderstreping */
.im-x-tabelhulp-glijw { position: relative; }
.im-x-tabelhulp-streep { position: absolute; left: 0; top: var(--im-x-tabelhulp-y, 40px); height: 2px; width: 100px; border-radius: 2px; background: linear-gradient(90deg, #00288e, #316bf3); transform-origin: 0 0; transform: translateX(var(--im-x-tabelhulp-x, 0px)) scaleX(var(--im-x-tabelhulp-b, 0)); transition: transform .45s cubic-bezier(.2,.8,.2,1); pointer-events: none; }
.im-x-tabelhulp-glij .im-x-tabelhulp-sk { padding: 0 6px; gap: 4px; letter-spacing: .02em; }
.im-x-tabelhulp-scroll .table.im-x-tabelhulp-glij td { padding-left: 4px; padding-right: 4px; }
.im-x-tabelhulp-glij th { padding-left: 0; padding-right: 0; }
.im-x-tabelhulp-glij .im-x-tabelhulp-sk { padding: 0 3px; }
.im-x-tabelhulp-pijl { display: inline-block; font-size: .7rem; opacity: 0; transform: translateY(3px); transition: opacity .3s, transform .35s cubic-bezier(.2,.8,.2,1); }
th[aria-sort="ascending"] .im-x-tabelhulp-pijl { opacity: 1; transform: none; }
th[aria-sort="descending"] .im-x-tabelhulp-pijl { opacity: 1; transform: rotate(180deg); }
/* 3 bedragkop met pijl links en kolomtint */
.im-x-tabelhulp-kol td { transition: background-color .5s; }
.im-x-tabelhulp-tint td.amount { background: #eef3ff; }
.im-x-tabelhulp-draai { display: inline-block; transition: transform .45s cubic-bezier(.2,.8,.2,1); }
th[aria-sort="descending"] .im-x-tabelhulp-draai { transform: rotate(180deg); }
/* werkbalk */
.im-x-tabelhulp-teller { display: inline-grid; place-items: center; min-width: 20px; height: 20px; padding: 0 6px; border-radius: 999px; background: var(--surface-high); color: var(--primary); font-size: .72rem; font-weight: 700; overflow: hidden; }
.im-x-tabelhulp-teller span { display: block; }
.im-x-tabelhulp-paneel { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .45s cubic-bezier(.2,.8,.2,1); }
.im-x-tabelhulp-paneel > div { overflow: hidden; min-height: 0; visibility: hidden; transition: visibility 0s .45s; }
.im-x-tabelhulp-paneel.im-x-tabelhulp-open > div { visibility: visible; transition: visibility 0s; }
.im-x-tabelhulp-paneel .filter-panel { margin: 0 0 4px; }
.im-x-tabelhulp-paneel .filter-panel > * { flex: 1 1 120px; min-width: 0; opacity: 0; transform: translateY(-6px); transition: opacity .3s, transform .4s cubic-bezier(.2,.8,.2,1); }
.im-x-tabelhulp-paneel .filter-panel > :nth-child(2) { transition-delay: .06s; }
.im-x-tabelhulp-paneel.im-x-tabelhulp-open { grid-template-rows: 1fr; }
.im-x-tabelhulp-open .filter-panel > * { opacity: 1; transform: none; }
.im-x-tabelhulp-paneel label { display: grid; gap: 4px; font-size: .78rem; font-weight: 600; }
.im-x-tabelhulp-chevron { display: inline-block; transition: transform .35s cubic-bezier(.2,.8,.2,1); }
[aria-expanded="true"] > .im-x-tabelhulp-chevron { transform: rotate(180deg); }
.im-x-tabelhulp-chips { display: flex; flex-wrap: wrap; gap: 6px; }
.im-x-tabelhulp-chip { min-height: 44px; padding: 0 12px; border-radius: 999px; border: 1px solid var(--outline-variant); background: var(--surface-lowest); color: var(--on-surface); font: inherit; font-size: .8rem; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; transition: background-color .3s, border-color .3s, color .3s; }
.im-x-tabelhulp-chip::before { content: ""; width: 14px; height: 14px; border-radius: 4px; border: 1.5px solid var(--outline); background: var(--surface-lowest) center / 10px no-repeat; transition: background-color .25s, border-color .25s; }
.im-x-tabelhulp-chip[aria-pressed="true"] { background: var(--info-vlak); border-color: #9db8f7; color: var(--primary); }
.im-x-tabelhulp-chip[aria-pressed="true"]::before { background-color: var(--secondary); border-color: var(--secondary); background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 10 10'%3E%3Cpath d='M2 5.2l2 2 4-4.4' fill='none' stroke='white' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E"); }
.im-x-tabelhulp-pop { position: absolute; z-index: 2; top: 52px; left: 0; width: min(190px, 100%); padding: 6px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); box-shadow: 0 12px 28px #0f2a5c1f; opacity: 0; transform: translateY(-6px) scale(.98); transform-origin: top left; visibility: hidden; transition: opacity .25s, transform .35s cubic-bezier(.2,.8,.2,1), visibility 0s .35s; }
.im-x-tabelhulp-pop.im-x-tabelhulp-open { opacity: 1; transform: none; visibility: visible; transition: opacity .25s, transform .35s cubic-bezier(.2,.8,.2,1), visibility 0s; }
.im-x-tabelhulp-pop label { display: flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 8px; border-radius: 6px; cursor: pointer; }
.im-x-tabelhulp-pop label:hover { background: var(--surface-low); }
.im-x-tabelhulp-pop input { width: 18px; height: 18px; accent-color: var(--secondary); }
.im-x-tabelhulp-verberg { display: none; }
.im-x-tabelhulp-verschijn { animation: im-x-tabelhulp-verschijn .4s cubic-bezier(.2,.8,.2,1); }
@keyframes im-x-tabelhulp-verschijn { from { opacity: 0; transform: translateX(-6px); } }
/* geen resultaat */
.im-x-tabelhulp-leeg { display: grid; justify-items: center; gap: 8px; padding: 16px 8px; text-align: center; border: 1px dashed var(--outline-variant); border-radius: 10px; background: linear-gradient(180deg, #f7f9ff, #fff); }
.im-x-tabelhulp-leeg[hidden] { display: none; }
.im-x-tabelhulp-leeg p { margin: 0; overflow-wrap: break-word; }
.im-x-tabelhulp-icoon { width: 44px; height: 44px; display: grid; place-items: center; border-radius: 12px; background: var(--surface-low); border: 1px solid var(--outline-variant); color: var(--secondary); }
.im-x-tabelhulp-icoon svg { width: 22px; height: 22px; transition: transform .6s cubic-bezier(.2,.8,.2,1); }
.im-x-tabelhulp-leeg:hover .im-x-tabelhulp-icoon svg, .im-x-tabelhulp-leeg:focus-within .im-x-tabelhulp-icoon svg { transform: rotate(-14deg) translateY(-1px); }
.im-state.im-actief .im-x-tabelhulp-leeg { animation: im-x-tabelhulp-op .5s cubic-bezier(.2,.8,.2,1) both; }
@keyframes im-x-tabelhulp-op { from { opacity: 0; transform: translateY(6px); } }
.im-x-tabelhulp-actief { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; list-style: none; margin: 0; padding: 0; }
.im-x-tabelhulp-actief li { display: inline-flex; align-items: center; max-width: 100%; padding-left: 10px; border-radius: 999px; background: var(--info-vlak); border: 1px solid var(--info-rand); color: var(--info-tekst); font-size: .78rem; transition: opacity .3s, transform .35s cubic-bezier(.2,.8,.2,1); }
.im-x-tabelhulp-actief li.im-x-tabelhulp-weg { opacity: 0; transform: scale(.85); }
.im-x-tabelhulp-actief button { width: 36px; height: 36px; border: 0; background: transparent; color: inherit; font: inherit; font-size: 1rem; cursor: pointer; border-radius: 50%; position: relative; }
.im-x-tabelhulp-actief button::after { content: ""; position: absolute; inset: -4px; }
.im-x-tabelhulp-lijst { list-style: none; margin: 8px 0 0; padding: 0; border-top: 1px solid var(--outline-variant); }
.im-x-tabelhulp-lijst li { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; padding: 8px 4px; border-bottom: 1px solid var(--outline-variant); }
.im-x-tabelhulp-lijst li > span:first-child { min-width: 0; overflow-wrap: break-word; }
.im-x-tabelhulp-terug li { animation: im-x-tabelhulp-op .35s cubic-bezier(.2,.8,.2,1) both; }
.im-x-tabelhulp-lijst li:nth-child(2) { animation-delay: .05s; } .im-x-tabelhulp-lijst li:nth-child(3) { animation-delay: .1s; } .im-x-tabelhulp-lijst li:nth-child(4) { animation-delay: .15s; }
.im-x-tabelhulp-lijst li[hidden] { display: none; }
.im-x-tabelhulp-w mark { background: #dbe6ff; color: inherit; border-radius: 3px; padding: 0 2px; }
`;

export const js = `
(() => {
  const stil = matchMedia("(prefers-reduced-motion: reduce)");
  const tekst = { ascending: "oplopend", descending: "aflopend" };
  const zet = (th, stand) => {
    th.closest("tr").querySelectorAll("th[aria-sort]").forEach((h) => h.setAttribute("aria-sort", "none"));
    th.setAttribute("aria-sort", stand || "none");
    const w = th.closest(".im-x-tabelhulp-w"), s = w.querySelector("[data-im-x-tabelhulp-stand]");
    if (s) s.textContent = stand ? "Gesorteerd op " + th.dataset.label.toLowerCase() + ", " + tekst[stand] + "." : "Niet gesorteerd.";
  };
  // De onderstreping: eerst meten, dan pas schrijven; alleen transform beweegt (scaleX in plaats van width).
  const meetStreep = (w, th) => {
    const r = w.getBoundingClientRect(), q = th.getBoundingClientRect();
    return { x: q.left - r.left + w.scrollLeft, y: q.bottom - r.top + w.scrollTop - 2, b: q.width / 100 };
  };
  const zetStreep = (w, m) => {
    w.style.setProperty("--im-x-tabelhulp-x", m.x + "px");
    w.style.setProperty("--im-x-tabelhulp-y", m.y + "px");
    w.style.setProperty("--im-x-tabelhulp-b", String(m.b));
  };
  const streepOp = (w) => {
    const th = w.querySelector("th[aria-sort=ascending], th[aria-sort=descending]");
    if (th) zetStreep(w, meetStreep(w, th)); else w.style.setProperty("--im-x-tabelhulp-b", "0");
  };
  // Pas plaatsen zodra de figuur in beeld komt, en daarna alleen bij een andere breedte van die figuur.
  const ro = new ResizeObserver((items) => {
    const m = items.filter((i) => i.target.offsetWidth).map((i) => { const th = i.target.querySelector("th[aria-sort=ascending], th[aria-sort=descending]"); return th ? [i.target, meetStreep(i.target, th)] : null; }).filter(Boolean);
    m.forEach(([w, v]) => zetStreep(w, v));
  });
  const io = new IntersectionObserver((items) => items.forEach((it) => { if (it.isIntersecting) { ro.observe(it.target); io.unobserve(it.target); } }));
  document.querySelectorAll(".im-x-tabelhulp-glijw").forEach((w) => io.observe(w));
  // Telling met een rol omhoog.
  const tel = (el, n) => { el.innerHTML = "<span>" + n + "</span>"; if (!stil.matches) el.firstChild.animate([{ transform: "translateY(100%)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 380, easing: "cubic-bezier(.2,.8,.2,1)" }); };
  const cmp = (a, b) => { const x = BigInt(a.dataset.cent), y = BigInt(b.dataset.cent); return x < y ? -1 : x > y ? 1 : 0; };
  // De beginstand van een lege toestand wordt bewaard voordat er iets verandert; Opnieuw afspelen zet hem terug.
  const begin = (w) => { if (!w._begin) w._begin = w.innerHTML; };
  const focus = (el) => { if (el) el.focus({ preventScroll: true }); };
  document.addEventListener("click", (e) => {
    const t = e.target.closest ? e.target : null; if (!t) return;
    const k = t.closest("[data-im-x-tabelhulp-sort]");
    if (k) {
      const th = k.closest("th"), mode = k.dataset.imXTabelhulpSort, nu = th.getAttribute("aria-sort");
      // Zoals SorteerKop: geen, oplopend, aflopend en weer terug naar geen.
      const nieuw = nu === "ascending" ? "descending" : nu === "descending" ? null : "ascending";
      zet(th, nieuw);
      const w = th.closest(".im-x-tabelhulp-w");
      if (mode === "glij") streepOp(w.querySelector(".im-x-tabelhulp-glijw"));
      if (mode === "kol") {
        const tabel = th.closest("table"), tb = tabel.tBodies[0], rijen = [...tb.rows];
        rijen.sort(nieuw === "ascending" ? cmp : nieuw === "descending" ? (a, b) => cmp(b, a) : (a, b) => a.dataset.i - b.dataset.i);
        rijen.forEach((r) => tb.appendChild(r));
        tabel.classList.remove("im-x-tabelhulp-tint"); void tabel.offsetWidth; tabel.classList.add("im-x-tabelhulp-tint");
        clearTimeout(tabel._t); tabel._t = setTimeout(() => tabel.classList.remove("im-x-tabelhulp-tint"), 700);
      }
      return;
    }
    const f = t.closest("[data-im-x-tabelhulp-filters]");
    if (f) {
      const open = f.getAttribute("aria-expanded") !== "true";
      f.setAttribute("aria-expanded", String(open));
      f.closest(".im-x-tabelhulp-w").querySelector("#" + f.getAttribute("aria-controls")).classList.toggle("im-x-tabelhulp-open", open);
      return;
    }
    const c = t.closest("[data-im-x-tabelhulp-chip]");
    if (c) {
      c.setAttribute("aria-pressed", String(c.getAttribute("aria-pressed") !== "true"));
      const w = c.closest(".im-x-tabelhulp-w"), n = w.querySelectorAll("[data-im-x-tabelhulp-chip][aria-pressed=true]").length;
      tel(w.querySelector(".im-x-tabelhulp-teller"), n);
      w.querySelector("[data-im-x-tabelhulp-knoplabel]").setAttribute("aria-label", "Filters, " + n + " actief");
      return;
    }
    const m = t.closest("[data-im-x-tabelhulp-kolknop]");
    if (m) {
      const open = m.getAttribute("aria-expanded") !== "true", pop = m.closest(".im-x-tabelhulp-w").querySelector("#" + m.getAttribute("aria-controls"));
      m.setAttribute("aria-expanded", String(open));
      pop.classList.toggle("im-x-tabelhulp-open", open);
      if (open) setTimeout(() => focus(pop.querySelector("input")), 60);
      return;
    }
    const x = t.closest("[data-im-x-tabelhulp-wegfilter]");
    if (x) {
      const li = x.closest("li"), w = x.closest(".im-x-tabelhulp-w");
      begin(w);
      li.classList.add("im-x-tabelhulp-weg");
      setTimeout(() => { li.remove(); if (w.querySelector(".im-x-tabelhulp-actief li")) focus(w.querySelector("[data-im-x-tabelhulp-wegfilter]")); else geenRes(w); }, stil.matches ? 0 : 320);
      return;
    }
    const wis = t.closest("[data-im-x-tabelhulp-wis]");
    if (wis) {
      const w = wis.closest(".im-x-tabelhulp-w");
      begin(w);
      w.querySelectorAll(".im-x-tabelhulp-actief li").forEach((li) => li.classList.add("im-x-tabelhulp-weg"));
      setTimeout(() => geenRes(w), stil.matches ? 0 : 320);
      return;
    }
    const zw = t.closest("[data-im-x-tabelhulp-zoekwis]");
    if (zw) {
      const i = zw.closest(".im-x-tabelhulp-w").querySelector("[data-im-x-tabelhulp-zoek]");
      i.value = ""; i.dispatchEvent(new Event("input", { bubbles: true })); focus(i);
    }
  });
  // Opnieuw afspelen zet de lege toestand met filters terug.
  document.addEventListener("im-herspeel", (e) => {
    const w = e.target.querySelector && e.target.querySelector("[data-im-x-tabelhulp-herstel]");
    if (w && w._begin) w.innerHTML = w._begin;
  });
  // Geen resultaat: zodra alle filters weg zijn, komen de rijen terug; de focus gaat naar de melding.
  const geenRes = (w) => {
    w.innerHTML = '<p class="muted" role="status" tabindex="-1" style="margin:0">Filters gewist \\u00b7 4 rijen gevonden.</p><ul class="im-x-tabelhulp-lijst im-x-tabelhulp-terug"><li><span>Bakkerij De Vries</span><span class="im-x-tabelhulp-bedrag">\\u20ac\\u00a01.245,50</span></li><li><span>Installatiebedrijf Smit</span><span class="im-x-tabelhulp-bedrag">\\u20ac\\u00a08.730,00</span></li><li><span>Studio Jansen</span><span class="im-x-tabelhulp-bedrag">\\u20ac\\u00a0312,25</span></li><li><span>Fietsenmaker Bos</span><span class="im-x-tabelhulp-bedrag">\\u20ac\\u00a02.064,80</span></li></ul>';
    focus(w.firstElementChild);
  };
  document.addEventListener("change", (e) => {
    const i = e.target.closest && e.target.closest("[data-im-x-tabelhulp-kol]");
    if (!i) return;
    const tabel = i.closest(".im-x-tabelhulp-w").querySelector("table"), n = Number(i.dataset.imXTabelhulpKol);
    const cellen = [...tabel.querySelectorAll("tr")].map((r) => r.children[n]);
    cellen.forEach((c) => { c.classList.toggle("im-x-tabelhulp-verberg", !i.checked); c.classList.remove("im-x-tabelhulp-verschijn"); });
    if (i.checked && !stil.matches) { void tabel.offsetWidth; cellen.forEach((c) => c.classList.add("im-x-tabelhulp-verschijn")); }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const p = e.target.closest && e.target.closest(".im-x-tabelhulp-kolmenu");
    if (!p) return;
    const k = p.querySelector("[data-im-x-tabelhulp-kolknop]");
    if (k.getAttribute("aria-expanded") === "true") { k.click(); focus(k); }
  });
  // Zoeken zonder resultaat: de lege toestand neemt de plaats in van de lijst.
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  document.addEventListener("input", (e) => {
    const i = e.target.closest && e.target.closest("[data-im-x-tabelhulp-zoek]");
    if (!i) return;
    const w = i.closest(".im-x-tabelhulp-w"), q = i.value.trim().toLowerCase();
    let n = 0;
    w.querySelectorAll(".im-x-tabelhulp-lijst li").forEach((li) => {
      const naam = li.dataset.naam, p = q ? naam.toLowerCase().indexOf(q) : -1, raak = !q || p >= 0;
      li.hidden = !raak; if (raak) n++;
      li.firstElementChild.innerHTML = p >= 0 ? esc(naam.slice(0, p)) + "<mark>" + esc(naam.slice(p, p + q.length)) + "</mark>" + esc(naam.slice(p + q.length)) : esc(naam);
    });
    const leeg = w.querySelector(".im-x-tabelhulp-leeg");
    leeg.hidden = n > 0;
    if (!n) leeg.querySelector("[data-term]").textContent = i.value.trim();
    w.querySelector("[data-im-x-tabelhulp-aantal]").textContent = n + " van 4 rijen";
  });
})();
`;

const sortKop = (naam, mode, stand = "none", inhoud = "", r = false) =>
  `<th scope="col" data-label="${naam}" aria-sort="${stand}"${r ? ' class="amount im-x-tabelhulp-r"' : ""}><button type="button" class="im-x-tabelhulp-sk" data-im-x-tabelhulp-sort="${mode}">${inhoud.replace("@", naam)}</button></th>`;
const vergrootglas = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/></svg>`;
const filterIcoon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16l-6 7v6l-4 2v-8z"/></svg>`;
const klanten = [["Bakkerij De Vries", "€\u00a01.245,50"], ["Installatiebedrijf Smit", "€\u00a08.730,00"], ["Studio Jansen", "€\u00a0312,25"], ["Fietsenmaker Bos", "€\u00a02.064,80"]];
const scroll = (html) => `<div class="im-x-tabelhulp-scroll" role="region" aria-label="Tabel, horizontaal scrollbaar" tabindex="0">${html}</div>`;

export const varianten = [
  variant("Sorteerkop in drie standen", `<div class="im-x-tabelhulp-w" lang="nl"><table class="table"><thead><tr>${sortKop("Klant", "drie", "none", '<span>@</span><span class="im-x-tabelhulp-dubbel" aria-hidden="true"><i></i><i></i></span>')}${sortKop("Bedrag", "drie", "none", '<span>@</span><span class="im-x-tabelhulp-dubbel" aria-hidden="true"><i></i><i></i></span>', true)}</tr></thead><tbody><tr><td>Studio Jansen</td><td class="amount">€ 312,25</td></tr></tbody></table><p class="im-x-tabelhulp-stand" role="status" data-im-x-tabelhulp-stand>Niet gesorteerd.</p></div>`, "Twee kleine driehoekjes: de actieve richting wordt vol en iets groter, de andere blijft vaag. Klikken loopt op → af → uit, zoals de prop onSorteer; de stand staat ook als tekst eronder."),
  variant("Onderstreping glijdt naar de kolom", `<div class="im-x-tabelhulp-w" lang="nl"><div class="im-x-tabelhulp-glijw im-x-tabelhulp-scroll" role="region" aria-label="Tabel, horizontaal scrollbaar" tabindex="0"><table class="table im-x-tabelhulp-glij"><thead><tr>${sortKop("Datum", "glij", "ascending", '@ <span class="im-x-tabelhulp-pijl" aria-hidden="true">▲</span>')}${sortKop("Klant", "glij", "none", '@ <span class="im-x-tabelhulp-pijl" aria-hidden="true">▲</span>')}${sortKop("Bedrag", "glij", "none", '@ <span class="im-x-tabelhulp-pijl" aria-hidden="true">▲</span>', true)}</tr></thead><tbody><tr><td>12-11</td><td>Bos</td><td class="amount">€&nbsp;2.064,80</td></tr></tbody></table><span class="im-x-tabelhulp-streep" aria-hidden="true"></span></div><p class="im-x-tabelhulp-stand" role="status" data-im-x-tabelhulp-stand>Gesorteerd op datum, oplopend.</p></div>`, "Een dunne blauwe lijn onder de koppen glijdt naar de kolom waarop je sorteert en past zijn breedte aan; de pijl draait bij een tweede klik en de lijn verdwijnt als de sortering uit staat (geen, oplopend, aflopend, zoals SorteerKop). Op een smalle kaart scrolt de tabel in een eigen kader."),
  variant("Bedragkop met pijl links", `<div class="im-x-tabelhulp-w" lang="nl">${scroll(`<table class="table im-x-tabelhulp-kol"><thead><tr><th scope="col" class="im-x-tabelhulp-pk">Klant</th>${sortKop("Bedrag", "kol", "ascending", '<span class="im-x-tabelhulp-draai" aria-hidden="true">▲</span> @', true)}</tr></thead><tbody><tr data-i="1" data-cent="31225"><td>Studio Jansen</td><td class="amount">€&nbsp;312,25</td></tr><tr data-i="2" data-cent="124550"><td>Bakkerij De Vries</td><td class="amount">€&nbsp;1.245,50</td></tr><tr data-i="0" data-cent="873000"><td>Bouwbedrijf Smit</td><td class="amount">€&nbsp;8.730,00</td></tr></tbody></table>`)}<p class="im-x-tabelhulp-stand" role="status" data-im-x-tabelhulp-stand>Gesorteerd op bedrag, oplopend.</p></div>`, "Bij een bedragkolom staat de pijl links van het label (prop bedrag), zodat de cijfers rechts uitgelijnd blijven. Bij klikken draait de pijl, sorteren de rijen op hele centen (oplopend, aflopend, terug naar de oorspronkelijke volgorde) en licht de bedragkolom heel even zacht op."),
  variant("Filterpaneel vouwt open", `<div class="im-x-tabelhulp-w" lang="nl"><div class="toolbar"><button type="button" class="btn btn-secondary" data-im-x-tabelhulp-filters aria-expanded="false" aria-controls="im-x-tabelhulp-p1">Filters <span class="im-x-tabelhulp-teller"><span>2</span></span><span class="sr-only"> actief</span> <span class="im-x-tabelhulp-chevron" aria-hidden="true">▾</span></button><button type="button" class="btn btn-text im-x-tabelhulp-rechts">Afdrukken</button></div><div class="im-x-tabelhulp-paneel" id="im-x-tabelhulp-p1"><div><div class="filter-panel"><label for="im-x-tabelhulp-st">Status<select class="input" id="im-x-tabelhulp-st"><option>Open</option><option>Vervallen</option></select></label><label for="im-x-tabelhulp-va">Vanaf<input class="input" id="im-x-tabelhulp-va" type="date" value="2026-11-01"></label></div></div></div></div>`, "Het filterpaneel staat standaard dicht en vouwt vloeiend open; de velden komen kort na elkaar binnen en de pijl draait mee. Klik op Filters."),
  variant("Filterteller rolt mee", `<div class="im-x-tabelhulp-w" lang="nl"><div class="toolbar"><button type="button" class="btn btn-secondary" data-im-x-tabelhulp-knoplabel aria-label="Filters, 1 actief"><span style="width:18px;height:18px;display:inline-grid">${filterIcoon}</span>Filters <span class="im-x-tabelhulp-teller" aria-hidden="true"><span>1</span></span></button></div><div class="im-x-tabelhulp-chips" role="group" aria-label="Snelle filters"><button type="button" class="im-x-tabelhulp-chip" data-im-x-tabelhulp-chip aria-pressed="true">Open</button><button type="button" class="im-x-tabelhulp-chip" data-im-x-tabelhulp-chip aria-pressed="false">Vervallen</button><button type="button" class="im-x-tabelhulp-chip" data-im-x-tabelhulp-chip aria-pressed="false">Boven €&nbsp;1.000</button></div></div>`, "Snelle filters als chips met een eigen vinkvakje; bij elke wissel rolt het getal op de knop Filters omhoog naar de nieuwe telling (actieveFilters). Tik op een chip."),
  variant("Kolomkeuze naast Filters", `<div class="im-x-tabelhulp-w" lang="nl"><div class="toolbar"><button type="button" class="btn btn-secondary">Filters</button><div class="im-x-tabelhulp-kolmenu"><button type="button" class="btn btn-secondary" data-im-x-tabelhulp-kolknop aria-expanded="false" aria-controls="im-x-tabelhulp-kolpop">Kolommen <span class="im-x-tabelhulp-chevron" aria-hidden="true">▾</span></button><div class="im-x-tabelhulp-pop" id="im-x-tabelhulp-kolpop" role="group" aria-label="Zichtbare kolommen"><label><input type="checkbox" checked data-im-x-tabelhulp-kol="1">Datum</label><label><input type="checkbox" checked data-im-x-tabelhulp-kol="2">Bedrag</label></div></div></div>${scroll(`<table class="table"><thead><tr><th scope="col" class="im-x-tabelhulp-pk">Klant</th><th scope="col" class="im-x-tabelhulp-pk">Datum</th><th scope="col" class="amount im-x-tabelhulp-pk">Bedrag</th></tr></thead><tbody><tr><td>Bos</td><td>18-11</td><td class="amount">€&nbsp;2.064,80</td></tr><tr><td>Smit</td><td>14-11</td><td class="amount">€&nbsp;8.730,00</td></tr></tbody></table>`)}</div>`, "Een kolomkeuze in dezelfde stijl als Filters: het menu zakt zacht open en een weer aangezette kolom schuift terug in beeld. Esc sluit het menu."),
  variant("Geen resultaat met actieve filters", `<div class="im-x-tabelhulp-w" lang="nl" data-im-x-tabelhulp-herstel><div class="im-x-tabelhulp-leeg"><span class="im-x-tabelhulp-icoon">${filterIcoon}</span><p><strong>Geen rijen gevonden</strong></p><p class="muted">Pas de filters aan of wis ze.</p><ul class="im-x-tabelhulp-actief" aria-label="Actieve filters"><li>Status: vervallen<button type="button" data-im-x-tabelhulp-wegfilter aria-label="Filter status vervallen verwijderen">×</button></li><li>Boven €&nbsp;10.000<button type="button" data-im-x-tabelhulp-wegfilter aria-label="Filter boven 10.000 euro verwijderen">×</button></li></ul><button type="button" class="btn btn-secondary" data-im-x-tabelhulp-wis>Filters wissen</button></div></div>`, "De lege toestand (TabelGeenResultaat: Geen rijen gevonden, Filters wissen) noemt welke filters alles wegfilteren; hier kun je elk filter ook los weghalen (het chipje krimpt weg). Zijn ze allemaal weg, dan komen de rijen gestaffeld terug en gaat de focus naar de melding."),
  variant("Zoekterm zonder resultaat", `<div class="im-x-tabelhulp-w" lang="nl"><label class="label" for="im-x-tabelhulp-q">Zoeken in de tabel</label><div class="toolbar" style="margin:4px 0 0"><input class="input" id="im-x-tabelhulp-q" type="search" placeholder="Probeer bijv. Kapper" data-im-x-tabelhulp-zoek style="flex:1 1 140px;min-width:0"><span class="muted" role="status" data-im-x-tabelhulp-aantal>4 van 4 rijen</span></div><ul class="im-x-tabelhulp-lijst">${klanten.map(([n, b]) => `<li data-naam="${n}"><span>${n}</span><span class="im-x-tabelhulp-bedrag">${b}</span></li>`).join("")}</ul><div class="im-x-tabelhulp-leeg" hidden><span class="im-x-tabelhulp-icoon">${vergrootglas}</span><p>Geen rijen met „<strong data-term></strong>”.</p><button type="button" class="btn btn-secondary" data-im-x-tabelhulp-zoekwis>Zoekopdracht wissen</button></div></div>`, "Tijdens het typen wordt de treffer in elke rij gemarkeerd; vindt het filter niets, dan neemt een rustige lege toestand de plaats in van de lijst, met de zoekterm en één actie. Typ bijvoorbeeld Kapper."),
];
