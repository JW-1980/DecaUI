/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/tabel.json. */
import { onMount, splitProps } from "solid-js";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "tabel",
  "naam": "Tabel / TabelKop / TabelRij / TabelCel / TabelScroller / TabelSkelet",
  "categorie": "Lijsten, tabellen en paginering",
  "wat": "Standaard voor handgebouwde tabellen: caption, semantische koppen, zebra, scrollgebied en skeletregels.",
  "props": "caption, bedrag, sorteer, gemarkeerd, variant, label, regels, kolommen",
  "standaard": "Rij en kolom lichten op",
  "accent": null,
  "heeftGedrag": true
};

/** Tabel / TabelKop / TabelRij / TabelCel / TabelScroller / TabelSkelet — Lijsten, tabellen en paginering. */
export default function Tabel(props) {
  const [lokaal, rest] = splitProps(props, ["className", "class"]);
  let root;

  onMount(() => initialiseer("tabel", root));

  return (
    <div
      ref={root}
      class={
        "port-component" +
        (lokaal.className ? " " + lokaal.className : "") +
        (lokaal.class ? " " + lokaal.class : "")
      }
      data-deca="tabel"
      {...rest}
    >
      <div class="tabelscroller" style={{ width: "100%" }}>
      <table class="tabel" data-tabel="">
      <thead><tr>
      <th><button class="tabel__sorteer" data-sorteer="naam">Relatie <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></button></th>
      <th><button class="tabel__sorteer" data-sorteer="datum">Datum <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></button></th>
      <th class="num"><button class="tabel__sorteer" data-sorteer="bedrag">Bedrag <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></button></th>
      </tr></thead>
      <tbody>
      <tr><td>Bakkerij De Vries</td><td>14-03-2026</td><td class="num">€ 84,50</td></tr>
      <tr><td>Studio Noord</td><td>13-03-2026</td><td class="num">€ 1.250,00</td></tr>
      <tr><td>Gemeente Groningen</td><td>12-03-2026</td><td class="num">€ 312,40</td></tr>
      <tr><td>Van Dijk Installaties</td><td>11-03-2026</td><td class="num">€ 2.180,00</td></tr>
      </tbody>
      </table>
      </div>
    </div>
  );
}

Tabel.meta = meta;
