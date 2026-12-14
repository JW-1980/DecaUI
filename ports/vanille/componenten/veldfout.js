/* Gegenereerd door ports/tools/bouw-vanille.mjs.
   Port van de gestandaardiseerde DecaUI-component; bron: ports/spec/componenten/<id>.json. */
(function (global) {
  'use strict';
  const META = {
  "id": "veldfout",
  "naam": "VeldFout",
  "categorie": "Formulieren en invoer",
  "wat": "Gedeelde foutweergave: badge Ongeldige invoer, inline melding (role=\"alert\") met foutpictogram en uitleg-popover met hover, focus, klik en Escape.",
  "props": "id, fout; hulponderdedel VeldFoutBadge",
  "standaard": "Rustig controleren",
  "accent": null,
  "heeftGedrag": false
};
  const HTML = "<div class=\"veld veld--fout\" style=\"width:100%;max-width:20rem\">\n      <label class=\"veld__label\" for=\"vf-mail\">E-mailadres</label>\n      <input class=\"invoer\" id=\"vf-mail\" value=\"jan@\" aria-invalid=\"true\" aria-describedby=\"vf-fout\">\n      <div class=\"veldfout\" id=\"vf-fout\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 8v5M12 16h.01\"/></svg>Er ontbreekt een domein, bijvoorbeeld @voorbeeld.nl.</div>\n    </div>";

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
