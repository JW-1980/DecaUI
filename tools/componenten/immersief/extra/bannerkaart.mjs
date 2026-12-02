// Aanvullende immersieve varianten van BannerKaart. Klassen: .im-x-bannerkaart-
import { variant } from "../runtime.mjs";

const p = "im-x-bannerkaart-";
const zacht = "cubic-bezier(.2,.8,.2,1)";

export const css = `
.${p}b { position: relative; width: 100%; max-width: 380px; min-width: 0; border: 1px solid var(--outline-variant); border-radius: 10px; overflow: hidden; background: var(--surface-lowest); text-align: left; overflow-wrap: anywhere; }
.${p}b > :not(.${p}beeld):not(.${p}sluit) { margin-left: 14px; margin-right: 14px; }
.${p}b h4 { margin: 4px 0 8px; }
.${p}b .kicker { margin-top: 12px; }
.${p}b .btn { margin-bottom: 14px; }
.${p}b .muted { font-size: .84rem; margin-top: 0; }
.${p}beeld { position: relative; display: grid; place-items: center; min-height: 90px; background: var(--surface-container); color: var(--on-surface-variant); font-size: .8rem; overflow: hidden; }
.${p}laag { position: absolute; border-radius: 10px; transition: transform .6s ${zacht}; }
.${p}l1 { width: 46%; height: 70%; left: 8%; top: 22%; background: rgba(0,81,213,.12); transform: translate(calc((var(--mx) - 50%) * -.12), calc((var(--my) - 50%) * -.12)); }
.${p}l2 { width: 30%; height: 50%; right: 12%; top: 12%; background: rgba(124,58,237,.10); transform: translate(calc((var(--mx) - 50%) * .22), calc((var(--my) - 50%) * .22)); }
.${p}l3 { width: 22%; height: 34%; left: 42%; bottom: 10%; background: rgba(0,40,142,.10); transform: translate(calc((var(--mx) - 50%) * .35), calc((var(--my) - 50%) * .35)); }
.${p}beeld span { position: relative; }
.${p}zoom .${p}foto { position: absolute; inset: 0; background: radial-gradient(circle at 30% 40%, #dbe7ff, transparent 55%), radial-gradient(circle at 75% 60%, #ece4ff, transparent 50%), var(--surface-container); transform: scale(1); transition: transform 1.6s ${zacht}; }
.${p}zoom:hover .${p}foto, .${p}zoom:focus-within .${p}foto { transform: scale(1.06); }
.${p}b details { margin-bottom: 12px; }
.${p}b details summary { display: grid; grid-template-columns: minmax(0, 1fr) 20px; align-items: center; min-height: 44px; cursor: pointer; list-style: none; font-size: .84rem; font-weight: 600; color: var(--primary); }
.${p}b details summary::-webkit-details-marker { display: none; }
.${p}b details summary::after { content: ""; width: 8px; height: 8px; justify-self: center; border: solid currentColor; border-width: 0 2px 2px 0; transform: translateY(-2px) rotate(45deg); transition: transform .45s ${zacht}; }
.${p}b details[open] summary::after { transform: translateY(2px) rotate(-135deg); }
.${p}b details p { margin: 0; animation: ${p}in .45s ${zacht}; }
@keyframes ${p}in { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: none; } }
.${p}sluit { position: absolute; top: 6px; right: 6px; z-index: 1; width: 36px; height: 36px; border: 0; border-radius: 50%; background: rgba(255,255,255,.85); color: var(--on-surface); font-size: 1.1rem; cursor: pointer; }
.${p}sluit::after { content: ""; position: absolute; inset: -4px; }
.${p}stapel { display: grid; width: 100%; max-width: 340px; }
.${p}stapel > * { grid-area: 1 / 1; }
.${p}stapel .${p}b { transition: opacity .45s ease, transform .55s ${zacht}; }
.${p}stapel.${p}dicht .${p}b { opacity: 0; transform: translateX(16px); visibility: hidden; transition: opacity .4s ease, transform .5s ${zacht}, visibility 0s linear .5s; }
.${p}leeg { align-self: center; display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 6px; padding: 14px; border: 1px dashed var(--outline-variant); border-radius: 8px; font-size: .84rem; color: var(--on-surface-variant); opacity: 0; visibility: hidden; transition: opacity .4s ease, visibility 0s linear .4s; }
.${p}stapel.${p}dicht .${p}leeg { opacity: 1; visibility: visible; transition: opacity .4s ease .2s, visibility 0s; }
.${p}glans .${p}beeld::after { content: ""; position: absolute; inset: 0; background: linear-gradient(100deg, transparent 35%, rgba(255,255,255,.55) 50%, transparent 65%); transform: translateX(-110%); transition: transform 0s; }
.${p}glans:hover .${p}beeld::after, .${p}glans:focus-within .${p}beeld::after { transform: translateX(110%); transition: transform 1.1s ${zacht}; }
.${p}pijl { display: inline-block; transition: transform .45s ${zacht}; }
.${p}b .btn:hover .${p}pijl, .${p}b .btn:focus-visible .${p}pijl { transform: translate(3px, -3px); }
`;

export const js = `
(() => {
  const P = "${p}";
  document.addEventListener("click", (e) => {
    const s = e.target.closest && e.target.closest("[data-" + P + "sluit]");
    if (s) { const st = s.closest("." + P + "stapel"); st.classList.add(P + "dicht"); setTimeout(() => st.querySelector("[data-" + P + "terug]").focus({ preventScroll: true }), 60); }
    const t = e.target.closest && e.target.closest("[data-" + P + "terug]");
    if (t) { const st = t.closest("." + P + "stapel"); st.classList.remove(P + "dicht"); setTimeout(() => st.querySelector("[data-" + P + "sluit]").focus({ preventScroll: true }), 60); }
  });
  document.addEventListener("im-herspeel", (e) => e.target.querySelectorAll("." + P + "stapel").forEach((s) => s.classList.remove(P + "dicht")));
})();
`;

export const varianten = [
  variant(
    "Beeld met diepte",
    `<aside class="${p}b" data-im-spot aria-label="Advertentie"><div class="${p}beeld"><i class="${p}laag ${p}l1"></i><i class="${p}laag ${p}l2"></i><i class="${p}laag ${p}l3"></i><span>1200 × 300</span></div><p class="kicker">Advertentie</p><h4>Boekhoudsoftware voor uw branche</h4><button type="button" class="btn btn-secondary">Bekijken</button></aside>`,
    "Drie zachte vlakken in het beeld verschuiven elk een paar pixels met de aanwijzer, zodat het beeld diepte krijgt (alleen transform). Zonder aanwijzer staat alles stil."
  ),
  variant(
    "Beeld dat langzaam inzoomt",
    `<aside class="${p}b ${p}zoom" aria-label="Advertentie"><div class="${p}beeld"><i class="${p}foto"></i><span>1200 × 300</span></div><p class="kicker">Advertentie</p><h4>Boekhoudsoftware voor uw branche</h4><p class="muted">Opent de website van de adverteerder in uw browser.</p><button type="button" class="btn btn-secondary">Bekijken <span class="${p}pijl" aria-hidden="true">↗</span></button></aside>`,
    "Bij aanwijzen of focus zoomt het beeld in ruim anderhalve seconde een fractie in; het pijltje laat zien dat de link de app verlaat. Voor de toestand Met bestemming."
  ),
  variant(
    "Uitleg die openvouwt",
    `<aside class="${p}b" aria-label="Advertentie"><div class="${p}beeld">1200 × 300</div><p class="kicker">Advertentie</p><h4>Boekhoudsoftware voor uw branche</h4><details><summary>Waarom zie ik dit?</summary><p class="muted">Deze advertentie past bij uw doelgroep. De keuze is lokaal gemaakt; er gaan geen bedrijfsgegevens naar de adverteerder.</p></details></aside>`,
    "Het pijltje draait en de uitleg schuift zacht in, binnen dezelfde kaart. Voor de toestand Uitleg open."
  ),
  variant(
    "Sluiten met ongedaan maken",
    `<div class="${p}stapel"><aside class="${p}b" aria-label="Advertentie"><div class="${p}beeld">400 × 200</div><p class="kicker">Advertentie</p><h4>Boekhoudsoftware</h4><button type="button" class="btn btn-secondary">Bekijken</button><button type="button" class="${p}sluit" data-${p}sluit aria-label="Banner sluiten"><span aria-hidden="true">×</span></button></aside><div class="${p}leeg" role="status"><span>De banner is gesloten.</span><button type="button" class="btn btn-text" data-${p}terug>Ongedaan maken</button></div></div>`,
    "Telefoonformaat. Het kruisje schuift de banner rustig opzij en vervaagt; op dezelfde plek staat De banner is gesloten met Ongedaan maken."
  ),
  variant(
    "Eén glans bij aanwijzen",
    `<aside class="${p}b ${p}glans" aria-label="Advertentie"><div class="${p}beeld">1200 × 300</div><p class="kicker">Advertentie</p><h4>Boekhoudsoftware voor uw branche</h4><button type="button" class="btn btn-secondary">Bekijken</button></aside>`,
    "De standaardbanner; bij aanwijzen of focus glijdt één keer een lichtstreep over het beeld, daarna is het weer rustig. Geen eindeloze animatie."
  ),
];
