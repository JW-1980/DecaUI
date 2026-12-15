/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/stapper.json. */
import { onMount, splitProps } from "solid-js";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "stapper",
  "naam": "Stapper",
  "categorie": "Meerstapsformulieren",
  "wat": "Stapnavigatie met aria-current, vinkjes en drie varianten.",
  "props": "stappen, huidig, label, onKies, vrijKiesbaar, afgerond, variatie",
  "standaard": "Vloeiende verbindingslijn",
  "accent": null,
  "heeftGedrag": false
};

/** Stapper — Meerstapsformulieren. */
export default function Stapper(props) {
  const [lokaal, rest] = splitProps(props, ["className", "class"]);
  let root;

  onMount(() => initialiseer("stapper", root));

  return (
    <div
      ref={root}
      class={
        "port-component" +
        (lokaal.className ? " " + lokaal.className : "") +
        (lokaal.class ? " " + lokaal.class : "")
      }
      data-deca="stapper"
      {...rest}
    >
      <div class="demo demo--vol">
      <ol class="stapper">
      <li class="stapper__stap stapper__stap--klaar"><span class="stapper__bol"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg></span>Relatie</li>
      <li class="stapper__lijn"></li>
      <li class="stapper__stap stapper__stap--actief"><span class="stapper__bol">2</span>Bedrag</li>
      <li class="stapper__lijn"></li>
      <li class="stapper__stap"><span class="stapper__bol">3</span>Boeken</li>
      </ol>
      <div class="veld__hulp">Stap 2 van 3 · u kunt altijd terug.</div>
      </div>
    </div>
  );
}

Stapper.meta = meta;
