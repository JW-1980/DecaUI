// Voortgangsbalk: vier aanvullende varianten op .progress (role=progressbar). De vulling beweegt met
// transform: scaleX; waarden veranderen alleen na een handeling of met Opnieuw afspelen.
import { variant } from "../runtime.mjs";

export const css = `
.im-x-voortgangsbalk-w { width: 100%; min-width: 0; font-size: .86rem; }
.im-x-voortgangsbalk-w :focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.im-x-voortgangsbalk-kop { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 4px 8px; margin-bottom: 6px; }
.im-x-voortgangsbalk-kop strong { font-variant-numeric: tabular-nums; }
.im-x-voortgangsbalk-w .progress { position: relative; }
.im-x-voortgangsbalk-w .progress > span:first-child { width: 100%; transform-origin: left; transform: scaleX(var(--p, 0)); transition: transform .6s cubic-bezier(.2,.8,.2,1), background-color .5s; }
.im-x-voortgangsbalk-acties { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: 10px; }
.im-x-voortgangsbalk-sub { margin: 6px 0 0; min-height: 1.2em; font-size: .78rem; color: var(--on-surface-variant); }
/* 2 markers */
.im-x-voortgangsbalk-mk { position: relative; margin-top: 8px; height: 30px; }
.im-x-voortgangsbalk-mk span { position: absolute; top: 0; left: var(--at); display: grid; justify-items: center; gap: 2px; transform: translateX(-50%); font-size: .75rem; color: var(--on-surface-variant); transition: color .4s; white-space: nowrap; }
.im-x-voortgangsbalk-mk span:last-child { transform: translateX(-100%); justify-items: end; }
.im-x-voortgangsbalk-mk i { width: 10px; height: 10px; border-radius: 50%; border: 2px solid var(--outline-variant); background: var(--surface-lowest); transition: background-color .4s, border-color .4s, transform .4s cubic-bezier(.2,.8,.2,1); }
.im-x-voortgangsbalk-mk span.im-x-voortgangsbalk-aan { color: var(--primary); font-weight: 600; }
.im-x-voortgangsbalk-mk span.im-x-voortgangsbalk-aan i { background: var(--primary); border-color: var(--primary); transform: scale(1.15); }
/* 3 aandacht */
.im-x-voortgangsbalk-w .progress.attention > span { background: var(--aandacht-tekst); }
.im-x-voortgangsbalk-waarsch { display: flex; align-items: center; gap: 6px; margin: 6px 0 0; color: var(--aandacht-tekst); font-size: .8rem; font-weight: 600; opacity: 0; transform: translateY(-3px); transition: opacity .35s, transform .4s cubic-bezier(.2,.8,.2,1); }
.im-x-voortgangsbalk-vol .im-x-voortgangsbalk-waarsch { opacity: 1; transform: none; }
/* 4 streepjes */
.im-x-voortgangsbalk-w .progress.im-x-voortgangsbalk-groot { height: 24px; }
.im-x-voortgangsbalk-w [hidden] { display: none !important; }
.im-x-voortgangsbalk-w .progress > .im-x-voortgangsbalk-str { background: transparent; }
.im-x-voortgangsbalk-w .progress > .im-x-voortgangsbalk-label { background: transparent; display: grid; height: auto; border-radius: 0; }
.im-x-voortgangsbalk-str { position: absolute; inset: 0; overflow: hidden; border-radius: inherit; }
.im-x-voortgangsbalk-str::after { content: ""; position: absolute; top: 0; bottom: 0; left: -40px; right: 0; background: repeating-linear-gradient(-45deg, #ffffff2e 0 10px, transparent 10px 20px); animation: im-x-voortgangsbalk-str 1.6s linear infinite; }
@keyframes im-x-voortgangsbalk-str { to { transform: translateX(28.28px); } }
.im-x-voortgangsbalk-pauze .im-x-voortgangsbalk-str::after { animation-play-state: paused; }
.im-x-voortgangsbalk-label { position: absolute; inset: 0; display: grid; place-items: center; font-size: .75rem; font-weight: 700; color: #fff; text-shadow: 0 1px 2px #0f2a5c66; mix-blend-mode: normal; }
@media (prefers-reduced-motion: reduce) { .im-x-voortgangsbalk-str::after { animation: none; } }
`;

export const js = `
(() => {
  const rustig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const zet = (w, p) => {
    p = Math.max(0, Math.min(100, p)); w.dataset.p = p;
    const pb = w.querySelector("[role=progressbar]");
    pb.style.setProperty("--p", (p / 100).toFixed(3)); pb.setAttribute("aria-valuenow", Math.round(p));
    const t = w.querySelector("[data-pct]"); if (t) t.textContent = Math.round(p) + "%";
    w.querySelectorAll(".im-x-voortgangsbalk-mk span").forEach((m) => m.classList.toggle("im-x-voortgangsbalk-aan", p >= Number(m.dataset.at)));
    if (w.hasAttribute("data-im-x-voortgangsbalk-opslag")) {
      const vol = p >= 90; pb.classList.toggle("attention", vol); w.classList.toggle("im-x-voortgangsbalk-vol", vol);
      pb.setAttribute("aria-valuetext", Math.round(p) + "% gebruikt" + (vol ? ", bijna vol" : ""));
      w.querySelector("[data-gb]").textContent = (p / 10).toLocaleString("nl-NL", { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + " van 10 GB";
    }
  };
  // 1 Import met schatting en annuleren.
  const start = (w) => {
    clearInterval(w._t); zet(w, 0);
    const s = w.querySelector("[data-schatting]"), k = w.querySelector("[data-im-x-voortgangsbalk-start]"), a = w.querySelector("[data-im-x-voortgangsbalk-stop]");
    k.hidden = true; a.hidden = false; a.focus({ preventScroll: true });
    let p = 0;
    w._t = setInterval(() => {
      p = Math.min(100, p + 7 + Math.round(Math.random() * 6)); zet(w, p);
      const rest = Math.ceil((100 - p) / 10);
      s.textContent = p >= 100 ? "Klaar: 248 mutaties ingelezen." : "Nog ongeveer " + rest + (rest === 1 ? " seconde" : " seconden");
      if (p >= 100) { clearInterval(w._t); a.hidden = true; k.hidden = false; k.textContent = "Opnieuw importeren"; k.focus({ preventScroll: true }); }
    }, rustig ? 120 : 700);
  };
  document.addEventListener("click", (e) => {
    const t = e.target.closest ? e.target : null; if (!t) return;
    const st = t.closest("[data-im-x-voortgangsbalk-start]");
    if (st) { start(st.closest(".im-x-voortgangsbalk-w")); return; }
    const sp = t.closest("[data-im-x-voortgangsbalk-stop]");
    if (sp) { const w = sp.closest(".im-x-voortgangsbalk-w"); clearInterval(w._t); sp.hidden = true; const k = w.querySelector("[data-im-x-voortgangsbalk-start]"); k.hidden = false; k.textContent = "Opnieuw importeren"; k.focus({ preventScroll: true }); w.querySelector("[data-schatting]").textContent = "Geannuleerd bij " + w.dataset.p + "%; er is niets geboekt."; return; }
    const d = t.closest("[data-im-x-voortgangsbalk-delta]");
    if (d) { const w = d.closest(".im-x-voortgangsbalk-w"); zet(w, Number(w.dataset.p) + Number(d.dataset.imXVoortgangsbalkDelta)); return; }
    const pz = t.closest("[data-im-x-voortgangsbalk-pauze]");
    if (pz) { const w = pz.closest(".im-x-voortgangsbalk-w"), uit = pz.getAttribute("aria-pressed") !== "true"; pz.setAttribute("aria-pressed", String(uit)); w.classList.toggle("im-x-voortgangsbalk-pauze", uit); pz.textContent = uit ? "Hervatten" : "Pauzeren"; w.querySelector("[data-schatting]").textContent = uit ? "Gepauzeerd; de strepen staan stil." : "Bezig met verwerken…"; }
  });
  document.querySelectorAll(".im-x-voortgangsbalk-w[data-p]").forEach((w) => zet(w, Number(w.dataset.p)));
  document.addEventListener("im-herspeel", (e) => {
    const w = e.target.querySelector && e.target.querySelector(".im-x-voortgangsbalk-w");
    if (!w) return;
    if (w.querySelector("[data-im-x-voortgangsbalk-start]")) { start(w); return; }
    if (w.querySelector(".im-x-voortgangsbalk-mk")) { zet(w, 0); [25, 50, 75, 100].forEach((p, i) => setTimeout(() => zet(w, p), 500 + i * 700)); return; }
    if (w.hasAttribute("data-im-x-voortgangsbalk-opslag")) { zet(w, 70); setTimeout(() => zet(w, 80), 500); setTimeout(() => zet(w, 92), 1200); }
  });
})();
`;

const balk = (label, p, extra = "", klasse = "") => `<div class="progress ${klasse}" role="progressbar" aria-label="${label}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${p}"${extra}><span></span></div>`;

export const varianten = [
  variant("Met schatting en annuleren", `<div class="im-x-voortgangsbalk-w" data-p="0"><div class="im-x-voortgangsbalk-kop"><span>Bankafschrift inlezen</span><strong data-pct>0%</strong></div>${balk("Bankafschrift inlezen", 0)}<p class="im-x-voortgangsbalk-sub" data-schatting aria-live="polite">Nog niet gestart.</p><div class="im-x-voortgangsbalk-acties"><button type="button" class="btn btn-primary" data-im-x-voortgangsbalk-start>Importeren</button><button type="button" class="btn btn-secondary" data-im-x-voortgangsbalk-stop hidden>Annuleren</button></div></div>`, "De schatting (nog ongeveer 6 seconden) loopt mee onder de balk, en een Annuleren-knop staat erbij zolang het loopt. Annuleren zegt in tekst waar het stopte en dat er niets is geboekt. Klik op Importeren."),
  variant("Stappen met markers", `<div class="im-x-voortgangsbalk-w" data-p="50"><div class="im-x-voortgangsbalk-kop"><span>Jaarafsluiting</span><strong data-pct>50%</strong></div>${balk("Jaarafsluiting", 50)}<div class="im-x-voortgangsbalk-mk" aria-hidden="true">${[["0", "Start"], ["25", "Nazien"], ["50", "Sluiten"], ["75", "Rapport"], ["100", "Af"]].filter((m) => m[0] !== "0").map(([at, n]) => `<span data-at="${at}" style="--at:${at}%"><i></i>${n}</span>`).join("")}</div><div class="im-x-voortgangsbalk-acties"><button type="button" class="btn btn-secondary" data-im-x-voortgangsbalk-delta="-25">Terug</button><button type="button" class="btn btn-primary" data-im-x-voortgangsbalk-delta="25">Volgende fase</button></div></div>`, "De stappen-variant: markers onder de balk lichten op zodra de vulling ze passeert. Elke marker heeft een naam, zodat de fase ook zonder kleur leesbaar is."),
  variant("Aandacht bij bijna vol", `<div class="im-x-voortgangsbalk-w" data-p="80" data-im-x-voortgangsbalk-opslag><div class="im-x-voortgangsbalk-kop"><span>Opslag bonnetjes</span><strong data-gb>8,0 van 10 GB</strong></div>${balk("Opslag bonnetjes", 80)}<p class="im-x-voortgangsbalk-waarsch" aria-live="polite"><span aria-hidden="true">▲</span> Bijna vol: ruim oude scans op of breid uit.</p><div class="im-x-voortgangsbalk-acties"><button type="button" class="btn btn-secondary" data-im-x-voortgangsbalk-delta="-10">Scans opruimen</button><button type="button" class="btn btn-secondary" data-im-x-voortgangsbalk-delta="6">Scan toevoegen</button></div></div>`, "Boven 90% gaat de balk vloeiend over naar de aandachtstoon en verschijnt er een waarschuwing in tekst; daaronder kleurt hij terug. Voeg een paar scans toe."),
  variant("Groot met streepjes", `<div class="im-x-voortgangsbalk-w"><div class="im-x-voortgangsbalk-kop"><span>XAF-bestand verwerken</span></div><div class="progress im-x-voortgangsbalk-groot" role="progressbar" aria-label="XAF-bestand verwerken" aria-valuemin="0" aria-valuemax="100" aria-valuenow="64" style="--p:.64"><span></span><span class="im-x-voortgangsbalk-str" style="width:64%" aria-hidden="true"></span><span class="im-x-voortgangsbalk-label" aria-hidden="true">64%</span></div><p class="im-x-voortgangsbalk-sub" data-schatting aria-live="polite">Bezig met verwerken…</p><div class="im-x-voortgangsbalk-acties"><button type="button" class="btn btn-secondary" data-im-x-voortgangsbalk-pauze aria-pressed="false">Pauzeren</button></div></div>`, "De grote balk (24 px) met de prop streepjes: schuine strepen lopen rustig over de vulling zolang er gewerkt wordt, en staan stil bij pauze of bij de voorkeur voor minder beweging."),
];
