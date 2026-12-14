/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/bedrag.json. */
import { onMount, splitProps } from "solid-js";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "bedrag",
  "naam": "Bedrag",
  "categorie": "Weergave van getallen",
  "wat": "Exacte bedragweergave die nooit afbreekt; EUR of vreemde valuta, drie typografieën.",
  "props": "waarde, teken, variant, valuta",
  "standaard": "Oplichten bij wijziging",
  "accent": null,
  "heeftGedrag": false
};

/** Bedrag — Weergave van getallen. */
export default function Bedrag(props) {
  const [lokaal, rest] = splitProps(props, ["className", "class"]);
  let root;

  onMount(() => initialiseer("bedrag", root));

  return (
    <div
      ref={root}
      class={
        "port-component" +
        (lokaal.className ? " " + lokaal.className : "") +
        (lokaal.class ? " " + lokaal.class : "")
      }
      data-deca="bedrag"
      {...rest}
    >
      <div class="demo demo--vol">
      <div class="bedrag bedrag--groot">€ 12.480,50</div>
      <div class="demo__rij">
      <span class="bedrag">€ 84,50</span>
      <span class="bedrag bedrag--negatief">− € 1.250,00</span>
      <span class="bedrag"><span class="bedrag__valuta">EUR</span>312,40</span>
      </div>
      <div class="veld__hulp">Bedragen staan met tabelcijfers, nooit in monospace.</div>
      </div>
    </div>
  );
}

Bedrag.meta = meta;
