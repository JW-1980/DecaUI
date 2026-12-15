/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/sorteerbaar.json. */
import { onMount, splitProps } from "solid-js";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "sorteerbaar",
  "naam": "Sorteerbaar",
  "categorie": "Lijsten, tabellen en paginering",
  "wat": "Hangt sortering en een optioneel zoekfilter aan één tabel; zonder zoek geen werkbalk.",
  "props": "rijen, kolommen, begin, zoek, zoekLabel, filters, actieveFilters, afdrukken",
  "standaard": "FLIP-sortering",
  "accent": null,
  "heeftGedrag": true
};

/** Sorteerbaar — Lijsten, tabellen en paginering. */
export default function Sorteerbaar(props) {
  const [lokaal, rest] = splitProps(props, ["className", "class"]);
  let root;

  onMount(() => initialiseer("sorteerbaar", root));

  return (
    <div
      ref={root}
      class={
        "port-component" +
        (lokaal.className ? " " + lokaal.className : "") +
        (lokaal.class ? " " + lokaal.class : "")
      }
      data-deca="sorteerbaar"
      {...rest}
    >
      <div class="demo demo--vol" style={{ "max-width": "16rem" }}>
      <div class="veld">
      <label class="veld__label" for="sr-op">Sorteren op</label>
      <select class="select" id="sr-op">
      <option value="datum">Datum, nieuwste eerst</option>
      <option value="bedrag">Bedrag, hoogste eerst</option>
      <option value="naam">Naam, A–Z</option>
      </select>
      </div>
      <ol data-lijst="" style={{ display: "grid", gap: ".25rem", "font-size": ".78rem", "list-style": "none" }}></ol>
      </div>
    </div>
  );
}

Sorteerbaar.meta = meta;
