/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/bronfilter.json. */
import { onMount, splitProps } from "solid-js";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "bronfilter",
  "naam": "Bronfilter",
  "categorie": "Register van handelingen: revisie, ongedaan maken en terugdraaien",
  "wat": "Tabs (pil) per bron met teller, boven het register (standaard Markering glijdt naar de bron).",
  "props": "actief, onWijzig, tellers, paneelId",
  "standaard": "Markering glijdt naar de bron",
  "accent": null,
  "heeftGedrag": true
};

/** Bronfilter — Register van handelingen: revisie, ongedaan maken en terugdraaien. */
export default function Bronfilter(props) {
  const [lokaal, rest] = splitProps(props, ["className", "class"]);
  let root;

  onMount(() => initialiseer("bronfilter", root));

  return (
    <div
      ref={root}
      class={
        "port-component" +
        (lokaal.className ? " " + lokaal.className : "") +
        (lokaal.class ? " " + lokaal.class : "")
      }
      data-deca="bronfilter"
      {...rest}
    >
      <div class="demo demo--vol">
      <div class="bronfilter" data-bron="">
      <button class="filterchip" aria-pressed="true">Alles</button>
      <button class="filterchip" aria-pressed="false">Bank</button>
      <button class="filterchip" aria-pressed="false">AI</button>
      <button class="filterchip" aria-pressed="false">Handmatig</button>
      </div>
      <div class="veld__hulp" data-uit="">Alle herkomsten</div>
      </div>
    </div>
  );
}

Bronfilter.meta = meta;
