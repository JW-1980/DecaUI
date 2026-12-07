// VeldFout: zes aanvullende varianten op de standaard foutweergave (.field, .label, .input,
// .error, .badge, .popover). Alle tekst breekt af binnen de kaart.
import { variant } from "../runtime.mjs";

export const css = `
.im-x-veldfout-v { width: 100%; max-width: 300px; min-width: 0; }
.im-x-veldfout-v .error, .im-x-veldfout-v .hint { overflow-wrap: anywhere; min-width: 0; }
.im-x-veldfout-v .input { min-width: 0; transition: border-color .35s, background-color .35s; }
.im-x-veldfout-v .input[aria-invalid="true"] { border-color: var(--error); }
.im-x-veldfout-in { animation: im-x-veldfout-in .4s cubic-bezier(.2,.8,.2,1) both; }
@keyframes im-x-veldfout-in { from { opacity: 0; transform: translateY(-4px); } }
.im-x-veldfout-fout { display: flex; gap: 6px; align-items: flex-start; }
.im-x-veldfout-fout::before { content: "!"; flex: none; width: 16px; height: 16px; margin-top: 1px; border-radius: 50%; background: var(--kritiek-tekst); color: #fff; font-size: .66rem; font-weight: 700; display: grid; place-items: center; }
.im-x-veldfout-v [hidden] { display: none !important; }
/* 1. Badge in de labelregel */
.im-x-veldfout-labelrij { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 4px 8px; }
.im-x-veldfout-badge { color: var(--kritiek-tekst); background: var(--kritiek-vlak); border-color: var(--kritiek-rand); animation: im-x-veldfout-badge .45s cubic-bezier(.2,.8,.2,1) both; }
@keyframes im-x-veldfout-badge { from { opacity: 0; transform: translateX(8px); } }
/* 2. Popover met uitleg */
.im-x-veldfout-rij { display: flex; gap: 6px; align-items: center; }
.im-x-veldfout-rij .input { flex: 1; }
.im-x-veldfout-uitlegknop { flex: none; width: 44px; height: 44px; border: 1px solid var(--kritiek-rand); border-radius: 6px; background: var(--kritiek-vlak); color: var(--kritiek-tekst); font: inherit; font-weight: 700; cursor: pointer; }
.im-x-veldfout-uitlegknop:focus-visible { outline: 2px solid var(--kritiek-tekst); outline-offset: 2px; }
.im-x-veldfout-pop { position: relative; margin-top: 6px; padding: 10px 12px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); font-size: .8rem; overflow-wrap: anywhere; transform-origin: 90% 0; animation: im-x-veldfout-pop .3s cubic-bezier(.2,.8,.2,1); }
.im-x-veldfout-pop::before { content: ""; position: absolute; top: -6px; right: 16px; width: 10px; height: 10px; background: inherit; border: solid var(--outline-variant); border-width: 1px 0 0 1px; transform: rotate(45deg); }
.im-x-veldfout-pop p { margin: 4px 0 0; color: var(--on-surface-variant); }
@keyframes im-x-veldfout-pop { from { opacity: 0; transform: translateY(-4px) scale(.97); } }
/* 3. Invoergroep met fout: één rand */
.im-x-veldfout-v .group { transition: border-color .35s, background-color .35s; }
.im-x-veldfout-v .group.im-x-veldfout-gfout { border-color: var(--error); background: #fff7f6; }
.im-x-veldfout-v .group .input { text-align: right; font-variant-numeric: tabular-nums; }
/* 4. Samenvatting */
.im-x-veldfout-sam { padding: 10px 12px; border: 1px solid var(--kritiek-rand); border-radius: 8px; background: var(--kritiek-vlak); color: var(--kritiek-tekst); font-size: .82rem; overflow-wrap: anywhere; }
.im-x-veldfout-sam ul { margin: 4px 0 0; padding-left: 18px; }
.im-x-veldfout-sam a { color: inherit; display: inline-flex; align-items: center; min-width: 44px; min-height: 44px; }
.im-x-veldfout-sam a:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }
.im-x-veldfout-doel { animation: im-x-veldfout-doel 1.2s cubic-bezier(.2,.8,.2,1); }
@keyframes im-x-veldfout-doel { 0%, 40% { transform: translateX(0); } 15% { transform: translateX(3px); } }
.im-x-veldfout-gloed { position: relative; }
.im-x-veldfout-gloed::after { content: ""; position: absolute; inset: -3px; border-radius: 9px; border: 2px solid rgba(186, 26, 26, .35); opacity: 0; pointer-events: none; }
.im-x-veldfout-gloed.im-x-veldfout-doel::after { animation: im-x-veldfout-ring 1.2s cubic-bezier(.2,.8,.2,1); }
@keyframes im-x-veldfout-ring { 0% { opacity: 1; transform: scale(1.04); } 100% { opacity: 0; transform: scale(1); } }
/* 5. Fout deel gemarkeerd */
.im-x-veldfout-deel { margin: 0; padding: 6px 8px; border-radius: 6px; background: var(--surface-low); font-family: var(--mono); font-size: .85rem; overflow-wrap: anywhere; }
.im-x-veldfout-deel mark { color: var(--kritiek-tekst); background: transparent; background-image: linear-gradient(rgba(186, 26, 26, .14), rgba(186, 26, 26, .14)); background-size: 0 100%; background-repeat: no-repeat; border-radius: 3px; animation: im-x-veldfout-mark .6s cubic-bezier(.2,.8,.2,1) .3s forwards; text-decoration: underline wavy rgba(186, 26, 26, .6); text-underline-offset: 3px; }
@keyframes im-x-veldfout-mark { to { background-size: 100% 100%; } }
/* 6. Rustige live-controle */
.im-x-veldfout-status { display: flex; align-items: center; gap: 6px; min-height: 1.3em; font-size: .78rem; color: var(--on-surface-variant); overflow-wrap: anywhere; }
.im-x-veldfout-stippen { display: inline-flex; gap: 3px; }
.im-x-veldfout-stippen i { width: 4px; height: 4px; border-radius: 50%; background: currentColor; animation: im-x-veldfout-stip 1s ease-in-out infinite; }
.im-x-veldfout-stippen i:nth-child(2) { animation-delay: .15s; } .im-x-veldfout-stippen i:nth-child(3) { animation-delay: .3s; }
@keyframes im-x-veldfout-stip { 50% { opacity: .25; } }
.im-x-veldfout-ok { color: var(--succes-tekst); font-weight: 600; }
.im-x-veldfout-v .input.im-x-veldfout-goed { border-color: var(--succes-tekst); }
@media (prefers-reduced-motion: reduce) { .im-x-veldfout-v .input, .im-x-veldfout-v .group { transition: none; } .im-x-veldfout-deel mark { background-size: 100% 100%; } }
`;

export const js = `
(() => {
  const flits = (el, k) => { el.classList.remove(k); void el.offsetWidth; el.classList.add(k); };
  const mail = (v) => /^[^\\s@]+@[^\\s@]+\\.[a-z]{2,}$/i.test(v.trim());
  // 1. Badge verschijnt of verdwijnt bij verlaten van het veld.
  document.addEventListener("focusout", (e) => {
    const inp = e.target.closest && e.target.closest("[data-im-x-veldfout-badge]");
    if (!inp) return;
    const veld = inp.closest(".field"), ok = mail(inp.value), badge = veld.querySelector(".badge"), fout = veld.querySelector(".error");
    inp.setAttribute("aria-invalid", String(!ok)); badge.hidden = ok; fout.hidden = ok;
    if (!ok) { flits(badge, "im-x-veldfout-badge"); flits(fout, "im-x-veldfout-in"); }
  });
  // 2. Popover: klik, focus of hover; Escape sluit.
  const geopend = new Set();
  const pop = (knop, open) => { if (open) geopend.add(knop); else geopend.delete(knop); const p = document.getElementById(knop.getAttribute("aria-controls")); knop.setAttribute("aria-expanded", String(open)); p.hidden = !open; };
  document.addEventListener("click", (e) => { const k = e.target.closest && e.target.closest(".im-x-veldfout-uitlegknop"); if (k) pop(k, performance.now() - (k._hover || 0) < 600 || k.getAttribute("aria-expanded") !== "true"); });
  document.addEventListener("pointerover", (e) => { const k = e.target.closest && e.target.closest(".im-x-veldfout-uitlegknop"); if (k && e.pointerType === "mouse" && k.getAttribute("aria-expanded") !== "true") { k._hover = performance.now(); pop(k, true); } });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") [...geopend].forEach((k) => { const hadFocus = k.contains(document.activeElement) || k.closest(".field").contains(document.activeElement); pop(k, false); if (hadFocus) k.focus({ preventScroll: true }); }); });
  // 3. Invoergroep: hoogstens twee decimalen.
  document.addEventListener("input", (e) => {
    const inp = e.target.closest && e.target.closest("[data-im-x-veldfout-groep]");
    if (!inp) return;
    const veld = inp.closest(".field"), ok = /^\\d{1,3}(\\.\\d{3})*(,\\d{1,2})?$|^\\d+(,\\d{1,2})?$/.test(inp.value.trim());
    veld.querySelector(".group").classList.toggle("im-x-veldfout-gfout", !ok);
    inp.setAttribute("aria-invalid", String(!ok));
    const fout = veld.querySelector(".error"); if (fout.hidden === ok) return; fout.hidden = ok; if (!ok) flits(fout, "im-x-veldfout-in");
  });
  // 4. Samenvatting: link zet de focus op het veld en markeert het kort.
  document.addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest(".im-x-veldfout-sam a");
    if (!a) return;
    e.preventDefault();
    const inp = document.getElementById(a.getAttribute("href").slice(1)); inp.focus({ preventScroll: true });
    flits(inp.closest(".im-x-veldfout-gloed"), "im-x-veldfout-doel");
  });
  // 6. Rustig controleren: pas na een korte pauze in het typen.
  document.addEventListener("input", (e) => {
    const inp = e.target.closest && e.target.closest("[data-im-x-veldfout-rustig]");
    if (!inp) return;
    const st = inp.closest(".field").querySelector(".im-x-veldfout-status");
    inp.removeAttribute("aria-invalid"); inp.classList.remove("im-x-veldfout-goed");
    st.innerHTML = "<span class='im-x-veldfout-stippen' aria-hidden='true'><i></i><i></i><i></i></span> Controleren…";
    clearTimeout(inp._t);
    inp._t = setTimeout(() => {
      const v = inp.value.replace(/\\s/g, "").toUpperCase(), ok = /^\\d{4}[A-Z]{2}$/.test(v) && !/^0/.test(v);
      inp.setAttribute("aria-invalid", String(!ok)); inp.classList.toggle("im-x-veldfout-goed", ok);
      st.innerHTML = ok ? "<span class='im-x-veldfout-ok'>\\u2713 Postcode klopt.</span>" : "<span class='error im-x-veldfout-fout'>Een postcode is vier cijfers en twee letters, bijvoorbeeld 1234 AB.</span>";
      flits(st, "im-x-veldfout-in");
    }, 700);
  });
  document.addEventListener("im-herspeel", (e) => {
    e.target.querySelectorAll(".im-x-veldfout-badge, .im-x-veldfout-deel mark").forEach((el) => { el.style.animation = "none"; void el.offsetWidth; el.style.animation = ""; });
    e.target.querySelectorAll(".im-x-veldfout-gloed").forEach((g) => flits(g, "im-x-veldfout-doel"));
  });
})();
`;

export const varianten = [
  variant("Badge schuift in", `<div class="field im-x-veldfout-v"><div class="im-x-veldfout-labelrij"><label class="label" for="im-x-veldfout-1">E-mailadres</label><span class="badge im-x-veldfout-badge">Ongeldige invoer</span></div><input class="input" id="im-x-veldfout-1" value="info@bakkerij" aria-invalid="true" aria-describedby="im-x-veldfout-1f" data-im-x-veldfout-badge><p class="error im-x-veldfout-fout" id="im-x-veldfout-1f" role="alert">Vul een geldig e-mailadres in, bijvoorbeeld info@dekorf.example.</p></div>`,
    "De badge Ongeldige invoer schuift van rechts de labelregel in; de melding valt zacht in. Bij een geldig adres verdwijnen beide bij het verlaten van het veld."),
  variant("Uitleg als popover", `<div class="field im-x-veldfout-v"><label class="label" for="im-x-veldfout-2">Btw-nummer</label><div class="im-x-veldfout-rij"><input class="input" id="im-x-veldfout-2" value="NL0012345B01" aria-invalid="true" aria-describedby="im-x-veldfout-2f"><button type="button" class="im-x-veldfout-uitlegknop" aria-expanded="false" aria-controls="im-x-veldfout-2p" aria-label="Uitleg bij de fout">?</button></div><p class="error im-x-veldfout-fout" id="im-x-veldfout-2f" role="alert">Het btw-nummer heeft niet de juiste vorm.</p><div class="im-x-veldfout-pop" id="im-x-veldfout-2p" hidden><strong>Controleer dit veld</strong><p>Een Nederlands btw-nummer is NL, negen cijfers, B en twee cijfers, bijvoorbeeld NL001234567B01.</p></div></div>`,
    "De knop naast het veld klapt een uitleg open die meer zegt dan de melding. Openen met klik, Enter of hover; Escape sluit en zet de focus terug. De pijl wijst naar de knop."),
  variant("Invoergroep met fout", `<div class="field im-x-veldfout-v"><label class="label" for="im-x-veldfout-3">Bedrag</label><div class="group im-x-veldfout-gfout"><span class="addon" aria-hidden="true">€</span><input class="input" id="im-x-veldfout-3" value="12,345" aria-invalid="true" aria-describedby="im-x-veldfout-3f" data-im-x-veldfout-groep></div><p class="error im-x-veldfout-fout" id="im-x-veldfout-3f" role="alert">Gebruik hoogstens twee decimalen.</p></div>`,
    "De hele groep krijgt één rode rand en een zachte tint; het €-teken houdt zijn ene scheidingslijn. Bij een geldig bedrag kleurt de rand rustig terug en verdwijnt de melding."),
  variant("Samenvatting met sprong", `<div class="im-x-veldfout-v" style="display:grid;gap:10px"><div class="im-x-veldfout-sam" role="alert"><strong>2 velden vragen aandacht</strong><ul><li><a href="#im-x-veldfout-4a">IBAN ontbreekt</a></li><li><a href="#im-x-veldfout-4b">Plaats ontbreekt</a></li></ul></div><div class="field"><label class="label" for="im-x-veldfout-4a">IBAN</label><div class="im-x-veldfout-gloed"><input class="input" id="im-x-veldfout-4a" aria-invalid="true"></div></div><div class="field"><label class="label" for="im-x-veldfout-4b">Plaats</label><div class="im-x-veldfout-gloed"><input class="input" id="im-x-veldfout-4b" aria-invalid="true"></div></div></div>`,
    "Boven een formulier staan de fouten als links. Een link zet de focus op het veld en een zachte rode ring dooft eromheen uit, zodat het oog het veld vindt."),
  variant("Fout deel gemarkeerd", `<div class="field im-x-veldfout-v"><label class="label" for="im-x-veldfout-5">IBAN</label><input class="input" id="im-x-veldfout-5" value="NL91 ABNA 0417 1643 0O" aria-invalid="true" aria-describedby="im-x-veldfout-5f im-x-veldfout-5d"><p class="error im-x-veldfout-fout" id="im-x-veldfout-5f" role="alert">Het laatste teken is de letter O; daar hoort een cijfer.</p><p class="im-x-veldfout-deel" id="im-x-veldfout-5d">NL91 ABNA 0417 1643 0<mark>O</mark></p></div>`,
    "Onder de melding staat de invoer nog eens, met precies het foute teken gemarkeerd: de markering vult zich zacht. De tekst zegt wat er mis is, de markering waar."),
  variant("Rustig controleren", `<div class="field im-x-veldfout-v"><label class="label" for="im-x-veldfout-6">Postcode</label><input class="input" id="im-x-veldfout-6" value="1234 A" aria-describedby="im-x-veldfout-6s" data-im-x-veldfout-rustig><div class="im-x-veldfout-status" id="im-x-veldfout-6s" aria-live="polite">Typ verder; er wordt pas na een korte pauze gecontroleerd.</div></div>`,
    "Tijdens het typen verschijnt geen fout, alleen zachte stippen. Na een pauze van 0,7 seconde valt de uitkomst in: een groen vinkje of een melding met een voorbeeld."),
];
