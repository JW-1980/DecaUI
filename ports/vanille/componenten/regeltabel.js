/* Gegenereerd door ports/tools/bouw-vanille.mjs.
   Port van de gestandaardiseerde DecaUI-component; bron: ports/spec/componenten/<id>.json. */
(function (global) {
  'use strict';
  const META = {
  "id": "regeltabel",
  "naam": "Regeltabel / regelLabel",
  "categorie": "Lijsten, tabellen en paginering",
  "wat": "Tabel waaraan de gebruiker regels toevoegt: kolomkoppen één keer bovenaan als zichtbaar label, velden zonder zichtbaar label maar met een unieke verborgen naam (Omschrijving, regel 4), regelnummer één keer in een smalle kolom #, verwijderknop met tooltip, gestippelde toevoegregel, optionele totaalregel en op een telefoon kaarten met de kop Regel 4. Een kolom met uitleg (ZES-B10) krijgt één i-icoon bij de kolomkop (op een telefoon bij de kolomnaam van de eerste regel); de naam van de kolomkop blijft de kop zelf.",
  "props": "caption, kolommen, regels, onToevoegen, onVerwijderen, kanVerwijderen, detail, totalen, minBreedte; regelLabel(kolom, n); kolom: uitleg",
  "standaard": "Nieuwe regel schuift in",
  "accent": null,
  "heeftGedrag": false
};
  const HTML = "<div class=\"regeltabel\" style=\"width:100%;max-width:20rem\">\n      <div class=\"regeltabel__regel\"><span class=\"regeltabel__label\">Netto omzet</span><span class=\"bedrag\">€ 12.480,50</span></div>\n      <div class=\"regeltabel__regel\"><span class=\"regeltabel__label\">Btw 21%</span><span class=\"bedrag\">€ 2.620,90</span></div>\n      <div class=\"regeltabel__regel\"><span class=\"regeltabel__label\">Korting</span><span class=\"bedrag bedrag--negatief\">− € 150,00</span></div>\n      <div class=\"regeltabel__regel regeltabel__regel--totaal\"><span class=\"regeltabel__label\">Te betalen</span><span class=\"bedrag\">€ 14.951,40</span></div>\n    </div>";

  /** Zet de canonieke markup in `root` en start het gedrag. */
  function maak(root) {
    if (!root) return null;
    root.innerHTML = HTML;
    const gedrag = global.DecaGedrag;
    if (gedrag) {
      gedrag.opnieuw(META.id, root);
    }
    return root;
  }

  global.DecaVanille = global.DecaVanille || {};
  global.DecaVanille[META.id] = Object.assign({}, META, { html: HTML, maak });
})(window);
