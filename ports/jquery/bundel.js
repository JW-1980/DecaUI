/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/aantal.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "aantal",
  "naam": "Aantal",
  "categorie": "Weergave van getallen",
  "wat": "Aantal in NL-notatie met duizendtallen; rondt nooit af.",
  "props": "waarde, decimalen",
  "standaard": "Plus één",
  "accent": null,
  "heeftGedrag": false
};
  var HTML = "<div class=\"demo demo--vol\">\n      <div class=\"demo__rij\" style=\"gap:1.2rem\">\n        <span class=\"aantal\" style=\"font-size:1.25rem\">12<span class=\"aantal__eenheid\">stuks</span></span>\n        <span class=\"aantal\">1.284<span class=\"aantal__eenheid\">mutaties</span></span>\n      </div>\n      <div class=\"veld__hulp\">Eenheid met vaste spatie, ook voor de schermlezer.</div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaAantal"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/actiedialoog.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "actiedialoog",
  "naam": "Actiedialoog",
  "categorie": "Vensters en context",
  "wat": "Dialoog voor één handeling (bevestigen of bewaren) op Dialoog: Annuleren en een primaire of gevaar-knop; tijdens bezig knoppen uit en niet te sluiten; fout als Melding (kritiek, of aandacht bij een weigering). Een promise uit onBevestig laat de dialoog zelf bezig en fout beheren (COMPONENT-STANDAARD-1, 30-11-2026). Tests: packages/ui/src/componenten/Actiedialoog.test.tsx.",
  "props": "open, titel, tekst, bevestigLabel, annuleerLabel, bevestigIcoon, gevaar, kanBevestigen, onBevestig, onSluit, onKlaar, bezig, fout, foutTitel, foutTekst, children",
  "standaard": "Venster uit zijn knop",
  "accent": null,
  "heeftGedrag": true
};
  var HTML = "<div class=\"demo demo--vol\">\n      <button class=\"knop knop--gevaar\" data-open><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M18 6 6 18M6 6l12 12\"/></svg>Mutatie verwijderen</button>\n      <dialog class=\"dialoog\" data-dlg aria-labelledby=\"ad-titel\">\n        <div class=\"dialoog__vlak actiedialoog__vlak\">\n          <div class=\"dialoog__kop\">\n            <div class=\"dialoog__titel\" id=\"ad-titel\">Mutatie 2026-0412 verwijderen?</div>\n            <button class=\"sluitknop\" data-sluit aria-label=\"Sluiten\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M18 6 6 18M6 6l12 12\"/></svg></button>\n          </div>\n          <ul class=\"actiedialoog__lijst\">\n            <li>De boeking verdwijnt uit grootboek 4400.</li>\n            <li>De koppeling met de bankmutatie wordt verbroken.</li>\n            <li>U kunt dit binnen 30 dagen ongedaan maken.</li>\n          </ul>\n          <div class=\"dialoog__voet\">\n            <button class=\"knop knop--tekst\" data-sluit>Annuleren</button>\n            <button class=\"knop knop--gevaar\" data-sluit>Verwijderen</button>\n          </div>\n        </div>\n      </dialog>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaActiedialoog"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/adresveld.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "adresveld",
  "naam": "Adresveld",
  "categorie": "Formulieren en invoer",
  "wat": "Samengestelde invoer voor een Nederlands adres: postcode, huisnummer, toevoeging, straat en plaats. Geen eigen postcodevalidatie en geen buitenlandse adreslogica; fouten per deel of voor de groep.",
  "props": "waarde, onWijzig, label, hulptekst, fout, fouten, alleenLezen, uitgeschakeld",
  "standaard": "Live envelopvoorbeeld",
  "accent": null,
  "heeftGedrag": false
};
  var HTML = "<div class=\"adresveld\" style=\"width:100%\">\n      <div class=\"veld adresveld__straat\">\n        <label class=\"veld__label\" for=\"av-straat\">Straat en huisnummer</label>\n        <input class=\"invoer\" id=\"av-straat\" value=\"Oude Boteringestraat 42\">\n      </div>\n      <div class=\"veld\">\n        <label class=\"veld__label\" for=\"av-postcode\">Postcode</label>\n        <input class=\"invoer\" id=\"av-postcode\" value=\"9712 GL\">\n      </div>\n      <div class=\"veld\">\n        <label class=\"veld__label\" for=\"av-plaats\">Plaats</label>\n        <input class=\"invoer\" id=\"av-plaats\" value=\"Groningen\">\n      </div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaAdresveld"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/afbeelding.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "afbeelding",
  "naam": "Afbeelding",
  "categorie": "Formulier- en weergavebouwstenen",
  "wat": "Vast kader met verhouding en object-fit; verplichte alt of expliciet decoratief; terugval met Opnieuw proberen; met bijschrift een figure.",
  "props": "src, alt/decoratief, verhouding, pasIn, terugval, bijschrift",
  "standaard": "Terugval met herstel",
  "accent": null,
  "heeftGedrag": false
};
  var HTML = "<figure class=\"afbeelding\" style=\"width:100%;margin:0\">\n      <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><circle cx=\"9\" cy=\"10\" r=\"2\"/><path d=\"m21 16-5-5-9 9\"/></svg>\n      <figcaption>Bijlage · scan van de factuur</figcaption>\n    </figure>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaAfbeelding"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/aftelling.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "aftelling",
  "naam": "Aftelling",
  "categorie": "Meerstapsformulieren",
  "wat": "Telt zelf af tot een eindtijd: Nog mm:ss geldig met een aflopende balk (Voortgangsbalk). Rekent op de klok, stopt na verlopen en bij verwijderen, roept onVerlopen één keer aan en meldt zich bij een schermlezer alleen bij nog één minuut en bij verlopen (aria-live=\"polite\").",
  "props": "tot (Date), onVerlopen, label, duur, className; hulpfunctie formatAftelling",
  "standaard": "Laatste minuut in aandacht",
  "accent": null,
  "heeftGedrag": true
};
  var HTML = "<div class=\"demo demo--vol\">\n      <div class=\"aftelling\" data-aftelling>\n        <span class=\"aftelling__deel\"><span class=\"aftelling__getal\" data-deel=\"u\">00</span><span class=\"aftelling__label\">uur</span></span>\n        <span class=\"aftelling__scheiding\">:</span>\n        <span class=\"aftelling__deel\"><span class=\"aftelling__getal\" data-deel=\"m\">15</span><span class=\"aftelling__label\">min</span></span>\n        <span class=\"aftelling__scheiding\">:</span>\n        <span class=\"aftelling__deel\"><span class=\"aftelling__getal\" data-deel=\"s\">00</span><span class=\"aftelling__label\">sec</span></span>\n      </div>\n      <div class=\"demo__rij\">\n        <button class=\"knop knop--secundair\" style=\"font-size:.72rem;min-height:2.2rem\" data-start><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/></svg>Start 15 seconden</button>\n        <span class=\"veld__hulp\">Daarna stopt de beweging.</span>\n      </div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaAftelling"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/ai-knoppen.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "ai-knoppen",
  "naam": "AiKnop",
  "categorie": "AI en begeleiding",
  "wat": "Algemene AI-knop met popover, reden en lokale terugval.",
  "props": "label, uitleg, beschikbaar, redenUit, instellenHref, bezig, lokaal",
  "standaard": "Glinsterend pictogram",
  "accent": "Voorstel klaar met teller",
  "heeftGedrag": true
};
  var HTML = "<div class=\"demo demo--vol\">\n      <div class=\"demo__rij\">\n        <button class=\"ai-knop\" data-ai><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18\"/></svg>Vraag AI</button>\n        <button class=\"ai-knop ai-knop--tover\" data-tover><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m12 3 2.6 5.6 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L3.4 9.4l6-.8Z\"/></svg>Tover</button>\n      </div>\n      <div class=\"veld__hulp\" data-uit>De AI stelt voor, u beslist. Nooit andersom.</div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaAiKnoppen"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/ai-statusitem.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "ai-statusitem",
  "naam": "AiStatusitem",
  "categorie": "Statusbalkonderdelen",
  "wat": "De AI-samenvatting als koppeling en de voortgangschip met vulling tijdens het installeren (Vullende chip).",
  "props": "samenvatting, voortgang",
  "standaard": "Vullende chip",
  "accent": "Klaar-moment",
  "heeftGedrag": false
};
  var HTML = "<div class=\"statusbalk\" style=\"border-radius:8px;width:100%\">\n      <span class=\"ai-statusitem\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m12 3 2.6 5.6 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L3.4 9.4l6-.8Z\"/></svg>AI leest 3 facturen</span>\n      <span class=\"statusitem\" style=\"margin-left:auto\">u kunt doorwerken</span>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaAiStatusitem"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/bannerkaart.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "bannerkaart",
  "naam": "BannerKaart",
  "categorie": "AI en begeleiding",
  "wat": "Advertentiekaart met plaatshouderbeeld, actie en uitleg.",
  "props": "id, label, titel, afbeelding, actie*, uitleg, onDismiss",
  "standaard": "Uitleg die openvouwt",
  "accent": null,
  "heeftGedrag": false
};
  var HTML = "<div class=\"bannerkaart\" style=\"width:100%\">\n      <span class=\"chip d-chip d-chip--merk\" style=\"align-self:start\">Nieuw</span>\n      <div class=\"bannerkaart__titel\">Btw-aangifte in één keer</div>\n      <div class=\"bannerkaart__tekst\">DecaUI vult de aangifte voor uit uw boekingen en laat zien waar het bedrag vandaan komt.</div>\n      <div><button class=\"knop knop--primair\" style=\"min-height:2.3rem;font-size:.76rem\">Zo werkt het</button></div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaBannerkaart"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/bedrag.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "bedrag",
  "naam": "Bedrag",
  "categorie": "Weergave van getallen",
  "wat": "Exacte bedragweergave die nooit afbreekt; EUR of vreemde valuta, drie typografieën.",
  "props": "waarde, teken, variant, valuta",
  "standaard": "Oplichten bij wijziging",
  "accent": null,
  "heeftGedrag": false
};
  var HTML = "<div class=\"demo demo--vol\">\n      <div class=\"bedrag bedrag--groot\">€ 12.480,50</div>\n      <div class=\"demo__rij\">\n        <span class=\"bedrag\">€ 84,50</span>\n        <span class=\"bedrag bedrag--negatief\">− € 1.250,00</span>\n        <span class=\"bedrag\"><span class=\"bedrag__valuta\">EUR</span>312,40</span>\n      </div>\n      <div class=\"veld__hulp\">Bedragen staan met tabelcijfers, nooit in monospace.</div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaBedrag"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/bedragveld.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "bedragveld",
  "naam": "Bedragveld",
  "categorie": "Formulieren en invoer",
  "wat": "Bedrag in NL-notatie met niet-bewerkbaar €; normaliseert een ondubbelzinnige punt bij blur.",
  "props": "waarde, onWijzig, onGelezen, decimalen, valuta",
  "standaard": "Duizendtallen tijdens typen",
  "accent": null,
  "heeftGedrag": true
};
  var HTML = "<div class=\"veld\" style=\"width:100%;max-width:14rem\">\n      <label class=\"veld__label\" for=\"bv-bedrag\">Bedrag</label>\n      <div class=\"veld__omhulsel\">\n        <input class=\"invoer\" id=\"bv-bedrag\" inputmode=\"decimal\" value=\"1.234,56\" style=\"padding-left:1.6rem;text-align:right;padding-right:2.4rem\">\n        <span style=\"position:absolute;left:.65rem;pointer-events:none;color:var(--on-surface-variant);font-size:.85rem\">€</span>\n        <span class=\"veld__eenheid\">EUR</span>\n      </div>\n      <div class=\"veld__hulp\" data-uitleg>Plakken mag: € 1.234,56 of 1,234.56.</div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaBedragveld"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/bestandskiezer.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "bestandskiezer",
  "naam": "Bestandskiezer",
  "categorie": "Formulieren en invoer",
  "wat": "Een Knop die een verborgen bestandsveld opent (COMPONENT-STANDAARD-1, 30-11-2026): alleen de knop is focusbaar, het veld zit buiten de tabvolgorde en wordt na elke keuze geleegd, zodat hetzelfde bestand opnieuw gekozen kan worden. Alle Knop-props gelden. Controle op type en grootte blijft bij de aanroeper; sleepgebied en lijst met gekozen bestanden zijn nog kandidaat.",
  "props": "onKies(bestanden), accept, capture, multiple, disabled, bezig, alle Knop-props, ref (knop, open())",
  "standaard": "Voortgangsring om het bestandsicoon",
  "accent": null,
  "heeftGedrag": true
};
  var HTML = "<label class=\"bestandskiezer\" style=\"width:100%\">\n      <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M12 3v12M7 8l5-5 5 5\"/></svg>\n      <span><b>Sleep een bestand hierheen</b><br>of <span style=\"color:var(--primary);text-decoration:underline\">kies een bestand</span> · PDF of JPG, max. 10 MB</span>\n      <input type=\"file\" accept=\"application/pdf,image/jpeg,image/png\">\n      <span class=\"veld__hulp\" data-bestand></span>\n    </label>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaBestandskiezer"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/bewaarstatus.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "bewaarstatus",
  "naam": "Bewaarstatus",
  "categorie": "Statusbalkonderdelen",
  "wat": "Automatisch bewaren met de lade Bewaargeschiedenis; alleen een mislukte opslag is een live-regio.",
  "props": "stand, laatsteBewaard, momenten, opnieuw, onNegeer, teksten",
  "standaard": "Stand vloeit over",
  "accent": "Vinkje na opslaan",
  "heeftGedrag": true
};
  var HTML = "<div class=\"demo demo--vol\">\n      <div class=\"statusbalk\" style=\"border-radius:8px;width:100%\">\n        <span class=\"statusitem\"><span class=\"statusitem__stip\"></span><span data-bewaard>Alles bewaard</span></span>\n      </div>\n      <button class=\"knop knop--secundair\" style=\"font-size:.72rem;min-height:2.2rem\" data-bewaar><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M17 18a4 4 0 0 0 .6-8A6 6 0 0 0 6 9a3.5 3.5 0 0 0 .5 9Z\"/></svg>Bewaren</button>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaBewaarstatus"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/briefdocument.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "briefdocument",
  "naam": "BriefDocument",
  "categorie": "Documenten en rapporten",
  "wat": "Brief of memo met afzender, geadresseerde, datum en body.",
  "props": "afzender, geadresseerde, datum, onderwerp, logo, voet",
  "standaard": "Verzenden vraagt bevestiging",
  "accent": null,
  "heeftGedrag": false
};
  var HTML = "<div class=\"document\" style=\"width:100%\">\n      <div class=\"document__watermerk\">CONCEPT</div>\n      <div class=\"document__kop\">\n        <div>\n          <div class=\"document__afzender\">Studio Noord</div>\n          <div style=\"font-size:.62rem;color:#6a6c7c\">Oude Boteringestraat 42 · Groningen</div>\n        </div>\n        <div class=\"document__meta\">14-03-2026<br>2026-0412</div>\n      </div>\n      <div class=\"document__titel\">Aanmaning openstaande factuur</div>\n      <p class=\"document__alinea\">Beste heer De Vries,</p>\n      <p class=\"document__alinea\">Op 28 februari is factuur 2026-0398 vervallen. Wij verzoeken u het bedrag van € 84,50 binnen veertien dagen te voldoen.</p>\n      <p class=\"document__alinea\">Met vriendelijke groet,<br>Studio Noord</p>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaBriefdocument"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/bronfilter.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "bronfilter",
  "naam": "Bronfilter",
  "categorie": "Register van handelingen: revisie, ongedaan maken en terugdraaien",
  "wat": "Tabs (pil) per bron met teller, boven het register (standaard Markering glijdt naar de bron).",
  "props": "actief, onWijzig, tellers, paneelId",
  "standaard": "Markering glijdt naar de bron",
  "accent": null,
  "heeftGedrag": true
};
  var HTML = "<div class=\"demo demo--vol\">\n      <div class=\"bronfilter\" data-bron>\n        <button class=\"filterchip\" aria-pressed=\"true\">Alles</button>\n        <button class=\"filterchip\" aria-pressed=\"false\">Bank</button>\n        <button class=\"filterchip\" aria-pressed=\"false\">AI</button>\n        <button class=\"filterchip\" aria-pressed=\"false\">Handmatig</button>\n      </div>\n      <div class=\"veld__hulp\" data-uit>Alle herkomsten</div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaBronfilter"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/codeblok.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "codeblok",
  "naam": "Codeblok",
  "categorie": "Meerstapsformulieren",
  "wat": "Één code in vaste-breedteletter met een kopieerknop, voor een waarde die de gebruiker moet bewaren of overtikken (herstelcode). Selecteerbaar met één klik; kopieert altijd de exacte code; meldt eerlijk Gekopieerd of Kopiëren mislukt in de knop en via een statusregio. Toont en kopieert alleen.",
  "props": "code, label, weergave, compact, groot, kopieerTekst, gekopieerdTekst, kopieerFoutTekst",
  "standaard": "Rustig met focusrand",
  "accent": "Groep onder de aanwijzer",
  "heeftGedrag": false
};
  var HTML = "<div class=\"codeblok\">\n      <div class=\"codeblok__kop\"><span>voorbeeld.tsx</span><span>TypeScript</span></div>\n      <pre><span class=\"codeblok__rij\"><span class=\"codeblok__nr\">1</span><span><span class=\"tok-sleutel\">import</span> { Knop, Kaart } <span class=\"tok-sleutel\">from</span> <span class=\"tok-tekenreeks\">\"@deca/ui\"</span>;</span></span>\n<span class=\"codeblok__rij\"><span class=\"codeblok__nr\">2</span><span></span></span>\n<span class=\"codeblok__rij\"><span class=\"codeblok__nr\">3</span><span><span class=\"tok-sleutel\">export function</span> <span class=\"tok-functie\">Boeking</span>() {</span></span>\n<span class=\"codeblok__rij\"><span class=\"codeblok__nr\">4</span><span>  <span class=\"tok-sleutel\">return</span> (</span></span>\n<span class=\"codeblok__rij\"><span class=\"codeblok__nr\">5</span><span>    &lt;<span class=\"tok-functie\">Kaart</span> titel=<span class=\"tok-tekenreeks\">\"Mutatie 2026-0412\"</span>&gt;</span></span>\n<span class=\"codeblok__rij\"><span class=\"codeblok__nr\">6</span><span>      &lt;<span class=\"tok-functie\">Knop</span> variant=<span class=\"tok-tekenreeks\">\"primair\"</span>&gt;Boeken&lt;/<span class=\"tok-functie\">Knop</span>&gt;</span></span>\n<span class=\"codeblok__rij\"><span class=\"codeblok__nr\">7</span><span>    &lt;/<span class=\"tok-functie\">Kaart</span>&gt;</span></span>\n<span class=\"codeblok__rij\"><span class=\"codeblok__nr\">8</span><span>  );</span></span>\n<span class=\"codeblok__rij\"><span class=\"codeblok__nr\">9</span><span>}</span></span></pre>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaCodeblok"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/codeveld.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "codeveld",
  "naam": "Codeveld",
  "categorie": "Formulieren en invoer",
  "wat": "Invoer voor een code (tweede factor, verse code, herstelsleutel). Standaard één cijferveld met cijfertoetsenbord en one-time-code; met tekenset=\"crockford\" cijfers en letters (hoofdletterongevoelig; O telt als 0 en I en L als 1 zoals Crockford-base32 en de lezer van de herstelsleutel, U valt weg, 01-12-2026); met tekenset=\"koppelcode\" de uitnodigingscode: A–Z zonder I en O en 2–9, in groepen={{ aantal: 3, grootte: 4 }} (ONTWERP-CIJFERVELD-B); met tekenset=\"hex\" cijfers en A–F (hoofdletterongevoelig, 02-12-2026, voor de werkomgevingscode in 16 groepen van 4, vier per regel); met groepen een rooster van vakjes per groep met een controlegroep (hele code plakken verdeelt hem, een vol vakje geeft de focus door, Backspace gaat terug). De foutstand van de groepen is alleen rode rand en aria-invalid, zonder eigen tekst.",
  "props": "label, labelMeta, value, onWaarde, lengte, tekenset, groepen (aantal, grootte, controle), groepLabel, controleLabel, ongeldig, onVolledig, hulptekst, fout, ref",
  "standaard": "Controle met status",
  "accent": null,
  "heeftGedrag": true
};
  var HTML = "<div class=\"veld\" style=\"width:100%;max-width:16rem\">\n      <label class=\"veld__label\" for=\"cv-code\">Boekingscode</label>\n      <input class=\"invoer codeveld\" id=\"cv-code\" maxlength=\"8\" placeholder=\"AB12CD34\" autocomplete=\"off\">\n      <div class=\"veld__hulp\">Acht tekens, hoofdletters en cijfers.</div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaCodeveld"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/datatabel.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "datatabel",
  "naam": "DataTabel",
  "categorie": "Lijsten, tabellen en paginering",
  "wat": "Volledig geconfigureerde rapporttabel: kolomkeuze, sorteren, filters, paginering, zebra.",
  "props": "titel, kolommen, rijen, instellingen, onWijzig",
  "standaard": "Selectie met lopende som",
  "accent": null,
  "heeftGedrag": false
};
  var HTML = "<div class=\"tabelscroller\" style=\"width:100%\">\n      <table class=\"tabel tabel--zebra\">\n        <thead><tr><th>Mutatie</th><th>Status</th><th class=\"num\">Bedrag</th><th></th></tr></thead>\n        <tbody>\n          <tr><td>2026-0412 · Bakkerij</td><td><span class=\"statuslabel statuslabel--succes\"><span class=\"statuslabel__stip\"></span>Betaald</span></td><td class=\"num\">€ 84,50</td><td><button class=\"knop knop--tekst\" style=\"font-size:.72rem;min-height:1.8rem\">Open</button></td></tr>\n          <tr><td>2026-0413 · Studio Noord</td><td><span class=\"statuslabel statuslabel--aandacht\"><span class=\"statuslabel__stip\"></span>Open</span></td><td class=\"num\">€ 1.250,00</td><td><button class=\"knop knop--tekst\" style=\"font-size:.72rem;min-height:1.8rem\">Open</button></td></tr>\n          <tr><td>2026-0414 · Van Zant</td><td><span class=\"statuslabel statuslabel--kritiek\"><span class=\"statuslabel__stip\"></span>Achterstallig</span></td><td class=\"num\">€ 2.180,00</td><td><button class=\"knop knop--tekst\" style=\"font-size:.72rem;min-height:1.8rem\">Open</button></td></tr>\n        </tbody>\n      </table>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaDatatabel"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/datumbereik.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "datumbereik",
  "naam": "Datumbereik",
  "categorie": "Formulieren en invoer",
  "wat": "Twee vrije datums (van en tot en met) met één controle dat de einddatum niet vóór de begindatum ligt; de fout staat bij het tweede veld. Voorinstellingen komen als volledige { van, tot }-paren van de aanroeper.",
  "props": "van, tot, onWijzig, label, vanLabel, totLabel, min, max, voorinstellingen, hulptekst, fout, uitgeschakeld",
  "standaard": "Dagenteller met periode in woorden",
  "accent": null,
  "heeftGedrag": false
};
  var HTML = "<div style=\"display:grid;gap:.45rem;width:100%\">\n      <div class=\"datumbereik\">\n        <input class=\"invoer\" type=\"text\" placeholder=\"01-01-2026\" value=\"01-01-2026\" aria-label=\"Vanaf\">\n        <span class=\"datumbereik__tot\">tot</span>\n        <input class=\"invoer\" type=\"text\" placeholder=\"31-03-2026\" value=\"31-03-2026\" aria-label=\"Tot en met\">\n      </div>\n      <div class=\"demo__rij\">\n        <button class=\"knop knop--tekst\" style=\"font-size:.72rem\">Deze maand</button>\n        <button class=\"knop knop--tekst\" style=\"font-size:.72rem\">Dit kwartaal</button>\n        <button class=\"knop knop--tekst\" style=\"font-size:.72rem\">Dit jaar</button>\n      </div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaDatumbereik"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/datumveld.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "datumveld",
  "naam": "Datumveld",
  "categorie": "Formulieren en invoer",
  "wat": "Datum in dd-mm-jjjj met masker, controle bij verlaten en (besluit KEUZE-1-C8) een kalenderknop die een datumkiezer-dialoog opent; Escape en Annuleren sluiten zonder wijziging.",
  "props": "waarde, onWijzig, onGelezen of ISO-modus iso, onIso (§12e), min, max, kalender (standaard aan)",
  "standaard": "Lezing in gewone taal",
  "accent": null,
  "heeftGedrag": true
};
  var HTML = "<div class=\"veld\" style=\"width:100%;max-width:13rem\">\n      <label class=\"veld__label\" for=\"dv-datum\">Factuurdatum</label>\n      <input class=\"invoer invoer--datum\" id=\"dv-datum\" inputmode=\"numeric\" placeholder=\"dd-mm-jjjj\" value=\"14-03-2026\" aria-describedby=\"dv-hulp\">\n      <div class=\"veld__hulp\" id=\"dv-hulp\">Vorm: 14-03-2026.</div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaDatumveld"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/dialoog.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "dialoog",
  "naam": "Dialoog",
  "categorie": "Vensters en context",
  "wat": "Modaal venster op Radix met focusval, Esc en focusherstel; variant kiest venster, zijpaneel of de lade die van onderen omhoog schuift.",
  "props": "open, onOpenChange, titel, ondertitel, voet, formaat, variant, focusOpTitel",
  "standaard": "Schalen vanuit de knop",
  "accent": "Gestapelde vensters",
  "heeftGedrag": true
};
  var HTML = "<div class=\"demo demo--vol\">\n      <button class=\"knop knop--secundair\" data-open><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M15 3h6v6M10 14 21 3M19 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h6\"/></svg>Venster openen</button>\n      <dialog class=\"dialoog\" data-dlg aria-labelledby=\"dl-titel\">\n        <div class=\"dialoog__vlak\">\n          <div class=\"dialoog__kop\">\n            <div>\n              <div class=\"dialoog__titel\" id=\"dl-titel\">Boeking vastleggen</div>\n              <div class=\"veld__hulp\">De mutatie wordt aan grootboek 4400 gekoppeld.</div>\n            </div>\n            <button class=\"sluitknop\" data-sluit aria-label=\"Sluiten\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M18 6 6 18M6 6l12 12\"/></svg></button>\n          </div>\n          <div class=\"veld\">\n            <label class=\"veld__label\" for=\"dl-rel\">Relatie</label>\n            <input class=\"invoer\" id=\"dl-rel\" value=\"Bakkerij De Vries\">\n          </div>\n          <div class=\"dialoog__voet\">\n            <button class=\"knop knop--tekst\" data-sluit>Annuleren</button>\n            <button class=\"knop knop--primair\" data-sluit>Boeken</button>\n          </div>\n        </div>\n      </dialog>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaDialoog"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/documentviewer.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "documentviewer",
  "naam": "Documentviewer",
  "categorie": "Documenten en rapporten",
  "wat": "Toont een afbeelding of pdf met uitzoomen, percentage, inzoomen en draaien (Knop alleenIcoon; toetsen + - 0 r in het documentvlak), laden en fout, en optioneel markeringen (VERVOLG-30-11-2). Gebruikt voor het scanbeeld in InkoopScanPagina. markeringen: { x, y, breedte, hoogte, soort: 'gevonden' | 'hulp', label }[] in relatieve coördinaten 0–1 van de pagina (oorsprong linksboven), begrensd tot de pagina, schalen mee met zoom en draaien; zonder prop niets. De posities komen van de OCR (woordposities), nooit van een taalmodel; de viewer rekent en leest niets.",
  "props": "bron (soort, url; of soort: \"html\" met srcDoc, sandbox, §12e), titel, status, laadTekst, foutTekst, markeringen, hoogte",
  "standaard": "Herkomst van de velden",
  "accent": null,
  "heeftGedrag": true
};
  var HTML = "<div class=\"documentviewer\" style=\"width:100%\">\n      <div class=\"documentviewer__balk\">\n        <span>Scan · 1 pagina</span>\n        <button data-uit aria-label=\"Verkleinen\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"m20 20-3.5-3.5M8 11h6\"/></svg></button>\n        <button data-in aria-label=\"Vergroten\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"m20 20-3.5-3.5M11 8v6M8 11h6\"/></svg></button>\n        <button data-draai aria-label=\"Draaien\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M21 12a9 9 0 1 1-3-6.7L21 8\"/><path d=\"M21 3v5h-5\"/></svg></button>\n      </div>\n      <div class=\"documentviewer__pagina\" data-vlak>\n        <div class=\"documentviewer__vel\" data-vel>\n          <i></i><i style=\"width:80%\"></i><i style=\"width:92%\"></i><i style=\"width:70%\"></i>\n          <i style=\"margin-top:6px\"></i><i style=\"width:88%\"></i><i style=\"width:60%\"></i>\n          <span class=\"documentviewer__markering\" style=\"left:14%;top:38%;width:56%;height:9%\"></span>\n        </div>\n      </div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaDocumentviewer"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/formuliervoet.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "formuliervoet",
  "naam": "FormulierVoet",
  "categorie": "Basisbediening",
  "wat": "Vaste actiebalk: links secundair, rechts primair.",
  "props": "links, rechts, className",
  "standaard": "Opslaan wordt bevestiging",
  "accent": null,
  "heeftGedrag": false
};
  var HTML = "<div class=\"werkvlak\" style=\"width:100%\">\n      <div class=\"veld__hulp\">Wijzigingen worden pas bewaard als u opslaat.</div>\n      <div class=\"werkvlak__voet\">\n        <button class=\"knop knop--tekst\">Annuleren</button>\n        <button class=\"knop knop--secundair\">Concept bewaren</button>\n        <button class=\"knop knop--primair\">Opslaan</button>\n      </div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaFormuliervoet"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/formulierwerkvlak.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "formulierwerkvlak",
  "naam": "Formulierwerkvlak / FormulierSectie",
  "categorie": "Basisbediening",
  "wat": "Werkvlak van een gewoon invoerformulier (geen wizard, geen venster): wit vlak met rand, accentbalk links, getinte kopband met icoontegel, secties in twee kolommen en een vaste actiebalk. De sectie met focus krijgt een lichte tint.",
  "props": "titel, omschrijving, icoon, kopActies, onSubmit, noValidate, links, rechts, uitleg, bezig; sectie: titel, uitleg, kolommen",
  "standaard": "Sectie met focus tint zacht",
  "accent": null,
  "heeftGedrag": false
};
  var HTML = "<div class=\"werkvlak\" style=\"width:100%\">\n      <div class=\"werkvlak__kop\"><div class=\"werkvlak__titel\">Nieuwe relatie</div><div class=\"veld__hulp\">Twee velden zijn verplicht.</div></div>\n      <div class=\"veld\">\n        <label class=\"veld__label veld__label--verplicht\" for=\"fw-naam\">Naam</label>\n        <input class=\"invoer\" id=\"fw-naam\" placeholder=\"Bijv. Studio Noord\">\n      </div>\n      <div class=\"veld\">\n        <label class=\"veld__label\" for=\"fw-mail\">E-mail</label>\n        <input class=\"invoer\" id=\"fw-mail\" type=\"email\" placeholder=\"naam@voorbeeld.nl\">\n      </div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaFormulierwerkvlak"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/gegevenslijst.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "gegevenslijst",
  "naam": "Gegevenslijst",
  "categorie": "Lijsten, tabellen en paginering",
  "wat": "Sleutel-waardelijst met echte dl/dt/dd; per regel optioneel een Statuslabel en een actie; lege waarde als streepje met spraaktekst (VERVOLG-30-11-2). Gebruikt in Wat de app las (web en mobiel).",
  "props": "items (sleutel, term, waarde, leeg, bedrag, status, actie als element of { label, onKlik }), variant (standaard/dicht), uitlijning, scheiding, kolommen, totaal, laden, label, legeTekst",
  "standaard": "Meer tonen",
  "accent": null,
  "heeftGedrag": false
};
  var HTML = "<div class=\"gegevenslijst\" style=\"width:100%\">\n      <div class=\"gegevenslijst__rij\"><span class=\"gegevenslijst__label\">Factuurnummer</span><span class=\"gegevenslijst__waarde\">2026-0412</span></div>\n      <div class=\"gegevenslijst__rij\"><span class=\"gegevenslijst__label\">Relatie</span><span class=\"gegevenslijst__waarde\">Bakkerij De Vries</span></div>\n      <div class=\"gegevenslijst__rij\"><span class=\"gegevenslijst__label\">Vervaldatum</span><span class=\"gegevenslijst__waarde\">31-03-2026</span></div>\n      <div class=\"gegevenslijst__rij\"><span class=\"gegevenslijst__label\">Openstaand</span><span class=\"gegevenslijst__waarde bedrag\">€ 84,50</span></div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaGegevenslijst"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/getalveld.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "getalveld",
  "naam": "Getalveld",
  "categorie": "Formulieren en invoer",
  "wat": "Getal zonder valuta, met dezelfde normalisatie; voor percentages, aantallen, uren en koersen.",
  "props": "waarde, onWijzig, decimalen, voorvoegsel, nasuffix",
  "standaard": "Pijltoetsen met tik",
  "accent": null,
  "heeftGedrag": true
};
  var HTML = "<div class=\"veld\" style=\"width:100%;max-width:13rem\">\n      <label class=\"veld__label\" for=\"gv-aantal\">Aantal</label>\n      <div style=\"display:flex;gap:.3rem\">\n        <button class=\"knop knop--secundair\" data-min aria-label=\"Eén minder\" style=\"width:2.75rem;padding:0\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 12h14\"/></svg></button>\n        <input class=\"invoer\" id=\"gv-aantal\" type=\"text\" inputmode=\"numeric\" value=\"12\" style=\"text-align:center;flex:1\">\n        <button class=\"knop knop--secundair\" data-plus aria-label=\"Eén meer\" style=\"width:2.75rem;padding:0\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 5v14M5 12h14\"/></svg></button>\n      </div>\n      <div class=\"veld__hulp\">Stap 1, minstens 1.</div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaGetalveld"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/grafiek.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "grafiek",
  "naam": "Grafiek",
  "categorie": "Visualisatie en indeling",
  "wat": "Staaf-, lijn-, taart- of metergrafiek met tekstalternatief.",
  "props": "soort, gegevens, titel, eenheid, kleuren, beweging, hoogte, meterMaximum, onKies, band (gevuld vlak tussen twee reeksen, LIQ90-BAND)",
  "standaard": "Groeiende staven",
  "accent": null,
  "heeftGedrag": false
};
  var HTML = "<div class=\"grafiek\">\n        <div class=\"grafiek__vlak\" role=\"img\" aria-label=\"Omzet per maand: oktober 34, november 58, december 42, januari 71, februari 48, maart 84 duizend euro\">\n          <div class=\"grafiek__staaf grafiek__staaf--zacht\" style=\"--waarde:40.476190476190474\"></div><div class=\"grafiek__staaf grafiek__staaf--zacht\" style=\"--waarde:69.04761904761905\"></div><div class=\"grafiek__staaf grafiek__staaf--zacht\" style=\"--waarde:50\"></div><div class=\"grafiek__staaf grafiek__staaf--zacht\" style=\"--waarde:84.52380952380952\"></div><div class=\"grafiek__staaf grafiek__staaf--zacht\" style=\"--waarde:57.14285714285714\"></div><div class=\"grafiek__staaf\" style=\"--waarde:100\"></div>\n        </div>\n        <div class=\"grafiek__labels\"><span>okt</span><span>nov</span><span>dec</span><span>jan</span><span>feb</span><span>mrt</span></div>\n        <div class=\"veld__hulp\">Omzet in duizenden euro's · maart is de lopende maand.</div>\n      </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaGrafiek"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/handelingregel.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "handelingregel",
  "naam": "Handelingregel",
  "categorie": "Register van handelingen: revisie, ongedaan maken en terugdraaien",
  "wat": "Eén handeling: bron, wat, wanneer, status, terugdraaiklasse, hangt af van, Ongedaan maken/Compenseren/Opnieuw doen; op een grens geen knop maar de route; revisie-diff via Revisiehistorie (standaard Regel die openklapt, accent Compensatie schuift onder de handeling).",
  "props": "handeling, onOngedaanMaken, onOpnieuwDoen, onRoute, afhankelijkheidNamen, revisies, veldLabels, details, bezig",
  "standaard": "Regel die openklapt",
  "accent": "Compensatie schuift onder de handeling",
  "heeftGedrag": true
};
  var HTML = "<div class=\"demo demo--vol\">\n      <div class=\"handelingregel\">\n        <span class=\"handelingregel__tekst\">Mutatie 2026-0412 verwijderd <span>· 30 dagen ongedaan te maken</span></span>\n        <button class=\"knop knop--tekst\" style=\"font-size:.72rem;min-height:2rem\" data-ongedaan><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 12a9 9 0 1 0 9-9 9 9 0 0 0-6.4 2.6L3 8\"/><path d=\"M3 3v5h5\"/></svg>Ongedaan</button>\n      </div>\n      <div class=\"veld__hulp\" data-uit>Ongedaan maken schrijft een nieuwe versie, geen verwijdering.</div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaHandelingregel"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/herkomstlabel.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "herkomstlabel",
  "naam": "Herkomstlabel",
  "categorie": "Register van handelingen: revisie, ongedaan maken en terugdraaien",
  "wat": "De bron van een handeling met vast pictogram; AI, MCP-server en MCP-client met gestippelde paarse rand; klapt de herkomst uit (standaard Herkomst die uitklapt).",
  "props": "bron, details, uitklapbaar, kort",
  "standaard": "Herkomst die uitklapt",
  "accent": null,
  "heeftGedrag": false
};
  var HTML = "<div class=\"demo demo--vol\">\n      <div class=\"demo__rij\">\n        <span class=\"herkomstlabel\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21a8 8 0 0 1 16 0\"/></svg>handmatig</span>\n        <span class=\"herkomstlabel\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M17 18a4 4 0 0 0 .6-8A6 6 0 0 0 6 9a3.5 3.5 0 0 0 .5 9Z\"/></svg>bankimport</span>\n        <span class=\"herkomstlabel\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18\"/></svg>AI-voorstel</span>\n      </div>\n      <div class=\"veld__hulp\">Herkomst staat bij de waarde, niet in een legenda.</div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaHerkomstlabel"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/herstelsleutel.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "herstelsleutel",
  "naam": "HerstelsleutelBlok",
  "categorie": "Meerstapsformulieren",
  "wat": "De herstelsleutel van een werkomgeving op het herstelblad: acht genummerde groepen van vier tekens en een gemarkeerde controlegroep, drie per regel (VINGERAFDRUK-1j). Toont alleen; met herstelsleutelGroepen. Gebruikt in het venster Herstelblad bewaren van Apparaten en versleuteling.",
  "props": "waarde, label, groepWoord, controleWoord, className",
  "standaard": "Rustig met focusrand",
  "accent": "Groep onder de aanwijzer",
  "heeftGedrag": false
};
  var HTML = "<div class=\"demo demo--vol\">\n      <div class=\"herstelsleutel\">\n        <span>7F2A</span><span>K9QX</span><span>3M4B</span><span>R8TD</span>\n      </div>\n      <div class=\"demo__rij\">\n        <button class=\"knop knop--secundair\" style=\"font-size:.72rem;min-height:2.2rem\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"9\" y=\"9\" width=\"12\" height=\"12\" rx=\"2\"/><path d=\"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1\"/></svg>Kopiëren</button>\n        <span class=\"veld__hulp\">Bewaar deze sleutel buiten deze telefoon.</span>\n      </div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaHerstelsleutel"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/hulp.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "hulp",
  "naam": "HulpPaneel",
  "categorie": "Vensters en context",
  "wat": "Niet-modaal zijpaneel met korte uitleg en uitklapbare lange uitleg; onderaan versie en status van de tekst, hoogstens drie gerelateerde pagina's en Was deze uitleg nuttig? (HULP-8).",
  "props": "open, onOpenChange, titel, kort, uitgebreid, terugNaar, meta, gerelateerd, terugkoppeling",
  "standaard": "Paneel dat inschuift",
  "accent": null,
  "heeftGedrag": false
};
  var HTML = "<div class=\"hulp\" role=\"note\">\n      <strong style=\"display:flex;align-items:center;gap:.35rem\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 11v5M12 8h.01\"/></svg>Zo werkt de btw-berekening</strong>\n      <span>Het tarief komt uit de artikelregel. Ontbreekt het, dan gebruikt DecaUI het tarief van de relatie en meldt dat.</span>\n      <a href=\"#\" style=\"color:inherit;text-decoration:underline;font-weight:600\">Meer uitleg</a>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaHulp"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/hulpknop.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "hulpknop",
  "naam": "HulpKnop",
  "categorie": "Vensters en context",
  "wat": "Het standaard help-icoon met label; opent het hulppaneel en geeft de focus terug. Zonder hulpId kiest de app de uitleg van de huidige route uit de gebruikershandleiding.",
  "props": "titel, kort, uitgebreid, label, ariaLabel, compact, icoon",
  "standaard": "Vraagteken wordt sluitkruis",
  "accent": null,
  "heeftGedrag": true
};
  var HTML = "<div class=\"demo\">\n      <div class=\"demo__rij\">\n        <span style=\"font-size:.8125rem\">Periode vergrendelen</span>\n        <button class=\"hulpknop\" data-hulp aria-expanded=\"false\" aria-label=\"Uitleg over vergrendelen\">?</button>\n      </div>\n      <div class=\"hulp\" data-paneel hidden>\n        <span>Een vergrendelde periode kan alleen door een beheerder worden heropend. Boek eerst alle openstaande posten.</span>\n      </div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaHulpknop"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/ibanveld.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "ibanveld",
  "naam": "IbanVeld / IbanWeergave",
  "categorie": "Formulieren en invoer",
  "wat": "IBAN-invoer die spaties en kleine letters toestaat en bij het verlaten in groepen van vier zet; het veld toont zelf geen fout, de aanroeper geeft ibanFout(waarde) als fout (Nederlandse tekst per reden uit IBAN_FOUTTEKSTEN, of eigen teksten). Alleen een voorcontrole: de kern controleert opnieuw. IbanWeergave toont een IBAN in groepen die niet afbreken (COMPONENT-STANDAARD-1, 30-11-2026). Tests: packages/ui/src/componenten/IbanVeld.test.tsx.",
  "props": "waarde, onWaarde, alle Invoerveld-props; ibanFout(invoer, teksten?); IbanWeergave iban",
  "standaard": "Plakken en opschonen",
  "accent": "Vergelijken met de administratie",
  "heeftGedrag": false
};
  var HTML = "<div class=\"demo demo--vol\">\n      <div class=\"veld\" style=\"max-width:22rem\">\n        <label class=\"veld__label\" for=\"ib-in\">IBAN</label>\n        <input class=\"invoer\" id=\"ib-in\" style=\"font-family:var(--d-mono);letter-spacing:.06em\" value=\"NL18 RABO 0123 4567 89\">\n      </div>\n      <div class=\"iban\">\n        <span class=\"iban__waarde\">NL18 RABO 0123 4567 89</span>\n        <span class=\"iban__controle\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"m8.5 12.5 2.5 2.5 4.5-5\"/></svg>Elfproef klopt</span>\n      </div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaIbanveld"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/invoerraster.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "invoerraster",
  "naam": "Invoerraster",
  "categorie": "Formulieren en invoer",
  "wat": "Bewerkbare regels in de bestaande Tabel: kolomdefinities kiezen tekst, aantal, bedrag, keuze of alleen tonen. Met toevoegen, verwijderen, fout per cel, lege toestand, laden, fout, alleen-lezen en de kaartvariant op 320 px. Rekent niets zelf; de totaalregel komt uit de rekenkern.",
  "props": "caption, kolommen, regels, onWijzig, onToevoegen, onVerwijderen, fouten, totaal, alleenLezen, uitgeschakeld, laden, fout",
  "standaard": "Focusrij en kolomlicht",
  "accent": null,
  "heeftGedrag": false
};
  var HTML = "<div class=\"invoerraster\" style=\"width:100%\">\n      <div class=\"veld\"><label class=\"veld__label\" for=\"ir-1\">Ordernummer</label><input class=\"invoer\" id=\"ir-1\" value=\"PO-2026-0081\"></div>\n      <div class=\"veld\"><label class=\"veld__label\" for=\"ir-2\">Orderdatum</label><input class=\"invoer\" id=\"ir-2\" value=\"14-03-2026\"></div>\n      <div class=\"veld\"><label class=\"veld__label\" for=\"ir-3\">Leverancier</label><input class=\"invoer\" id=\"ir-3\" value=\"Studio Noord\"></div>\n      <div class=\"veld\"><label class=\"veld__label\" for=\"ir-4\">Kostenplaats</label><input class=\"invoer\" id=\"ir-4\" value=\"Marketing\"></div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaInvoerraster"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/invoerveld.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "invoerveld",
  "naam": "Invoerveld",
  "categorie": "Formulieren en invoer",
  "wat": "Tekstveld met label, hulptekst, fout en invoergroep voor voor-/achtervoegsel.",
  "props": "label, hulptekst, fout, voorvoegsel, nasuffix",
  "standaard": "Groeiende onderlijn",
  "accent": "Verloopring bij focus",
  "heeftGedrag": false
};
  var HTML = "<div class=\"demo demo--vol\" style=\"max-width:20rem\">\n      <div class=\"veld\">\n        <label class=\"veld__label\" for=\"iv-rel\">Relatienummer</label>\n        <input class=\"invoer\" id=\"iv-rel\" value=\"REL-2026-0184\">\n        <div class=\"veld__hulp\">U vindt dit nummer op de factuur.</div>\n      </div>\n      <div class=\"veld\">\n        <label class=\"veld__label\" for=\"iv-zoek\">Zoeken</label>\n        <div class=\"veld__omhulsel\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"m20 20-3.5-3.5\"/></svg><input class=\"invoer invoer--met-icoon\" id=\"iv-zoek\" placeholder=\"Naam of nummer\"></div>\n      </div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaInvoerveld"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/kaart.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "kaart",
  "naam": "Kaart",
  "categorie": "Basisbediening",
  "wat": "Container met kop, icoon, acties en instelbare padding; diepte via tint en rand.",
  "props": "titel, niveau, icoon, acties, as, padding",
  "standaard": "Hoogteniveaus",
  "accent": null,
  "heeftGedrag": false
};
  var HTML = "<div class=\"kaart\" data-klikbaar=\"ja\" style=\"width:100%\">\n      <div class=\"kaart__kop\">\n        <div>\n          <div class=\"kaart__meta\">Grootboek · 4400</div>\n          <div class=\"kaart__titel\">Crediteuren</div>\n        </div>\n        <div class=\"kaart__icoon\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z\"/><path d=\"M14 3v5h5M9 13h6M9 17h4\"/></svg></div>\n      </div>\n      <p style=\"font-size:.78rem;color:var(--on-surface-variant)\">14 openstaande posten, samen € 8.240,50.</p>\n      <div class=\"kaart__voet\"><span>Laatst geboekt 12-03</span><span class=\"bedrag\">€ 8.240,50</span></div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaKaart"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/kalender.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "kalender",
  "naam": "Kalender",
  "categorie": "Formulieren en invoer",
  "wat": "Maandraster met roosternavigatie (pijltjes, Home/End, Page Up/Down, Shift voor een jaar), één tabstop, aria-selected, aria-current=\"date\", grenzen met aria-disabled, termijnen in de toegankelijke naam. Variant Gekozen dag groeit in.",
  "props": "waarde, onKies, min, max, termijnen, weeknummers, vandaag, autoFocus",
  "standaard": "Gekozen dag groeit in",
  "accent": "Maand schuift in de bladerrichting",
  "heeftGedrag": true
};
  var HTML = "<div class=\"kalender\" data-kalender></div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaKalender"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/kbd.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "kbd",
  "naam": "Kbd",
  "categorie": "Basisbediening",
  "wat": "Toets of sneltoets als semantisch <kbd> (KBD-1, 30-11-2026); voor het commandopalet, het overzicht van sneltoetsen, de bovenbalk en het menu Bestand. Tests: packages/ui/src/componenten/Kbd.test.tsx.",
  "props": "grootte (sm, md), variant (toets, tekst), aria-hidden, className",
  "standaard": "Rustige toets",
  "accent": null,
  "heeftGedrag": false
};
  var HTML = "<div class=\"demo\">\n      <div class=\"demo__rij\"><span class=\"kbd\">⌘</span><span class=\"kbd\">K</span><span class=\"aantal\" style=\"color:var(--on-surface-variant);font-size:.75rem\">Commandopalet</span></div>\n      <div class=\"demo__rij\"><span class=\"kbd kbd--groot\">⌘</span><span class=\"kbd kbd--groot\">↵</span><span class=\"aantal\" style=\"color:var(--on-surface-variant);font-size:.75rem\">Boeken en sluiten</span></div>\n      <div class=\"demo__rij\"><span class=\"kbd\">Esc</span><span class=\"aantal\" style=\"color:var(--on-surface-variant);font-size:.75rem\">Sluiten</span></div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaKbd"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/kerncijfer.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "kerncijfer",
  "naam": "Kerncijfer / Kerncijfers",
  "categorie": "Meerstapsformulieren",
  "wat": "Eén getal dat telt, met label, verandering en een korte lijn; een rij van vier voor het dashboard en de bovenkant van lijsten. Rekent niets uit: het getal komt van de rekenkern.",
  "props": "label, icoon, waarde, context, trend (tekst, richting, beoordeling), reeks, href, formaat (tegel/hero), onder, niveau",
  "standaard": "Tegels die optillen",
  "accent": "Uitgelichte tegel",
  "heeftGedrag": false
};
  var HTML = "<div class=\"demo demo--vol\">\n      <div class=\"kerncijfer\">\n        <span class=\"kerncijfer__label\">Omzet dit kwartaal</span>\n        <span class=\"kerncijfer__waarde\">€ 52.480,50</span>\n        <span class=\"kerncijfer__rij\"><span class=\"percentage percentage--op\">+12,4%</span> t.o.v. vorig kwartaal</span>\n      </div>\n      <div class=\"kerncijfers\" style=\"margin-top:.4rem\">\n        <div class=\"kerncijfer\"><span class=\"kerncijfer__label\">Openstaand</span><span class=\"kerncijfer__waarde\" style=\"font-size:1.2rem\">€ 8.240,00</span></div>\n        <div class=\"kerncijfer\"><span class=\"kerncijfer__label\">Mutaties</span><span class=\"kerncijfer__waarde\" style=\"font-size:1.2rem\">128</span></div>\n      </div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaKerncijfer"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/keuzekaarten.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "keuzekaarten",
  "naam": "Keuzekaarten",
  "categorie": "Formulieren en invoer",
  "wat": "Radiogroep als kaarten, met fieldset/legend en native radio's.",
  "props": "legenda, naam, keuzes, waarde, onChange, kolommen",
  "standaard": "Vinkje dat zich tekent",
  "accent": "Gekozen kaart naar voren",
  "heeftGedrag": false
};
  var HTML = "<fieldset class=\"keuzekaarten\" style=\"width:100%\">\n      <legend class=\"veld__label\" style=\"margin-bottom:.4rem\">Soort relatie</legend>\n      <label class=\"keuzekaart\">\n        <input type=\"radio\" name=\"kk-soort\" value=\"zakelijk\" checked>\n        <span class=\"keuzerondje\"></span>\n        <span class=\"keuzekaart__tekst\"><b>Zakelijk</b><span>Met btw-nummer en KvK</span></span>\n      </label>\n      <label class=\"keuzekaart\">\n        <input type=\"radio\" name=\"kk-soort\" value=\"particulier\">\n        <span class=\"keuzerondje\"></span>\n        <span class=\"keuzekaart__tekst\"><b>Particulier</b><span>Zonder btw, wel factuur</span></span>\n      </label>\n    </fieldset>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaKeuzekaarten"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/keuzelijst.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "keuzelijst",
  "naam": "Keuzelijst",
  "categorie": "Formulieren en invoer",
  "wat": "Native select met label, hulp, fout en optgroups.",
  "props": "opties (waarde, label, uitgeschakeld, groep), native selectattributen",
  "standaard": "Draaiende pijl",
  "accent": null,
  "heeftGedrag": false
};
  var HTML = "<div class=\"veld\" style=\"width:100%;max-width:20rem\">\n      <label class=\"veld__label\" for=\"kl-gb\">Grootboekrekening</label>\n      <select class=\"select\" id=\"kl-gb\">\n        <option>4400 · Crediteuren</option>\n        <option>4700 · Inkopen kantoor</option>\n        <option>8100 · Rente en bankkosten</option>\n      </select>\n      <div class=\"veld__hulp\">De laatste keuze staat bovenaan.</div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaKeuzelijst"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/kleurkiezer.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "kleurkiezer",
  "naam": "KleurKiezer",
  "categorie": "Visualisatie en indeling",
  "wat": "Kleur per reeks of segment, met contrastmeting en eerlijke waarschuwing.",
  "props": "items, kleuren, onWijzig",
  "standaard": "Contrast dat meerekent",
  "accent": null,
  "heeftGedrag": true
};
  var HTML = "<div class=\"kleurkiezer\" style=\"width:100%\">\n      <div class=\"kleurkiezer__rij\"><input type=\"color\" value=\"#2b3bc4\" data-kleur=\"1\" aria-label=\"Kleur reeks 1\"><span>Reeks 1</span><span class=\"kleurkiezer__contrast\" data-contrast=\"1\"></span></div>\n      <div class=\"kleurkiezer__rij\"><input type=\"color\" value=\"#0f766e\" data-kleur=\"2\" aria-label=\"Kleur reeks 2\"><span>Reeks 2</span><span class=\"kleurkiezer__contrast\" data-contrast=\"2\"></span></div>\n      <div class=\"kleurkiezer__rij\"><input type=\"color\" value=\"#d97706\" data-kleur=\"3\" aria-label=\"Kleur reeks 3\"><span>Reeks 3</span><span class=\"kleurkiezer__contrast\" data-contrast=\"3\"></span></div>\n      <div class=\"grafiek__legenda\" style=\"margin-top:.2rem\"><div><i style=\"background:#2b3bc4\"></i>Omzet</div><div><i style=\"background:#0f766e\"></i>Kosten</div><div><i style=\"background:#d97706\"></i>Marge</div></div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaKleurkiezer"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/kleurveld.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "kleurveld",
  "naam": "Kleurveld",
  "categorie": "Formulieren en invoer",
  "wat": "Kleurcode als tekst met de systeemkleurkiezer ervoor; alleen een geldige #rrggbb gaat naar de aanroeper (ronde 4, §12e).",
  "props": "label, waarde, onWijzig, hulptekst, fout, uitleg, disabled, required",
  "standaard": "Rustig kiezer en code",
  "accent": "Met vaste keuzes",
  "heeftGedrag": true
};
  var HTML = "<div class=\"demo demo--vol\">\n      <div class=\"kleurveld\">\n        <label class=\"kleurveld__vak\" style=\"background:#2b3bc4\">\n          <input type=\"color\" value=\"#2b3bc4\" aria-label=\"Kies een kleur\">\n        </label>\n        <span class=\"kleurveld__waarde\" data-waarde>#2B3BC4</span>\n      </div>\n      <div class=\"kleurstaal\" data-stalen>\n        <button type=\"button\" style=\"background:#2b3bc4\" aria-label=\"Kleur #2b3bc4\" aria-pressed=\"true\"></button><button type=\"button\" style=\"background:#0f766e\" aria-label=\"Kleur #0f766e\" aria-pressed=\"false\"></button><button type=\"button\" style=\"background:#b45309\" aria-label=\"Kleur #b45309\" aria-pressed=\"false\"></button><button type=\"button\" style=\"background:#b91c1c\" aria-label=\"Kleur #b91c1c\" aria-pressed=\"false\"></button><button type=\"button\" style=\"background:#6b4fc4\" aria-label=\"Kleur #6b4fc4\" aria-pressed=\"false\"></button><button type=\"button\" style=\"background:#3d4056\" aria-label=\"Kleur #3d4056\" aria-pressed=\"false\"></button>\n      </div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaKleurveld"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/knop.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "knop",
  "naam": "Knop",
  "categorie": "Basisbediening",
  "wat": "Commandoknop met vier varianten, optioneel icoon en 44 px-minimum. De hoekafronding volgt het token --knop-radius (standaard 0.5rem; pil in het thema Loop, LOOP-PIL-1).",
  "props": "variant, icoon, breed, native knopattributen; als link: KnopLink (href, extern, §12e)",
  "standaard": "Fysieke druk",
  "accent": "Zwevende primaire actie",
  "heeftGedrag": true
};
  var HTML = "\n      <div class=\"demo demo--vol\">\n        <div class=\"demo__rij\">\n          <button class=\"knop knop--primair\" data-boek>Boeken</button>\n          <button class=\"knop knop--secundair\">Annuleren</button>\n          <button class=\"knop knop--tekst\">Meer <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m6 9 6 6 6-6\"/></svg></button>\n        </div>\n        <div class=\"demo__rij\">\n          <button class=\"knop knop--gevaar\">Verwijderen</button>\n          <button class=\"knop knop--secundair\" disabled>Uit</button>\n          <button class=\"knop knop--secundair\" aria-label=\"Download\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M12 15V3M7 10l5 5 5-5\"/></svg></button>\n        </div>\n      </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaKnop"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/knoppengroep.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "knoppengroep",
  "naam": "Knoppengroep / Knoppenrij",
  "categorie": "Formulier- en weergavebouwstenen",
  "wat": "Segmentknop: één keuze (role=\"radiogroup\", één tabstop, pijltoetsen, Home/End) of meerdere (aria-pressed); Knoppenrij is een benoemde groep losse knoppen.",
  "props": "label, opties, waarde, onWijzig, meervoudig, grootte, volleBreedte; uitlijning",
  "standaard": "Glijdende pil",
  "accent": null,
  "heeftGedrag": true
};
  var HTML = "<div class=\"demo demo--vol\">\n      <div class=\"knoppengroep\" role=\"group\" aria-label=\"Weergave\">\n        <button aria-pressed=\"true\">Lijst</button>\n        <button aria-pressed=\"false\">Kaarten</button>\n        <button aria-pressed=\"false\">Raster</button>\n      </div>\n      <div class=\"veld__hulp\" data-uit>Weergave: lijst</div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaKnoppengroep"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/laadindicator.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "laadindicator",
  "naam": "Laadindicator",
  "categorie": "Formulier- en weergavebouwstenen",
  "wat": "Ring met role=\"status\" en label; verschijnt na 400 ms; stil bij prefers-reduced-motion en html.animaties-uit.",
  "props": "label, grootte, inline, toon, zichtbaarLabel, vertraging, blok",
  "standaard": "Zachte staart",
  "accent": null,
  "heeftGedrag": false
};
  var HTML = "<div class=\"demo demo--vol\">\n      <div class=\"laadindicator\"><span class=\"laadindicator__ring\"></span>Mutaties ophalen…</div>\n      <div class=\"laadindicator\" style=\"font-size:.75rem\"><span class=\"laadindicator__ring\" style=\"width:.8rem;height:.8rem\"></span>Bezig met controleren</div>\n      <div class=\"veld__hulp\">De tekst staat naast de ring, nooit alleen de ring.</div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaLaadindicator"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/lijstregel.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "lijstregel",
  "naam": "Lijstregel",
  "categorie": "Formulieren en invoer",
  "wat": "Eén regel in een kaartlijst: label (met optionele subtekst) links, statuslabel of getal rechts, scheidingslijn tussen regels en optioneel een voortgangsbalk. Voor de werkomgevingsdashboards (ONTWERP-CIJFERVELD-B). Rekent niets.",
  "props": "label, subtekst, getal, badge (toon, tekst), voortgang, voortgangLabel, element",
  "standaard": null,
  "accent": null,
  "heeftGedrag": false
};
  var HTML = "<div style=\"width:100%\">\n      \n        <button class=\"lijstregel\">\n          <span class=\"lijstregel__bol\">BD</span>\n          <span class=\"lijstregel__tekst\"><b>Bakkerij De Vries</b><span>14 maart · 4400</span></span>\n          <span class=\"lijstregel__waarde\">− € 84,50</span>\n        </button>\n        <button class=\"lijstregel\">\n          <span class=\"lijstregel__bol\">SN</span>\n          <span class=\"lijstregel__tekst\"><b>Studio Noord</b><span>13 maart · 4700</span></span>\n          <span class=\"lijstregel__waarde\">− € 1.250,00</span>\n        </button>\n        <button class=\"lijstregel\">\n          <span class=\"lijstregel__bol\">GG</span>\n          <span class=\"lijstregel__tekst\"><b>Gemeente Groningen</b><span>12 maart · 8100</span></span>\n          <span class=\"lijstregel__waarde\">− € 312,40</span>\n        </button>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaLijstregel"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/maskerveld.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "maskerveld",
  "naam": "Maskerveld",
  "categorie": "Formulier- en weergavebouwstenen",
  "wat": "Nummerveld met vaste notatie voor btw-id (NL), KvK en BSN; regels en bronnen in nummer-notatie.ts (KEUZE-1-C6 in BESLUITEN-FISCAAL.md); VIES alleen via de aanroeper.",
  "props": "soort, waarde, onWaarde, vies, onControleerVies",
  "standaard": "Spookmasker met resterende tekens",
  "accent": null,
  "heeftGedrag": true
};
  var HTML = "<div class=\"demo demo--vol\">\n      <div class=\"maskerveld\" data-masker>\n        <input class=\"maskerveld__vak\" maxlength=\"1\" inputmode=\"text\" aria-label=\"Teken 1\"><input class=\"maskerveld__vak\" maxlength=\"1\" inputmode=\"text\" aria-label=\"Teken 2\"><input class=\"maskerveld__vak\" maxlength=\"1\" inputmode=\"text\" aria-label=\"Teken 3\"><input class=\"maskerveld__vak\" maxlength=\"1\" inputmode=\"text\" aria-label=\"Teken 4\">\n      </div>\n      <div class=\"veld__hulp\" data-melding>Vier tekens van de controlecode.</div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaMaskerveld"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/meer-uitleg.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "meer-uitleg",
  "naam": "MeerUitleg",
  "categorie": "Basisbediening",
  "wat": "Eén korte zin met de link ‘meer…’ (Knop variant=\"link\") die de rest ter plaatse uitklapt; ‘minder’ klapt in; aria-expanded/aria-controls (CLAUDE.md §4.14; COMPONENT-STANDAARD-1, 30-11-2026). Tests: packages/ui/src/componenten/MeerUitleg.test.tsx.",
  "props": "kort, meer, meerLabel, minderLabel, grootte (klein, inleiding), standaardOpen, id, dichtInDom (§12e)",
  "standaard": "Pijltje dat meedraait",
  "accent": null,
  "heeftGedrag": true
};
  var HTML = "<div class=\"meer-uitleg\" style=\"width:100%\">\n      <button class=\"meer-uitleg__knop\" aria-expanded=\"false\" aria-controls=\"mu-inhoud\">Waarom deze boeking? <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m6 9 6 6 6-6\"/></svg></button>\n      <div id=\"mu-inhoud\" hidden>\n        De tegenrekening volgt uit de regel in de bankmutatie. DecaUI toont nooit een bedrag zonder herkomst.\n      </div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaMeerUitleg"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/melding.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "melding",
  "naam": "Melding",
  "categorie": "Status, meldingen en toestanden",
  "wat": "Banner voor succes, aandacht, kritiek of info, met uitleg en acties.",
  "props": "toon, titel, label, acties, stil",
  "standaard": "Stil bijwerkend",
  "accent": "Succes met vonkjes",
  "heeftGedrag": true
};
  var HTML = "<div class=\"demo demo--vol\">\n      <div class=\"melding melding--succes\" role=\"status\">\n        <span class=\"melding__icoon\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"m8.5 12.5 2.5 2.5 4.5-5\"/></svg></span>\n        <span class=\"melding__tekst\"><b>Boeking opgeslagen</b>De mutatie staat in grootboek 4400.</span>\n        <button class=\"melding__sluit\" aria-label=\"Sluiten\" data-sluit><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M18 6 6 18M6 6l12 12\"/></svg></button>\n      </div>\n      <div class=\"melding melding--aandacht\">\n        <span class=\"melding__icoon\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M10.3 3.9 2 18a2 2 0 0 0 1.7 3h16.6A2 2 0 0 0 22 18L13.7 3.9a2 2 0 0 0-3.4 0Z\"/><path d=\"M12 9v4M12 17h.01\"/></svg></span>\n        <span class=\"melding__tekst\"><b>Losse regel</b>Deze regel hoort nog bij geen enkele factuur.</span>\n      </div>\n      <div class=\"melding melding--kritiek\">\n        <span class=\"melding__icoon\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 8v5M12 16h.01\"/></svg></span>\n        <span class=\"melding__tekst\"><b>Boeken mislukt (E-104)</b>De periode is vergrendeld.</span>\n      </div>\n      <div class=\"melding melding--info\">\n        <span class=\"melding__icoon\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 11v5M12 8h.01\"/></svg></span>\n        <span class=\"melding__tekst\">De btw wordt automatisch berekend.</span>\n      </div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaMelding"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/paginakop.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "paginakop",
  "naam": "Paginakop",
  "categorie": "Basisbediening",
  "wat": "Paginakop met één titel, korte intro, acties en optionele hulp.",
  "props": "titel, intro, introMeer (§12e), acties, hulp",
  "standaard": "Kop die bij scrollen loskomt",
  "accent": null,
  "heeftGedrag": false
};
  var HTML = "<div class=\"paginakop\" style=\"width:100%\">\n      <a class=\"paginakop__terug\" href=\"#\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M19 12H5M11 18l-6-6 6-6\"/></svg>Bankmutaties</a>\n      <div class=\"paginakop__rij\">\n        <div>\n          <div class=\"paginakop__titel\">Mutatie 2026-0412</div>\n          <div class=\"paginakop__onder\">ING · 14 maart 2026</div>\n        </div>\n        <span class=\"statuslabel statuslabel--aandacht\"><span class=\"statuslabel__stip\"></span>Te beoordelen</span>\n      </div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaPaginakop"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/paginering.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "paginering",
  "naam": "Paginering",
  "categorie": "Lijsten, tabellen en paginering",
  "wat": "Eén pagineringsbalk: Vorige, teller, Volgende, optioneel pagina-grootte.",
  "props": "pagina, aantalPaginas, onPagina, tekst, samenvatting, grootte, groottes",
  "standaard": "Verschuivende pil",
  "accent": null,
  "heeftGedrag": true
};
  var HTML = "<div class=\"demo demo--vol\">\n      <div class=\"paginering\" data-pager role=\"navigation\" aria-label=\"Paginering\">\n        <button data-stap=\"-1\" aria-label=\"Vorige pagina\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m15 6-6 6 6 6\"/></svg></button>\n        <button data-pagina=\"1\" aria-current=\"page\">1</button><button data-pagina=\"2\" aria-current=\"false\">2</button><button data-pagina=\"3\" aria-current=\"false\">3</button><button data-pagina=\"4\" aria-current=\"false\">4</button><button data-pagina=\"5\" aria-current=\"false\">5</button>\n        <button data-stap=\"1\" aria-label=\"Volgende pagina\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m9 6 6 6-6 6\"/></svg></button>\n      </div>\n      <div class=\"veld__hulp\" data-paginakop>Pagina 1 van 5 · 24 rijen</div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaPaginering"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/percentage.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "percentage",
  "naam": "Percentage",
  "categorie": "Weergave van getallen",
  "wat": "Percentage met komma, duizendtallen en procentteken; verwijdert eindnullen.",
  "props": "waarde, decimalen",
  "standaard": "Met minibalk",
  "accent": null,
  "heeftGedrag": false
};
  var HTML = "<div class=\"demo demo--vol\">\n      <div class=\"demo__rij\" style=\"gap:1.4rem\">\n        <span class=\"percentage percentage--op\">+4,2%</span>\n        <span class=\"percentage percentage--neer\">−1,8%</span>\n        <span class=\"percentage\">0,0%</span>\n      </div>\n      <div class=\"veld__hulp\">Kleur volgt de richting, niet de waarde: dalen is niet automatisch fout.</div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaPercentage"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/periodekiezer.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "periodekiezer",
  "naam": "Periodekiezer",
  "categorie": "Formulieren en invoer",
  "wat": "Kiest een boekjaar, maand of btw-tijdvak uit de jaren die de aanroeper aanlevert; toont de stand van het jaar (lopend, open, afgesloten) als tekst en pictogram. Rekent geen boekjaren of tijdvakken uit.",
  "props": "soort, waarde, onWijzig, jaren, label, hulptekst, fout, uitgeschakeld, toonStatus, tijdvakSoorten",
  "standaard": "Stapper met glijdend jaartal",
  "accent": null,
  "heeftGedrag": true
};
  var HTML = "<div style=\"display:grid;gap:.5rem;width:100%\">\n      <div class=\"periodekiezer\" role=\"group\" aria-label=\"Periode\">\n        <button type=\"button\" aria-pressed=\"false\">Q1</button>\n        <button type=\"button\" aria-pressed=\"true\">Q2</button>\n        <button type=\"button\" aria-pressed=\"false\">Q3</button>\n        <button type=\"button\" aria-pressed=\"false\">Q4</button>\n      </div>\n      <div class=\"veld__hulp\">1 april – 30 juni 2026 · 128 mutaties</div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaPeriodekiezer"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/qr-code.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "qr-code",
  "naam": "QrCode",
  "categorie": "Meerstapsformulieren",
  "wat": "Een echte QR-code als SVG uit een tekst (qrcode-generator, in de browser gemaakt), altijd zwart op wit met een witte stille zone van vier modules, ook in het donkere thema. Beschrijvende naam voor een schermlezer; past de tekst niet (meer dan 2.331 bytes), dan staat er een melding. Gebouwd voor het sleutelscherm (ONTWERP-REGIE-1, 30-11-2026).",
  "props": "waarde, label, grootte, className; hulpfuncties maakQrModules, qrPad",
  "standaard": "Koppelverloop met stappen",
  "accent": null,
  "heeftGedrag": true
};
  var HTML = "<div class=\"demo__rij\" style=\"gap:.75rem\">\n      <div data-qr></div>\n      <div style=\"display:grid;gap:.15rem\">\n        <span style=\"font-size:.78rem;font-weight:600\">Scan met de app</span>\n        <span class=\"veld__hulp\">De code bevat alleen een sleutel, geen gegevens.</span>\n      </div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaQrCode"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/rapportcontainer.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "rapportcontainer",
  "naam": "RapportContainer",
  "categorie": "Documenten en rapporten",
  "wat": "A4-achtige container voor rapporten en afdrukbare overzichten.",
  "props": "titel, ondertitel, voet, breed",
  "standaard": "Leesliniaal",
  "accent": null,
  "heeftGedrag": false
};
  var HTML = "<div class=\"rapport\" style=\"width:100%\">\n      <div class=\"rapport__kop\"><span>Resultatenrekening</span><span>Q1 2026</span></div>\n      <div class=\"rapport__vlak\">\n        <div class=\"regeltabel\">\n          <div class=\"regeltabel__regel\"><span class=\"regeltabel__label\">Omzet</span><span class=\"bedrag\">€ 52.480,50</span></div>\n          <div class=\"regeltabel__regel\"><span class=\"regeltabel__label\">Inkoop</span><span class=\"bedrag bedrag--negatief\">− € 18.420,00</span></div>\n          <div class=\"regeltabel__regel regeltabel__regel--totaal\"><span class=\"regeltabel__label\">Brutomarge</span><span class=\"bedrag\">€ 34.060,50</span></div>\n        </div>\n        <div class=\"veld__hulp\">Gegenereerd uit 128 boekingen · geen handmatige aanpassing.</div>\n      </div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaRapportcontainer"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/reactiedraad.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "reactiedraad",
  "naam": "Reactiedraad",
  "categorie": "Lijsten, tabellen en paginering",
  "wat": "Gesprek als boom van reacties (feature REACTIEDRAAD-1, docs/BRONNENFORUM-FO.md §5): type en status als pil met pictogram en woord, herkomstlabel, hoogstens drie niveaus inspringing en daarna plat met Antwoord op …, verwijderd door de schrijver, schrijfveld met soort bijdrage. Toestanden leeg (met Nieuw gesprek), laden, fout (Opnieuw proberen), alleen-lezen (slot met Inloggen en Account maken) en schrijven (tekst blijft staan bij een fout, alles uit tijdens het plaatsen). Haalt niets op. Varianten Antwoordveld klapt uit (standaard) en Telefoon: draad als volgend scherm (volgendScherm).",
  "props": "reacties (id, ouderId, auteur, op, tekst, type, status, label, verwijderd), laden, fout, onOpnieuw, alleenLezen, alleenLezenSlot, onPlaatsen, onBeantwoorden, onOplossen, onMelden, onMarkeerAlsAntwoord, onNieuwGesprek, volgendScherm",
  "standaard": "Antwoordveld klapt uit",
  "accent": "Telefoon: draad als volgend scherm",
  "heeftGedrag": true
};
  var HTML = "<div class=\"reactiedraad\" style=\"width:100%\">\n      <div class=\"reactie\">\n        <span class=\"reactie__bol\">AH</span>\n        <div class=\"reactie__vlak\">\n          <div class=\"reactie__kop\"><b>Anna</b><span>14:02</span></div>\n          <span>De factuur van Studio Noord hoort bij project Mercurius.</span>\n        </div>\n      </div>\n      <div class=\"reactie reactie--eigen\">\n        <span class=\"reactie__bol\">JW</span>\n        <div class=\"reactie__vlak\">\n          <div class=\"reactie__kop\"><b>Jan Willem</b><span>14:05</span></div>\n          <span>Aangepast. De kostenplaats staat nu goed.</span>\n        </div>\n      </div>\n      <div class=\"reactie__invoer\">\n        <input class=\"invoer\" data-invoer placeholder=\"Schrijf een reactie…\" aria-label=\"Reactie\">\n        <button class=\"knop knop--primair\" data-stuur aria-label=\"Verstuur\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 12h14M13 6l6 6-6 6\"/></svg></button>\n      </div>\n      <div class=\"veld__hulp\">Enter verstuurt; de tekst blijft in de thread.</div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaReactiedraad"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/regeltabel.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "regeltabel",
  "naam": "Regeltabel / regelLabel",
  "categorie": "Lijsten, tabellen en paginering",
  "wat": "Tabel waaraan de gebruiker regels toevoegt: kolomkoppen één keer bovenaan als zichtbaar label, velden zonder zichtbaar label maar met een unieke verborgen naam (Omschrijving, regel 4), regelnummer één keer in een smalle kolom #, verwijderknop met tooltip, gestippelde toevoegregel, optionele totaalregel en op een telefoon kaarten met de kop Regel 4. Een kolom met uitleg (ZES-B10) krijgt één i-icoon bij de kolomkop (op een telefoon bij de kolomnaam van de eerste regel); de naam van de kolomkop blijft de kop zelf.",
  "props": "caption, kolommen, regels, onToevoegen, onVerwijderen, kanVerwijderen, detail, totalen, minBreedte; regelLabel(kolom, n); kolom: uitleg",
  "standaard": "Nieuwe regel schuift in",
  "accent": null,
  "heeftGedrag": false
};
  var HTML = "<div class=\"regeltabel\" style=\"width:100%;max-width:20rem\">\n      <div class=\"regeltabel__regel\"><span class=\"regeltabel__label\">Netto omzet</span><span class=\"bedrag\">€ 12.480,50</span></div>\n      <div class=\"regeltabel__regel\"><span class=\"regeltabel__label\">Btw 21%</span><span class=\"bedrag\">€ 2.620,90</span></div>\n      <div class=\"regeltabel__regel\"><span class=\"regeltabel__label\">Korting</span><span class=\"bedrag bedrag--negatief\">− € 150,00</span></div>\n      <div class=\"regeltabel__regel regeltabel__regel--totaal\"><span class=\"regeltabel__label\">Te betalen</span><span class=\"bedrag\">€ 14.951,40</span></div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaRegeltabel"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/revisiehistorie.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "revisiehistorie",
  "naam": "Revisiehistorie",
  "categorie": "Revisiehistorie",
  "wat": "Bewaarde versies met wie, wanneer, diff en herstelknop; herstellen schrijft een nieuwe versie.",
  "props": "revisies, veldLabels, magHerstellen, onHerstel, onOpnieuw, fout",
  "standaard": "Tijdlijn met uitklapbare versies",
  "accent": null,
  "heeftGedrag": false
};
  var HTML = "<div class=\"revisiehistorie\" style=\"width:100%\">\n      <div class=\"revisie revisie--nu\">\n        <span class=\"revisie__stip\"></span>\n        <div>\n          <div class=\"revisie__kop\"><b>Vandaag 14:05</b><span>Jan Willem</span><span class=\"herkomstlabel\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21a8 8 0 0 1 16 0\"/></svg>handmatig</span></div>\n          <div class=\"revisie__diff\"><del>Kostenplaats: 4700</del><ins>Kostenplaats: Marketing</ins></div>\n        </div>\n      </div>\n      <div class=\"revisie\">\n        <span class=\"revisie__stip\"></span>\n        <div>\n          <div class=\"revisie__kop\"><b>13 maart 09:12</b><span>Anna</span></div>\n          <div class=\"revisie__diff\"><ins>Factuur gekoppeld aan 2026-0412</ins></div>\n        </div>\n      </div>\n      <div class=\"revisie\">\n        <span class=\"revisie__stip\"></span>\n        <div>\n          <div class=\"revisie__kop\"><b>12 maart 16:40</b><span>Systeem</span></div>\n          <div class=\"revisie__diff\"><del>Bedrag: € 85,00</del><ins>Bedrag: € 84,50</ins></div>\n        </div>\n      </div>\n      <button class=\"knop knop--tekst\" style=\"font-size:.72rem;justify-self:start\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 12a9 9 0 1 0 9-9 9 9 0 0 0-6.4 2.6L3 8\"/><path d=\"M3 3v5h5\"/></svg>Deze versie herstellen</button>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaRevisiehistorie"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/schakelaar.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "schakelaar",
  "naam": "Schakelaar",
  "categorie": "Formulieren en invoer",
  "wat": "<button role=\"switch\"> met aria-checked; de hele rij is de knop (44px), stand ook als tekst Aan/Uit. Variant Standtekst die meeschuift.",
  "props": "label, aan, onWijzig, uitleg, standTekst, disabled, bezig, indeling",
  "standaard": "Standtekst die meeschuift",
  "accent": null,
  "heeftGedrag": true
};
  var HTML = "<div style=\"display:grid;gap:.2rem;width:100%\">\n      <label class=\"schakelaar\">\n        <input type=\"checkbox\" checked>\n        <span class=\"schakelaar__spoor\"><span class=\"schakelaar__knop\"></span></span>\n        <span>Meldingen bij een nieuwe mutatie</span>\n        <span class=\"schakelaar__stand\" data-stand>Aan</span>\n      </label>\n      <label class=\"schakelaar\">\n        <input type=\"checkbox\">\n        <span class=\"schakelaar__spoor\"><span class=\"schakelaar__knop\"></span></span>\n        <span>Automatisch boeken</span>\n        <span class=\"schakelaar__stand\" data-stand>Uit</span>\n      </label>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaSchakelaar"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/sectiekop-met-acties.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "sectiekop-met-acties",
  "naam": "Sectiekop",
  "categorie": "Basisbediening",
  "wat": "Kop van een sectie binnen een pagina: titel in een echt kopniveau links, acties of status rechts; op een smal scherm lopen de acties door en breekt een lange titel af (COMPONENT-STANDAARD-1, 30-11-2026). Tests: packages/ui/src/componenten/MeerUitleg.test.tsx (samen met MeerUitleg).",
  "props": "titel, kopNiveau (2, 3, 4), acties, id",
  "standaard": "Inklapbare sectie",
  "accent": null,
  "heeftGedrag": false
};
  var HTML = "<div class=\"sectiekop\" style=\"width:100%\">\n      <div class=\"sectiekop__titel\">Recente boekingen <span class=\"statuslabel statuslabel--neutraal\">24</span></div>\n      <div class=\"sectiekop__acties\">\n        <button class=\"knop knop--tekst\" style=\"font-size:.78rem\">Alles bekijken <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 12h14M13 6l6 6-6 6\"/></svg></button>\n      </div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaSectiekopMetActies"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/selectievakje.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "selectievakje",
  "naam": "Selectievakje",
  "categorie": "Formulieren en invoer",
  "wat": "Echt <input type=\"checkbox\"> met label als 44px-klikzone, hulptekst, fout en onbepaalde stand; SelectievakjeGroep met Alles selecteren en telling. Variant Tekenend vinkje.",
  "props": "label, beschrijving, fout, onbepaald, labelZichtbaar; groep: legenda, opties, waarden, onWijzig, alles",
  "standaard": "Tekenend vinkje",
  "accent": null,
  "heeftGedrag": true
};
  var HTML = "<div style=\"display:grid;gap:.45rem;width:100%\">\n      <label class=\"selectievakje\"><input type=\"checkbox\" data-alles checked><span class=\"selectievakje__tekst\"><b>Alle mutaties</b><small>3 van 3 geselecteerd</small></span></label>\n      <div style=\"display:grid;gap:.35rem;padding-left:1.6rem\">\n        <label class=\"selectievakje\"><input type=\"checkbox\" data-kind checked>2026-0412 · Bakkerij De Vries</label>\n        <label class=\"selectievakje\"><input type=\"checkbox\" data-kind checked>2026-0413 · Studio Noord</label>\n        <label class=\"selectievakje\"><input type=\"checkbox\" data-kind checked>2026-0414 · Kantoor van Zant</label>\n      </div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaSelectievakje"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/sleepzones.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "sleepzones",
  "naam": "SleepZones",
  "categorie": "Visualisatie en indeling",
  "wat": "Twee sleepgebieden met maxima en een toetsenbordalternatief.",
  "props": "items, geplaatst, max, onWijzig, renderItem",
  "standaard": "Oppakken en verzinken",
  "accent": null,
  "heeftGedrag": true
};
  var HTML = "<div class=\"sleepzones\" style=\"width:100%\">\n      <div class=\"sleepzone\" data-zone=\"bron\">\n        <div class=\"sleepzone__kop\"><span>Niet gekoppeld</span><span data-tel>2</span></div>\n        <div class=\"sleepitem\" draggable=\"true\" data-item=\"a\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"9\" cy=\"7\" r=\"1\"/><circle cx=\"15\" cy=\"7\" r=\"1\"/><circle cx=\"9\" cy=\"12\" r=\"1\"/><circle cx=\"15\" cy=\"12\" r=\"1\"/><circle cx=\"9\" cy=\"17\" r=\"1\"/><circle cx=\"15\" cy=\"17\" r=\"1\"/></svg>Factuur 2026-0412 <button class=\"knop--tekst\" data-naar=\"doel\" aria-label=\"Naar gekoppeld\" style=\"margin-left:auto;min-height:1.6rem;padding:0 .3rem\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m9 6 6 6-6 6\"/></svg></button></div>\n        <div class=\"sleepitem\" draggable=\"true\" data-item=\"b\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"9\" cy=\"7\" r=\"1\"/><circle cx=\"15\" cy=\"7\" r=\"1\"/><circle cx=\"9\" cy=\"12\" r=\"1\"/><circle cx=\"15\" cy=\"12\" r=\"1\"/><circle cx=\"9\" cy=\"17\" r=\"1\"/><circle cx=\"15\" cy=\"17\" r=\"1\"/></svg>Bon 12 maart <button class=\"knop--tekst\" data-naar=\"doel\" aria-label=\"Naar gekoppeld\" style=\"margin-left:auto;min-height:1.6rem;padding:0 .3rem\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m9 6 6 6-6 6\"/></svg></button></div>\n      </div>\n      <div class=\"sleepzone\" data-zone=\"doel\">\n        <div class=\"sleepzone__kop\"><span>Gekoppeld</span><span data-tel>1</span></div>\n        <div class=\"sleepitem\" draggable=\"true\" data-item=\"c\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"9\" cy=\"7\" r=\"1\"/><circle cx=\"15\" cy=\"7\" r=\"1\"/><circle cx=\"9\" cy=\"12\" r=\"1\"/><circle cx=\"15\" cy=\"12\" r=\"1\"/><circle cx=\"9\" cy=\"17\" r=\"1\"/><circle cx=\"15\" cy=\"17\" r=\"1\"/></svg>Bankmutatie 0412 <button class=\"knop--tekst\" data-naar=\"bron\" aria-label=\"Terug naar niet gekoppeld\" style=\"margin-left:auto;min-height:1.6rem;padding:0 .3rem\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m15 6-6 6 6 6\"/></svg></button></div>\n      </div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaSleepzones"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/sorteerbaar.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "sorteerbaar",
  "naam": "Sorteerbaar",
  "categorie": "Lijsten, tabellen en paginering",
  "wat": "Hangt sortering en een optioneel zoekfilter aan één tabel; zonder zoek geen werkbalk.",
  "props": "rijen, kolommen, begin, zoek, zoekLabel, filters, actieveFilters, afdrukken",
  "standaard": "FLIP-sortering",
  "accent": null,
  "heeftGedrag": true
};
  var HTML = "<div class=\"demo demo--vol\" style=\"max-width:16rem\">\n      <div class=\"veld\">\n        <label class=\"veld__label\" for=\"sr-op\">Sorteren op</label>\n        <select class=\"select\" id=\"sr-op\">\n          <option value=\"datum\">Datum, nieuwste eerst</option>\n          <option value=\"bedrag\">Bedrag, hoogste eerst</option>\n          <option value=\"naam\">Naam, A–Z</option>\n        </select>\n      </div>\n      <ol data-lijst style=\"display:grid;gap:.25rem;font-size:.78rem;list-style:none\"></ol>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaSorteerbaar"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/stapper.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "stapper",
  "naam": "Stapper",
  "categorie": "Meerstapsformulieren",
  "wat": "Stapnavigatie met aria-current, vinkjes en drie varianten.",
  "props": "stappen, huidig, label, onKies, vrijKiesbaar, afgerond, variatie",
  "standaard": "Vloeiende verbindingslijn",
  "accent": null,
  "heeftGedrag": false
};
  var HTML = "<div class=\"demo demo--vol\">\n      <ol class=\"stapper\">\n        <li class=\"stapper__stap stapper__stap--klaar\"><span class=\"stapper__bol\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M20 6 9 17l-5-5\"/></svg></span>Relatie</li>\n        <li class=\"stapper__lijn\"></li>\n        <li class=\"stapper__stap stapper__stap--actief\"><span class=\"stapper__bol\">2</span>Bedrag</li>\n        <li class=\"stapper__lijn\"></li>\n        <li class=\"stapper__stap\"><span class=\"stapper__bol\">3</span>Boeken</li>\n      </ol>\n      <div class=\"veld__hulp\">Stap 2 van 3 · u kunt altijd terug.</div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaStapper"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/statusitem.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "statusitem",
  "naam": "Statusitem",
  "categorie": "Statusbalkonderdelen",
  "wat": "Eén item in de statusbalk: pictogram en korte tekst in de kleur van de toon; span, knop (onClick, met aria-haspopup=\"dialog\") of koppeling (href).",
  "props": "icoon, toon (succes, aandacht, kritiek, info, neutraal), titel, live, onClick, uitgeklapt, href, label, stand",
  "standaard": "Toestand vloeit over",
  "accent": null,
  "heeftGedrag": false
};
  var HTML = "<div class=\"statusbalk\" style=\"border-radius:8px;width:100%\">\n      <span class=\"statusitem\"><span class=\"statusitem__stip\"></span>Verbonden</span>\n      <span class=\"statusitem\">laatst bewaard 14:05</span>\n      <span class=\"statusitem statusitem--bezig\"><span class=\"statusitem__stip\"></span>Bezig…</span>\n      <span class=\"statusitem\">v1.0.0</span>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaStatusitem"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/statuslabel.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "statuslabel",
  "naam": "Statuslabel",
  "categorie": "Status, meldingen en toestanden",
  "wat": "Label met pictogram, tekst en kleur; kleur is nooit de enige drager. Met onKlik is het hele label een knop met pijltje (aanraakdoel 44 px) die iets opent, zoals de uitleg van de vertrouwensscore (ontwerp design/ontwerp-vertrouwensscore/, besluit operator 02-12-2026); niet samen met verwijderbaar.",
  "props": "toon, icoon, afbreken, live, onKlik, klikLabel, opent",
  "standaard": "Statuswissel",
  "accent": null,
  "heeftGedrag": false
};
  var HTML = "<div class=\"demo demo--vol\">\n      <div class=\"demo__rij\">\n        <span class=\"statuslabel statuslabel--succes\"><span class=\"statuslabel__stip\"></span>Betaald</span>\n        <span class=\"statuslabel statuslabel--aandacht\"><span class=\"statuslabel__stip\"></span>Te beoordelen</span>\n        <span class=\"statuslabel statuslabel--kritiek\"><span class=\"statuslabel__stip\"></span>Achterstallig</span>\n      </div>\n      <div class=\"demo__rij\">\n        <span class=\"statuslabel statuslabel--info\"><span class=\"statuslabel__stip\"></span>In behandeling<span class=\"statuslabel__teller\">3</span></span>\n        <span class=\"statuslabel statuslabel--neutraal\"><span class=\"statuslabel__stip\"></span>Concept</span>\n      </div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaStatuslabel"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/syncstatus.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "syncstatus",
  "naam": "Syncstatus",
  "categorie": "Statusbalkonderdelen",
  "wat": "De stand van de sync uit SyncStatus (uit, wacht, verstuurd, geweigerd, conflict) als koppeling; alleen als component, niet in de balk van het product (C7).",
  "props": "status, href, conflictHref, laatstVerstuurd, teksten; syncstand()",
  "standaard": "Stand vloeit over",
  "accent": "Aandacht, twee keer",
  "heeftGedrag": true
};
  var HTML = "<div class=\"demo demo--vol\">\n      <div class=\"statusbalk\" style=\"border-radius:8px;width:100%\">\n        <span class=\"syncstatus\" data-sync><span class=\"syncstatus__pijl\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M17 2l4 4-4 4\"/><path d=\"M3 11V9a4 4 0 0 1 4-4h14\"/><path d=\"M7 22l-4-4 4-4\"/><path d=\"M21 13v2a4 4 0 0 1-4 4H3\"/></svg></span><span data-synctekst>Synchroniseren…</span></span>\n      </div>\n      <div class=\"veld__hulp\">De pijl draait alleen zolang het synchroniseren duurt.</div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaSyncstatus"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/tabel.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "tabel",
  "naam": "Tabel / TabelKop / TabelRij / TabelCel / TabelScroller / TabelSkelet",
  "categorie": "Lijsten, tabellen en paginering",
  "wat": "Standaard voor handgebouwde tabellen: caption, semantische koppen, zebra, scrollgebied en skeletregels.",
  "props": "caption, bedrag, sorteer, gemarkeerd, variant, label, regels, kolommen",
  "standaard": "Rij en kolom lichten op",
  "accent": null,
  "heeftGedrag": true
};
  var HTML = "<div class=\"tabelscroller\" style=\"width:100%\">\n      <table class=\"tabel\" data-tabel>\n        <thead><tr>\n          <th><button class=\"tabel__sorteer\" data-sorteer=\"naam\">Relatie <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m6 9 6 6 6-6\"/></svg></button></th>\n          <th><button class=\"tabel__sorteer\" data-sorteer=\"datum\">Datum <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m6 9 6 6 6-6\"/></svg></button></th>\n          <th class=\"num\"><button class=\"tabel__sorteer\" data-sorteer=\"bedrag\">Bedrag <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m6 9 6 6 6-6\"/></svg></button></th>\n        </tr></thead>\n        <tbody>\n          <tr><td>Bakkerij De Vries</td><td>14-03-2026</td><td class=\"num\">€ 84,50</td></tr>\n          <tr><td>Studio Noord</td><td>13-03-2026</td><td class=\"num\">€ 1.250,00</td></tr>\n          <tr><td>Gemeente Groningen</td><td>12-03-2026</td><td class=\"num\">€ 312,40</td></tr>\n          <tr><td>Van Dijk Installaties</td><td>11-03-2026</td><td class=\"num\">€ 2.180,00</td></tr>\n        </tbody>\n      </table>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaTabel"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/tabelhulp.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "tabelhulp",
  "naam": "SorteerKop / TabelWerkbalk / TabelGeenResultaat",
  "categorie": "Lijsten, tabellen en paginering",
  "wat": "Sorteerbare kop met aria-sort, filterpaneel en afdrukken, lege filtertoestand.",
  "props": "richting, onSorteer, filters, actieveFilters, afdrukken, acties",
  "standaard": "Sorteerkop in drie standen",
  "accent": null,
  "heeftGedrag": true
};
  var HTML = "<div class=\"demo demo--vol\">\n      <div class=\"tabelhulp\">\n        <div class=\"tabelhulp__filters\">\n          <button class=\"filterchip\" aria-pressed=\"true\" data-filter>Alles</button>\n          <button class=\"filterchip\" aria-pressed=\"false\" data-filter>Openstaand</button>\n          <button class=\"filterchip\" aria-pressed=\"false\" data-filter>Betaald</button>\n        </div>\n        <span data-telling>24 rijen</span>\n      </div>\n      <div class=\"demo__rij\">\n        <button class=\"knop knop--secundair\" style=\"min-height:2.2rem;font-size:.75rem\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M12 15V3M7 10l5 5 5-5\"/></svg>Exporteren</button>\n        <button class=\"knop knop--tekst\" style=\"font-size:.75rem\">Kolommen</button>\n      </div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaTabelhulp"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/takenlijst.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "takenlijst",
  "naam": "Takenlijst / Taak",
  "categorie": "Lijsten, tabellen en paginering",
  "wat": "To-do of checklist met selectievakje, titel, status, uitleg en actie.",
  "props": "taken, label, leegTekst, voet; per taak afgevinkt, onWissel, status, extra, actie",
  "standaard": "Afvinken met getekend vinkje",
  "accent": null,
  "heeftGedrag": true
};
  var HTML = "<div class=\"demo demo--vol\">\n      <ul class=\"takenlijst\" data-taken>\n        <li class=\"taak\" data-klaar=\"nee\">\n          <span class=\"taak__greep\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"9\" cy=\"7\" r=\"1\"/><circle cx=\"15\" cy=\"7\" r=\"1\"/><circle cx=\"9\" cy=\"12\" r=\"1\"/><circle cx=\"15\" cy=\"12\" r=\"1\"/><circle cx=\"9\" cy=\"17\" r=\"1\"/><circle cx=\"15\" cy=\"17\" r=\"1\"/></svg></span>\n          <span class=\"taak__tekst\">\n            <span class=\"taak__titel\">Btw-aangifte Q1 controleren</span>\n            <span class=\"taak__meta\"><span class=\"taak__prioriteit taak__prioriteit--hoog\">Hoog</span> · vandaag</span>\n          </span>\n          <label class=\"selectievakje\"><input type=\"checkbox\" aria-label=\"Btw-aangifte Q1 controleren\"><span class=\"alleen-lezer\">Klaar</span></label>\n        </li>\n        <li class=\"taak\" data-klaar=\"nee\">\n          <span class=\"taak__greep\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"9\" cy=\"7\" r=\"1\"/><circle cx=\"15\" cy=\"7\" r=\"1\"/><circle cx=\"9\" cy=\"12\" r=\"1\"/><circle cx=\"15\" cy=\"12\" r=\"1\"/><circle cx=\"9\" cy=\"17\" r=\"1\"/><circle cx=\"15\" cy=\"17\" r=\"1\"/></svg></span>\n          <span class=\"taak__tekst\">\n            <span class=\"taak__titel\">Bankmutaties van maart afletteren</span>\n            <span class=\"taak__meta\"><span class=\"taak__prioriteit\">Normaal</span> · deze week</span>\n          </span>\n          <label class=\"selectievakje\"><input type=\"checkbox\" aria-label=\"Bankmutaties afletteren\"></label>\n        </li>\n        <li class=\"taak taak--klaar\" data-klaar=\"ja\">\n          <span class=\"taak__greep\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"9\" cy=\"7\" r=\"1\"/><circle cx=\"15\" cy=\"7\" r=\"1\"/><circle cx=\"9\" cy=\"12\" r=\"1\"/><circle cx=\"15\" cy=\"12\" r=\"1\"/><circle cx=\"9\" cy=\"17\" r=\"1\"/><circle cx=\"15\" cy=\"17\" r=\"1\"/></svg></span>\n          <span class=\"taak__tekst\">\n            <span class=\"taak__titel\">Jaarrekening 2025 vastgesteld</span>\n            <span class=\"taak__meta\"><span class=\"taak__prioriteit\">Normaal</span> · klaar</span>\n          </span>\n          <label class=\"selectievakje\"><input type=\"checkbox\" checked aria-label=\"Jaarrekening 2025\"></label>\n        </li>\n      </ul>\n      <div class=\"veld__hulp\" data-taaktelling>1 van 3 klaar</div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaTakenlijst"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/terugdraaidialoog.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "terugdraaidialoog",
  "naam": "Terugdraaidialoog",
  "categorie": "Register van handelingen: revisie, ongedaan maken en terugdraaien",
  "wat": "Terugdraaien per handeling, sessie, bron of alles sinds datum, alles of niets: toont vooraf wat teruggaat en wat een grens raakt, met route; afhankelijke handelingen van anderen alleen na aanvinken en een verplichte reden (1–500 tekens), onBevestig(ids, { reden, afhankelijk }); ids in uitvoervolgorde (afhankelijke handeling vóór haar basis, verder nieuwste eerst); alleHandelingen verplicht. Termen: Terugdraaien op een handeling, Ongedaan maken alleen in de toast direct na een handeling (minstens 10 s, F6 naar de melding) (standaard Bevestiging noemt elke handeling). terugdraaiPlan rekent de blokkades (grens, onomkeerbaar, afhankelijke handeling buiten het bereik).",
  "props": "bereik, handelingen, alleHandelingen, onBevestig(ids), onRoute, onSluit",
  "standaard": "Bevestiging noemt elke handeling",
  "accent": null,
  "heeftGedrag": true
};
  var HTML = "<div class=\"demo demo--vol\">\n      <button class=\"knop knop--secundair\" data-open><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 12a9 9 0 1 0 9-9 9 9 0 0 0-6.4 2.6L3 8\"/><path d=\"M3 3v5h5\"/></svg>Terugdraaien…</button>\n      <dialog class=\"dialoog\" data-dlg aria-labelledby=\"td-titel\">\n        <div class=\"dialoog__vlak\">\n          <div class=\"dialoog__kop\">\n            <div class=\"dialoog__titel\" id=\"td-titel\">Wijziging terugdraaien?</div>\n            <button class=\"sluitknop\" data-sluit aria-label=\"Sluiten\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M18 6 6 18M6 6l12 12\"/></svg></button>\n          </div>\n          <p class=\"veld__hulp\">U zet de kostenplaats terug van <b>Marketing</b> naar <b>4700</b>. Er blijft een nieuwe versie in de historie staan.</p>\n          <div class=\"dialoog__voet\">\n            <button class=\"knop knop--tekst\" data-sluit>Annuleren</button>\n            <button class=\"knop knop--primair\" data-sluit>Terugdraaien</button>\n          </div>\n        </div>\n      </dialog>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaTerugdraaidialoog"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/tijdlijn.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "tijdlijn",
  "naam": "Tijdlijn",
  "categorie": "Register van handelingen: revisie, ongedaan maken en terugdraaien",
  "wat": "Gebeurtenissen in tijdsvolgorde met uitklapbare details (standaard Uitklapbare details).",
  "props": "gebeurtenissen, label, volgorde",
  "standaard": "Uitklapbare details",
  "accent": null,
  "heeftGedrag": false
};
  var HTML = "<ul class=\"tijdlijn\" style=\"width:100%\">\n      <li><span class=\"tijdlijn__tijd\">14:05</span><span>Kostenplaats gewijzigd</span><span class=\"tijdlijn__dot tijdlijn__dot--nu\"></span></li>\n      <li><span class=\"tijdlijn__tijd\">09:12</span><span>Factuur gekoppeld</span><span class=\"tijdlijn__dot\"></span></li>\n      <li><span class=\"tijdlijn__tijd\">12 mrt</span><span>Bedrag gecorrigeerd</span><span class=\"tijdlijn__dot\"></span></li>\n      <li><span class=\"tijdlijn__tijd\">08 mrt</span><span>Mutatie geïmporteerd</span><span class=\"tijdlijn__dot\"></span></li>\n    </ul>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaTijdlijn"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/tijdveld.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "tijdveld",
  "naam": "Tijdveld",
  "categorie": "Formulier- en weergavebouwstenen",
  "wat": "uu:mm in 24-uursnotatie met masker, normaliseren bij verlaten, min/max en stappen met pijltoetsen; hulpbron tijd-invoer.ts.",
  "props": "waarde, onWijzig, onGelezen, min, max, stap",
  "standaard": "Uitgesproken tijd",
  "accent": null,
  "heeftGedrag": true
};
  var HTML = "<div class=\"veld\" style=\"width:100%;max-width:13rem\">\n      <label class=\"veld__label\" for=\"tv-tijd\">Tijd</label>\n      <input class=\"invoer\" id=\"tv-tijd\" type=\"time\" value=\"14:30\">\n      <div class=\"veld__hulp\" data-gesproken>Half drie 's middags</div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaTijdveld"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/tipprompt.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "tipprompt",
  "naam": "TipPromptKaart",
  "categorie": "AI en begeleiding",
  "wat": "Onopvallende tip-/partnerkaart met actie en uitklapbare uitleg.",
  "props": "id, label, titel, beschrijving, actie*, uitleg, onDismiss",
  "standaard": "Waarom zie ik dit, vloeiend",
  "accent": null,
  "heeftGedrag": true
};
  var HTML = "<div class=\"tipprompt\" style=\"width:100%\" data-tip>\n      <div class=\"tipprompt__kop\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m12 3 2.6 5.6 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L3.4 9.4l6-.8Z\"/></svg>Tip · van uw eigen gegevens</div>\n      <div class=\"tipprompt__tekst\">Vijf mutaties van deze maand lijken op vorige maand. Wilt u dezelfde regels toepassen?</div>\n      <div class=\"demo__rij\">\n        <button class=\"knop knop--primair\" style=\"min-height:2.2rem;font-size:.75rem\" data-toe>Toepassen</button>\n        <button class=\"knop knop--tekst\" style=\"min-height:2.2rem;font-size:.75rem\" data-weg>Niet meer tonen</button>\n      </div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaTipprompt"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/toestanden.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "toestanden",
  "naam": "LegeToestand / Skelet / Laden / LaadSkelet",
  "categorie": "Status, meldingen en toestanden",
  "wat": "De vaste schermtoestanden: leeg met actie, laden met skelet, live-regio en een kant-en-klare laadtoestand.",
  "props": "icoon, titel, actie, niveau; className; label; regels",
  "standaard": "Skelet naar inhoud",
  "accent": "Gelukt",
  "heeftGedrag": false
};
  var HTML = "<div class=\"demo demo--vol\">\n      <div class=\"leegte\">\n        <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z\"/><path d=\"M14 3v5h5M9 13h6M9 17h4\"/></svg>\n        <b>Nog geen mutaties</b>\n        <span>Zodra er iets binnenkomt, ziet u het hier.</span>\n      </div>\n      <div class=\"kaart\" style=\"display:grid;gap:.45rem\">\n        <div class=\"skelet skelet--titel\"></div>\n        <div class=\"skelet skelet--regel\"></div>\n        <div class=\"skelet skelet--regel skelet--stil\" style=\"width:80%\"></div>\n        <div class=\"skelet skelet--vlak skelet--stil\"></div>\n      </div>\n      <div class=\"melding melding--kritiek\">\n        <span class=\"melding__icoon\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M10.3 3.9 2 18a2 2 0 0 0 1.7 3h16.6A2 2 0 0 0 22 18L13.7 3.9a2 2 0 0 0-3.4 0Z\"/><path d=\"M12 9v4M12 17h.01\"/></svg></span>\n        <span class=\"melding__tekst\"><b>Kon niet laden</b>Controleer de verbinding en probeer opnieuw.</span>\n      </div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaToestanden"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/trendlijn.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "trendlijn",
  "naam": "Trendlijn",
  "categorie": "Meerstapsformulieren",
  "wat": "Het verloop van één cijfer als zachte lijn met verloop en eindpunt, zonder assen; een tabel voor schermlezers. Rekent niets uit en toont niets bij minder dan twee geldige punten.",
  "props": "punten (label, waarde, tekst), titel, hoogte",
  "standaard": "Rustig met focusrand",
  "accent": "Lijn die zichzelf tekent",
  "heeftGedrag": false
};
  var HTML = "<div style=\"width:100%;display:grid;gap:.3rem\">\n        <svg class=\"trendlijn\" viewBox=\"0 0 240 60\" preserveAspectRatio=\"none\" role=\"img\" aria-label=\"Omzet stijgt van 22 naar 64 duizend euro\">\n          <path class=\"vlak\" d=\"M0.0,56.0 L26.7,46.1 L53.3,51.0 L80.0,36.2 L106.7,41.1 L133.3,26.3 L160.0,18.9 L186.7,23.8 L213.3,11.4 L240.0,4.0 L240,60 L0,60 Z\"></path>\n          <path class=\"lijn\" d=\"M0.0,56.0 L26.7,46.1 L53.3,51.0 L80.0,36.2 L106.7,41.1 L133.3,26.3 L160.0,18.9 L186.7,23.8 L213.3,11.4 L240.0,4.0\"></path>\n          <circle cx=\"240\" cy=\"4\" r=\"3\"></circle>\n        </svg>\n        <div class=\"demo__rij\" style=\"justify-content:space-between\"><span class=\"veld__hulp\">jan</span><span class=\"veld__hulp\">mrt</span><span class=\"veld__hulp\">mei</span><span class=\"veld__hulp\">jul</span></div>\n      </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaTrendlijn"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/uitklapper.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "uitklapper",
  "naam": "Uitklapper",
  "categorie": "Basisbediening",
  "wat": "Uitklapkop met het paneel eronder, gecontroleerd (open, onOpenChange) of ongecontroleerd (standaardOpen), optioneel als Kaart; een dicht paneel staat niet in de pagina (COMPONENT-STANDAARD-1, 30-11-2026). Tests: packages/ui/src/componenten/Uitklapper.test.tsx.",
  "props": "titel, meta, open, onOpenChange, standaardOpen, kopNiveau, alsKaart, paneelId, dichtInDom (§12e)",
  "standaard": "Zachte hoogte",
  "accent": null,
  "heeftGedrag": true
};
  var HTML = "<div style=\"display:grid;gap:.4rem;width:100%\">\n      <div class=\"uitklapper\">\n        <button class=\"uitklapper__kop\" aria-expanded=\"true\">Kenmerken <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m6 9 6 6 6-6\"/></svg></button>\n        <div class=\"uitklapper__vlak\"><div><div class=\"uitklapper__inhoud\">Project, kostendrager en btw-code zijn gezet.</div></div></div>\n      </div>\n      <div class=\"uitklapper\">\n        <button class=\"uitklapper__kop\" aria-expanded=\"false\">Bijlagen (1) <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m6 9 6 6 6-6\"/></svg></button>\n        <div class=\"uitklapper__vlak\"><div><div class=\"uitklapper__inhoud\">factuur-2026-0412.pdf · 84 kB</div></div></div>\n      </div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaUitklapper"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/veldfout.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "veldfout",
  "naam": "VeldFout",
  "categorie": "Formulieren en invoer",
  "wat": "Gedeelde foutweergave: badge Ongeldige invoer, inline melding (role=\"alert\") met foutpictogram en uitleg-popover met hover, focus, klik en Escape.",
  "props": "id, fout; hulponderdedel VeldFoutBadge",
  "standaard": "Rustig controleren",
  "accent": null,
  "heeftGedrag": false
};
  var HTML = "<div class=\"veld veld--fout\" style=\"width:100%;max-width:20rem\">\n      <label class=\"veld__label\" for=\"vf-mail\">E-mailadres</label>\n      <input class=\"invoer\" id=\"vf-mail\" value=\"jan@\" aria-invalid=\"true\" aria-describedby=\"vf-fout\">\n      <div class=\"veldfout\" id=\"vf-fout\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 8v5M12 16h.01\"/></svg>Er ontbreekt een domein, bijvoorbeeld @voorbeeld.nl.</div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaVeldfout"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/veldgroep.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "veldgroep",
  "naam": "Veldgroep",
  "categorie": "Formulier- en weergavebouwstenen",
  "wat": "fieldset met legend, hulptekst en groepsfout (VeldFout), beide via aria-describedby; kolommen per containerbreedte.",
  "props": "legenda, verborgenLegenda, beschrijving, fout, kolommen, uitgeschakeld, variant",
  "standaard": "Inklapbare groep",
  "accent": null,
  "heeftGedrag": false
};
  var HTML = "<fieldset class=\"veldgroep veldgroep--2\" style=\"width:100%;border:0;padding:0;margin:0\">\n      <legend class=\"veld__label\" style=\"margin-bottom:.4rem;font-size:.8125rem;font-weight:600\">Periode</legend>\n      <div class=\"veld\"><label class=\"veld__label\" for=\"vg-1\">Van</label><input class=\"invoer\" id=\"vg-1\" value=\"01-01-2026\"></div>\n      <div class=\"veld\"><label class=\"veld__label\" for=\"vg-2\">Tot en met</label><input class=\"invoer\" id=\"vg-2\" value=\"31-03-2026\"></div>\n    </fieldset>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaVeldgroep"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/velduitleg.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "velduitleg",
  "naam": "VeldUitleg",
  "categorie": "Vensters en context",
  "wat": "Het i-icoon naast een veldlabel (HULP-3): korte uitleg in een niet-modale popover, Meer uitleg opent het hulppaneel bij de alinea van het veld. Elk standaardveld krijgt het met de prop uitleg; de app bouwt die prop met veldUitleg(route, element) uit apps/web/src/hulp/veldhulp.ts. Ontwerp ZES-B9 (operator-opdracht, zonder Stitch): design/verkenning-premium/hulp-herkomst.html — pictogram 16 px in een rond vlak van 28 px (aanraakdoel 44 px), indigo bij aanwijzen en open, popover dekkend met dunne rand en zachte schaduw. In een Keuzerondjegroep staat het icoon buiten de legend, zodat de groepsnaam alleen het label is.",
  "props": "label, uitleg (kort, onMeer, anker, titel, meerLabel)",
  "standaard": "Rustig met focusrand",
  "accent": "Zachte opkomst",
  "heeftGedrag": true
};
  var HTML = "<div class=\"velduitleg\" style=\"width:100%;max-width:22rem\">\n      <span class=\"velduitleg__term\">Kostendrager\n        <button class=\"hulpknop\" aria-label=\"Uitleg over kostendrager\" data-tip>?</button>\n      </span>\n      <span data-uitleg hidden>De kostenplaats binnen een project. Laat leeg als de boeking niet aan een project hangt.</span>\n      <input class=\"invoer\" value=\"Marketing\" aria-label=\"Kostendrager\">\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaVelduitleg"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/verbindingsstatus.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "verbindingsstatus",
  "naam": "Verbindingsstatus",
  "categorie": "Statusbalkonderdelen",
  "wat": "Online of offline (netwerkmelding van de browser) en de vier standen van de Hub-verbinding.",
  "props": "stand, tekst, live",
  "standaard": "Toestand vloeit over",
  "accent": null,
  "heeftGedrag": true
};
  var HTML = "<div class=\"demo demo--vol\">\n      <div class=\"statusbalk\" style=\"border-radius:8px;width:100%\">\n        <span class=\"statusitem\" data-verbinding><span class=\"statusitem__stip\"></span><span data-tekst>Online</span></span>\n        <button class=\"knop knop--tekst\" style=\"font-size:.68rem;min-height:1.8rem\" data-wissel>Simuleer offline</button>\n      </div>\n      <div class=\"veld__hulp\">Offline verandert de status, niet de inhoud: u kunt blijven werken.</div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaVerbindingsstatus"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/vergelijkcode.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "vergelijkcode",
  "naam": "Vergelijkcode",
  "categorie": "Meerstapsformulieren",
  "wat": "Een code die twee schermen met elkaar vergelijken, in groepen in een raster: breed drie rijen van vier, smal zes rijen van twee, gewone lettertype met tabelcijfers. Voor een schermlezer één tekst met spaties tussen de groepen; het raster zelf is verborgen. Toont alleen.",
  "props": "code, groepGrootte (5), label, className; hulpfunctie vergelijkcodeGroepen",
  "standaard": "Rustig raster",
  "accent": "Groep onder de aanwijzer",
  "heeftGedrag": false
};
  var HTML = "<div class=\"demo demo--vol\">\n      <div class=\"vergelijkcode\">\n        <span class=\"vergelijkcode__groep\">8F2A</span>\n        <span class=\"vergelijkcode__groep\">K7QX</span>\n        <span class=\"vergelijkcode__groep vergelijkcode__groep--afwijkend\">3M4D</span>\n      </div>\n      <div class=\"veld__hulp\">De derde groep wijkt af. Lees hem hardop voor aan de helpdesk.</div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaVergelijkcode"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/vingerafdruk.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "vingerafdruk",
  "naam": "VingerafdrukBlok",
  "categorie": "Meerstapsformulieren",
  "wat": "De vingerafdruk van een publieke sleutel om op twee schermen te vergelijken: 64 hextekens in 16 groepen van vier, breed twee regels van acht en op een smal scherm vier regels van vier (VINGERAFDRUK-1). Toont alleen; met vingerafdrukGroepen, vingerafdrukRegels, vingerafdrukEenRegel en base64urlNaarHex. Gebruikt in het medewerkerportaal en bij Apparaten en versleuteling.",
  "props": "waarde, label, className",
  "standaard": "Rustig met focusrand",
  "accent": "Groep onder de aanwijzer",
  "heeftGedrag": false
};
  var HTML = "<div class=\"vingerafdruk\">\n      <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 3a8 8 0 0 0-8 8v3\"/><path d=\"M12 7a4 4 0 0 0-4 4v5\"/><path d=\"M12 11a1 1 0 0 0-1 1v6\"/><path d=\"M16 11v3a9 9 0 0 1-1 4\"/><path d=\"M20 11a8 8 0 0 0-3-6\"/></svg>\n      <div>\n        <div class=\"vingerafdruk__code\">8F2A K7QX</div>\n        <div class=\"vingerafdruk__meta\">Vingerafdruk van deze herstelsleutel</div>\n      </div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaVingerafdruk"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/voortgangsbalk.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "voortgangsbalk",
  "naam": "Voortgangsbalk",
  "categorie": "Meerstapsformulieren",
  "wat": "Voortgang met role=progressbar; onbepaald zonder totaal.",
  "props": "label, percentage, waardetekst, grootte, streepjes, toon",
  "standaard": "Aandacht bij bijna vol",
  "accent": null,
  "heeftGedrag": true
};
  var HTML = "<div class=\"demo demo--vol\" style=\"max-width:20rem\">\n      <div class=\"voortgang\">\n        <div class=\"voortgang__kop\"><span>Bestand verwerken</span><span data-pct>40%</span></div>\n        <div class=\"voortgang__spoor\"><div class=\"voortgang__vulling\" data-vulling style=\"width:40%\"></div></div>\n      </div>\n      <div class=\"voortgang\">\n        <div class=\"voortgang__kop\"><span>Controle</span><span>Klaar</span></div>\n        <div class=\"voortgang__spoor\"><div class=\"voortgang__vulling voortgang__vulling--succes\" style=\"width:100%\"></div></div>\n      </div>\n      <button class=\"knop knop--secundair\" style=\"font-size:.72rem;min-height:2.2rem\" data-verder><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 5v14M5 12h14\"/></svg>10% erbij</button>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaVoortgangsbalk"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/watermerk.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "watermerk",
  "naam": "Watermerk",
  "categorie": "Documenten en rapporten",
  "wat": "Diagonaal watermerk over een document of scherm.",
  "props": "tekst, toon, grootte, dekking",
  "standaard": "Conceptwatermerk",
  "accent": "Van concept naar vastgesteld",
  "heeftGedrag": false
};
  var HTML = "<div class=\"watermerk\" style=\"width:100%\">\n      <span class=\"watermerk__tekst\">CONCEPT</span>\n      <div style=\"position:absolute;left:.7rem;top:.6rem;font-family:var(--d-mono);font-size:.55rem;color:var(--on-surface-variant);text-transform:uppercase;letter-spacing:.06em\">Nog niet verstuurd</div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaWatermerk"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/wizard.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "wizard",
  "naam": "Wizard",
  "categorie": "Meerstapsformulieren",
  "wat": "Omhulsel voor een meerstapsformulier: stapper, voortgang, inhoud en voet. Opent standaard als modaal venster (WizardVenster); weergave=\"ingebed\" alleen voor een gedocumenteerde uitzondering.",
  "props": "stappen, huidig, onKies, vrijKiesbaar, afgerond, variatie, voortgang, voet, weergave, titel, ondertitel, icoon, onSluiten, breedte",
  "standaard": "Panelen schuiven met de richting",
  "accent": "Voltooien met bevestiging",
  "heeftGedrag": true
};
  var HTML = "<div class=\"wizard\" style=\"width:100%\" data-wizard>\n      <ol class=\"stapper\" data-stapper>\n        <li class=\"stapper__stap stapper__stap--actief\"><span class=\"stapper__bol\">1</span>Gegevens</li>\n        <li class=\"stapper__lijn\"></li>\n        <li class=\"stapper__stap\"><span class=\"stapper__bol\">2</span>Bedrag</li>\n        <li class=\"stapper__lijn\"></li>\n        <li class=\"stapper__stap\"><span class=\"stapper__bol\">3</span>Klaar</li>\n      </ol>\n      <div class=\"wizard__vlak\" data-vlak>Stap 1 van 3 · Wie ontvangt de factuur?</div>\n      <div class=\"wizard__voet\">\n        <button class=\"knop knop--tekst\" data-terug disabled><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M19 12H5M11 18l-6-6 6-6\"/></svg>Terug</button>\n        <button class=\"knop knop--primair\" data-verder>Volgende<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 12h14M13 6l6 6-6 6\"/></svg></button>\n      </div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaWizard"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/zoekkeuze.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "zoekkeuze",
  "naam": "Zoekkeuze",
  "categorie": "Formulieren en invoer",
  "wat": "Combobox met zoeken: typen filtert, pijltjes kiezen, Enter bevestigt, Esc sluit.",
  "props": "label, opties, waarde, onChange, geenResultaat, max, onGetypt (vrije tekst naast suggesties; optie met vrij)",
  "standaard": "Zwevende lijst met contactschaduw",
  "accent": null,
  "heeftGedrag": true
};
  var HTML = "<div class=\"veld zoekkeuze\" style=\"width:100%;max-width:18rem\">\n      <label class=\"veld__label\" for=\"zk-in\">Relatie</label>\n      <input class=\"invoer\" id=\"zk-in\" role=\"combobox\" aria-expanded=\"false\" aria-controls=\"zk-lijst\" aria-autocomplete=\"list\" placeholder=\"Typ een naam…\" autocomplete=\"off\">\n      <ul class=\"zoekkeuze__lijst\" id=\"zk-lijst\" role=\"listbox\" hidden></ul>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaZoekkeuze"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);

/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/zoekveld.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "zoekveld",
  "naam": "Zoekveld",
  "categorie": "Formulieren en invoer",
  "wat": "<input type=\"search\"> in role=\"search\", wisknop, Escape wist, optionele sneltoets, wachttijd voor onZoek, aantal in een statusregel en als pil. Variant Aantal als pil in het veld.",
  "props": "label, waarde, onWijzig, onZoek, vertraging, bezig, aantalResultaten, sneltoets, als",
  "standaard": "Aantal als pil in het veld",
  "accent": null,
  "heeftGedrag": true
};
  var HTML = "<div class=\"veld\" style=\"width:100%;max-width:20rem\">\n      <label class=\"veld__label\" for=\"zv-in\">Zoeken in mutaties</label>\n      <div class=\"veld__omhulsel\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"m20 20-3.5-3.5\"/></svg><input class=\"invoer invoer--met-icoon\" id=\"zv-in\" type=\"search\" placeholder=\"Naam, bedrag of nummer\" style=\"padding-right:2.4rem\"><button class=\"sluitknop\" data-wis aria-label=\"Wissen\" style=\"position:absolute;right:.3rem;width:2rem;height:2rem;display:none\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M18 6 6 18M6 6l12 12\"/></svg></button></div>\n      <div class=\"veld__hulp\" data-telling>24 mutaties</div>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaZoekveld"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
