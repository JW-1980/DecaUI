/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/percentage.json. */
import { onMount, splitProps } from "solid-js";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "percentage",
  "naam": "Percentage",
  "categorie": "Weergave van getallen",
  "wat": "Percentage met komma, duizendtallen en procentteken; verwijdert eindnullen.",
  "props": "waarde, decimalen",
  "standaard": "Met minibalk",
  "accent": null,
  "heeftGedrag": false
};

/** Percentage — Weergave van getallen. */
export default function Percentage(props) {
  const [lokaal, rest] = splitProps(props, ["className", "class"]);
  let root;

  onMount(() => initialiseer("percentage", root));

  return (
    <div
      ref={root}
      class={
        "port-component" +
        (lokaal.className ? " " + lokaal.className : "") +
        (lokaal.class ? " " + lokaal.class : "")
      }
      data-deca="percentage"
      {...rest}
    >
      <div class="demo demo--vol">
      <div class="demo__rij" style={{ gap: "1.4rem" }}>
      <span class="percentage percentage--op">+4,2%</span>
      <span class="percentage percentage--neer">−1,8%</span>
      <span class="percentage">0,0%</span>
      </div>
      <div class="veld__hulp">Kleur volgt de richting, niet de waarde: dalen is niet automatisch fout.</div>
      </div>
    </div>
  );
}

Percentage.meta = meta;
