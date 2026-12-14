/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/aantal.json. */
import { onMount, splitProps } from "solid-js";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "aantal",
  "naam": "Aantal",
  "categorie": "Weergave van getallen",
  "wat": "Aantal in NL-notatie met duizendtallen; rondt nooit af.",
  "props": "waarde, decimalen",
  "standaard": "Plus één",
  "accent": null,
  "heeftGedrag": false
};

/** Aantal — Weergave van getallen. */
export default function Aantal(props) {
  const [lokaal, rest] = splitProps(props, ["className", "class"]);
  let root;

  onMount(() => initialiseer("aantal", root));

  return (
    <div
      ref={root}
      class={
        "port-component" +
        (lokaal.className ? " " + lokaal.className : "") +
        (lokaal.class ? " " + lokaal.class : "")
      }
      data-deca="aantal"
      {...rest}
    >
      <div class="demo demo--vol">
      <div class="demo__rij" style={{ gap: "1.2rem" }}>
      <span class="aantal" style={{ "font-size": "1.25rem" }}>12<span class="aantal__eenheid">stuks</span></span>
      <span class="aantal">1.284<span class="aantal__eenheid">mutaties</span></span>
      </div>
      <div class="veld__hulp">Eenheid met vaste spatie, ook voor de schermlezer.</div>
      </div>
    </div>
  );
}

Aantal.meta = meta;
