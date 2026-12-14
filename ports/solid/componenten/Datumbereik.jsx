/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/datumbereik.json. */
import { onMount, splitProps } from "solid-js";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "datumbereik",
  "naam": "Datumbereik",
  "categorie": "Formulieren en invoer",
  "wat": "Twee vrije datums (van en tot en met) met één controle dat de einddatum niet vóór de begindatum ligt; de fout staat bij het tweede veld. Voorinstellingen komen als volledige { van, tot }-paren van de aanroeper.",
  "props": "van, tot, onWijzig, label, vanLabel, totLabel, min, max, voorinstellingen, hulptekst, fout, uitgeschakeld",
  "standaard": "Dagenteller met periode in woorden",
  "accent": null,
  "heeftGedrag": false
};

/** Datumbereik — Formulieren en invoer. */
export default function Datumbereik(props) {
  const [lokaal, rest] = splitProps(props, ["className", "class"]);
  let root;

  onMount(() => initialiseer("datumbereik", root));

  return (
    <div
      ref={root}
      class={
        "port-component" +
        (lokaal.className ? " " + lokaal.className : "") +
        (lokaal.class ? " " + lokaal.class : "")
      }
      data-deca="datumbereik"
      {...rest}
    >
      <div style={{ display: "grid", gap: ".45rem", width: "100%" }}>
      <div class="datumbereik">
      <input class="invoer" type="text" placeholder="01-01-2026" value="01-01-2026" aria-label="Vanaf" />
      <span class="datumbereik__tot">tot</span>
      <input class="invoer" type="text" placeholder="31-03-2026" value="31-03-2026" aria-label="Tot en met" />
      </div>
      <div class="demo__rij">
      <button class="knop knop--tekst" style={{ "font-size": ".72rem" }}>Deze maand</button>
      <button class="knop knop--tekst" style={{ "font-size": ".72rem" }}>Dit kwartaal</button>
      <button class="knop knop--tekst" style={{ "font-size": ".72rem" }}>Dit jaar</button>
      </div>
      </div>
    </div>
  );
}

Datumbereik.meta = meta;
