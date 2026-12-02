// Kandidaat-component Chatbericht en berichtinvoer (Hub): sobere toestanden plus acht immersieve varianten.
// Ontwerpverkenning (status ONTWERP), geen implementatie in packages/ui (CLAUDE.md §2.1, §4.12).
// Alleen transform, opacity, filter en een @property-waarde worden geanimeerd.
import { variant, staat } from "../runtime.mjs";

export const css = `
@property --im-x-chatbericht-p { syntax: "<number>"; inherits: true; initial-value: 0; }
.nw-chatbericht-log { list-style: none; display: flex; flex-direction: column; gap: 12px; width: 100%; min-width: 0; margin: 0; padding: 0; }
.nw-chatbericht-logvak { width: 100%; min-width: 0; }
.nw-chatbericht-rij { display: flex; align-items: flex-start; gap: 8px; min-width: 0; }
.nw-chatbericht-eigen { flex-direction: row-reverse; }
.nw-chatbericht-avatar { flex: none; display: grid; place-items: center; width: 32px; height: 32px; border-radius: 50%; background: var(--surface-container); color: var(--primary); font-size: .72rem; font-weight: 700; margin-top: 22px; }
.nw-chatbericht-telkop .nw-chatbericht-avatar, .im-x-chatbericht-typrij .nw-chatbericht-avatar { margin-top: 0; }
.nw-chatbericht-kolom { display: flex; flex-direction: column; align-items: flex-start; gap: 4px; min-width: 0; max-width: min(65ch, 85%); }
.nw-chatbericht-eigen .nw-chatbericht-kolom { align-items: flex-end; }
.nw-chatbericht-meta { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 6px; margin: 0; font-size: .74rem; color: var(--on-surface-variant); }
.nw-chatbericht-meta strong { color: var(--on-surface); font-weight: 600; }
.nw-chatbericht-bel { margin: 0; padding: 9px 13px; border: 1px solid var(--outline-variant); border-radius: 14px 14px 14px 4px; background: var(--surface-container); color: var(--on-surface); font-size: .9rem; line-height: 1.45; overflow-wrap: anywhere; }
.nw-chatbericht-eigen .nw-chatbericht-bel { border-color: var(--primary-container); border-radius: 14px 14px 4px 14px; background: var(--primary-container); color: #fff; }
.nw-chatbericht-bezig .nw-chatbericht-bel { opacity: .9; }
.nw-chatbericht-mislukt .nw-chatbericht-bel { border-color: var(--kritiek-rand); background: var(--kritiek-vlak); color: var(--on-surface); }
.nw-chatbericht-fout { color: var(--kritiek-tekst); font-weight: 600; }
.nw-chatbericht-weg { border-style: dashed !important; background: transparent !important; color: var(--on-surface-variant) !important; font-style: italic; }
.nw-chatbericht-acties { display: flex; flex-wrap: wrap; gap: 2px; }
.nw-chatbericht-acties[hidden] { display: none; }
.nw-chatbericht-acties .btn { min-height: 44px; padding: 0 10px; font-size: .8rem; }
.nw-chatbericht-acties .btn-text { color: var(--on-surface-variant); }
.nw-chatbericht-acties .btn-text:hover { color: var(--primary); }
.nw-chatbericht-citaat { display: block; margin: 0 0 6px; padding: 4px 8px; border-left: 2px solid currentColor; border-radius: 4px; background: rgba(255,255,255,.14); font-size: .78rem; }
.nw-chatbericht-ander .nw-chatbericht-citaat { border-left-color: var(--primary); background: var(--surface-low); }
.nw-chatbericht-spin { width: 11px; height: 11px; border-width: 2px; vertical-align: -1px; }
.nw-chatbericht-invoer { width: 100%; min-width: 0; padding-top: 12px; border-top: 1px solid var(--outline-variant); }
.nw-chatbericht-invoer textarea.input { display: block; min-height: 72px; padding: 9px 12px; resize: none; line-height: 1.45; }
.nw-chatbericht-voet { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; margin-top: 8px; }
.nw-chatbericht-voet > div { display: flex; align-items: center; gap: 10px; margin-left: auto; }
.nw-chatbericht-teller { font-size: .78rem; color: var(--on-surface-variant); font-variant-numeric: tabular-nums; }
.nw-chatbericht-teller.te-lang { color: var(--kritiek-tekst); font-weight: 600; }
.nw-chatbericht-wacht { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; padding: 7px 10px; border: 1px solid var(--aandacht-rand); border-radius: 6px; background: var(--aandacht-vlak); color: var(--aandacht-tekst); font-size: .8rem; }
.nw-chatbericht-tel { display: flex; flex-direction: column; gap: 10px; width: 100%; max-width: 320px; margin: 0 auto; padding: 10px; border: 1px solid var(--outline-variant); border-radius: 22px; background: var(--surface); }
.nw-chatbericht-telkop { display: flex; align-items: center; gap: 8px; padding: 0 4px 8px; border-bottom: 1px solid var(--outline-variant); font-size: .82rem; }
.nw-chatbericht-telkop span:last-child { margin-left: auto; color: var(--succes-tekst); font-size: .74rem; }
.nw-chatbericht-tel .nw-chatbericht-invoer { padding-top: 8px; }
.nw-chatbericht-rijinvoer { display: flex; align-items: flex-end; gap: 6px; }
.nw-chatbericht-rijinvoer textarea.input { min-height: 44px; flex: 1; min-width: 0; }
.nw-chatbericht-rijinvoer .btn { flex: none; width: 44px; padding: 0; }
.nw-chatbericht-sr { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }
/* varianten: gemeenschappelijk */
.im-x-chatbericht-vak { width: 100%; max-width: 420px; min-width: 0; }
.im-x-chatbericht-vak :focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.im-x-chatbericht-in { animation: im-x-chatbericht-in .5s cubic-bezier(.2,.8,.2,1) both; }
@keyframes im-x-chatbericht-in { from { opacity: 0; transform: translateY(10px) scale(.98); } }
/* 1 typt */
.im-x-chatbericht-wissel { display: grid; }
.im-x-chatbericht-wissel > * { grid-area: 1 / 1; }
.im-x-chatbericht-typt { display: inline-flex; gap: 4px; align-items: center; padding: 12px 14px; }
.im-x-chatbericht-typt i { width: 7px; height: 7px; border-radius: 50%; background: #6f86c9; }
.im-state.im-actief .im-x-chatbericht-typt i { animation: im-x-chatbericht-stip .9s ease-in-out 2 both; }
.im-x-chatbericht-typt i:nth-child(2) { animation-delay: .15s !important; }
.im-x-chatbericht-typt i:nth-child(3) { animation-delay: .3s !important; }
@keyframes im-x-chatbericht-stip { 0%, 100% { transform: translateY(0); opacity: .45; } 40% { transform: translateY(-4px); opacity: 1; } }
.im-x-chatbericht-typrij { opacity: 0; }
.im-state.im-actief .im-x-chatbericht-typrij { animation: im-x-chatbericht-typrij 2s both; }
@keyframes im-x-chatbericht-typrij { 0%, 85% { opacity: 1; } 100% { opacity: 0; } }
.im-state.im-actief .im-x-chatbericht-komt { animation: im-x-chatbericht-in .55s 1.8s cubic-bezier(.2,.8,.2,1) both; }
/* 2 verzendspoor */
.im-x-chatbericht-status { display: inline-flex; align-items: center; gap: 4px; }
.im-x-chatbericht-vink { display: inline-block; animation: im-x-chatbericht-vink .4s cubic-bezier(.3,1.5,.5,1) both; }
@keyframes im-x-chatbericht-vink { from { transform: scale(.3); opacity: 0; } }
.im-x-chatbericht-spoorlog { max-height: 260px; overflow-y: auto; padding: 2px; }
/* 3 opnieuw met ring */
.im-x-chatbericht-herstel .nw-chatbericht-bel { transition: background-color .45s, border-color .45s, color .45s; }
.im-x-chatbericht-ringknop { position: relative; display: inline-flex; align-items: center; gap: 8px; }
.im-x-chatbericht-ring { width: 18px; height: 18px; border-radius: 50%; background: conic-gradient(var(--primary) calc(var(--im-x-chatbericht-p) * 1%), #dbe4fa 0); -webkit-mask: radial-gradient(circle, transparent 5px, #000 5.5px); mask: radial-gradient(circle, transparent 5px, #000 5.5px); transition: --im-x-chatbericht-p 1s linear; }
.im-x-chatbericht-loopt .im-x-chatbericht-ring { --im-x-chatbericht-p: 100; }
/* 4 reacties */
.im-x-chatbericht-reacties { display: flex; flex-wrap: wrap; gap: 6px; }
.im-x-chatbericht-reactie { position: relative; display: inline-flex; align-items: center; gap: 5px; min-height: 36px; padding: 0 11px; border: 1px solid var(--outline-variant); border-radius: 999px; background: var(--surface-lowest); color: var(--on-surface); font: inherit; font-size: .84rem; cursor: pointer; transition: border-color .3s, background-color .3s; }
.im-x-chatbericht-reactie::after { content: ""; position: absolute; inset: -4px 0; }
.im-x-chatbericht-reactie:hover { background: var(--surface-low); }
.im-x-chatbericht-reactie[aria-pressed="true"] { border-color: #8eaaf0; background: var(--surface-low); color: var(--primary); }
.im-x-chatbericht-reactie.im-x-chatbericht-veer { animation: im-x-chatbericht-veer .45s cubic-bezier(.3,1.6,.5,1); }
@keyframes im-x-chatbericht-veer { 40% { transform: scale(1.12); } }
.im-x-chatbericht-getal { display: inline-block; min-width: 1ch; font-variant-numeric: tabular-nums; }
.im-x-chatbericht-getal.im-x-chatbericht-rol { animation: im-x-chatbericht-rol .35s cubic-bezier(.2,.8,.2,1); }
@keyframes im-x-chatbericht-rol { from { transform: translateY(60%); opacity: 0; } }
/* 5 citaat springt */
.im-x-chatbericht-scroll { position: relative; max-height: 230px; overflow-y: auto; padding: 4px 6px; border: 1px solid var(--outline-variant); border-radius: 12px; background: var(--surface-lowest); scroll-behavior: smooth; }
.im-x-chatbericht-citaatknop { display: block; width: 100%; min-height: 44px; margin: 0 0 6px; padding: 4px 8px; border: 0; border-left: 2px solid rgba(255,255,255,.8); border-radius: 4px; background: rgba(255,255,255,.14); color: inherit; font: inherit; font-size: .78rem; text-align: left; cursor: pointer; }
.im-x-chatbericht-citaatknop:hover { background: rgba(255,255,255,.24); }
.im-x-chatbericht-doel { position: relative; border-radius: 12px; }
.im-x-chatbericht-doel::after { content: ""; position: absolute; inset: -4px; border-radius: 14px; background: rgba(49,107,243,.14); box-shadow: inset 0 0 0 1px rgba(49,107,243,.35); opacity: 0; pointer-events: none; }
.im-x-chatbericht-flits::after { animation: im-x-chatbericht-flits 1.6s cubic-bezier(.2,.8,.2,1); }
@keyframes im-x-chatbericht-flits { 15% { opacity: 1; } 100% { opacity: 0; } }
/* 6 assistent */
.im-x-chatbericht-ai { background: linear-gradient(135deg, #00288e, #316bf3 70%, #7c3aed); color: #fff; }
.im-x-chatbericht-aibel { position: relative; overflow: hidden; isolation: isolate; border-color: #c9d6f5 !important; background: linear-gradient(180deg, #f7f9ff, #fff) !important; }
.im-x-chatbericht-aibel::before { content: ""; position: absolute; inset: -60%; z-index: -2; background: conic-gradient(from 0deg, transparent 0 70%, rgba(49,107,243,.55) 85%, transparent); opacity: 0; }
.im-x-chatbericht-aibel::after { content: ""; position: absolute; inset: 1px; z-index: -1; border-radius: inherit; background: linear-gradient(180deg, #f7f9ff, #fff); }
.im-state.im-actief .im-x-chatbericht-aibel::before { animation: im-x-chatbericht-draai 1.6s linear both; }
@keyframes im-x-chatbericht-draai { 0% { opacity: 0; transform: rotate(0); } 15%, 80% { opacity: 1; } 100% { opacity: 0; transform: rotate(360deg); } }
.im-x-chatbericht-aidenkt { display: inline-flex; gap: 6px; align-items: center; opacity: 0; color: var(--on-surface-variant); font-size: .82rem; }
.im-state.im-actief .im-x-chatbericht-aidenkt { animation: im-x-chatbericht-typrij 1.6s both; }
.im-state.im-actief .im-x-chatbericht-aitekst { animation: im-x-chatbericht-in .55s 1.4s cubic-bezier(.2,.8,.2,1) both; }
.im-state.im-actief .im-x-chatbericht-aibel.im-x-chatbericht-gekozen::before, .im-state.im-actief .im-x-chatbericht-gekozen .im-x-chatbericht-aidenkt, .im-state.im-actief .im-x-chatbericht-gekozen .im-x-chatbericht-aitekst { animation: none; }
.im-x-chatbericht-gekozen .im-x-chatbericht-aidenkt { display: none; }
.im-x-chatbericht-aistatus:focus { outline: none; }
.im-x-chatbericht-grens { display: block; margin-top: 6px; font-size: .76rem; color: var(--on-surface-variant); font-style: normal; }
/* 7 telefoon met toetsenbord */
.im-x-chatbericht-telvast { position: relative; height: 380px; overflow: hidden; padding-bottom: 10px; }
.im-x-chatbericht-telvast .nw-chatbericht-telkop { position: relative; z-index: 2; margin: -10px -10px 0; padding: 10px 14px 8px; border-radius: 22px 22px 0 0; background: var(--surface); }
.im-x-chatbericht-schuif { display: flex; flex-direction: column; justify-content: flex-end; gap: 10px; flex: 1; min-height: 0; transition: transform .45s cubic-bezier(.2,.8,.2,1); }
.im-x-chatbericht-toetsen { position: absolute; left: 0; right: 0; bottom: 0; height: 132px; padding: 10px 8px; display: grid; grid-template-columns: repeat(10, 1fr); align-content: start; gap: 5px; background: #e9edf7; border-top: 1px solid var(--outline-variant); transform: translateY(100%); transition: transform .45s cubic-bezier(.2,.8,.2,1); }
.im-x-chatbericht-toetsen i { height: 26px; border-radius: 5px; background: #fff; box-shadow: 0 1px 0 #c6cddd; }
.im-x-chatbericht-toetsen i.breed { grid-column: span 6; } .im-x-chatbericht-toetsen i.half { grid-column: span 2; }
.im-x-chatbericht-telvast:focus-within .im-x-chatbericht-toetsen { transform: none; }
.im-x-chatbericht-telvast:focus-within .im-x-chatbericht-schuif { transform: translateY(-132px); }
.im-x-chatbericht-groei { field-sizing: content; max-height: 96px; }
.im-x-chatbericht-verstuur { min-width: 44px; min-height: 44px; transition: opacity .25s; }
.im-x-chatbericht-verstuur span { display: block; transition: transform .35s cubic-bezier(.3,1.5,.5,1); }
.im-x-chatbericht-groei:placeholder-shown + .im-x-chatbericht-verstuur { opacity: .45; }
.im-x-chatbericht-groei:placeholder-shown + .im-x-chatbericht-verstuur span { transform: scale(.7); }
/* 8 vegen */
.im-x-chatbericht-veeg { position: relative; touch-action: pan-y; }
.im-x-chatbericht-veeg .nw-chatbericht-kolom { max-width: min(65ch, calc(100% - 96px)); }
.im-x-chatbericht-veeg .nw-chatbericht-kolom { transition: transform .35s cubic-bezier(.2,.8,.2,1); }
.im-x-chatbericht-veeg.im-x-chatbericht-sleept .nw-chatbericht-kolom { transition: none; }
.im-x-chatbericht-pijl { position: absolute; left: 40px; top: 50%; display: grid; place-items: center; width: 30px; height: 30px; margin-top: -15px; border-radius: 50%; background: var(--surface-container); color: var(--primary); opacity: var(--im-x-chatbericht-o, 0); transform: scale(calc(.6 + var(--im-x-chatbericht-o, 0) * .4)); pointer-events: none; }
.im-state.im-actief .im-x-chatbericht-hint .nw-chatbericht-kolom { animation: im-x-chatbericht-hint 1.4s .5s cubic-bezier(.2,.8,.2,1) both; }
.im-state.im-actief .im-x-chatbericht-hint .im-x-chatbericht-pijl { animation: im-x-chatbericht-hintp 1.4s .5s cubic-bezier(.2,.8,.2,1) both; }
@keyframes im-x-chatbericht-hint { 35%, 55% { transform: translateX(40px); } }
@keyframes im-x-chatbericht-hintp { 35%, 55% { opacity: 1; transform: none; } }
.im-x-chatbericht-antwoordbalk { display: flex; align-items: center; gap: 6px; margin-bottom: 6px; padding: 2px 2px 2px 10px; border-left: 2px solid var(--primary); border-radius: 4px; background: var(--surface-low); font-size: .78rem; }
.im-x-chatbericht-antwoordbalk[hidden] { display: none; }
.im-x-chatbericht-antwoordbalk span { flex: 1; min-width: 0; overflow-wrap: anywhere; }
.im-x-chatbericht-antwoordbalk button { width: 44px; height: 44px; flex: none; border: 0; border-radius: 6px; background: transparent; color: var(--on-surface-variant); font: inherit; font-size: 1rem; cursor: pointer; }
@media (prefers-reduced-motion: reduce) { .im-x-chatbericht-typrij, .im-x-chatbericht-aidenkt { display: none; } .im-x-chatbericht-schuif, .im-x-chatbericht-toetsen, .im-x-chatbericht-veeg .nw-chatbericht-kolom { transition: none; } }
`;

export const js = `(() => {
  const rustig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const nu = () => new Date().toLocaleTimeString("nl-NL", { hour: "2-digit", minute: "2-digit" });
  const wacht = (ms) => new Promise((r) => setTimeout(r, rustig ? Math.min(ms, 200) : ms));
  const maak = (html) => { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstChild; };
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  // 2. Verzendspoor: verzenden, verzonden, gelezen.
  async function verstuur(vak) {
    const veld = vak.querySelector("textarea"), tekst = veld.value.trim();
    if (!tekst) return;
    const log = vak.querySelector(".nw-chatbericht-log");
    const li = maak('<li class="nw-chatbericht-rij nw-chatbericht-eigen nw-chatbericht-bezig im-x-chatbericht-in"><div class="nw-chatbericht-kolom"><p class="nw-chatbericht-meta"><strong>Jij</strong> \\u00b7 <time>' + nu() + '</time> \\u00b7 <span class="im-x-chatbericht-status" role="status"><span class="spinner nw-chatbericht-spin" aria-hidden="true"></span> Wordt verzonden\\u2026</span></p><p class="nw-chatbericht-bel"></p></div></li>');
    li.querySelector(".nw-chatbericht-bel").textContent = tekst;
    log.appendChild(li);
    while (log.children.length > 4) log.firstElementChild.remove();
    const rol = vak.querySelector(".im-x-chatbericht-spoorlog"); rol.scrollTop = rol.scrollHeight;
    veld.value = ""; teller(veld); veld.focus({ preventScroll: true });
    const status = li.querySelector(".im-x-chatbericht-status");
    await wacht(900);
    li.classList.remove("nw-chatbericht-bezig");
    status.innerHTML = '<span class="im-x-chatbericht-vink" aria-hidden="true">\\u2713</span> Verzonden';
    await wacht(1300);
    status.innerHTML = '<span class="im-x-chatbericht-vink" aria-hidden="true">\\u2713\\u2713</span> Gelezen';
  }
  function teller(veld) {
    const t = veld.closest(".nw-chatbericht-invoer")?.querySelector(".nw-chatbericht-teller");
    if (t) t.textContent = veld.value.length + "/2000";
    const knop = veld.closest(".nw-chatbericht-invoer")?.querySelector(".im-x-chatbericht-verzend");
    if (knop) knop.disabled = veld.value.trim() === "";
  }
  document.addEventListener("input", (e) => { if (e.target.matches && e.target.matches(".im-x-chatbericht-spoor textarea")) teller(e.target); });
  document.addEventListener("keydown", (e) => {
    const veld = e.target.closest && e.target.closest(".im-x-chatbericht-spoor textarea");
    if (!veld || e.key !== "Enter" || e.shiftKey || e.isComposing) return;
    e.preventDefault(); verstuur(veld.closest(".im-x-chatbericht-spoor"));
  });
  document.addEventListener("click", async (e) => {
    const t = e.target.closest && e.target.closest("button");
    if (!t) return;
    if (t.matches(".im-x-chatbericht-verzend")) { verstuur(t.closest(".im-x-chatbericht-spoor")); return; }
    // 3. Opnieuw met voortgangsring.
    if (t.matches(".im-x-chatbericht-ringknop")) {
      const li = t.closest(".nw-chatbericht-rij"), status = li.querySelector(".im-x-chatbericht-herstelstatus");
      if (t.classList.contains("im-x-chatbericht-loopt")) return;
      t.classList.add("im-x-chatbericht-loopt"); t.setAttribute("aria-disabled", "true");
      status.classList.remove("nw-chatbericht-fout"); status.textContent = "Wordt opnieuw verzonden\\u2026";
      await wacht(1050);
      li.classList.remove("nw-chatbericht-mislukt");
      status.textContent = "\\u2713 Verzonden om " + nu();
      li.querySelector(".nw-chatbericht-acties").hidden = true;
      status.focus({ preventScroll: true });
      return;
    }
    // 4. Reacties.
    if (t.matches(".im-x-chatbericht-reactie")) {
      const aan = t.getAttribute("aria-pressed") !== "true", g = t.querySelector(".im-x-chatbericht-getal");
      const n = Number(g.textContent) + (aan ? 1 : -1);
      t.setAttribute("aria-pressed", String(aan));
      g.textContent = n;
      t.setAttribute("aria-label", t.dataset.naam + ", " + n + (n === 1 ? " reactie" : " reacties") + (aan ? ", ook van jou" : ""));
      t.classList.remove("im-x-chatbericht-veer"); g.classList.remove("im-x-chatbericht-rol"); void t.offsetWidth;
      t.classList.add("im-x-chatbericht-veer"); g.classList.add("im-x-chatbericht-rol");
      return;
    }
    // 5. Citaat springt naar het origineel.
    if (t.matches(".im-x-chatbericht-citaatknop")) {
      const scroll = t.closest(".im-x-chatbericht-scroll"), doel = scroll.querySelector("#" + t.getAttribute("aria-controls"));
      scroll.scrollTo({ top: doel.offsetTop - 8, behavior: rustig ? "auto" : "smooth" });
      doel.classList.remove("im-x-chatbericht-flits"); void doel.offsetWidth; doel.classList.add("im-x-chatbericht-flits");
      doel.focus({ preventScroll: true });
      return;
    }
    // 6. Assistent: overnemen als concept.
    if (t.matches("[data-im-x-chatbericht-ai]")) {
      const vak = t.closest(".nw-chatbericht-kolom"), st = vak.querySelector(".im-x-chatbericht-aistatus");
      st.textContent = t.dataset.imXChatberichtAi === "neem" ? "Concept aangemaakt in Inkoop. Nog niet geboekt: jij keurt het goed." : "Voorstel genegeerd. Er is niets gewijzigd.";
      vak.querySelectorAll("[data-im-x-chatbericht-ai]").forEach((b) => { b.disabled = true; });
      vak.querySelector(".im-x-chatbericht-aibel").classList.add("im-x-chatbericht-gekozen");
      st.focus({ preventScroll: true });
      return;
    }
    // 8. Beantwoorden met de knop.
    if (t.matches(".im-x-chatbericht-beantwoord")) { antwoord(t.closest(".im-x-chatbericht-veeg")); return; }
    if (t.matches(".im-x-chatbericht-annuleer")) { const b = t.closest(".im-x-chatbericht-antwoordbalk"); b.hidden = true; b.closest(".nw-chatbericht-tel").querySelector("textarea").focus({ preventScroll: true }); }
  });
  function antwoord(li) {
    const tel = li.closest(".nw-chatbericht-tel"), balk = tel.querySelector(".im-x-chatbericht-antwoordbalk");
    balk.querySelector("span").textContent = "Antwoord op " + li.dataset.wie + ": " + li.querySelector(".nw-chatbericht-bel").textContent.slice(0, 60);
    balk.hidden = false;
    tel.querySelector("textarea").focus({ preventScroll: true });
  }
  // 8. Vegen: slepen naar rechts; voorbij 40 px wordt het een antwoord.
  let veeg = null;
  document.addEventListener("pointerdown", (e) => {
    const li = e.target.closest && e.target.closest(".im-x-chatbericht-veeg");
    if (!li || e.target.closest("button")) return;
    veeg = { li, x: e.clientX, y: e.clientY, dx: 0, actief: false };
  });
  document.addEventListener("pointermove", (e) => {
    if (!veeg) return;
    const dx = e.clientX - veeg.x, dy = e.clientY - veeg.y;
    if (!veeg.actief) { if (Math.abs(dy) > 10) { veeg = null; return; } if (dx < 6) return; veeg.actief = true; veeg.li.classList.add("im-x-chatbericht-sleept"); veeg.li.classList.remove("im-x-chatbericht-hint"); }
    veeg.dx = Math.max(0, Math.min(56, dx));
    veeg.li.querySelector(".nw-chatbericht-kolom").style.transform = "translateX(" + veeg.dx + "px)";
    veeg.li.style.setProperty("--im-x-chatbericht-o", Math.min(1, veeg.dx / 40).toFixed(2));
  }, { passive: true });
  const los = () => {
    if (!veeg) return;
    const { li, dx, actief } = veeg; veeg = null;
    if (!actief) return;
    li.classList.remove("im-x-chatbericht-sleept");
    li.querySelector(".nw-chatbericht-kolom").style.transform = "";
    li.style.removeProperty("--im-x-chatbericht-o");
    if (dx >= 40) antwoord(li);
  };
  document.addEventListener("pointerup", los);
  document.addEventListener("pointercancel", los);
  // Opnieuw afspelen: herstel de demo's.
  document.addEventListener("im-herspeel", (e) => {
    const fig = e.target;
    fig.querySelectorAll(".im-x-chatbericht-ringknop").forEach((k) => {
      k.classList.remove("im-x-chatbericht-loopt"); k.removeAttribute("aria-disabled");
      const li = k.closest(".nw-chatbericht-rij"); li.classList.add("nw-chatbericht-mislukt");
      li.querySelector(".nw-chatbericht-acties").hidden = false;
      const hs = li.querySelector(".im-x-chatbericht-herstelstatus"); hs.textContent = "Niet verzonden"; hs.classList.add("nw-chatbericht-fout");
    });
    fig.querySelectorAll("[data-im-x-chatbericht-ai]").forEach((b) => { b.disabled = false; });
    fig.querySelectorAll(".im-x-chatbericht-aistatus").forEach((s) => { s.textContent = ""; });
    fig.querySelectorAll(".im-x-chatbericht-gekozen").forEach((b) => b.classList.remove("im-x-chatbericht-gekozen"));
    fig.querySelectorAll(".im-x-chatbericht-veeg[data-hint]").forEach((li) => li.classList.add("im-x-chatbericht-hint"));
  });
})();`;

// Hulpjes voor de opmaak.
const avatar = (ini, klasse = "") => `<span class="nw-chatbericht-avatar${klasse ? " " + klasse : ""}" aria-hidden="true">${ini}</span>`;
const ander = (naam, ini, tijd, tekst, { extra = "", id = "", klasse = "", na = "" } = {}) =>
  `<li class="nw-chatbericht-rij nw-chatbericht-ander${klasse ? " " + klasse : ""}"${id ? ` id="${id}" tabindex="-1"` : ""}>${avatar(ini)}<div class="nw-chatbericht-kolom"><p class="nw-chatbericht-meta"><strong>${naam}</strong> · <time>${tijd}</time></p><div class="nw-chatbericht-bel">${extra}${tekst}</div>${na}</div></li>`;
const eigen = (tijd, tekst, status, { klasse = "", extra = "", na = "" } = {}) =>
  `<li class="nw-chatbericht-rij nw-chatbericht-eigen${klasse ? " " + klasse : ""}"><div class="nw-chatbericht-kolom"><p class="nw-chatbericht-meta"><strong>Jij</strong> · <time>${tijd}</time>${status ? ` · ${status}` : ""}</p><div class="nw-chatbericht-bel">${extra}${tekst}</div>${na}</div></li>`;
const log = (inhoud, label = "Berichten") => `<div class="nw-chatbericht-logvak" role="log" aria-label="${label}"><ol class="nw-chatbericht-log">${inhoud}</ol></div>`;
const acties = (...knoppen) => `<div class="nw-chatbericht-acties">${knoppen.join("")}</div>`;
const tk = (tekst, klasse = "btn-text") => `<button type="button" class="btn ${klasse}">${tekst}</button>`;

const invoer = (id, { waarde = "", teller = "0/2000", hint = "Enter verstuurt, Shift+Enter voor een nieuwe regel.", uit = false, voor = "", knop = "Verzenden", knopKlasse = "", teLang = false } = {}) =>
  `<div class="nw-chatbericht-invoer">${voor}<label class="nw-chatbericht-sr" for="${id}">Bericht aan Sanne de Vries</label><textarea class="input" id="${id}" rows="3" placeholder="Schrijf een bericht…" aria-describedby="${id}-hint ${id}-tel"${uit ? " disabled" : ""}${teLang ? ' aria-invalid="true"' : ""}>${waarde}</textarea><div class="nw-chatbericht-voet"><p class="hint" id="${id}-hint">${hint}</p><div><span class="nw-chatbericht-teller${teLang ? " te-lang" : ""}" id="${id}-tel">${teller}</span><button type="button" class="btn btn-primary${knopKlasse ? " " + knopKlasse : ""}"${uit || teLang ? " disabled" : ""}>${knop}</button></div></div></div>`;

const toetsen = `<div class="im-x-chatbericht-toetsen" aria-hidden="true">${"<i></i>".repeat(19)}<i class="half"></i><i class="breed"></i><i class="half"></i></div>`;

export const sectie = {
  titel: "Chatbericht en berichtinvoer",
  doel: "Een bericht in een gesprek van de Hub (van jezelf of van een ander, met tijd, status en acties) en het invoerveld om te antwoorden. Nog geen component in packages/ui; nu gebouwd in 5 bestanden: `Composer` in apps/web/src/gemeenschap/componenten.tsx, de berichtweergave in apps/web/src/gemeenschap/ThreadPage.tsx, RoomPage.tsx en AssistentPage.tsx, en een eigen chat in apps/mobiel/src/Gemeenschap.tsx.",
  props: [
    ["Chatbericht.afzender", "{ naam; initialen }", "Wie het bericht schreef; bij `eigen` staat er Jij en geen avatar."],
    ["Chatbericht.eigen", "boolean", "Eigen bericht: rechts uitgelijnd, primaire bel. Anders links met avatar en neutrale bel."],
    ["Chatbericht.tijd", "string (ISO)", "Tijdstip in een `time`-element; zichtbaar als uu:mm."],
    ["Chatbericht.status", "'verzenden' | 'verzonden' | 'gelezen' | 'mislukt' | 'verwijderd' | 'verborgen'", "Status in tekst en icoon, nooit alleen in kleur. `mislukt` toont Opnieuw; `verwijderd` en `verborgen` tonen een gestippelde bel zonder inhoud."],
    ["Chatbericht.citaat", "{ naam; uittreksel }", "Het bericht waarop wordt geantwoord, boven de tekst."],
    ["Chatbericht.acties", "ReactNode", "Beantwoorden, bewerken, intrekken of melden; elke knop minstens 44 px hoog."],
    ["Berichtinvoer.waarde / onWaarde", "string, (w) => void", "Beheerde tekst. Enter verstuurt, Shift+Enter maakt een nieuwe regel."],
    ["Berichtinvoer.onVerstuur, bezig, maxTekens, wachtSeconden", "() => void, boolean, number, number", "Verzenden; uit bij lege tekst, te lange tekst of langzame modus, met teller en reden."],
  ],
  staten: [
    staat("Bericht van een ander", log(ander("Sanne de Vries", "SV", "09:41", "Kun je de factuur van Drukkerij Lindeboom nog even nakijken? Het bedrag is €&nbsp;1.234,56.", { na: acties(tk("Beantwoorden"), tk("Melden")) })), "Links, met avatar, naam en tijd. Neutrale bel met 1px-rand; acties onder de bel."),
    staat("Eigen bericht", log(eigen("09:43", "Ja, ik kijk er vóór de lunch naar.", '<span aria-hidden="true">✓✓</span> Gelezen')), "Rechts, zonder avatar, in de primaire kleur. Gelezen staat in tekst naast het vinkje."),
    staat("Wordt verzonden", log(eigen("09:44", "Ik heb hem gevonden, hij staat al als concept klaar.", '<span class="spinner nw-chatbericht-spin" aria-hidden="true"></span> Wordt verzonden…', { klasse: "nw-chatbericht-bezig" })), "Iets lichter tot de server het bericht heeft; de status zegt wat er gebeurt."),
    staat("Verzenden mislukt", log(eigen("09:45", "Zie de bijlage voor de specificatie.", '<span class="nw-chatbericht-fout">Niet verzonden</span>', { klasse: "nw-chatbericht-mislukt", na: acties(tk("Opnieuw", "btn-secondary"), tk("Verwijderen")) })), "Lichtrode bel met donkere tekst, de reden in woorden en de knop Opnieuw; er wordt niets automatisch herhaald."),
    staat("Verwijderd of verborgen", log(ander("Ruud Jansen", "RJ", "10:02", "Dit bericht is ingetrokken.", { klasse: "", extra: "" }).replace('class="nw-chatbericht-bel"', 'class="nw-chatbericht-bel nw-chatbericht-weg"') + ander("Hub-lid", "HL", "10:05", "Verborgen na een melding; een moderator beoordeelt het.").replace('class="nw-chatbericht-bel"', 'class="nw-chatbericht-bel nw-chatbericht-weg"')), "Gestippelde bel zonder inhoud en met de reden; de plek in het gesprek blijft bewaard."),
    staat("Berichtinvoer", invoer("nw-chatbericht-in1", { waarde: "Prima, dank je!", teller: "15/2000" }), "Label voor schermlezers, teller en hint gekoppeld met aria-describedby; Verzenden is uit zolang het veld leeg is."),
    staat("Berichtinvoer geblokkeerd", invoer("nw-chatbericht-in2", { waarde: "Even een vraag over de btw-aangifte van het derde kwartaal…", teller: "58/2000", uit: true, knop: "Wacht 12 s", voor: '<p class="nw-chatbericht-wacht" role="status"><span aria-hidden="true">◷</span> Langzame modus: je kunt over 12 seconden weer een bericht sturen.</p>' }), "Langzame modus of een te lange tekst: de knop zegt waarom hij uit staat, de teller kleurt bij een te lange tekst."),
    staat("Telefoon: gesprek met invoer", `<div class="nw-chatbericht-tel"><p class="nw-chatbericht-telkop">${avatar("SV")}<strong>Sanne de Vries</strong><span>online</span></p>${log(ander("Sanne", "SV", "09:41", "Staat de factuur al klaar?") + eigen("09:43", "Ja, als concept.", '<span aria-hidden="true">✓</span> Verzonden'))}<div class="nw-chatbericht-invoer"><div class="nw-chatbericht-rijinvoer"><label class="nw-chatbericht-sr" for="nw-chatbericht-in3">Bericht aan Sanne de Vries</label><textarea class="input" id="nw-chatbericht-in3" rows="1" placeholder="Bericht…"></textarea><button type="button" class="btn btn-primary" aria-label="Verzenden" disabled>➤</button></div></div></div>`, "Op een telefoon is de bel hoogstens 85% breed en staat de invoer onderaan, boven het toetsenbord; de verzendknop is een icoon van 44 px met een label."),
  ],
  verbeterpunten: [
    "Web (`Composer`, drie berichtweergaven) en mobiel bouwen elk hun eigen chat; één component geeft dezelfde statussen, teksten en acties op elk scherm.",
    "Status altijd in woorden naast het icoon (verzenden, verzonden, gelezen, mislukt) en geen automatische herhaling na een fout: de gebruiker kiest Opnieuw.",
    "Breedte van de bel (85% op een telefoon, hoogstens 65 tekens op een desktop), aanraakdoelen van 44 px en Enter/Shift+Enter op één plek geregeld.",
  ],
};

export const varianten = [
  variant(
    "Typt… gaat over in een bericht",
    `<div class="im-x-chatbericht-vak">${log(
      ander("Sanne de Vries", "SV", "09:41", "Heb je de bankmutaties van vandaag al gezien?") +
        `<li class="nw-chatbericht-rij nw-chatbericht-ander"><span class="im-x-chatbericht-wissel"><span class="im-x-chatbericht-typrij nw-chatbericht-rij" aria-hidden="true">${avatar("RJ")}<span class="nw-chatbericht-bel im-x-chatbericht-typt"><i></i><i></i><i></i></span></span><span class="im-x-chatbericht-komt nw-chatbericht-rij">${avatar("RJ")}<span class="nw-chatbericht-kolom"><span class="nw-chatbericht-meta"><strong>Ruud Jansen</strong> · <time>09:42</time></span><span class="nw-chatbericht-bel">Ja, drie zijn al gekoppeld aan een factuur.</span></span></span></span></li>`,
    )}</div>`,
    "Drie stippen deinen kort op en neer terwijl de ander typt; daarna schuift het bericht zacht op dezelfde plek in, zodat het gesprek niet verspringt. De stippen stoppen vanzelf.",
  ),
  variant(
    "Verzendspoor",
    `<div class="im-x-chatbericht-vak im-x-chatbericht-spoor"><div class="im-x-chatbericht-spoorlog">${log(ander("Sanne de Vries", "SV", "09:41", "Stuur je me even een seintje als het klaar is?"))}</div>${invoer("im-x-chatbericht-in2", { waarde: "Factuur 2026-0412 staat klaar ter controle.", teller: "43/2000", knopKlasse: "im-x-chatbericht-verzend" })}</div>`,
    "Probeer het: verzenden voegt je bericht toe met een draaiende status, die verandert in één vinkje (Verzonden) en daarna twee (Gelezen). Elke stap staat in woorden en wordt voorgelezen.",
  ),
  variant(
    "Opnieuw met voortgangsring",
    `<div class="im-x-chatbericht-vak">${log(
      `<li class="nw-chatbericht-rij nw-chatbericht-eigen nw-chatbericht-mislukt im-x-chatbericht-herstel"><div class="nw-chatbericht-kolom"><p class="nw-chatbericht-meta"><strong>Jij</strong> · <time>09:45</time> · <span class="im-x-chatbericht-herstelstatus nw-chatbericht-fout" role="status" tabindex="-1">Niet verzonden</span></p><div class="nw-chatbericht-bel">De specificatie van de btw over het derde kwartaal staat in het dossier.</div><div class="nw-chatbericht-acties"><button type="button" class="btn btn-secondary im-x-chatbericht-ringknop"><span class="im-x-chatbericht-ring" aria-hidden="true"></span>Opnieuw</button><button type="button" class="btn btn-text">Verwijderen</button></div></div></li>`,
    )}</div>`,
    "Na een mislukte verzending vult een kleine ring in de knop zich terwijl het opnieuw wordt geprobeerd; daarna kleurt de bel rustig terug naar een gewoon eigen bericht. Alleen na een klik, nooit automatisch.",
  ),
  variant(
    "Reacties die opveren",
    `<div class="im-x-chatbericht-vak">${log(
      ander("Ruud Jansen", "RJ", "11:20", "De jaarrekening 2025 is gedeponeerd bij de KvK.", {
        na: `<div class="im-x-chatbericht-reacties" role="group" aria-label="Reacties">${[
          ["👍", "Duim omhoog", 3, false],
          ["🎉", "Feest", 1, true],
          ["✅", "Gezien", 2, false],
        ]
          .map(([e, naam, n, aan]) => `<button type="button" class="im-x-chatbericht-reactie" data-naam="${naam}" aria-pressed="${aan}" aria-label="${naam}, ${n} ${n === 1 ? "reactie" : "reacties"}${aan ? ", ook van jou" : ""}"><span aria-hidden="true">${e}</span><span class="im-x-chatbericht-getal" aria-hidden="true">${n}</span></button>`)
          .join("")}</div>`,
      }),
    )}</div>`,
    "Een reactie geven laat het label even opveren en het getal omhoog rollen; je eigen reactie krijgt een zachte blauwe rand. De naam en het aantal staan in het label voor schermlezers.",
  ),
  variant(
    "Citaat springt naar het origineel",
    `<div class="im-x-chatbericht-vak"><div class="im-x-chatbericht-scroll" tabindex="0" role="region" aria-label="Gesprek, scrollbaar">${log(
      ander("Sanne de Vries", "SV", "08:58", "Kun je rubriek 1a van de aangifte controleren? Volgens mij mist er een creditnota.", { id: "im-x-chatbericht-orig", klasse: "im-x-chatbericht-doel" }) +
        eigen("09:05", "Ik kijk het na.", '<span aria-hidden="true">✓✓</span> Gelezen') +
        ander("Ruud Jansen", "RJ", "09:12", "Creditnota CN-2026-031 is gisteren geboekt.") +
        eigen("09:20", "Klopt, rubriek 1a is nu €&nbsp;41.230,00.", '<span aria-hidden="true">✓</span> Verzonden', {
          extra: `<button type="button" class="im-x-chatbericht-citaatknop" aria-controls="im-x-chatbericht-orig"><strong>Sanne schreef:</strong> Kun je rubriek 1a van de aangifte controleren? <span class="nw-chatbericht-sr">Ga naar het oorspronkelijke bericht</span></button>`,
        }),
    )}</div></div>`,
    "Tik op het citaat: het gesprek scrolt rustig naar het oorspronkelijke bericht, dat even zacht oplicht en de focus krijgt. Zo raak je in een lange draad niet de weg kwijt.",
  ),
  variant(
    "Assistent stelt voor",
    `<div class="im-x-chatbericht-vak">${log(
      `<li class="nw-chatbericht-rij nw-chatbericht-ander">${avatar("AI", "im-x-chatbericht-ai")}<div class="nw-chatbericht-kolom"><p class="nw-chatbericht-meta"><strong>Boekhoudassistent</strong> · <time>14:02</time> · <span class="badge badge-info">Voorstel</span></p><div class="nw-chatbericht-bel im-x-chatbericht-aibel"><span class="im-x-chatbericht-wissel"><span class="im-x-chatbericht-aidenkt" aria-hidden="true"><span class="spinner nw-chatbericht-spin"></span> Zoekt in je administratie…</span><span class="im-x-chatbericht-aitekst">De inkoopfactuur van Drukkerij Lindeboom lijkt op eerdere facturen op rekening 6200 Kantoorbehoeften en schrijfgerei met btw-code Hoog. Wil je er een concept van maken?<em class="im-x-chatbericht-grens">De assistent boekt niets; de rekenkern bepaalt de bedragen en jij keurt goed.</em></span></span></div><div class="nw-chatbericht-acties"><button type="button" class="btn btn-secondary" data-im-x-chatbericht-ai="neem">Maak concept</button><button type="button" class="btn btn-text" data-im-x-chatbericht-ai="negeer">Negeren</button></div><p class="nw-chatbericht-meta im-x-chatbericht-aistatus" role="status" tabindex="-1"></p></div></li>`,
    )}</div>`,
    "Terwijl de assistent zoekt, loopt één keer een zachte lichtrand rond de bel; daarna verschijnt het voorstel. Het noemt geen bedrag en boekt niets: Maak concept zet alleen een concept klaar dat jij goedkeurt.",
  ),
  variant(
    "Telefoon: invoer boven het toetsenbord",
    `<div class="im-x-chatbericht-vak"><div class="nw-chatbericht-tel im-x-chatbericht-telvast"><p class="nw-chatbericht-telkop">${avatar("SV")}<strong>Sanne de Vries</strong><span>online</span></p><div class="im-x-chatbericht-schuif">${log(
      ander("Sanne", "SV", "09:41", "Lukt het om de offerte vandaag te sturen?") + eigen("09:43", "Ja, vanmiddag.", '<span aria-hidden="true">✓✓</span> Gelezen'),
    )}<div class="nw-chatbericht-invoer"><div class="nw-chatbericht-rijinvoer"><label class="nw-chatbericht-sr" for="im-x-chatbericht-in7">Bericht aan Sanne de Vries</label><textarea class="input im-x-chatbericht-groei" id="im-x-chatbericht-in7" rows="1" placeholder="Typ een bericht…"></textarea><button type="button" class="btn btn-primary im-x-chatbericht-verstuur" aria-label="Verzenden"><span aria-hidden="true">➤</span></button></div></div></div>${toetsen}</div></div>`,
    "Tik in het veld: het toetsenbord schuift omhoog en het gesprek schuift mee, zodat de invoer erboven blijft plakken. Het veld groeit mee met de tekst en de verzendknop komt naar voren zodra er tekst staat.",
  ),
  variant(
    "Telefoon: veeg om te beantwoorden",
    `<div class="im-x-chatbericht-vak"><div class="nw-chatbericht-tel"><p class="nw-chatbericht-telkop">${avatar("RJ")}<strong>Ruud Jansen</strong><span>online</span></p><div class="nw-chatbericht-logvak" role="log" aria-label="Berichten"><ol class="nw-chatbericht-log">${[
      ["Ruud", "RJ", "10:14", "Wie keurt de reiskosten van oktober goed?", true],
      ["Ruud", "RJ", "10:15", "Het gaat om €&nbsp;96,23.", false],
    ]
      .map(([naam, ini, tijd, tekst, hint]) => `<li class="nw-chatbericht-rij nw-chatbericht-ander im-x-chatbericht-veeg${hint ? " im-x-chatbericht-hint" : ""}" data-wie="${naam}"${hint ? " data-hint" : ""}><span class="im-x-chatbericht-pijl" aria-hidden="true">↩</span>${avatar(ini)}<div class="nw-chatbericht-kolom"><p class="nw-chatbericht-meta"><strong>${naam}</strong> · <time>${tijd}</time></p><div class="nw-chatbericht-bel">${tekst}</div><div class="nw-chatbericht-acties"><button type="button" class="btn btn-text im-x-chatbericht-beantwoord">Beantwoorden</button></div></div></li>`)
      .join("")}</ol></div><div class="nw-chatbericht-invoer"><p class="im-x-chatbericht-antwoordbalk" hidden><span></span><button type="button" class="im-x-chatbericht-annuleer" aria-label="Antwoord annuleren">✕</button></p><div class="nw-chatbericht-rijinvoer"><label class="nw-chatbericht-sr" for="im-x-chatbericht-in8">Bericht aan Ruud Jansen</label><textarea class="input" id="im-x-chatbericht-in8" rows="1" placeholder="Bericht…"></textarea><button type="button" class="btn btn-primary" aria-label="Verzenden">➤</button></div></div></div></div>`,
    "Veeg een bericht naar rechts: een antwoordpijl verschijnt en voorbij een korte drempel staat het citaat boven de invoer. Het eerste bericht wiebelt één keer als hint; de knop Beantwoorden doet hetzelfde met toetsenbord of muis.",
  ),
];
