/* DecaUI — Pasmodellen
   Zevenentwintig Nederlandse betaal- en creditcardpassen van veertien banken
   als 3D-model. Vul naam, IBAN, pasnummer en vervaldatum in via de velden, via
   URL-parameters of via window.Pasmodellen. Een CVC wordt nooit gevraagd.
   Gegevens blijven in de pagina. */
(() => {
  'use strict';

  const html = document.documentElement;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const esc = (waarde) =>
    String(waarde).replace(/[&<>"']/g, (teken) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[teken]));

  const NAAM_PLACEHOLDER = 'J. JANSEN';
  const IBAN_PLACEHOLDER = 'NL91 ABNA 0417 1643 00';
  const NUMMER_PLACEHOLDER = '5123 4500 6789 0123';
  const VERVAL_PLACEHOLDER = '09/29';

  /* ------------------------------------------------------------------ */
  /* 1. Banken en hun pasontwerp                                         */
  /* ------------------------------------------------------------------ */
  const NETWERK_LABELS = { mc: 'Debit Mastercard', visa: 'Visa Debit' };
  const NETWERK_CREDIT = { mc: 'Mastercard', visa: 'Visa' };
  const netLabel = (type, soort) => (soort === 'credit' ? NETWERK_CREDIT : NETWERK_LABELS)[type] || type;

  const BANKEN = [
    {
      id: 'abn',
      naam: 'ABN AMRO',
      meta: 'Mastercard',
      stand: 'liggend',
      netwerkStandaard: 'mc',
      vlag: ['#96d4ca', '#3ea79f', '#0a625b'],
      gloed: ['#3ea79f', '#0a625b'],
      rand: ['#c3e6e0', '#196a62'],
      achter: { bg: '#0b5f58', bg2: '#073f3b', ink: '#effaf8', licht: false },
      info:
        'De nieuwe Debit Mastercard van ABN AMRO: een liggende pas met een vloeiend verloop van licht aqua naar diep teal. Het nieuwe ABN AMRO-symbool staat rechts en de Mastercard-logo’s staan rechtsboven.',
      feiten: [
        ['Netwerk', 'Debit Mastercard'],
        ['Oriëntatie', 'Liggend'],
        ['In omloop sinds', '2025'],
      ],
      bron: {
        url: 'https://www.abnamro.nl/nl/prive/betalen/betaalpas/mastercard/index.html',
        label: 'ABN AMRO — Je nieuwe betaalpas',
      },
      opties: [],
    },
    {
      id: 'ing',
      naam: 'ING',
      meta: 'Mastercard / Visa',
      stand: 'liggend',
      netwerkStandaard: 'mc',
      inkeping: 'rond',
      vlag: ['#ff9a35', '#ff6800', '#d24e00'],
      gloed: ['#ff7a1a', '#c94a00'],
      rand: ['#ffc58f', '#c94c00'],
      achter: { bg: '#ff6a00', bg2: '#e25600', ink: '#fff7ef', licht: false },
      info:
        'De vernieuwde ING Betaalpas is oranje en houdt de vertrouwde leeuw linksboven. Voor deze 3D-collectie is het staande ontwerp herschikt naar een liggende pas, net als de andere passen. Je krijgt automatisch een Debit Mastercard of Visa Debit; hier kun je beide varianten bekijken. De ronde inkeping aan de zijkant is het herkenningsteken voor slechtzienden.',
      feiten: [
        ['Netwerk', 'Debit Mastercard of Visa Debit'],
        ['Oriëntatie', 'Liggend (herschikt)'],
        ['Inkeping', 'Rond, aan de zijkant'],
        ['In omloop sinds', 'Najaar 2025'],
      ],
      bron: {
        url: 'https://www.ing.nl/particulier/betalen/passen/nieuwe-betaalpas',
        label: 'ING — De vernieuwde ING Betaalpas',
      },
      opties: [
        {
          sleutel: 'netwerk',
          titel: 'Netwerk',
          waarden: [
            ['mc', 'Mastercard'],
            ['visa', 'Visa Debit'],
          ],
          standaard: 'mc',
        },
      ],
    },
    {
      id: 'rabo',
      naam: 'Rabobank',
      meta: 'Mastercard / Visa',
      stand: 'liggend',
      netwerkStandaard: 'mc',
      inkeping: 'rond',
      vlag: ['#fbf9f7', '#8fb4f8', '#f56a0c'],
      gloed: ['#6f9df8', '#f56a0c'],
      rand: ['#fbf9f7', '#c9c4bf'],
      achter: { bg: '#f4f1ef', bg2: '#e6e1dd', ink: '#27305a', licht: true },
      info:
        'De witte Rabobank-pas met voelbare geometrische lijnen. De gekleurde strepen rechtsboven vertellen bij welk soort rekening de pas hoort: lichtblauw voor alleen, oranje voor samen en donkerblauw voor zakelijk. Een kleine ronde inkeping in de rand maakt de pas herkenbaar zonder te kijken.',
      feiten: [
        ['Netwerk', 'Debit Mastercard of Visa Debit'],
        ['Oriëntatie', 'Liggend'],
        ['Inkeping', 'Rond, aan de zijkant'],
        ['Herkenning', 'Lichtblauw · oranje · donkerblauw'],
        ['In omloop sinds', '2024'],
      ],
      bron: {
        url: 'https://www.rabobank.nl/particulieren/betalen/betaalpas/visa-debit-mastercard',
        label: 'Rabobank — Visa Debit & Debit Mastercard',
      },
      opties: [
        {
          sleutel: 'rekening',
          titel: 'Soort rekening',
          waarden: [
            ['particulier', 'Particulier'],
            ['samen', 'Samen'],
            ['zakelijk', 'Zakelijk'],
          ],
          standaard: 'particulier',
        },
        {
          sleutel: 'netwerk',
          titel: 'Netwerk',
          waarden: [
            ['mc', 'Mastercard'],
            ['visa', 'Visa Debit'],
          ],
          standaard: 'mc',
        },
      ],
    },
    {
      id: 'bunq',
      naam: 'bunq',
      meta: 'Mastercard',
      stand: 'liggend',
      netwerkStandaard: 'mc',
      vlag: ['#008145', '#3394d6', '#d91c3d'],
      gloed: ['#2e9c47', '#d91c3d'],
      rand: ['#f2e6c8', '#1d5a54'],
      achter: { bg: '#16171d', bg2: '#0b0c11', ink: '#ffffff', licht: false },
      info:
        'De regenboogpas van bunq: twaalf verticale banen van groen via blauw en paars naar oranje. In de bunq-app kun je de pas verder personaliseren met een icoon, tekening of one-liner.',
      feiten: [
        ['Netwerk', 'Debit Mastercard'],
        ['Oriëntatie', 'Liggend'],
        ['Bijzonderheid', 'Twaalf kleurbanen'],
        ['Bij bunq sinds', '2015'],
      ],
      bron: {
        url: 'https://www.bunq.com/personal/cards',
        label: 'bunq — Cards',
      },
      opties: [],
    },
    {
      id: 'knab',
      naam: 'Knab',
      meta: 'Mastercard',
      stand: 'liggend',
      netwerkStandaard: 'mc',
      vlag: ['#f7fbfb', '#59bec8', '#454d93'],
      gloed: ['#59bec8', '#454d93'],
      rand: ['#c9d6dc', '#3a427f'],
      achter: { bg: '#414988', bg2: '#2f366c', ink: '#ffffff', licht: false },
      info:
        'De Knab Debit Mastercard heeft een indigo omlijsting, een wit vlak en de kenmerkende cyaan cirkels. Voor deze 3D-collectie is het staande ontwerp herschikt naar een liggende pas. De fysieke pas is gemaakt van gerecycled plastic.',
      feiten: [
        ['Netwerk', 'Debit Mastercard'],
        ['Oriëntatie', 'Liggend (herschikt)'],
        ['In omloop sinds', '2023'],
      ],
      bron: {
        url: 'https://www.knab.nl/particulier/betalen/betaalpas/debit-mastercard',
        label: 'Knab — Je betaalpas van Debit Mastercard',
      },
      opties: [],
    },
    {
      id: 'revolut',
      naam: 'Revolut',
      meta: 'Mastercard',
      stand: 'liggend',
      netwerkStandaard: 'mc',
      vlag: ['#e1406f', '#8a347f', '#343d86'],
      gloed: ['#c33176', '#343d86'],
      rand: ['#f3c2d3', '#343a80'],
      achter: { bg: '#2f3478', bg2: '#1f2352', ink: '#ffffff', licht: false },
      info:
        'De Standard card van Revolut: een diagonaal verloop van magenta via paars naar indigo, met het woordmerk linksboven. De kaart is standaard inbegrepen bij het gratis plan.',
      feiten: [
        ['Netwerk', 'Debit Mastercard'],
        ['Oriëntatie', 'Liggend'],
        ['Kaartsoort', 'Standard card'],
        ['Bij Revolut sinds', '2015'],
      ],
      bron: {
        url: 'https://www.revolut.com/en-NL/cards/',
        label: 'Revolut — Cards',
      },
      opties: [],
    },
    {
      id: 'asn',
      naam: 'ASN Bank',
      meta: 'Visa Debit',
      stand: 'liggend',
      netwerkStandaard: 'visa',
      vlag: ['#fbf8ef', '#f0533d', '#d8cba9'],
      gloed: ['#f0533d', '#b9862c'],
      rand: ['#fbf6e8', '#b9ad91'],
      achter: { bg: '#f4efdf', bg2: '#e6deca', ink: '#3f3b38', licht: true },
      info:
        'De ASN Bank-pas is crème of geel en draagt de koraalrode eekhoorn. SNS Bank en RegioBank vallen sinds 1 juli 2025 onder de naam ASN Bank; hun klanten ontvangen sindsdien deze pas.',
      feiten: [
        ['Netwerk', 'Visa Debit'],
        ['Oriëntatie', 'Liggend'],
        ['Kleur', 'Crème of geel'],
        ['Visa Debit sinds', '2025'],
      ],
      bron: {
        url: 'https://www.asnbank.nl/bank-voor-de-toekomst/visa-debit-of-debit-mastercard-betaalpas.html',
        label: 'ASN Bank — Visa Debit of Debit Mastercard',
      },
      opties: [
        {
          sleutel: 'kleur',
          titel: 'Kleur van de pas',
          waarden: [
            ['creme', 'Crème'],
            ['geel', 'Geel'],
          ],
          standaard: 'creme',
        },
      ],
    },
    {
      id: 'triodos',
      naam: 'Triodos Bank',
      meta: 'Visa Debit',
      stand: 'liggend',
      netwerkStandaard: 'visa',
      vlag: ['#0a97f5', '#085415', '#081a32'],
      gloed: ['#0a97f5', '#085415'],
      rand: ['#c8e9ff', '#07351d'],
      achter: { bg: '#073d22', bg2: '#042716', ink: '#f2fbf5', licht: false },
      info:
        'Op de Triodos Betaalpas staat een close-up van een vlindervleugel in blauw, turkoois en groen. De vlinder staat voor de verandering die de bank wil versnellen; de pas is gemaakt van gerecycled pvc. Triodos Bank geeft geen creditcards uit.',
      feiten: [
        ['Netwerk', 'Visa Debit'],
        ['Oriëntatie', 'Liggend'],
        ['In omloop sinds', '2024'],
        ['Creditcard', 'Niet in het aanbod'],
      ],
      bron: {
        url: 'https://www.triodos.nl/service/particulieren/betalen/betaalpas',
        label: 'Triodos Bank — Je nieuwe Triodos Betaalpas',
      },
      opties: [],
    },
    {
      id: 'regio',
      naam: 'RegioBank',
      meta: 'Visa Debit / Debit Mastercard',
      stand: 'liggend',
      netwerkStandaard: 'visa',
      vlag: ['#ffffff', '#ca031a', '#2b2b2b'],
      gloed: ['#e31732', '#7a0514'],
      rand: ['#f5e3e5', '#a8071b'],
      achter: { bg: '#b20a1e', bg2: '#7d0614', ink: '#fff6f3', licht: false },
      info:
        'De RegioBank Betaalpas in de rode RegioBank-huisstijl: een witte kaart met de rode beeldmerk-ringen en een diagonaal rood vlak. Sinds 1 juli 2025 valt RegioBank onder ASN Bank en ontvangen klanten bij vernieuwing een ASN Betaalpas; dit model bewaart het vertrouwde RegioBank-ontwerp.',
      feiten: [
        ['Netwerk', 'Visa Debit of Debit Mastercard'],
        ['Oriëntatie', 'Liggend'],
        ['Huisstijl', 'Wit en rood (#ca031a)'],
        ['Let op', 'Nieuwe passen sinds 2025 via ASN Bank'],
      ],
      bron: {
        url: 'https://www.regiobank.nl/service/betalen/uw-betaalpas-van-regiobank.html',
        label: 'RegioBank — Je betaalpas',
      },
      opties: [
        {
          sleutel: 'netwerk',
          titel: 'Netwerk',
          waarden: [
            ['visa', 'Visa Debit'],
            ['mc', 'Debit Mastercard'],
          ],
          standaard: 'visa',
        },
      ],
    },
    {
      id: 'sns',
      naam: 'SNS Bank',
      meta: 'Visa / Debit Mastercard',
      stand: 'liggend',
      netwerkStandaard: 'visa',
      vlag: ['#f5effb', '#562772', '#f0533d'],
      gloed: ['#6d3ba6', '#f0533d'],
      rand: ['#e6dcf3', '#4a2164'],
      achter: { bg: '#3a1c55', bg2: '#201030', ink: '#fbf6ff', licht: false },
      info:
        'De SNS Betaalpas: een lichte kaart met grote paarse SNS-omtrekletters en een koraalrode accentbaan. Het beeldmerk draagt de overgangsnaam "ASN Bank voorheen SNS". SNS Bank gaat sinds 1 juli 2025 verder onder de naam ASN Bank; nieuwe passen worden als ASN Betaalpas uitgegeven. Dit model toont het laatste eigen SNS-ontwerp.',
      feiten: [
        ['Netwerk', 'Visa Debit of Debit Mastercard'],
        ['Oriëntatie', 'Liggend'],
        ['Huisstijl', 'Paars #562772 en koraal #f0533d'],
        ['Let op', 'Nieuwe passen sinds 2025 via ASN Bank'],
      ],
      bron: {
        url: 'https://www.snsbank.nl/particulier/betalen/debit-mastercard-en-visa-debit-betaalpas.html',
        label: 'SNS Bank — Debit Mastercard en Visa Debit betaalpas',
      },
      opties: [
        {
          sleutel: 'netwerk',
          titel: 'Netwerk',
          waarden: [
            ['visa', 'Visa Debit'],
            ['mc', 'Debit Mastercard'],
          ],
          standaard: 'visa',
        },
      ],
    },
    {
      id: 'vlk',
      naam: 'Van Lanschot Kempen',
      meta: 'Mastercard',
      stand: 'liggend',
      netwerkStandaard: 'mc',
      vlag: ['#0b2222', '#00585a', '#c8a45a'],
      gloed: ['#00585a', '#c8a45a'],
      rand: ['#e2d2ad', '#0b3c3c'],
      achter: { bg: '#084344', bg2: '#052829', ink: '#f6eedc', licht: false },
      info:
        'De Van Lanschot Kempen Wereldpas: een diep groen-zwarte Debit Mastercard met fijn linnenreliëf, een goudkleurige lijnvoering en het teal woordmerk (#00585a). Private banking in een ingetogen, zwaar uitgevoerde kaart.',
      feiten: [
        ['Netwerk', 'Mastercard Debit'],
        ['Oriëntatie', 'Liggend'],
        ['Sinds', '2023 (Debit Mastercard)'],
        ['Uitstraling', 'Diepgroen, linnenreliëf, goudaccent'],
      ],
      bron: {
        url: 'https://www.vanlanschotkempen.com/nl-nl/private-banking/betalen',
        label: 'Van Lanschot Kempen — Betalen',
      },
      opties: [],
    },
    {
      id: 'nn',
      naam: 'Nationale-Nederlanden',
      meta: 'Mastercard Debit',
      stand: 'liggend',
      netwerkStandaard: 'mc',
      vlag: ['#ffffff', '#ea650d', '#0e3350'],
      gloed: ['#ff7a1a', '#0e3350'],
      rand: ['#f7d9c4', '#0e3350'],
      achter: { bg: '#0f3350', bg2: '#082036', ink: '#fff7ef', licht: false },
      info:
        'De NN Debit Mastercard van Nationale-Nederlanden Bank: een witte kaart met een oranje baan die overgaat in diep donkerblauw. De combinatie van oranje #ea650d en navy is de herkenbare NN-huisstijl.',
      feiten: [
        ['Netwerk', 'Debit Mastercard'],
        ['Oriëntatie', 'Liggend'],
        ['Huisstijl', 'Oranje #ea650d en donkerblauw'],
        ['Bank', 'NN Bank'],
      ],
      bron: {
        url: 'https://www.nn.nl/betalen/debit-mastercard',
        label: 'NN — Debit Mastercard',
      },
      opties: [],
    },
    {
      id: 'n26',
      naam: 'N26',
      meta: 'Mastercard',
      stand: 'liggend',
      netwerkStandaard: 'mc',
      vlag: ['#d9dadc', '#1b1b1b', '#c7775a'],
      gloed: ['#b8bdc4', '#1b1b1b'],
      rand: ['#d9dadc', '#7b8087'],
      achter: { bg: '#1c1d20', bg2: '#0c0d0f', ink: '#ffffff', licht: false },
      info:
        'De N26 Debit Mastercard (Standard): een zilveren kaart met een zwarte bovenband en een koperkleurige boog langs de rand. De N26-letters staan in de band; de kaart is van mat kunststof met een lichte metaalglans.',
      feiten: [
        ['Netwerk', 'Debit Mastercard'],
        ['Oriëntatie', 'Liggend'],
        ['Plan', 'Standard'],
        ['Materiaal', 'Mat kunststof'],
      ],
      bron: {
        url: 'https://n26.com/en-eu/mastercard',
        label: 'N26 — Debit Mastercard',
      },
      opties: [],
    },
    {
      id: 'bitsafe',
      naam: 'Bitsafe',
      meta: 'Visa Debit / Mastercard',
      stand: 'liggend',
      netwerkStandaard: 'visa',
      vlag: ['#f8fbff', '#0aa6e9', '#223a86'],
      gloed: ['#0aa6e9', '#223a86'],
      rand: ['#e3eef9', '#1d367c'],
      achter: { bg: '#0b4d99', bg2: '#062e61', ink: '#f4faff', licht: false },
      info:
        'Bitsafe is een handelsnaam van Yoursafe B.V. (voorheen Bitsafe). De kaart wordt nu als Yoursafe Visa Debit uitgegeven: een witte kaart met cyaan beeldmerk, reliëfnummer en het Visa Debit-logo. Dit model draagt het Bitsafe-woordmerk en dezelfde Yoursafe-huisstijl.',
      feiten: [
        ['Netwerk', 'Visa Debit'],
        ['Oriëntatie', 'Liggend'],
        ['Uitgever', 'Yoursafe B.V.'],
        ['Type', 'Debitkaart bij EMI-rekening'],
      ],
      bron: {
        url: 'https://www.yoursafe.com/en/debitcard.html',
        label: 'Yoursafe — Debit Card',
      },
      opties: [],
    },
  ];

  /* Creditcards per bank. Triodos Bank geeft geen creditcards uit en staat er
     daarom bewust niet in. Voor NN (geen eigen creditcard), N26 (Metal is een
     Debit Mastercard) en Bitsafe (prepaid) staat er een duidelijk gelabeld
     creditcardmodel, net als Revolut Ultra. De configuratie vult de gedeelde
     bankgegevens aan. */
  const CREDIT_CONFIG = {
    abn: {
      netwerkStandaard: 'mc',
      gloed: ['#b9baba', '#4b5358'],
      rand: ['#e4e5e5', '#7f8588'],
      achter: { bg: '#5b6268', bg2: '#3d4348', ink: '#ffffff', licht: false },
      info:
        'De ABN AMRO Credit Card is een zilveren Mastercard met diagonale metaalbanen en een smalle teal rand. Kies je voor de Gold Card, dan wordt de kaart goud. Beide kaarten worden uitgegeven door ICS.',
      feiten: [
        ['Netwerk', 'Mastercard'],
        ['Soort', 'Creditcard'],
        ['Kaartsoort', 'Credit Card of Gold Card'],
        ['Uitgever', 'ICS'],
      ],
      bron: {
        url: 'https://www.abnamro.nl/nl/prive/betalen/creditcards/credit-card/index.html',
        label: 'ABN AMRO — Credit Card',
      },
      opties: [
        {
          sleutel: 'kaartsoort',
          titel: 'Kaartsoort',
          waarden: [
            ['zilver', 'Credit Card'],
            ['goud', 'Gold Card'],
          ],
          standaard: 'zilver',
        },
      ],
    },
    ing: {
      netwerkStandaard: 'mc',
      inkeping: 'vierkant',
      gloed: ['#c9c9c9', '#ff6800'],
      rand: ['#ececec', '#8f9398'],
      achter: { bg: '#7a7d82', bg2: '#54585d', ink: '#ffffff', licht: false },
      info:
        'ING Creditcard More (voorheen ING Creditcard): een zilveren creditcard met diagonale lichtbanen en een oranje rand. Het nieuwe ontwerp en de nieuwe naam sluiten aan bij de vernieuwde ING-uitstraling. De kaart heeft een hoekige, vierkante inkeping (Touch Card).',
      feiten: [
        ['Netwerk', 'Mastercard'],
        ['Soort', 'Creditcard'],
        ['Naam', 'ING Creditcard More'],
        ['Inkeping', 'Hoekig (Touch Card)'],
        ['Sinds', '2026 (nieuwe naam en design)'],
      ],
      bron: {
        url: 'https://www.ing.nl/particulier/betalen/creditcards/vernieuwde-creditcard',
        label: 'ING — Het nieuwe uiterlijk van je ING Creditcard',
      },
      opties: [],
    },
    rabo: {
      netwerkStandaard: 'visa',
      inkeping: 'vierkant',
      gloed: ['#d9bd78', '#a8853e'],
      rand: ['#ecd596', '#a07d3a'],
      achter: { bg: '#c9a85c', bg2: '#a8853e', ink: '#241d10', licht: true },
      info:
        'De Rabo GoldCard is de metallic goudkleurige creditcard van Rabobank met een fijn ruitpatroon en een vierkante inkeping in de rand. Sinds 1 februari 2026 heet de particuliere creditcard Rabo GoldCard; de kaart wordt standaard als Visa uitgegeven, Mastercard blijft mogelijk.',
      feiten: [
        ['Netwerk', 'Visa of Mastercard'],
        ['Soort', 'Creditcard'],
        ['Kleur', 'Metallic goud'],
        ['Inkeping', 'Vierkant, aan de zijkant'],
        ['Sinds', '2026 (RaboCard → Rabo GoldCard)'],
      ],
      bron: {
        url: 'https://www.rabobank.nl/particulieren/betalen/creditcard/rabo-goldcard',
        label: 'Rabobank — Rabo GoldCard',
      },
      opties: [
        {
          sleutel: 'netwerk',
          titel: 'Netwerk',
          waarden: [
            ['visa', 'Visa'],
            ['mc', 'Mastercard'],
          ],
          standaard: 'visa',
        },
      ],
    },
    bunq: {
      netwerkStandaard: 'mc',
      gloed: ['#2f3037', '#050607'],
      rand: ['#5a5c64', '#0a0b0d'],
      achter: { bg: '#16171c', bg2: '#08090b', ink: '#f2f2f5', licht: false },
      info:
        'De bunq Metal Credit Card: 22 gram roestvrij staal, zwart geborsteld en gegraveerd met je naam. De kaart werkt als creditcard op het Mastercard-netwerk en is verkrijgbaar voor bunq Pro en Elite.',
      feiten: [
        ['Netwerk', 'Mastercard'],
        ['Soort', 'Creditcard'],
        ['Materiaal', 'Roestvrij staal'],
        ['Gewicht', '22 gram'],
      ],
      bron: {
        url: 'https://help.bunq.com/articles/metal-credit-card-how-does-it-work-and-how-can-i-order',
        label: 'bunq — Metal Credit Card',
      },
      opties: [],
    },
    knab: {
      netwerkStandaard: 'mc',
      gloed: ['#18a8a8', '#083858'],
      rand: ['#8fe0e0', '#0c7f84'],
      achter: { bg: '#0f7c7e', bg2: '#075b60', ink: '#ffffff', licht: false },
      info:
        'De Knab Creditcard is een Mastercard en wordt uitgegeven door ICS. De kaart is turquoise met donkerblauwe en gele accenten en heeft het vertrouwde Knab-woordmerk.',
      feiten: [
        ['Netwerk', 'Mastercard'],
        ['Soort', 'Creditcard'],
        ['Uitgever', 'ICS'],
        ['Bijzonderheid', 'Turquoise kleur'],
      ],
      bron: {
        url: 'https://www.knab.nl/particulier/betalen/creditcard/knab-creditcard',
        label: 'Knab — Knab Creditcard',
      },
      opties: [],
    },
    revolut: {
      netwerkStandaard: 'mc',
      gloed: ['#d0d1d1', '#4a4a4a'],
      rand: ['#f2f2f2', '#7e7e7e'],
      achter: { bg: '#6b6e73', bg2: '#43464b', ink: '#ffffff', licht: false },
      info:
        'Revolut Ultra: de platinum-plated kaart van Revolut met een zilveren verloop en de tekst Ultra. Let op: Revolut biedt in Nederland geen klassieke kredietkaart met kredietlimiet; de Ultra is de premiumkaart uit het aanbod en staat hier als creditcardmodel.',
      feiten: [
        ['Netwerk', 'Mastercard'],
        ['Soort', 'Creditcard (Ultra)'],
        ['Materiaal', 'Platinum-plated'],
        ['Plan', 'Ultra'],
      ],
      bron: {
        url: 'https://www.revolut.com/en-NL/metal/',
        label: 'Revolut — Metal',
      },
      opties: [],
    },
    asn: {
      netwerkStandaard: 'visa',
      gloed: ['#e75747', '#781838'],
      rand: ['#f7b0a5', '#8a203f'],
      achter: { bg: '#b23d36', bg2: '#84202f', ink: '#fff7ef', licht: false },
      info:
        'De ASN Creditcard is een koralen Visa-creditcard met een maroen band en de ASN-eekhoorn. De kaart wordt uitgegeven door ICS en is gemaakt van pvc-vrij materiaal.',
      feiten: [
        ['Netwerk', 'Visa'],
        ['Soort', 'Creditcard'],
        ['Uitgever', 'ICS'],
        ['Materiaal', 'PVC-vrij'],
      ],
      bron: {
        url: 'https://www.asnbank.nl/betalen/asn-creditcard.html',
        label: 'ASN Bank — Creditcard aanvragen',
      },
      opties: [],
    },
    regio: {
      netwerkStandaard: 'visa',
      gloed: ['#e31732', '#7a0514'],
      rand: ['#f5e3e5', '#a8071b'],
      achter: { bg: '#b20a1e', bg2: '#7d0614', ink: '#fff6f3', licht: false },
      info:
        'De RegioBank Creditcard (Visa), uitgegeven door ICS: een dieprode kaart met witte RegioBank-ringen, een zachte glans en het Visa-logo in wit. De kaart hoort bij een RegioBank-betaalrekening; sinds 2025 worden nieuwe creditcards via ASN Bank aangeboden.',
      feiten: [
        ['Netwerk', 'Visa'],
        ['Soort', 'Creditcard'],
        ['Uitgever', 'ICS'],
        ['Materiaal', 'Hoogglans kunststof'],
      ],
      bron: {
        url: 'https://www.regiobank.nl/betalen/regiobank-creditcard.html',
        label: 'RegioBank — Overal betalen met de RegioBank Creditcard',
      },
      opties: [],
    },
    sns: {
      netwerkStandaard: 'visa',
      gloed: ['#6d3ba6', '#f0533d'],
      rand: ['#e6dcf3', '#4a2164'],
      achter: { bg: '#3a1c55', bg2: '#201030', ink: '#fbf6ff', licht: false },
      info:
        'De SNS Visa Creditcard: een paars-blauw verloop met grote, doorschijnende SNS-omtrekletters en het SNS-beeldmerk in wit. De creditcard wordt uitgegeven door ICS. SNS Bank gaat verder als ASN Bank; deze kaart bewaart het eigen SNS-creditcardontwerp.',
      feiten: [
        ['Netwerk', 'Visa'],
        ['Soort', 'Creditcard'],
        ['Uitgever', 'ICS'],
        ['Ontwerp', 'Grote SNS-omtrekletters'],
      ],
      bron: {
        url: 'https://www.snsbank.nl/particulier/betalen/sns-visa-credit-card.html',
        label: 'SNS Bank — Een creditcard aanvragen',
      },
      opties: [],
    },
    vlk: {
      netwerkStandaard: 'mc',
      gloed: ['#d8b76a', '#8a6a30'],
      rand: ['#f2dfa9', '#9b7736'],
      achter: { bg: '#c9a85c', bg2: '#9c7b3d', ink: '#1e1a12', licht: true },
      info:
        'De Van Lanschot Kempen Creditcard Gold (MasterCard): een metallic gouden kaart met fijne guilloche, het teal woordmerk en een verzwaarde metalen kern. De Gold-creditcard is verkrijgbaar bij een BetaalRekening Particulier.',
      feiten: [
        ['Netwerk', 'Mastercard'],
        ['Soort', 'Creditcard Gold'],
        ['Uitgever', 'Van Lanschot Kempen'],
        ['Materiaal', 'Metaal-look, guilloche'],
      ],
      bron: {
        url: 'https://www.vanlanschotkempen.com/nl-nl/private-banking/betalen/creditcards',
        label: 'Van Lanschot Kempen — Creditcards',
      },
      opties: [],
    },
    nn: {
      netwerkStandaard: 'mc',
      gloed: ['#ff7a1a', '#0e3350'],
      rand: ['#f7d9c4', '#0e3350'],
      achter: { bg: '#0f3350', bg2: '#082036', ink: '#fff7ef', licht: false },
      info:
        'NN Bank geeft geen eigen creditcard uit; dit 3D-ontwerpmodel laat zien hoe een NN-creditcard in de huisstijl (oranje baan, diep donkerblauw en wit reliëf) eruit kan zien. De echte NN-kaart is de Debit Mastercard.',
      feiten: [
        ['Netwerk', 'Mastercard (ontwerpmodel)'],
        ['Soort', 'Creditcard (concept)'],
        ['Status', 'Geen echt NN-product'],
        ['Huisstijl', 'Oranje #ea650d, donkerblauw, wit'],
      ],
      bron: {
        url: 'https://www.nn.nl/betalen/debit-mastercard',
        label: 'NN — Debit Mastercard',
      },
      opties: [],
    },
    n26: {
      netwerkStandaard: 'mc',
      gloed: ['#70757b', '#1b1b1b'],
      rand: ['#d7dade', '#6f747a'],
      achter: { bg: '#1b1c1f', bg2: '#090a0b', ink: '#ffffff', licht: false },
      info:
        'N26 Metal: een roestvrijstalen kaart met fijne verticale borsteling, gegraveerde N26-letters en een donker metalen Mastercard-logo. N26 noemt dit officieel een Debit Mastercard; net als Revolut Ultra staat deze premiumkaart hier als creditcardmodel.',
      feiten: [
        ['Netwerk', 'Mastercard'],
        ['Soort', 'Metaal-debitkaart (creditmodel)'],
        ['Materiaal', 'Roestvrij staal, geborsteld'],
        ['Plan', 'N26 Metal'],
      ],
      bron: {
        url: 'https://n26.com/en-eu/metal',
        label: 'N26 — Metal',
      },
      opties: [],
    },
    bitsafe: {
      netwerkStandaard: 'mc',
      gloed: ['#0aa6e9', '#223a86'],
      rand: ['#e3eef9', '#1d367c'],
      achter: { bg: '#0b4d99', bg2: '#062e61', ink: '#f4faff', licht: false },
      info:
        'Bitsafe Prepaid Mastercard: de prepaidkaart uit de Bitsafe/Yoursafe-huisstijl. Het saldo staat vooraf op de kaart; er is geen kredietlimiet. Bitsafe is een handelsnaam van Yoursafe B.V.; de huidige kaart wordt als Yoursafe Visa Debit uitgegeven. Dit is daarom een prepaid creditcardmodel.',
      feiten: [
        ['Netwerk', 'Mastercard'],
        ['Soort', 'Prepaid (creditmodel)'],
        ['Uitgever', 'Yoursafe B.V.'],
        ['Bijzonderheid', 'Geen kredietlimiet'],
      ],
      bron: {
        url: 'https://www.dnb.nl/en/public-register/information-detail/?registerCode=WFTEG&relationNumber=F0025',
        label: 'DNB — Yoursafe B.V. (Bitsafe)',
      },
      opties: [],
    },
  };

  const BANK_OP_ID = Object.fromEntries(BANKEN.map((bank) => [bank.id, bank]));

  /* ------------------------------------------------------------------ */
  /* 2. Vaste kaartstukjes                                               */
  /* ------------------------------------------------------------------ */
  const CHIP = `<span class="pm-chip" aria-hidden="true"><svg viewBox="0 0 60 44" aria-hidden="true"><path d="M0 14h17M0 30h17M43 14h17M43 30h17M17 0v11c0 4 3 7 7 7h12c4 0 7-3 7-7V0M17 44V33c0-4 3-7 7-7h12c4 0 7 3 7 7v11M30 26v18"/></svg></span>`;

  const CONTACT = `<svg class="pm-contactloos" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M5.6 9.8a3.1 3.1 0 0 1 0 4.4M9 7.2a7 7 0 0 1 0 9.6M12.4 4.7a10.8 10.8 0 0 1 0 14.6M15.8 2.3a14.4 14.4 0 0 1 0 19.4"/></svg>`;

  const logo = (bestand, extra = '') =>
    `<img class="pm-logo ${extra}" src="assets/logos/${bestand}" alt="" aria-hidden="true" draggable="false">`;

  const bitsafeMerk = (wit = false) => `<span class="bitsafe-merk${wit ? ' bitsafe-merk--wit' : ''}">
    <svg class="bitsafe-merk__teken" viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="14" r="12" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M8.2 15.6a5.8 5.8 0 0 1 11.6 0M10.8 19h6.4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="14" cy="14" r="2.3" fill="currentColor"/></svg>
    <span class="bitsafe-merk__tekst">bitsafe</span>
  </span>`;

  function netwerkHtml(type, opties = {}) {
    const credit = opties.credit === true;
    if (type === 'visa') {
      const licht = opties.visaLicht ? ' pm-net--licht' : '';
      return `<span class="pm-net pm-net--visa${licht}" role="img" aria-label="${credit ? 'Visa creditcard' : 'Visa Debit'}"><svg viewBox="0 0 78 38" aria-hidden="true"><text x="39" y="22" text-anchor="middle" font-size="24">VISA</text><text x="39" y="33" text-anchor="middle" font-size="6.6" font-weight="700" font-style="normal" letter-spacing="1.5">${credit ? 'CREDIT' : 'DEBIT'}</text></svg></span>`;
    }
    const mono = opties.mono ? ' pm-net--mono' : '';
    return `<span class="pm-net pm-net--mc${mono}" role="img" aria-label="${credit ? 'Mastercard creditcard' : 'Debit Mastercard'}"><svg viewBox="0 0 80 48" aria-hidden="true"><circle class="pm-mc-l" cx="29" cy="19" r="16"/><circle class="pm-mc-r" cx="51" cy="19" r="16"/><path class="pm-mc-m" d="M40 6.1a16 16 0 0 0 0 25.8 16 16 0 0 0 0-25.8Z"/><text x="40" y="44.5" text-anchor="middle" font-size="8.6">mastercard</text></svg></span>`;
  }

  function gegevens(extra = '', credit = false) {
    if (credit) {
      return `<span class="pm-gegevens pm-gegevens--credit ${extra}">
      <span class="pm-fit pm-fit--naam"><span data-pm-naam>J. JANSEN</span></span>
      <span class="pm-fit pm-fit--nummer"><span data-pm-nummer>5123 4500 6789 0123</span></span>
      <span class="pm-verval"><span class="pm-verval__label">Valid thru</span><span class="pm-fit pm-fit--verval"><span data-pm-verval>09/29</span></span></span>
    </span>`;
    }
    return `<span class="pm-gegevens ${extra}">
      <span class="pm-fit pm-fit--naam"><span data-pm-naam>J. JANSEN</span></span>
      <span class="pm-fit pm-fit--iban"><span data-pm-iban>NL91 ABNA 0417 1643 00</span></span>
      <span class="pm-fit pm-fit--nummer"><span data-pm-nummer>5123 4500 6789 0123</span></span>
    </span>`;
  }

  const raboLijnen = () => `<svg class="rabo-lijnen" viewBox="0 0 160 100" preserveAspectRatio="none" aria-hidden="true">
      <g transform="translate(0 0.45)" fill="none" stroke="#ffffff" stroke-width="0.9" stroke-linejoin="round" opacity="0.9">
        <path d="M80 0V100M80 0L0 42M80 0L160 42M0 42L80 100M160 42L80 100"/>
        <path d="M80 12L16 44L80 88L144 44Z"/>
        <path d="M80 25L35 46L80 75L125 46Z"/>
      </g>
      <g fill="none" stroke="currentColor" stroke-width="0.62" stroke-linejoin="round">
        <path d="M80 0V100M80 0L0 42M80 0L160 42M0 42L80 100M160 42L80 100" opacity="0.55"/>
        <path d="M80 12L16 44L80 88L144 44Z" opacity="0.34"/>
        <path d="M80 25L35 46L80 75L125 46Z" opacity="0.16"/>
      </g>
    </svg>`;

  const knabKunst = () => `<svg class="knab-kunst" viewBox="0 0 100 42" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="100" height="42" fill="#f7fbfb"/>
      <circle cx="77" cy="21" r="17.5" fill="#e9f6f6"/>
      <circle cx="77" cy="21" r="16" fill="none" stroke="#59bec8" stroke-width="3.2"/>
      <circle cx="77" cy="21" r="10.4" fill="none" stroke="#59bec8" stroke-width="2.8"/>
      <circle cx="73" cy="25" r="6.6" fill="none" stroke="#8ad8df" stroke-width="2"/>
      <circle cx="62" cy="11" r="4.8" fill="#f7fbfb"/>
      <circle cx="92" cy="26" r="5.2" fill="#f7fbfb"/>
      <circle cx="79" cy="37" r="4.6" fill="#f7fbfb"/>
      <circle cx="77" cy="6" r="4" fill="#f7fbfb"/>
      <circle cx="86" cy="33" r="2.2" fill="#f7d60e"/>
      <circle cx="93" cy="12" r="1.5" fill="#e97eac"/>
      <circle cx="64" cy="30" r="1.3" fill="#f7d60e"/>
      <circle cx="54" cy="16" r="1" fill="#e97eac"/>
      <path d="M0 34C14 29 24 36 38 32" fill="none" stroke="#8ad8df" stroke-width="1.8" stroke-linecap="round" opacity="0.65"/>
    </svg>`;

  const knabCreditKunst = () => `<svg class="pm-kunst" viewBox="0 0 160 100" preserveAspectRatio="none" aria-hidden="true">
      <g fill="none">
        <path d="M70 100C86 64 112 42 160 36" stroke="#083858" stroke-width="19" opacity="0.82"/>
        <path d="M92 100C104 74 124 58 160 52" stroke="#f8c828" stroke-width="6" opacity="0.92"/>
        <circle cx="136" cy="16" r="27" stroke="#083858" stroke-width="12" opacity="0.58"/>
        <circle cx="146" cy="29" r="13" stroke="#f8c828" stroke-width="5" opacity="0.9"/>
        <circle cx="22" cy="84" r="3.2" fill="#f8c828"/>
        <circle cx="106" cy="20" r="2.2" fill="#ffffff" opacity="0.8"/>
        <circle cx="122" cy="49" r="1.8" fill="#f8c828"/>
      </g>
    </svg>`;

  /* Vlindervleugel als tegelmozaïek, deterministisch gegenereerd. */
  let vleugelCache = null;
  function triodosVleugel() {
    if (vleugelCache) return vleugelCache;
    let zaad = 20240917;
    const rnd = () => {
      zaad = (zaad * 1664525 + 1013904223) >>> 0;
      return zaad / 4294967296;
    };
    const blues = ['#0b3b78', '#0c5aa6', '#0a7ad6', '#1898ee', '#3fb8ff', '#82ddff'];
    const greens = ['#0b753a', '#16974c', '#3cb35f', '#76c75a', '#a9d84c', '#d8df4e'];
    const diep = ['#072a1c', '#081f3a', '#0a2452', '#092e17'];
    const inVleugel = (x, y) => {
      const e1 = ((x - 60) * (x - 60)) / (66 * 66) + ((y - 48) * (y - 48)) / (45 * 45) <= 1;
      const e2 = ((x - 104) * (x - 104)) / (35 * 35) + ((y - 55) * (y - 55)) / (36 * 36) <= 1;
      const e3 = ((x - 26) * (x - 26)) / (30 * 30) + ((y - 67) * (y - 67)) / (22 * 22) <= 1;
      return e1 || e2 || e3;
    };
    const tegels = [];
    for (let gy = 0; gy < 100; gy += 5) {
      for (let gx = 0; gx < 160; gx += 5) {
        const cx = gx + 2.5;
        const cy = gy + 2.5;
        if (!inVleugel(cx, cy)) continue;
        const dx = (cx - 42) / 72;
        const dy = (cy - 52) / 54;
        const afstand = Math.sqrt(dx * dx + dy * dy);
        const hoek = Math.atan2(dy, dx);
        const golf = Math.sin(hoek * 7 + afstand * 8) * 0.5 + 0.5;
        let t = afstand * 0.52 + golf * 0.34 + (cx / 160) * 0.24 + (rnd() - 0.5) * 0.2;
        const ader = Math.abs(Math.sin(hoek * 8 + afstand * 3.2)) < 0.075 || Math.abs(Math.sin(hoek * 3 - afstand * 8)) < 0.055;
        let kleur;
        if (ader) {
          kleur = diep[Math.floor(rnd() * diep.length)];
        } else if (t < 0.36) {
          kleur = blues[Math.floor(rnd() * 3)];
        } else if (t < 0.58) {
          kleur = blues[2 + Math.floor(rnd() * 4)];
        } else if (t < 0.78) {
          kleur = greens[Math.floor(rnd() * 3)];
        } else {
          kleur = greens[2 + Math.floor(rnd() * 4)];
        }
        const dekkend = ader ? '0.95' : (0.86 + rnd() * 0.14).toFixed(2);
        tegels.push(`<rect x="${gx}" y="${gy}" width="4.25" height="4.25" rx="0.55" fill="${kleur}" opacity="${dekkend}"/>`);
      }
    }
    vleugelCache = `<svg class="pm-kunst" viewBox="0 0 160 100" preserveAspectRatio="none" aria-hidden="true"><rect width="160" height="100" fill="#052817"/>${tegels.join('')}</svg>`;
    return vleugelCache;
  }

  /* ------------------------------------------------------------------ */
  /* 3. Status en kaartopbouw                                            */
  /* ------------------------------------------------------------------ */
  const staat = { bank: 'abn', soort: 'debit', naam: '', iban: '', pasnummer: '', verval: '', opties: {} };
  BANKEN.forEach((bank) => {
    staat.opties[bank.id] = { debit: {}, credit: {} };
    (bank.opties || []).forEach((groep) => {
      staat.opties[bank.id].debit[groep.sleutel] = groep.standaard;
    });
    const credit = CREDIT_CONFIG[bank.id];
    (credit?.opties || []).forEach((groep) => {
      staat.opties[bank.id].credit[groep.sleutel] = groep.standaard;
    });
  });

  /* Elke kaart is een samengesteld bankobject: basisgegevens (naam, vlag)
     plus de configuratie van de betaalpas of de creditcard. */
  function bankVan(id, soort = 'debit') {
    const basis = BANK_OP_ID[id];
    if (!basis) return null;
    if (soort === 'credit') {
      const credit = CREDIT_CONFIG[id];
      if (!credit) return null;
      return {
        ...basis,
        ...credit,
        id: basis.id,
        naam: basis.naam,
        vlag: basis.vlag,
        creditBeschikbaar: true,
        soort: 'credit',
        stand: 'liggend',
      };
    }
    return {
      ...basis,
      creditBeschikbaar: !!CREDIT_CONFIG[id],
      soort: 'debit',
      stand: 'liggend',
    };
  }

  const huidigeBank = () => bankVan(staat.bank, staat.soort) || bankVan('abn', 'debit');
  const optiesVoor = (bank) => {
    const bak = staat.opties[bank.id] || (staat.opties[bank.id] = { debit: {}, credit: {} });
    return bak[bank.soort] || (bak[bank.soort] = {});
  };
  const huidigeOpties = () => optiesVoor(huidigeBank());
  const huidigNetwerk = (bank) =>
    bank.opties && bank.opties.some((groep) => groep.sleutel === 'netwerk')
      ? optiesVoor(bank).netwerk || bank.netwerkStandaard
      : bank.netwerkStandaard;

  const alleKaarten = () => {
    const lijst = [];
    BANKEN.forEach((bank) => {
      lijst.push(bankVan(bank.id, 'debit'));
      if (CREDIT_CONFIG[bank.id]) lijst.push(bankVan(bank.id, 'credit'));
    });
    return lijst;
  };

  /* Materiaalprofielen voor het 3D-model. Elke pas heeft een eigen
     oppervlak: pvc met korrel, hoogglans, mat gerecycled plastic, geborsteld
     metaal of goud met een fijne borsteling. Dikte, randmateriaal en chiptype
     horen bij het profiel. */
  const MATERIAAL_BASIS = {
    ruwheid: 0.42,
    metaal: 0.02,
    clearcoat: 0.62,
    clearcoatRuwheid: 0.22,
    reflectie: 0.46,
    env: 0.85,
    reliëf: 0.34,
    micro: 'korrel',
    dikte: 0.085,
    randRuwheid: 0.38,
    randMetaal: 0.06,
    chip: 'goud',
  };

  const MATERIALEN = {
    'abn:debit': { ruwheid: 0.38, clearcoat: 0.72, env: 0.9 },
    'abn:credit': { ruwheid: 0.32, metaal: 0.34, clearcoat: 0.55, micro: 'borstel', chip: 'zilver', randMetaal: 0.35, randRuwheid: 0.3 },
    'ing:debit': { ruwheid: 0.36, clearcoat: 0.76, env: 0.95 },
    'ing:credit': { ruwheid: 0.3, metaal: 0.5, clearcoat: 0.5, micro: 'borstel', chip: 'zilver', randMetaal: 0.45, randRuwheid: 0.28 },
    'rabo:debit': { ruwheid: 0.5, clearcoat: 0.45, env: 0.72 },
    'rabo:credit': { ruwheid: 0.28, metaal: 0.62, clearcoat: 0.4, micro: 'borstel', env: 1.0, dikte: 0.098, randMetaal: 0.5, randRuwheid: 0.28 },
    'bunq:debit': { ruwheid: 0.4, clearcoat: 0.66 },
    'bunq:credit': { ruwheid: 0.35, metaal: 0.9, clearcoat: 0.22, clearcoatRuwheid: 0.32, micro: 'borstel', env: 1.1, dikte: 0.108, randMetaal: 0.8, randRuwheid: 0.3 },
    'knab:debit': { ruwheid: 0.58, clearcoat: 0.32, env: 0.65 },
    'knab:credit': { ruwheid: 0.3, clearcoat: 0.9, clearcoatRuwheid: 0.08, env: 1.0 },
    'revolut:debit': { ruwheid: 0.46, clearcoat: 0.5 },
    'revolut:credit': { ruwheid: 0.25, metaal: 0.76, clearcoat: 0.45, micro: 'borstel', env: 1.15, dikte: 0.102, chip: 'zilver', randMetaal: 0.7, randRuwheid: 0.26 },
    'asn:debit': { ruwheid: 0.56, clearcoat: 0.3, env: 0.65 },
    'asn:credit': { ruwheid: 0.48, clearcoat: 0.4, env: 0.75 },
    'triodos:debit': { ruwheid: 0.4, clearcoat: 0.62, env: 0.88 },
    'regio:debit': { ruwheid: 0.42, clearcoat: 0.62 },
    'regio:credit': { ruwheid: 0.33, clearcoat: 0.84, clearcoatRuwheid: 0.1, env: 0.95 },
    'sns:debit': { ruwheid: 0.44, clearcoat: 0.58 },
    'sns:credit': { ruwheid: 0.31, clearcoat: 0.86, clearcoatRuwheid: 0.1, env: 0.95 },
    'vlk:debit': { ruwheid: 0.46, metaal: 0.3, clearcoat: 0.35, micro: 'linnen', env: 0.8, dikte: 0.094, randMetaal: 0.35, randRuwheid: 0.34 },
    'vlk:credit': { ruwheid: 0.26, metaal: 0.78, clearcoat: 0.42, micro: 'borstel', env: 1.12, dikte: 0.108, randMetaal: 0.75, randRuwheid: 0.26 },
    'nn:debit': { ruwheid: 0.44, clearcoat: 0.58 },
    'nn:credit': { ruwheid: 0.36, clearcoat: 0.72 },
    'n26:debit': { ruwheid: 0.55, clearcoat: 0.35, env: 0.7, chip: 'zilver' },
    'n26:credit': { ruwheid: 0.34, metaal: 0.9, clearcoat: 0.24, clearcoatRuwheid: 0.3, micro: 'borstel', env: 1.08, dikte: 0.106, chip: 'zilver', randMetaal: 0.82, randRuwheid: 0.3 },
    'bitsafe:debit': { ruwheid: 0.52, clearcoat: 0.4, env: 0.72, chip: 'zilver' },
    'bitsafe:credit': { ruwheid: 0.38, clearcoat: 0.7, env: 0.85, chip: 'zilver' },
  };

  function materiaalVoor(bank) {
    const profiel = { ...MATERIAAL_BASIS, ...(MATERIALEN[`${bank.id}:${bank.soort}`] || {}) };
    if (bank.id === 'abn' && bank.soort === 'credit') {
      const goud = optiesVoor(bank).kaartsoort === 'goud';
      profiel.metaal = goud ? 0.72 : 0.34;
      profiel.ruwheid = goud ? 0.27 : 0.32;
      profiel.chip = goud ? 'goud' : 'zilver';
    }
    return profiel;
  }

  function gezichtCredit(bank) {
    const net = huidigNetwerk(bank);
    switch (bank.id) {
      case 'abn': {
        const goud = optiesVoor(bank).kaartsoort === 'goud';
        return `<span class="pm-vlak pm-voor pas-abn-credit${goud ? ' pas-abn-credit--goud' : ''}" aria-hidden="true">
          ${logo('abn.svg')}
          ${CONTACT}
          ${CHIP}
          ${netwerkHtml(net, { credit: true })}
          ${gegevens('', true)}
        </span>`;
      }

      case 'ing':
        return `<span class="pm-vlak pm-voor pas-ing-credit" aria-hidden="true">
          ${logo('ing.svg')}
          ${CHIP}
          ${CONTACT}
          ${netwerkHtml('mc', { credit: true })}
          ${gegevens('', true)}
        </span>`;

      case 'rabo':
        return `<span class="pm-vlak pm-voor pas-rabo-credit" aria-hidden="true">
          ${raboLijnen()}
          ${logo('rabo-woordmerk.svg')}
          ${CHIP}
          ${CONTACT}
          ${netwerkHtml(net, { credit: true })}
          ${gegevens('', true)}
        </span>`;

      case 'bunq':
        return `<span class="pm-vlak pm-voor pas-bunq-credit" aria-hidden="true">
          <span class="pm-woordmerk">bunq</span>
          ${CONTACT}
          ${CHIP}
          <span class="pm-antenna" aria-hidden="true"></span>
          ${netwerkHtml('mc', { credit: true, mono: true })}
          ${gegevens('', true)}
        </span>`;

      case 'knab':
        return `<span class="pm-vlak pm-voor pas-knab-credit" aria-hidden="true">
          ${knabCreditKunst()}
          ${logo('knab.svg', 'pm-logo--wit')}
          ${CONTACT}
          ${CHIP}
          ${netwerkHtml('mc', { credit: true })}
          ${gegevens('', true)}
        </span>`;

      case 'revolut':
        return `<span class="pm-vlak pm-voor pas-revolut-credit" aria-hidden="true">
          <span class="pm-woordmerk">Revolut</span>
          <span class="pm-ultra" aria-hidden="true">Ultra</span>
          ${CHIP}
          ${CONTACT}
          ${netwerkHtml('mc', { credit: true })}
          ${gegevens('', true)}
        </span>`;

      case 'asn':
        return `<span class="pm-vlak pm-voor pas-asn-credit" aria-hidden="true">
          ${logo('asn.svg', 'pm-logo--wit')}
          ${CONTACT}
          ${CHIP}
          ${netwerkHtml('visa', { credit: true, visaLicht: true })}
          ${gegevens('', true)}
        </span>`;

      case 'regio':
        return `<span class="pm-vlak pm-voor pas-regio-credit" aria-hidden="true">
          <span class="pm-kunst pm-ringen" aria-hidden="true"></span>
          ${logo('regio.svg', 'pm-logo--wit')}
          ${CONTACT}
          ${CHIP}
          ${netwerkHtml(net, { credit: true, visaLicht: true })}
          ${gegevens('', true)}
        </span>`;

      case 'sns':
        return `<span class="pm-vlak pm-voor pas-sns-credit" aria-hidden="true">
          <span class="sns-letters sns-letters--credit" aria-hidden="true">SNS</span>
          ${logo('sns.svg', 'pm-logo--wit')}
          ${CONTACT}
          ${CHIP}
          ${netwerkHtml('visa', { credit: true, visaLicht: true })}
          ${gegevens('', true)}
        </span>`;

      case 'vlk':
        return `<span class="pm-vlak pm-voor pas-vlk-credit" aria-hidden="true">
          <span class="pm-kunst vlk-guilloche" aria-hidden="true"></span>
          ${logo('vlk.svg')}
          <span class="vlk-gold-label" aria-hidden="true">Gold</span>
          ${CONTACT}
          ${CHIP}
          ${netwerkHtml('mc', { credit: true })}
          ${gegevens('', true)}
        </span>`;

      case 'nn':
        return `<span class="pm-vlak pm-voor pas-nn-credit" aria-hidden="true">
          <span class="nn-sweep" aria-hidden="true"></span>
          ${logo('nn.svg', 'pm-logo--wit')}
          ${CONTACT}
          ${CHIP}
          ${netwerkHtml('mc', { credit: true, mono: true })}
          ${gegevens('', true)}
        </span>`;

      case 'n26':
        return `<span class="pm-vlak pm-voor pas-n26-credit" aria-hidden="true">
          <span class="pm-woordmerk pm-woordmerk--n26">N26</span>
          <span class="n26-metal-label" aria-hidden="true">Metal</span>
          ${CONTACT}
          ${CHIP}
          ${netwerkHtml('mc', { credit: true, mono: true })}
          ${gegevens('', true)}
        </span>`;

      case 'bitsafe':
        return `<span class="pm-vlak pm-voor pas-bitsafe-credit" aria-hidden="true">
          ${bitsafeMerk(true)}
          <span class="bitsafe-archen" aria-hidden="true"></span>
          <span class="bitsafe-prepaid" aria-hidden="true">Prepaid</span>
          ${CONTACT}
          ${CHIP}
          ${netwerkHtml('mc', { credit: true, mono: true })}
          ${gegevens('', true)}
        </span>`;

      default:
        return '';
    }
  }

  function gezichtHtml(bank) {
    if (bank.soort === 'credit') return gezichtCredit(bank);
    const net = huidigNetwerk(bank);
    switch (bank.id) {
      case 'abn':
        return `<span class="pm-vlak pm-voor pas-abn" aria-hidden="true">
          <svg class="pm-kunst" viewBox="0 0 160 100" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 0H160V37C126 52 96 34 62 46C36 55 18 48 0 60Z" fill="#b7e5de" opacity="0.34"/>
            <path d="M0 72C28 56 56 82 90 64C116 50 138 58 160 42V100H0Z" fill="#0a6f67" opacity="0.46"/>
            <path d="M0 88C40 72 78 96 112 78C134 67 148 68 160 60V100H0Z" fill="#064f49" opacity="0.5"/>
          </svg>
          ${logo('abn.svg', 'pm-logo--wit')}
          ${CONTACT}
          <img class="pm-abn-symbool" src="assets/logos/abn-symbool.svg" alt="" aria-hidden="true" draggable="false">
          ${CHIP}
          ${netwerkHtml('mc')}
          ${gegevens()}
        </span>`;

      case 'ing':
        return `<span class="pm-vlak pm-voor pas-ing" aria-hidden="true">
          ${logo('ing.svg', 'pm-logo--wit')}
          ${CONTACT}
          ${CHIP}
          ${netwerkHtml(net, { visaLicht: true })}
          ${gegevens()}
        </span>`;

      case 'rabo': {
        const rekening = optiesVoor(bank).rekening || 'particulier';
        return `<span class="pm-vlak pm-voor pas-rabo pas-rabo--${esc(rekening)}" aria-hidden="true">
          ${raboLijnen()}
          ${logo('rabo-woordmerk.svg')}
          <span class="rabo-strepen" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
          ${CHIP}
          ${CONTACT}
          ${netwerkHtml(net)}
          ${gegevens('pm-gegevens--rechts')}
        </span>`;
      }

      case 'bunq':
        return `<span class="pm-vlak pm-voor pas-bunq" aria-hidden="true">
          <span class="pm-woordmerk">bunq</span>
          ${CONTACT}
          ${CHIP}
          ${netwerkHtml('mc', { mono: true })}
          ${gegevens()}
        </span>`;

      case 'knab':
        return `<span class="pm-vlak pm-voor pas-knab" aria-hidden="true">
          ${logo('knab.svg', 'pm-logo--wit')}
          ${CONTACT}
          <span class="knab-paneel" aria-hidden="true">${knabKunst()}</span>
          <span class="knab-accent" aria-hidden="true"></span>
          ${CHIP}
          ${gegevens()}
          ${netwerkHtml('mc')}
          <span class="knab-voet">Debit · knab.nl</span>
        </span>`;

      case 'revolut':
        return `<span class="pm-vlak pm-voor pas-revolut" aria-hidden="true">
          <span class="pm-woordmerk">Revolut</span>
          ${CONTACT}
          ${CHIP}
          ${netwerkHtml('mc', { mono: true })}
          ${gegevens()}
        </span>`;

      case 'asn': {
        const kleur = optiesVoor(bank).kleur || 'creme';
        return `<span class="pm-vlak pm-voor pas-asn${kleur === 'geel' ? ' pas-asn--geel' : ''}" aria-hidden="true">
          ${logo('asn.svg')}
          ${CONTACT}
          <img class="asn-eekhoorn" src="assets/logos/asn-eekhoorn.svg" alt="" aria-hidden="true" draggable="false">
          ${CHIP}
          ${netwerkHtml('visa')}
          ${gegevens()}
        </span>`;
      }

      case 'triodos':
        return `<span class="pm-vlak pm-voor pas-triodos" aria-hidden="true">
          ${triodosVleugel()}
          ${logo('triodos.svg', 'pm-logo--wit')}
          ${CONTACT}
          ${CHIP}
          ${netwerkHtml('visa', { visaLicht: true })}
          ${gegevens()}
        </span>`;

      case 'regio':
        return `<span class="pm-vlak pm-voor pas-regio" aria-hidden="true">
          <span class="pm-kunst pm-ringen" aria-hidden="true"></span>
          ${logo('regio.svg')}
          ${CONTACT}
          ${CHIP}
          ${netwerkHtml(net, net === 'visa' ? { visaLicht: true } : { mono: true })}
          ${gegevens()}
        </span>`;

      case 'sns':
        return `<span class="pm-vlak pm-voor pas-sns" aria-hidden="true">
          ${logo('sns.svg')}
          <span class="sns-letters" aria-hidden="true">SNS</span>
          ${CONTACT}
          ${CHIP}
          ${netwerkHtml(net)}
          ${gegevens()}
        </span>`;

      case 'vlk':
        return `<span class="pm-vlak pm-voor pas-vlk" aria-hidden="true">
          <span class="vlk-lijnen" aria-hidden="true"></span>
          ${logo('vlk.svg', 'pm-logo--wit')}
          ${CONTACT}
          ${CHIP}
          ${netwerkHtml('mc', { mono: true })}
          ${gegevens()}
        </span>`;

      case 'nn':
        return `<span class="pm-vlak pm-voor pas-nn" aria-hidden="true">
          ${logo('nn.svg')}
          ${CONTACT}
          ${CHIP}
          ${netwerkHtml('mc', { mono: true })}
          ${gegevens()}
        </span>`;

      case 'n26':
        return `<span class="pm-vlak pm-voor pas-n26" aria-hidden="true">
          <span class="n26-band" aria-hidden="true"></span>
          <span class="n26-boog" aria-hidden="true"></span>
          <span class="pm-woordmerk pm-woordmerk--n26">N26</span>
          <span class="n26-debit" aria-hidden="true">debit</span>
          ${CONTACT}
          ${CHIP}
          ${netwerkHtml('mc', { mono: true })}
          ${gegevens()}
        </span>`;

      case 'bitsafe':
        return `<span class="pm-vlak pm-voor pas-bitsafe" aria-hidden="true">
          ${bitsafeMerk(false)}
          <span class="bitsafe-archen" aria-hidden="true"></span>
          ${CONTACT}
          ${CHIP}
          ${netwerkHtml('visa')}
          ${gegevens()}
        </span>`;

      default:
        return '';
    }
  }

  function achterHtml(bank) {
    const net = huidigNetwerk(bank);
    const licht = bank.achter.licht === true;
    const credit = bank.soort === 'credit';
    const netOpties = { credit };
    if (net === 'visa') netOpties.visaLicht = !licht;
    else netOpties.mono = !licht;
    const extraKlasse = bank.id === 'bunq' ? ' pm-achter--bunq' : '';
    return `<span class="pm-vlak pm-achter pm-achter--${bank.id}${bank.soort === 'credit' ? ' pm-achter--credit' : ''}${extraKlasse}" data-licht="${licht ? 'ja' : 'nee'}" aria-hidden="true" style="--back-bg:${bank.achter.bg};--back-bg2:${bank.achter.bg2};--back-ink:${bank.achter.ink}">
      <span class="pm-achter__kop">
        <span class="pm-achter__merk">${esc(bank.naam)}</span>
      </span>
      <span class="pm-magneet" aria-hidden="true"></span>
      <span class="pm-achter__rij">
        <span class="pm-handtekening">
          <span class="pm-handtekening__label">Handtekening</span>
          <span class="pm-signatuur" data-pm-signatuur>
            <svg class="pm-signatuur__paraaf" data-pm-paraaf viewBox="0 0 1000 160" preserveAspectRatio="none" aria-hidden="true"></svg>
            <span class="pm-handtekening__naam" data-pm-handtekening>J. Jansen</span>
          </span>
        </span>
      </span>
      <span class="pm-achter__uitleg">Ontwerpstudie van DecaUI · geen echte bankpas. Gebruik geen echte kaartgegevens; een CVC wordt nooit gevraagd of getoond.</span>
      <span class="pm-achter__voet"><span>DecaUI · pasmodel</span><span class="pm-achter__net">${netwerkHtml(net, netOpties)}</span></span>
    </span>`;
  }

  function bouwKaart() {
    const kaart = $('[data-pm-kaart]');
    const bank = huidigeBank();
    if (!kaart) return;
    kaart.dataset.stand = bank.stand;
    kaart.dataset.inkeping = bank.inkeping || 'geen';
    kaart.innerHTML = `
      <span class="pm-rand" style="--z:-1.35" aria-hidden="true"></span>
      <span class="pm-rand" style="--z:-0.7" aria-hidden="true"></span>
      <span class="pm-rand" style="--z:0" aria-hidden="true"></span>
      <span class="pm-rand" style="--z:0.65" aria-hidden="true"></span>
      ${gezichtHtml(bank)}
      ${achterHtml(bank)}`;
    const voorVlak = kaart.querySelector('.pm-voor');
    if (voorVlak) {
      const leeslicht = document.createElement('span');
      leeslicht.className = 'pm-leeslicht';
      leeslicht.setAttribute('aria-hidden', 'true');
      voorVlak.insertBefore(leeslicht, voorVlak.firstChild);
    }
    kaart.style.setProperty('--rand-1', bank.rand[0]);
    kaart.style.setProperty('--rand-2', bank.rand[1]);
    const stage = $('[data-pm-stage]');
    if (stage) {
      stage.style.setProperty('--pm-glow-1', bank.gloed[0]);
      stage.style.setProperty('--pm-glow-2', bank.gloed[1]);
    }
    if (threeScene && threeScene.actief) threeScene.zetBank(bank);
  }

  function bouwMini(bank) {
    const net = huidigNetwerk(bank);
    const id = `${bank.id}:${bank.soort}`;
    const soortLabel = bank.soort === 'credit' ? 'Creditcard' : 'Betaalpas';
    return `<button type="button" class="pm-mini" data-pm-mini="${id}" aria-pressed="false" aria-label="${esc(bank.naam)}, ${soortLabel}, ${esc(netLabel(net, bank.soort))}. Open in de studio.">
      <span class="pm-mini__kaart" data-stand="liggend" data-inkeping="${bank.inkeping || 'geen'}" aria-hidden="true"><span class="pm-mini__vlak" data-stand="liggend">${gezichtHtml(bank)}</span></span>
      <span class="pm-mini__naam">${esc(bank.naam)}</span>
      <span class="pm-mini__type d-mono">${soortLabel} · ${esc(netLabel(net, bank.soort))}</span>
    </button>`;
  }

  function bouwRail() {
    const rail = $('[data-pm-rail]');
    if (!rail) return;
    rail.innerHTML = alleKaarten().map((bank) => bouwMini(bank)).join('');
    werkMiniStandenBij();
  }

  function bankMetaTekst(id, geenCredit) {
    if (geenCredit) return 'Geen creditcard';
    return CREDIT_CONFIG[id] ? 'Debet + credit' : 'Alleen debet';
  }

  function bouwBankkeuze() {
    const houder = $('[data-pm-banken]');
    if (!houder) return;
    houder.innerHTML = BANKEN.map(
      (bank) => `<button type="button" class="pm-bank" data-pm-bank="${bank.id}" aria-pressed="false">
        <span class="pm-bank__vlag" style="--b1:${bank.vlag[0]};--b2:${bank.vlag[1]};--b3:${bank.vlag[2]}" aria-hidden="true"></span>
        <span class="pm-bank__tekst"><span class="pm-bank__naam">${esc(bank.naam)}</span><span class="pm-bank__meta" data-pm-bank-meta>${esc(bankMetaTekst(bank.id, false))}</span></span>
      </button>`
    ).join('');
    werkBankkeuzeBij();
  }

  function werkBankkeuzeBij() {
    $$('[data-pm-bank]').forEach((knop) => {
      const basis = BANK_OP_ID[knop.dataset.pmBank];
      if (!basis) return;
      const geenCredit = staat.soort === 'credit' && !CREDIT_CONFIG[basis.id];
      knop.disabled = geenCredit;
      knop.setAttribute('aria-pressed', String(knop.dataset.pmBank === staat.bank));
      const meta = knop.querySelector('[data-pm-bank-meta]');
      if (meta) meta.textContent = bankMetaTekst(basis.id, geenCredit);
      if (geenCredit) knop.title = `${basis.naam} geeft geen creditcards uit`;
      else if (CREDIT_CONFIG[basis.id]) knop.title = `${basis.naam}: betaalpas en creditcard`;
      else knop.title = `${basis.naam}: alleen een betaalpas`;
    });
  }

  function werkMiniStandenBij() {
    const actief = `${staat.bank}:${staat.soort}`;
    $$('[data-pm-mini]').forEach((knop) => knop.setAttribute('aria-pressed', String(knop.dataset.pmMini === actief)));
  }

  function bouwOpties() {
    const bank = huidigeBank();
    const actief = optiesVoor(bank);
    const blok = $('[data-pm-opties-blok]');
    const houder = $('[data-pm-opties]');
    if (!blok || !houder) return;
    const groepen = bank.opties || [];
    blok.hidden = groepen.length === 0;
    if (!groepen.length) {
      houder.innerHTML = '';
      return;
    }
    houder.innerHTML = groepen
      .map(
        (groep) => `<fieldset class="pm-optiegroep">
          <legend>${esc(groep.titel)}</legend>
          <div class="pm-keuzes">${groep.waarden
            .map(
              ([waarde, label]) =>
                `<button type="button" class="pm-keuze" data-pm-optie="${groep.sleutel}" data-pm-waarde="${waarde}" aria-pressed="${actief[groep.sleutel] === waarde}">${esc(label)}</button>`
            )
            .join('')}</div>
        </fieldset>`
      )
      .join('');
  }

  function werkOptiesBij() {
    const actief = huidigeOpties();
    $$('[data-pm-optie]').forEach((knop) => {
      const groep = knop.dataset.pmOptie;
      knop.setAttribute('aria-pressed', String(actief[groep] === knop.dataset.pmWaarde));
    });
  }

  function werkInfoBij() {
    const bank = huidigeBank();
    const tekst = $('[data-pm-info-tekst]');
    const feiten = $('[data-pm-feiten]');
    const bron = $('[data-pm-bron]');
    const stap = $('[data-pm-info-stap]');
    if (tekst) tekst.textContent = bank.info;
    if (feiten) feiten.innerHTML = bank.feiten.map(([sleutel, waarde]) => `<li><span>${esc(sleutel)}</span><span>${esc(waarde)}</span></li>`).join('');
    if (bron) {
      bron.href = bank.bron.url;
      bron.textContent = bank.bron.label;
    }
    if (stap) stap.textContent = bank.opties && bank.opties.length ? '04' : '03';
  }

  function werkKopBij() {
    const bank = huidigeBank();
    const net = huidigNetwerk(bank);
    const kaarten = alleKaarten();
    const index = kaarten.findIndex((item) => item.id === bank.id && item.soort === bank.soort);
    const zet = (sel, waarde) => {
      const el = $(sel);
      if (el) el.textContent = waarde;
    };
    zet('[data-pm-stage-bank]', bank.naam);
    zet('[data-pm-stage-type]', `${bank.soort === 'credit' ? 'Creditcard' : 'Betaalpas'} · ${netLabel(net, bank.soort)}`);
    zet('[data-pm-watermerk]', bank.naam);
    zet('[data-pm-teller]', `${index + 1} / ${kaarten.length}`);
  }

  /* Tekst op elke pas: front, achterkant en de zevenentwintig miniaturen. */
  let fitFrame = 0;
  function planFit() {
    if (fitFrame) cancelAnimationFrame(fitFrame);
    fitFrame = requestAnimationFrame(() => {
      fitFrame = 0;
      pasAlleFitsToe();
    });
  }

  function werkMiniSchalen() {
    $$('.pm-mini__kaart').forEach((kaart) => {
      const breedte = kaart.clientWidth;
      if (breedte > 0) kaart.style.setProperty('--ms', (breedte / 300).toFixed(4));
    });
  }

  function pasAlleFitsToe() {
    werkMiniSchalen();
    $$('.pm-fit').forEach((wacht) => {
      const tekst = wacht.firstElementChild;
      if (!tekst) return;
      wacht.style.removeProperty('--fit');
      const beschikbaar = wacht.clientWidth;
      const nodig = tekst.scrollWidth;
      if (beschikbaar > 0 && nodig > beschikbaar + 0.5) {
        wacht.style.setProperty('--fit', Math.max(0.52, (beschikbaar / nodig) * 0.985).toFixed(3));
      }
    });
  }

  /* Handtekening: de volledige naam van de kaarthouder in een echt
     signatuurlettertype (Mr De Haviland, SIL OFL), aangevuld met een
     deterministische paraaf. De naam wordt zo groot mogelijk gezet en past
     zich aan de breedte van het handtekeningvak aan; de paraaf volgt de naam
     en is voor dezelfde naam altijd gelijk. */
  const TUSSENVOEGSELS = new Set([
    'van', 'de', 'der', 'den', 'ten', 'ter', 'te', 'in', 'op', 'tot', 'bij', 'uit', 'voor', 'aan',
    'en', 'over', 'onder', 'achter', 'zonder', 'het',
  ]);
  let signatuurMeetctx = null;

  function mooieNaam(naam) {
    const schoon = String(naam || '')
      .replace(/[^\p{L}\s'’.-]/gu, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (!schoon) return '';
    return schoon
      .split(' ')
      .map((woord, woordIndex) =>
        woord
          .split('-')
          .map((deel, deelIndex) => {
            const kern = deel.replace(/\.+$/, '');
            if (woordIndex > 0 && deelIndex === 0 && TUSSENVOEGSELS.has(kern.toLowerCase())) return deel.toLowerCase();
            const letters = deel.match(/\p{L}+/u);
            if (!letters) return deel;
            const netjes = letters[0].charAt(0).toUpperCase() + letters[0].slice(1).toLowerCase();
            return deel.replace(letters[0], netjes);
          })
          .join('-')
      )
      .join(' ');
  }

  function naamBreedteEm(tekst) {
    if (!signatuurMeetctx) signatuurMeetctx = document.createElement('canvas').getContext('2d');
    signatuurMeetctx.font = '400 100px "Mr De Haviland", "Segoe Script", "Bradley Hand", cursive';
    return Math.max(0.6, signatuurMeetctx.measureText(tekst).width / 100);
  }

  function containerCqw(kaart) {
    if (!kaart) return 1;
    let probe = kaart.querySelector('[data-pm-cqw-probe]');
    if (!probe) {
      probe = document.createElement('span');
      probe.setAttribute('data-pm-cqw-probe', '');
      probe.setAttribute('aria-hidden', 'true');
      probe.style.cssText = 'position:absolute;left:0;top:0;width:100cqw;height:0;visibility:hidden;pointer-events:none;';
      kaart.appendChild(probe);
    }
    return probe.offsetWidth || kaart.clientWidth || 1;
  }

  function signatuurParameters(naam, kaart) {
    const cqw = containerCqw(kaart);
    const vak = kaart ? kaart.querySelector('[data-pm-signatuur]') : null;
    const beschikbaar = vak && vak.clientWidth > 0 ? (vak.clientWidth / cqw) * 100 : 82;
    const ratio = naamBreedteEm(naam);
    const doel = Math.max(30, beschikbaar * 0.86);
    let grootte = Math.min(13.6, Math.max(4.8, doel / ratio));
    let natuurlijk = grootte * ratio;
    if (natuurlijk > beschikbaar * 0.96) {
      grootte = Math.max(3.4, (beschikbaar * 0.96) / ratio);
      natuurlijk = grootte * ratio;
    }
    let breedte = 1;
    if (natuurlijk < doel) breedte = Math.min(1.18, doel / natuurlijk);
    if (natuurlijk * breedte > beschikbaar * 0.97) breedte = (beschikbaar * 0.97) / natuurlijk;
    return { grootte, breedte };
  }

  function paraafHtml(zaadTekst) {
    let zaad = 2166136261;
    for (const teken of String(zaadTekst || 'J. Jansen')) {
      zaad ^= teken.charCodeAt(0);
      zaad = Math.imul(zaad, 16777619) >>> 0;
    }
    const rnd = () => {
      zaad = (Math.imul(zaad, 1664525) + 1013904223) >>> 0;
      return zaad / 4294967296;
    };
    const n = (waarde) => waarde.toFixed(1);
    const paden = [];
    const startX = 18 + rnd() * 22;
    const yBasis = 118 + rnd() * 8;
    const dip = 12 + rnd() * 8;
    const golf = 7 + rnd() * 7;
    let d = `M${n(startX)} ${n(yBasis)}`;
    d += ` C${n(90 + rnd() * 30)} ${n(yBasis + dip)}, ${n(170 + rnd() * 30)} ${n(yBasis - golf)}, ${n(290 + rnd() * 35)} ${n(yBasis + rnd() * 6)}`;
    d += ` S${n(450 + rnd() * 40)} ${n(yBasis + golf)}, ${n(590 + rnd() * 40)} ${n(yBasis + rnd() * 5)}`;
    d += ` S${n(770 + rnd() * 35)} ${n(yBasis + golf + 4)}, ${n(886 + rnd() * 25)} ${n(yBasis - 4 - rnd() * 8)}`;
    d += ` C${n(930 + rnd() * 15)} ${n(yBasis - 20 - rnd() * 10)}, ${n(962 + rnd() * 12)} ${n(86 + rnd() * 18)}, ${n(976 + rnd() * 8)} ${n(48 + rnd() * 22)}`;
    paden.push(d);
    if (rnd() > 0.28) {
      let t = `M${n(966 + rnd() * 8)} ${n(74 + rnd() * 18)}`;
      t += ` C${n(922 + rnd() * 16)} ${n(138 + rnd() * 10)}, ${n(848 + rnd() * 22)} ${n(146 + rnd() * 8)}, ${n(760 + rnd() * 30)} ${n(140 + rnd() * 8)}`;
      t += ` S${n(640 + rnd() * 30)} ${n(132 + rnd() * 8)}, ${n(560 + rnd() * 30)} ${n(138 + rnd() * 6)}`;
      paden.push(t);
    }
    if (rnd() > 0.45) {
      paden.push(`M${n(6 + rnd() * 16)} ${n(104 + rnd() * 14)} C${n(42 + rnd() * 18)} ${n(122 + rnd() * 8)}, ${n(64 + rnd() * 18)} ${n(134 + rnd() * 6)}, ${n(88 + rnd() * 22)} ${n(136 + rnd() * 5)}`);
    }
    if (rnd() > 0.62) paden.push(`M${n(968 + rnd() * 12)} ${n(26 + rnd() * 14)} l0.8 0`);
    return paden.map((pad) => `<path d="${pad}"/>`).join('');
  }

  function werkSignatuurBij(naam) {
    const schoon = mooieNaam(naam);
    const weergave = schoon || 'J. Jansen';
    const kaart = $('[data-pm-kaart]');
    const params = signatuurParameters(weergave, kaart);
    const paraaf = paraafHtml(weergave.toLowerCase());
    $$('[data-pm-handtekening]').forEach((el) => {
      el.textContent = weergave;
      el.style.setProperty('--sig-grootte', params.grootte.toFixed(2));
      el.style.setProperty('--sig-breed', params.breedte.toFixed(3));
    });
    $$('[data-pm-paraaf]').forEach((svg) => {
      svg.innerHTML = paraaf;
    });
    $$('[data-pm-signatuur]').forEach((el) => el.classList.toggle('is-leeg', !schoon));
  }

  /* Naam en IBAN staan in de canvastextuur, die een schermlezer niet leest.
     Daarom staan ze daarnaast als echte tekst in de pagina (verborgen voor
     het oog) en in de toegankelijke naam van elke miniatuur. */
  function werkToegankelijkheid() {
    const bank = huidigeBank();
    const credit = bank.soort === 'credit';
    const naam = staat.naam.replace(/\s+/g, ' ').trim() || NAAM_PLACEHOLDER;
    const iban = staat.iban.trim() || IBAN_PLACEHOLDER;
    const nummer = staat.pasnummer.trim() || NUMMER_PLACEHOLDER;
    const verval = staat.verval.trim() || VERVAL_PLACEHOLDER;
    const gegevensZin = credit
      ? `Kaartgegevens: naam ${naam}, kaartnummer ${nummer}, vervaldatum ${verval}.`
      : `Kaartgegevens: naam ${naam}, IBAN ${iban}.`;
    $$('[data-pm-toegankelijk]').forEach((el) => {
      el.textContent = gegevensZin;
    });
    $$('[data-pm-mini]').forEach((knop) => {
      const [id, soort] = (knop.dataset.pmMini || '').split(':');
      const miniBank = bankVan(id, soort || 'debit');
      if (!miniBank) return;
      const miniCredit = miniBank.soort === 'credit';
      const miniGegevens = miniCredit
        ? `Naam ${naam}, kaartnummer ${nummer}, vervaldatum ${verval}`
        : `Naam ${naam}, IBAN ${iban}`;
      knop.setAttribute(
        'aria-label',
        `${miniBank.naam}, ${miniCredit ? 'Creditcard' : 'Betaalpas'}, ${netLabel(huidigNetwerk(miniBank), miniBank.soort)}. ${miniGegevens}. Open in de studio.`
      );
    });
  }

  function werkTekstenBij(vertraging = 140) {
    const naam = staat.naam.replace(/\s+/g, ' ').trim();
    const iban = staat.iban.trim();
    const nummer = staat.pasnummer.trim();
    const verval = staat.verval.trim();
    $$('[data-pm-naam]').forEach((el) => {
      el.textContent = naam || NAAM_PLACEHOLDER;
      el.classList.toggle('is-leeg', !naam);
    });
    $$('[data-pm-iban]').forEach((el) => {
      el.textContent = iban || IBAN_PLACEHOLDER;
      el.classList.toggle('is-leeg', !iban);
    });
    $$('[data-pm-nummer]').forEach((el) => {
      el.textContent = nummer || NUMMER_PLACEHOLDER;
      el.classList.toggle('is-leeg', !nummer);
    });
    $$('[data-pm-verval]').forEach((el) => {
      el.textContent = verval || VERVAL_PLACEHOLDER;
      el.classList.toggle('is-leeg', !verval);
    });
    werkSignatuurBij(naam);
    werkToegankelijkheid();
    pasAlleFitsToe();
    planFit();
    vraagTexturen(vertraging);
  }

  /* ------------------------------------------------------------------ */
  /* 4. Draaien, flipperen en zweven                                     */
  /* ------------------------------------------------------------------ */
  const kaartEl = $('[data-pm-kaart]');
  const sceneEl = $('[data-pm-scene]');
  const bankHouder = $('[data-pm-banken]');
  const optieHouder = $('[data-pm-opties]');
  const soortHouder = $('[data-pm-soortgroep]');
  const rail = $('[data-pm-rail]');
  const naamInvoer = $('[data-pm-invoer-naam]');
  const ibanInvoer = $('[data-pm-invoer-iban]');
  const ibanHulp = $('[data-pm-iban-hulp]');
  const nummerInvoer = $('[data-pm-invoer-nummer]');
  const nummerHulp = $('[data-pm-nummer-hulp]');
  const vervalInvoer = $('[data-pm-invoer-verval]');
  const vervalHulp = $('[data-pm-verval-hulp]');
  const creditNote = $('[data-pm-credit-note]');
  const mediaReduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const stageEl = $('[data-pm-stage]');
  let threeScene = null;
  let textuurTimer = 0;

  const RUST_RY = -7;
  const draai = {
    rx: 0,
    ry: RUST_RY,
    sleep: false,
    verplaatst: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    startRx: 0,
    startRy: 0,
    laatste: performance.now() - 2500,
  };
  let animatieTimer = 0;
  let autoAan = true;
  let zweef = 0;
  const KLEINE_KAART_GRENS = 320;
  let kleinStand = false;

  function rustHoek() {
    return kleinStand ? 0 : RUST_RY;
  }

  function geefDisplayBreedte() {
    if (threeScene && threeScene.actief && typeof threeScene.geefDisplayBreedte === 'function') {
      const breedte = threeScene.geefDisplayBreedte();
      if (breedte > 0) return breedte;
    }
    return kaartEl ? kaartEl.clientWidth : 0;
  }

  function isKleineKaart() {
    const breedte = geefDisplayBreedte();
    return breedte > 0 && breedte < KLEINE_KAART_GRENS;
  }

  /* Onder 320 px: rechtop, geen zweefstand en de kleine tekststijl. */
  function werkKleinStand(nieuw = isKleineKaart()) {
    if (!kaartEl) return;
    nieuw = !!nieuw;
    if (nieuw === kleinStand) {
      kaartEl.classList.toggle('pm-klein', nieuw);
      return;
    }
    const oudeRust = kleinStand ? 0 : RUST_RY;
    const wasRust = !draai.sleep && Math.abs(draai.ry - oudeRust) < 0.01;
    kleinStand = nieuw;
    kaartEl.classList.toggle('pm-klein', nieuw);
    if (wasRust) {
      draai.rx = 0;
      draai.ry = rustHoek();
      draai.laatste = performance.now();
      zetDraai();
      if (threeScene && threeScene.actief) {
        threeScene.weergave.rx = 0;
        threeScene.weergave.ry = draai.ry;
      }
    }
    if (nieuw) stopZweef();
    pasAlleFitsToe();
    planFit();
    werkAutoKnopBij();
  }

  function zetDraai() {
    if (kaartEl) {
      kaartEl.style.setProperty('--rx', draai.rx.toFixed(2));
      kaartEl.style.setProperty('--ry', draai.ry.toFixed(2));
    }
    if (threeScene && threeScene.actief && draai.sleep) {
      threeScene.weergave.rx = draai.rx;
      threeScene.weergave.ry = draai.ry;
    }
  }

  function animeerNaar(werk) {
    if (!kaartEl) return;
    kaartEl.classList.remove('is-sleep');
    kaartEl.classList.add('is-animeer');
    void kaartEl.offsetWidth;
    werk();
    clearTimeout(animatieTimer);
    animatieTimer = setTimeout(() => kaartEl.classList.remove('is-animeer'), 780);
  }

  function bepaalKant(ry) {
    const n = Math.round(ry / 180);
    return ((n % 2) + 2) % 2 === 0 ? 'voor' : 'achter';
  }

  function werkKantBij() {
    const bank = huidigeBank();
    const kant = bepaalKant(draai.ry);
    const knop = $('[data-pm-draai]');
    if (knop) {
      knop.setAttribute('aria-pressed', String(kant === 'achter'));
      knop.title = kant === 'achter' ? 'Bekijk de voorkant' : 'Bekijk de achterkant';
    }
    if (sceneEl) {
      sceneEl.setAttribute(
        'aria-label',
        `${bank.naam}, ${bank.soort === 'credit' ? 'creditcard' : 'betaalpas'}, ${netLabel(huidigNetwerk(bank), bank.soort)}. Je ziet de ${kant === 'achter' ? 'achterkant' : 'voorkant'}. Sleep om te draaien; gebruik de knoppen of de pijltjestoetsen.`
      );
    }
  }

  function draaiOm() {
    const kant = bepaalKant(draai.ry);
    const teken = kant === 'voor' ? 1 : -1;
    const doel = draai.ry + teken * 180;
    draai.laatste = performance.now();
    animeerNaar(() => {
      draai.rx = 0;
      draai.ry = doel;
      zetDraai();
    });
    werkKantBij();
  }

  function zetRecht() {
    const kant = bepaalKant(draai.ry);
    const doel =
      kant === 'voor'
        ? Math.round(draai.ry / 360) * 360
        : Math.round((draai.ry - 180) / 360) * 360 + 180;
    draai.laatste = performance.now();
    animeerNaar(() => {
      draai.rx = 0;
      draai.ry = doel;
      zetDraai();
    });
    werkKantBij();
  }

  function stopZweef() {
    zweef = 0;
    if (!kaartEl) return;
    kaartEl.style.removeProperty('--zweef-ry');
    kaartEl.style.removeProperty('--zweef-rx');
    kaartEl.style.removeProperty('--zweef-y');
  }

  function magBewegen() {
    return autoAan && !kleinStand && !html.classList.contains('animaties-uit') && !mediaReduce.matches;
  }

  function magVloeiendScrollen() {
    return !html.classList.contains('animaties-uit') && !mediaReduce.matches;
  }

  function werkAutoKnopBij() {
    const knop = $('[data-pm-auto]');
    if (!knop) return;
    const mag = !kleinStand && !html.classList.contains('animaties-uit') && !mediaReduce.matches;
    knop.disabled = !mag;
    knop.setAttribute('aria-pressed', String(mag && autoAan));
    knop.title = kleinStand
      ? 'Op dit formaat staat de pas recht voor je'
      : !mag
        ? 'Beweging staat uit via de schakelaar of je systeeminstelling'
        : autoAan
          ? 'Laat de pas zachter zweven'
          : 'Laat de pas weer zweven';
    if (!mag) stopZweef();
  }

  function zweeflus(nu) {
    let doel = 0;
    if (magBewegen() && !kleinStand && !draai.sleep && nu - draai.laatste > 1200) doel = 1;
    zweef += (doel - zweef) * 0.06;
    let zRy = 0;
    let zRx = 0;
    let zY = 0;
    if (zweef > 0.004 && magBewegen() && !kleinStand && !draai.sleep) {
      const t = nu / 1000;
      zRy = Math.sin(t * 0.6) * 4.2 * zweef;
      zRx = Math.cos(t * 0.47) * 1.25 * zweef;
      zY = Math.sin(t * 0.83) * 4.5 * zweef;
      if (kaartEl) {
        kaartEl.style.setProperty('--zweef-ry', zRy.toFixed(2));
        kaartEl.style.setProperty('--zweef-rx', zRx.toFixed(2));
        kaartEl.style.setProperty('--zweef-y', zY.toFixed(2));
      }
    } else if (zweef <= 0.004 && kaartEl && kaartEl.style.getPropertyValue('--zweef-ry')) {
      stopZweef();
    }
    if (threeScene && threeScene.actief) {
      threeScene.frame(nu, { rx: draai.rx, ry: draai.ry, sleep: draai.sleep, zweefRy: zRy, zweefRx: zRx, zweefY: zY });
    }
    requestAnimationFrame(zweeflus);
  }

  if (sceneEl && kaartEl) {
    sceneEl.addEventListener('pointerdown', (ev) => {
      if (ev.pointerType === 'mouse' && ev.button !== 0) return;
      draai.sleep = true;
      draai.verplaatst = false;
      draai.pointerId = ev.pointerId;
      draai.startX = ev.clientX;
      draai.startY = ev.clientY;
      draai.startRx = draai.rx;
      draai.startRy = draai.ry;
      draai.laatste = performance.now();
      clearTimeout(animatieTimer);
      kaartEl.classList.remove('is-animeer');
      stopZweef();
      sceneEl.classList.add('is-sleep');
      try {
        sceneEl.setPointerCapture(ev.pointerId);
      } catch (_) {
        /* oudere WebView: sleep werkt zonder capture ook */
      }
    });

    sceneEl.addEventListener('pointermove', (ev) => {
      if (!draai.sleep || ev.pointerId !== draai.pointerId) return;
      const dx = ev.clientX - draai.startX;
      const dy = ev.clientY - draai.startY;
      if (!draai.verplaatst && Math.hypot(dx, dy) > 5) draai.verplaatst = true;
      if (!draai.verplaatst) return;
      if (ev.cancelable) ev.preventDefault();
      draai.ry = draai.startRy + dx * 0.58;
      draai.rx = Math.max(-34, Math.min(34, draai.startRx - dy * 0.32));
      draai.laatste = performance.now();
      zetDraai();
    });

    const eindigSleep = (ev, annuleer = false) => {
      if (!draai.sleep) return;
      if (ev && ev.pointerId !== undefined && draai.pointerId !== null && ev.pointerId !== draai.pointerId) return;
      const wasVerplaatst = draai.verplaatst;
      const pid = draai.pointerId;
      draai.sleep = false;
      draai.verplaatst = false;
      draai.pointerId = null;
      sceneEl.classList.remove('is-sleep');
      if (pid !== null) {
        try {
          if (sceneEl.hasPointerCapture(pid)) sceneEl.releasePointerCapture(pid);
        } catch (_) {
          /* niets aan de hand */
        }
      }
      draai.laatste = performance.now();
      if (!wasVerplaatst && !annuleer) {
        draaiOm();
        return;
      }
      const dichtst = Math.round(draai.ry / 180) * 180;
      animeerNaar(() => {
        draai.rx = 0;
        if (!annuleer && Math.abs(draai.ry - dichtst) <= 42) draai.ry = dichtst;
        zetDraai();
      });
      werkKantBij();
    };

    sceneEl.addEventListener('pointerup', (ev) => eindigSleep(ev, false));
    sceneEl.addEventListener('pointercancel', (ev) => eindigSleep(ev, true));

    sceneEl.addEventListener('keydown', (ev) => {
      const trap = () => ev.preventDefault();
      if (ev.key === 'ArrowLeft') {
        draai.ry -= 14;
        draai.laatste = performance.now();
        animeerNaar(zetDraai);
        werkKantBij();
        trap();
      } else if (ev.key === 'ArrowRight') {
        draai.ry += 14;
        draai.laatste = performance.now();
        animeerNaar(zetDraai);
        werkKantBij();
        trap();
      } else if (ev.key === 'ArrowUp') {
        draai.rx = Math.max(-34, draai.rx - 8);
        draai.laatste = performance.now();
        animeerNaar(zetDraai);
        trap();
      } else if (ev.key === 'ArrowDown') {
        draai.rx = Math.min(34, draai.rx + 8);
        draai.laatste = performance.now();
        animeerNaar(zetDraai);
        trap();
      } else if (ev.key === ' ' || ev.key === 'Enter') {
        draaiOm();
        trap();
      } else if (ev.key === 'Home') {
        zetRecht();
        trap();
      }
    });
  }

  /* ------------------------------------------------------------------ */
  /* 4b. Three.js-kaart: echt 3D-model met dikte, licht en een canvas    */
  /* ------------------------------------------------------------------ */
  function vraagTexturen(vertraging = 140) {
    if (!threeScene || !threeScene.actief) return;
    clearTimeout(textuurTimer);
    if (vertraging <= 0) {
      threeScene.werkTexturen();
    } else {
      textuurTimer = setTimeout(() => {
        if (threeScene && threeScene.actief) threeScene.werkTexturen();
      }, vertraging);
    }
  }

  const ThreeKaart = {
    actief: false,
    klaar: false,
    mislukt: false,
    THREE: null,
    renderer: null,
    scene: null,
    camera: null,
    canvas: null,
    groep: null,
    mesh: null,
    frontMat: null,
    backMat: null,
    edgeMat: null,
    schaduw: null,
    textures: { voor: null, achter: null },
    geometrieen: {},
    weergave: { rx: 0, ry: RUST_RY },
    stand: 'liggend',
    breedte: 0,
    hoogte: 0,
    cssBron: '',
    cssPx: '',
    fontDatas: { signatuur: '', jetbrains: '' },
    logoData: {},
    logoWit: {},
    token: 0,
    textuurBreedte: 0,
    textuurKlein: false,
    voltooid: 0,
    hertekenTimer: 0,
    laatsteTijd: 0,
    observeerder: null,
    profiel: { ...MATERIAAL_BASIS },
    dikte: 0.085,
    faceZ: 0.07,
    envMap: null,
    glansTexture: null,
    glansMat: null,
    glansVoor: null,
    glansAchter: null,
    glansGeometrieen: {},
    glansActief: false,
    glansStart: 0,
    glansDuur: 0,
    glansRichting: 1,
    glansVolgende: 0,
    chipGroep: null,
    chipTexture: {},
    reliefs: { voor: null, achter: null },

    geefDisplayBreedte() {
      const land = this.stand !== 'staand';
      const cardW = land ? 8.56 : 5.4;
      if (this.camera && this.breedte > 0 && this.hoogte > 0) {
        const aspect = this.breedte / this.hoogte;
        const tan = Math.tan((this.camera.fov * Math.PI) / 360);
        const z = this.camera.position.z || 1;
        const breedte = (cardW * this.breedte) / (2 * tan * aspect * z);
        if (isFinite(breedte) && breedte > 0) return breedte;
      }
      return kaartEl ? kaartEl.clientWidth : 0;
    },

    isKlein(breedte = this.geefDisplayBreedte()) {
      return breedte > 0 && breedte < KLEINE_KAART_GRENS;
    },

    /* Figuurbreedte op het scherm × 2 (supersampling) × pixelverhouding. */
    gewensteTextuurBreedte(weergaveBreedte = this.geefDisplayBreedte()) {
      const weergave = weergaveBreedte > 0 ? weergaveBreedte : kaartEl ? kaartEl.clientWidth : 320;
      const dpr = Math.min(Math.max(window.devicePixelRatio || 1, 1), 3);
      const ruw = Math.round(weergave * 2 * dpr);
      return Math.min(2400, Math.max(320, ruw));
    },

    planTextuurHerteken(vertraging = 180) {
      if (!this.actief) return;
      clearTimeout(this.hertekenTimer);
      this.hertekenTimer = setTimeout(() => {
        this.hertekenTimer = 0;
        if (this.actief) this.werkTexturen();
      }, vertraging);
    },

    cssVoorBreedte(W) {
      const k = W / 100;
      let css = (this.cssBron || '').replace(/([0-9]*\.?[0-9]+)cqw/g, (_, getal) => (parseFloat(getal) * k).toFixed(3) + 'px');
      if (this.fontDatas.signatuur) {
        css = css.replace(/url\((["']?)\.\.\/fonts\/mr-de-haviland-latin\.woff2\1\)/g, () => `url("${this.fontDatas.signatuur}")`);
      }
      if (this.fontDatas.jetbrains) {
        css = css.replace(/url\((["']?)\.\.\/fonts\/jetbrains-mono-latin\.woff2\1\)/g, () => `url("${this.fontDatas.jetbrains}")`);
      }
      /* De showroom-CSS zet alles op border-box; de textuur-CSS heeft geen
         deca.css en moet die basisregel daarom zelf meenemen. Zonder deze
         regel valt de achterkant (met padding) rechts buiten het doek. */
      return `*,*::before,*::after{box-sizing:border-box}\n${css}`;
    },

    async start() {
      if (this.actief || this.mislukt) return;
      const THREE = window.THREE;
      const canvas = $('[data-pm-webgl]');
      if (!THREE || !canvas || !sceneEl) return;
      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
      } catch (fout) {
        this.mislukt = true;
        return;
      }
      if (!renderer || !renderer.getContext()) {
        this.mislukt = true;
        return;
      }
      this.THREE = THREE;
      this.canvas = canvas;
      this.renderer = renderer;
      renderer.setClearColor(0x000000, 0);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 3));
      if ('outputEncoding' in renderer) renderer.outputEncoding = THREE.sRGBEncoding;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
      camera.position.set(0, 0, 18);
      this.scene = scene;
      this.camera = camera;

      scene.add(new THREE.AmbientLight(0xffffff, 0.38));
      const key = new THREE.DirectionalLight(0xffffff, 0.72);
      key.position.set(3.2, 4.8, 6.5);
      scene.add(key);
      const fill = new THREE.DirectionalLight(0xcfe0ff, 0.28);
      fill.position.set(-4.8, -2.2, 4.8);
      scene.add(fill);
      const glans = new THREE.PointLight(0xffffff, 0.22, 42);
      glans.position.set(-2.4, 3.6, 4.2);
      scene.add(glans);
      const randLicht = new THREE.DirectionalLight(0xbfe3ff, 0.26);
      randLicht.position.set(-2.2, 3.2, -5.5);
      scene.add(randLicht);

      /* Procedurele studio-omgeving: geeft metaal, blanke lak en de bevels
         echte reflecties zonder externe HDR-bestanden. */
      try {
        this.envMap = this.maakOmgeving();
        if (this.envMap) scene.environment = this.envMap;
      } catch (_) {
        this.envMap = null;
      }

      this.frontMat = new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        roughness: 0.42,
        metalness: 0.02,
        clearcoat: 0.62,
        clearcoatRoughness: 0.22,
        reflectivity: 0.46,
        envMapIntensity: 0.85,
      });
      this.backMat = this.frontMat.clone();
      this.edgeMat = new THREE.MeshPhysicalMaterial({
        color: 0x9aa5b8,
        roughness: 0.4,
        metalness: 0.06,
        clearcoat: 0.3,
        clearcoatRoughness: 0.3,
        envMapIntensity: 0.85,
      });

      this.groep = new THREE.Group();
      this.groep.rotation.order = 'YXZ';
      this.mesh = new THREE.Mesh(this.geometrie('liggend'), [this.frontMat, this.backMat, this.edgeMat]);
      this.mesh.frustumCulled = false;
      this.groep.add(this.mesh);
      scene.add(this.groep);

      /* Zachte schaduw onder de pas. */
      const schaduwCanvas = document.createElement('canvas');
      schaduwCanvas.width = 256;
      schaduwCanvas.height = 64;
      const sctx = schaduwCanvas.getContext('2d');
      sctx.setTransform(1, 0, 0, 0.25, 0, 0);
      const gradi = sctx.createRadialGradient(128, 128, 4, 128, 128, 122);
      gradi.addColorStop(0, 'rgba(0,0,0,0.72)');
      gradi.addColorStop(0.55, 'rgba(0,0,0,0.28)');
      gradi.addColorStop(1, 'rgba(0,0,0,0)');
      sctx.fillStyle = gradi;
      sctx.fillRect(0, 0, 256, 256);
      const schaduwTex = new THREE.CanvasTexture(schaduwCanvas);
      const schaduwMat = new THREE.MeshBasicMaterial({ map: schaduwTex, transparent: true, opacity: 0.62, depthWrite: false });
      this.schaduw = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), schaduwMat);
      this.schaduw.position.z = -1.6;
      scene.add(this.schaduw);

      /* CSS en logo's één keer inladen; daarna worden alle texturen lokaal getekend. */
      try {
        const cssLink = document.querySelector('link[href*="pasmodellen.css"]');
        const cssUrl = cssLink ? cssLink.getAttribute('href') : 'assets/css/pasmodellen.css';
        const cssAntwoord = await fetch(cssUrl);
        if (!cssAntwoord.ok) throw new Error('css');
        this.cssBron = await cssAntwoord.text();
        /* Beide fonts moeten ook in de SVG-textuur beschikbaar zijn; daarom
           zetten we ze als data-URL in de CSS die bij de textuur hoort. */
        const fontDatas = { signatuur: '', jetbrains: '' };
        await Promise.all(
          [
            ['signatuur', 'mr-de-haviland-latin.woff2'],
            ['jetbrains', 'jetbrains-mono-latin.woff2'],
          ].map(async ([sleutel, bestand]) => {
            try {
              const fontAntwoord = await fetch('assets/fonts/' + bestand);
              if (!fontAntwoord.ok) return;
              const blob = await fontAntwoord.blob();
              fontDatas[sleutel] = await new Promise((resolve) => {
                const fr = new FileReader();
                fr.onload = () => resolve(String(fr.result || ''));
                fr.onerror = () => resolve('');
                fr.readAsDataURL(blob);
              });
            } catch (_) {
              /* dan valt de textuur terug op de systeemfont */
            }
          })
        );
        this.fontDatas = fontDatas;
        try {
          if (document.fonts && document.fonts.load) {
            await Promise.all([
              document.fonts.load('400 16px "Mr De Haviland"'),
              document.fonts.load('500 16px "JetBrains Mono"'),
              document.fonts.load('600 16px "JetBrains Mono"'),
            ]);
          }
        } catch (_) {
          /* gebruik wat de browser heeft */
        }
        const namen = ['abn.svg', 'abn-symbool.svg', 'ing.svg', 'rabo-woordmerk.svg', 'knab.svg', 'asn.svg', 'asn-eekhoorn.svg', 'triodos.svg', 'regio.svg', 'sns.svg', 'vlk.svg', 'nn.svg'];
        const paren = await Promise.all(
          namen.map(async (naam) => {
            const antwoord = await fetch('assets/logos/' + naam);
            if (!antwoord.ok) throw new Error(naam);
            const blob = await antwoord.blob();
            const data = await new Promise((resolve, reject) => {
              const fr = new FileReader();
              fr.onload = () => resolve(fr.result);
              fr.onerror = () => reject(fr.error);
              fr.readAsDataURL(blob);
            });
            return [naam, data];
          })
        );
        this.logoData = Object.fromEntries(paren);
        const witte = ['abn.svg', 'ing.svg', 'knab.svg', 'asn.svg', 'triodos.svg', 'regio.svg', 'sns.svg', 'vlk.svg', 'nn.svg'];
        await Promise.all(
          witte.map(async (naam) => {
            try {
              this.logoWit[naam] = await this.maakWit(this.logoData[naam]);
            } catch (_) {
              /* dan gebruikt de textuur het originele logo */
            }
          })
        );
      } catch (fout) {
        this.mislukt = true;
        return;
      }

      this.actief = true;
      if ('ResizeObserver' in window) {
        this.observeerder = new ResizeObserver(() => this.resize());
        this.observeerder.observe(sceneEl);
      }
      window.addEventListener('resize', () => this.resize());
      this.resize();
      await this.werkTexturen();
    },

    maakOmgeving() {
      const THREE = this.THREE;
      if (!THREE || !this.renderer) return null;
      const c = document.createElement('canvas');
      c.width = 768;
      c.height = 384;
      const x = c.getContext('2d');
      const bg = x.createLinearGradient(0, 0, 0, c.height);
      bg.addColorStop(0, '#222b44');
      bg.addColorStop(0.5, '#0d1322');
      bg.addColorStop(1, '#04060d');
      x.fillStyle = bg;
      x.fillRect(0, 0, c.width, c.height);
      const softbox = (cx, cy, rx, ry, kleur, alpha) => {
        x.save();
        x.translate(cx, cy);
        x.scale(rx, ry);
        const g = x.createRadialGradient(0, 0, 0, 0, 0, 1);
        g.addColorStop(0, kleur);
        g.addColorStop(0.55, kleur);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        x.globalAlpha = alpha;
        x.fillStyle = g;
        x.beginPath();
        x.arc(0, 0, 1, 0, Math.PI * 2);
        x.fill();
        x.restore();
        x.globalAlpha = 1;
      };
      softbox(176, 118, 122, 58, 'rgba(255,250,240,0.98)', 0.95);
      softbox(566, 92, 70, 102, 'rgba(210,230,255,0.9)', 0.74);
      softbox(636, 292, 130, 44, 'rgba(255,214,170,0.85)', 0.5);
      softbox(92, 302, 95, 36, 'rgba(150,190,255,0.7)', 0.4);
      softbox(336, 44, 34, 26, 'rgba(255,255,255,1)', 0.85);
      const tex = new THREE.CanvasTexture(c);
      tex.mapping = THREE.EquirectangularReflectionMapping;
      if ('encoding' in tex) tex.encoding = THREE.sRGBEncoding;
      if (THREE.PMREMGenerator) {
        const pmrem = new THREE.PMREMGenerator(this.renderer);
        pmrem.compileEquirectangularShader();
        const doel = pmrem.fromEquirectangular(tex);
        tex.dispose();
        pmrem.dispose();
        return doel.texture;
      }
      return tex;
    },

    maakTex(canvas, srgb = true) {
      const THREE = this.THREE;
      const tex = new THREE.CanvasTexture(canvas);
      if (srgb && 'encoding' in tex) tex.encoding = THREE.sRGBEncoding;
      tex.generateMipmaps = true;
      tex.minFilter = THREE.LinearMipmapLinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.wrapS = THREE.ClampToEdgeWrapping;
      tex.wrapT = THREE.ClampToEdgeWrapping;
      tex.anisotropy =
        this.renderer && this.renderer.capabilities && this.renderer.capabilities.getMaxAnisotropy
          ? Math.max(1, this.renderer.capabilities.getMaxAnisotropy())
          : 1;
      tex.needsUpdate = true;
      return tex;
    },

    /* Geleidt uit de kleurtextuur een reliëf-normalmap af (gedrukte tekst,
       logo's en patronen komen licht omhoog) en voegt een materiaalkorrel toe:
       borstelstrepen voor metaal, linnenweefsel voor de VLK-pas of fijne
       korrel voor kunststof. */
    maakRelief(bron, profiel) {
      const RW = Math.min(640, bron.width);
      const RH = Math.max(1, Math.round((RW * bron.height) / bron.width));
      const basis = document.createElement('canvas');
      basis.width = RW;
      basis.height = RH;
      const bx = basis.getContext('2d', { willReadFrequently: true });
      bx.imageSmoothingEnabled = true;
      bx.imageSmoothingQuality = 'high';
      bx.drawImage(bron, 0, 0, RW, RH);
      const px = bx.getImageData(0, 0, RW, RH).data;
      const lum = new Float32Array(RW * RH);
      for (let i = 0, p = 0; i < px.length; i += 4, p++) {
        lum[p] = (0.2126 * px[i] + 0.7152 * px[i + 1] + 0.0722 * px[i + 2]) / 255;
      }
      const normalCanvas = document.createElement('canvas');
      normalCanvas.width = RW;
      normalCanvas.height = RH;
      const nx = normalCanvas.getContext('2d');
      const nImg = nx.createImageData(RW, RH);
      const nd = nImg.data;
      const micro = profiel.micro || 'korrel';
      const metRuw = micro === 'borstel' || micro === 'linnen';
      const ruwCanvas = metRuw ? document.createElement('canvas') : null;
      let ruwImg = null;
      let rd = null;
      if (ruwCanvas) {
        ruwCanvas.width = RW;
        ruwCanvas.height = RH;
        ruwImg = ruwCanvas.getContext('2d').createImageData(RW, RH);
        rd = ruwImg.data;
      }
      const hash = (a, b) => {
        let h = Math.imul(a | 0, 374761393) + Math.imul(b | 0, 668265263);
        h = Math.imul(h ^ (h >>> 13), 1274126177);
        return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
      };
      const schaal = 0.58;
      for (let y = 0; y < RH; y++) {
        const ym = y > 0 ? y - 1 : 0;
        const yp = y < RH - 1 ? y + 1 : RH - 1;
        for (let x = 0; x < RW; x++) {
          const xm = x > 0 ? x - 1 : 0;
          const xp = x < RW - 1 ? x + 1 : RW - 1;
          const tl = lum[ym * RW + xm];
          const tc = lum[ym * RW + x];
          const tr = lum[ym * RW + xp];
          const ml = lum[y * RW + xm];
          const mr = lum[y * RW + xp];
          const bl = lum[yp * RW + xm];
          const bc = lum[yp * RW + x];
          const br = lum[yp * RW + xp];
          const gx = tr + 2 * mr + br - (tl + 2 * ml + bl);
          const gy = bl + 2 * bc + br - (tl + 2 * tc + tr);
          let vx = Math.max(-0.9, Math.min(0.9, -gx * schaal));
          let vy = Math.max(-0.9, Math.min(0.9, gy * schaal));
          if (micro === 'borstel') {
            vx += (hash(x, (y / 5) | 0) - 0.5) * 0.11 + Math.sin(x * 1.7 + hash(0, y) * 6) * 0.03;
            vy += (hash(x, y) - 0.5) * 0.025;
          } else if (micro === 'linnen') {
            vx += Math.sin(x * 0.9 + y * 0.08) * 0.035 + (hash(x, y) - 0.5) * 0.05;
            vy += Math.sin(y * 0.85 - x * 0.05) * 0.035 + (hash(x + 17, y - 9) - 0.5) * 0.05;
          } else if (micro === 'korrel') {
            vx += (hash(x, y) - 0.5) * 0.045;
            vy += (hash(x + 31, y - 17) - 0.5) * 0.045;
          }
          vx = Math.max(-0.98, Math.min(0.98, vx));
          vy = Math.max(-0.98, Math.min(0.98, vy));
          const vz = Math.sqrt(Math.max(0.06, 1 - vx * vx - vy * vy));
          const k = (y * RW + x) * 4;
          nd[k] = Math.round((vx * 0.5 + 0.5) * 255);
          nd[k + 1] = Math.round((vy * 0.5 + 0.5) * 255);
          nd[k + 2] = Math.round((vz * 0.5 + 0.5) * 255);
          nd[k + 3] = 255;
          if (rd) {
            let r = 232;
            if (micro === 'borstel') r += (hash(x, (y / 4) | 0) - 0.5) * 32 + Math.sin(x * 0.8) * 6;
            else r += (hash(x, y) - 0.5) * 16 + Math.sin(x * 0.7 + y * 0.1) * 8;
            r = Math.max(170, Math.min(250, r));
            rd[k] = r;
            rd[k + 1] = r;
            rd[k + 2] = r;
            rd[k + 3] = 255;
          }
        }
      }
      nx.putImageData(nImg, 0, 0);
      let ruw = null;
      if (ruwCanvas) {
        ruwCanvas.getContext('2d').putImageData(ruwImg, 0, 0);
        ruw = ruwCanvas;
      }
      return { normal: normalCanvas, ruw };
    },

    maakChipTextuur(type = 'goud') {
      if (this.chipTexture[type]) return this.chipTexture[type];
      const c = document.createElement('canvas');
      c.width = 320;
      c.height = 236;
      const x = c.getContext('2d');
      const palet =
        type === 'zilver'
          ? ['#f5f8fb', '#d3dbe2', '#9aa6b1', '#eff3f7', '#7e8a95', '#e6ebef']
          : type === 'donker'
            ? ['#8d877a', '#625b4c', '#383327', '#9f9784', '#2b271e', '#746c5b']
            : ['#fbf0c2', '#e8cb7d', '#c79a45', '#f7e6a7', '#b18435', '#f1d88f'];
      const bg = x.createLinearGradient(0, 0, c.width, c.height);
      bg.addColorStop(0, palet[0]);
      bg.addColorStop(0.28, palet[1]);
      bg.addColorStop(0.5, palet[2]);
      bg.addColorStop(0.72, palet[3]);
      bg.addColorStop(1, palet[4]);
      x.fillStyle = bg;
      x.fillRect(0, 0, c.width, c.height);
      for (let i = 0; i < 150; i++) {
        const yy = (i / 150) * c.height;
        x.strokeStyle = i % 2 ? 'rgba(255,255,255,.08)' : 'rgba(0,0,0,.05)';
        x.lineWidth = 1;
        x.beginPath();
        x.moveTo(0, yy + Math.sin(i) * 2);
        x.lineTo(c.width, yy + Math.cos(i * 0.7) * 2);
        x.stroke();
      }
      const rr = (ctx, pxr, pyr, pwr, phr, r) => {
        ctx.beginPath();
        ctx.moveTo(pxr + r, pyr);
        ctx.lineTo(pxr + pwr - r, pyr);
        ctx.arcTo(pxr + pwr, pyr, pxr + pwr, pyr + r, r);
        ctx.lineTo(pxr + pwr, pyr + phr - r);
        ctx.arcTo(pxr + pwr, pyr + phr, pxr + pwr - r, pyr + phr, r);
        ctx.lineTo(pxr + r, pyr + phr);
        ctx.arcTo(pxr, pyr + phr, pxr, pyr + phr - r, r);
        ctx.lineTo(pxr, pyr + r);
        ctx.arcTo(pxr, pyr, pxr + r, pyr, r);
        ctx.closePath();
      };
      x.strokeStyle = 'rgba(30,20,5,.52)';
      x.lineWidth = 9;
      rr(x, 7, 7, c.width - 14, c.height - 14, 21);
      x.stroke();
      x.strokeStyle = 'rgba(255,255,255,.38)';
      x.lineWidth = 2.5;
      rr(x, 12, 12, c.width - 24, c.height - 24, 16);
      x.stroke();
      const grad = (x0, y0, x1, y1) => {
        const g = x.createLinearGradient(x0, y0, x1, y1);
        g.addColorStop(0, palet[0]);
        g.addColorStop(0.45, palet[2]);
        g.addColorStop(1, palet[5]);
        return g;
      };
      const pad = (pxr, pyr, pwr, phr, r, g) => {
        x.fillStyle = g;
        x.strokeStyle = 'rgba(36,24,7,.72)';
        x.lineWidth = 5;
        x.lineJoin = 'round';
        rr(x, pxr, pyr, pwr, phr, r);
        x.fill();
        x.stroke();
      };
      const gOben = grad(0, 0, 320, 110);
      const gMidden = grad(70, 0, 250, 236);
      const gOnder = grad(0, 130, 320, 236);
      pad(24, 24, 78, 68, 13, gOben);
      pad(112, 20, 96, 62, 13, gOben);
      pad(218, 24, 78, 68, 13, gOben);
      pad(24, 100, 78, 40, 12, gMidden);
      pad(218, 100, 78, 40, 12, gMidden);
      pad(112, 92, 96, 62, 18, gMidden);
      pad(24, 148, 78, 66, 13, gOnder);
      pad(112, 164, 96, 52, 13, gOnder);
      pad(218, 148, 78, 66, 13, gOnder);
      x.strokeStyle = 'rgba(255,255,255,.3)';
      x.lineWidth = 2;
      rr(x, 30, 30, 66, 56, 10);
      x.stroke();
      rr(x, 224, 154, 66, 54, 10);
      x.stroke();
      const glans = x.createLinearGradient(0, 0, c.width, c.height);
      glans.addColorStop(0, 'rgba(255,255,255,.3)');
      glans.addColorStop(0.36, 'rgba(255,255,255,0)');
      glans.addColorStop(0.7, 'rgba(255,255,255,.12)');
      glans.addColorStop(1, 'rgba(0,0,0,.18)');
      x.save();
      x.globalCompositeOperation = 'source-atop';
      x.fillStyle = glans;
      x.fillRect(0, 0, c.width, c.height);
      x.restore();
      const tex = this.maakTex(c, true);
      this.chipTexture[type] = tex;
      return tex;
    },

    glansGeometrie(stand, inkeping = 'geen') {
      const sleutel = `${stand}:${inkeping || 'geen'}`;
      if (this.glansGeometrieen[sleutel]) return this.glansGeometrieen[sleutel];
      const THREE = this.THREE;
      const land = stand !== 'staand';
      const W = land ? 8.56 : 5.4;
      const H = land ? 5.4 : 8.56;
      const R = 0.36;
      const w = W / 2;
      const h = H / 2;
      const shape = new THREE.Shape();
      shape.moveTo(-w + R, -h);
      shape.lineTo(w - R, -h);
      shape.absarc(w - R, -h + R, R, -Math.PI / 2, 0, false);
      const yN = -0.229 * H;
      if (inkeping === 'rond') {
        const half = 0.112 * H;
        const diepte = 0.0235 * W;
        shape.lineTo(w, yN - half);
        shape.quadraticCurveTo(w - 2 * diepte, yN, w, yN + half);
      } else if (inkeping === 'vierkant') {
        const half = 0.0634 * H;
        const diepte = 0.028 * W;
        const knik = 0.012 * W;
        shape.lineTo(w, yN - half);
        shape.lineTo(w - diepte + knik, yN - half);
        shape.quadraticCurveTo(w - diepte, yN - half, w - diepte, yN - half + knik);
        shape.lineTo(w - diepte, yN + half - knik);
        shape.quadraticCurveTo(w - diepte, yN + half, w - diepte + knik, yN + half);
        shape.lineTo(w, yN + half);
      }
      shape.lineTo(w, h - R);
      shape.absarc(w - R, h - R, R, 0, Math.PI / 2, false);
      shape.lineTo(-w + R, h);
      shape.absarc(-w + R, h - R, R, Math.PI / 2, Math.PI, false);
      shape.lineTo(-w, -h + R);
      shape.absarc(-w + R, -h + R, R, Math.PI, Math.PI * 1.5, false);
      const geo = new THREE.ShapeGeometry(shape, 12);
      const pos = geo.attributes.position;
      let uv = geo.attributes.uv;
      if (!uv) {
        uv = new THREE.Float32BufferAttribute(new Float32Array(pos.count * 2), 2);
        geo.setAttribute('uv', uv);
      }
      for (let i = 0; i < pos.count; i++) {
        uv.setXY(i, (pos.getX(i) + w) / W, (pos.getY(i) + h) / H);
      }
      uv.needsUpdate = true;
      geo.computeBoundingSphere();
      this.glansGeometrieen[sleutel] = geo;
      return geo;
    },

    /* Glanstreep: een zachte diagonale lichtband op een transparant doek.
       De kaart toont het middelste derde deel; zo kan de band van links naar
       rechts (of andersom) over de kaart schuiven zonder naden. */
    maakGlansTextuur() {
      if (this.glansTexture) return this.glansTexture;
      const THREE = this.THREE;
      const c = document.createElement('canvas');
      c.width = 1536;
      c.height = 324;
      const x = c.getContext('2d');
      x.clearRect(0, 0, c.width, c.height);
      x.save();
      x.translate(c.width / 2, c.height / 2);
      x.rotate(-0.42);
      const g = x.createLinearGradient(-520, 0, 520, 0);
      g.addColorStop(0, 'rgba(255,255,255,0)');
      g.addColorStop(0.25, 'rgba(255,255,255,0)');
      g.addColorStop(0.4, 'rgba(255,250,236,0.18)');
      g.addColorStop(0.475, 'rgba(255,255,255,0.55)');
      g.addColorStop(0.5, 'rgba(255,255,255,0.95)');
      g.addColorStop(0.525, 'rgba(255,252,242,0.55)');
      g.addColorStop(0.6, 'rgba(255,255,255,0.16)');
      g.addColorStop(0.75, 'rgba(255,255,255,0)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = g;
      x.fillRect(-800, -800, 1600, 1600);
      x.restore();
      x.save();
      x.translate(c.width / 2, c.height / 2);
      x.rotate(-0.42);
      const g2 = x.createLinearGradient(-520, 0, 520, 0);
      g2.addColorStop(0, 'rgba(255,255,255,0)');
      g2.addColorStop(0.33, 'rgba(255,255,255,0)');
      g2.addColorStop(0.345, 'rgba(255,255,255,0.32)');
      g2.addColorStop(0.36, 'rgba(255,255,255,0)');
      g2.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = g2;
      x.fillRect(-800, -800, 1600, 1600);
      x.restore();
      const tex = new THREE.CanvasTexture(c);
      if ('encoding' in tex) tex.encoding = THREE.sRGBEncoding;
      tex.wrapS = THREE.ClampToEdgeWrapping;
      tex.wrapT = THREE.ClampToEdgeWrapping;
      tex.repeat.set(1 / 3, 1);
      tex.offset.set(2 / 3, 0);
      tex.generateMipmaps = false;
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.needsUpdate = true;
      this.glansTexture = tex;
      return tex;
    },

    werkGlans(stand, inkeping = 'geen') {
      if (!this.groep || !this.THREE) return;
      const THREE = this.THREE;
      const geo = this.glansGeometrie(stand, inkeping);
      const hoogte = (Number.isFinite(this.faceZ) ? this.faceZ : 0.07) + 0.035;
      if (!this.glansMat) {
        this.glansMat = new THREE.MeshBasicMaterial({
          map: this.maakGlansTextuur(),
          transparent: true,
          opacity: 0,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
          side: THREE.FrontSide,
          toneMapped: false,
        });
        this.glansVoor = new THREE.Mesh(geo, this.glansMat);
        this.glansVoor.frustumCulled = false;
        this.glansAchter = new THREE.Mesh(geo, this.glansMat);
        this.glansAchter.frustumCulled = false;
        this.glansAchter.rotation.y = Math.PI;
        this.groep.add(this.glansVoor);
        this.groep.add(this.glansAchter);
      } else {
        this.glansVoor.geometry = geo;
        this.glansAchter.geometry = geo;
      }
      this.glansVoor.position.z = hoogte;
      this.glansAchter.position.z = -hoogte;
    },

    werkGlansBij(nu) {
      if (!this.glansMat || !this.glansTexture) return;
      const mag = !mediaReduce.matches && !html.classList.contains('animaties-uit');
      if (!mag) {
        if (this.glansActief) {
          this.glansActief = false;
          this.glansMat.opacity = 0;
        }
        this.glansVolgende = 0;
        return;
      }
      if (!this.glansActief) {
        if (!this.glansVolgende) this.glansVolgende = nu + 3000 + Math.random() * 7000;
        if (nu < this.glansVolgende) return;
        this.glansActief = true;
        this.glansStart = nu;
        this.glansDuur = 1050 + Math.random() * 450;
        this.glansRichting = Math.random() < 0.5 ? 1 : -1;
      }
      const p = (nu - this.glansStart) / this.glansDuur;
      if (p >= 1) {
        this.glansActief = false;
        this.glansMat.opacity = 0;
        this.glansVolgende = nu + 3000 + Math.random() * 7000;
        return;
      }
      const envelope = Math.sin(Math.PI * Math.pow(Math.max(0, p), 0.9));
      this.glansMat.opacity = 0.55 * envelope;
      this.glansTexture.offset.x = this.glansRichting > 0 ? (2 / 3) * (1 - p) : (2 / 3) * p;
    },

    chipPlaats() {
      const voor = $('[data-pm-kaart] .pm-voor');
      const chip = voor ? voor.querySelector('.pm-chip') : null;
      if (!voor || !chip || !voor.offsetWidth || !voor.offsetHeight) return null;
      const land = this.stand !== 'staand';
      const cardW = land ? 8.56 : 5.4;
      const cardH = land ? 5.4 : 8.56;
      const wCss = voor.offsetWidth;
      const hCss = voor.offsetHeight;
      const w = (chip.offsetWidth / wCss) * cardW;
      const h = (chip.offsetHeight / hCss) * cardH;
      const x = ((chip.offsetLeft + chip.offsetWidth / 2) / wCss - 0.5) * cardW;
      const y = (0.5 - (chip.offsetTop + chip.offsetHeight / 2) / hCss) * cardH;
      return { x, y, w, h };
    },

    maakChipGroep(bank, profiel) {
      if (!this.groep) return;
      if (this.chipGroep) {
        this.groep.remove(this.chipGroep);
        this.chipGroep.traverse((o) => {
          if (o.isMesh) {
            if (o.geometry) o.geometry.dispose();
            const mats = Array.isArray(o.material) ? o.material : [o.material];
            mats.forEach((m) => { if (m && m.dispose) m.dispose(); });
          }
        });
        this.chipGroep = null;
      }
      const plaats = this.chipPlaats();
      if (!plaats) return;
      const THREE = this.THREE;
      const type = profiel.chip || 'goud';
      const palet = type === 'zilver' ? { rand: 0x9aa7b3 } : type === 'donker' ? { rand: 0x4d4639 } : { rand: 0xb9903f };
      const rond = (w, h, r) => {
        const s = new THREE.Shape();
        const x0 = -w / 2;
        const y0 = -h / 2;
        s.moveTo(x0 + r, y0);
        s.lineTo(x0 + w - r, y0);
        s.quadraticCurveTo(x0 + w, y0, x0 + w, y0 + r);
        s.lineTo(x0 + w, y0 + h - r);
        s.quadraticCurveTo(x0 + w, y0 + h, x0 + w - r, y0 + h);
        s.lineTo(x0 + r, y0 + h);
        s.quadraticCurveTo(x0, y0 + h, x0, y0 + h - r);
        s.lineTo(x0, y0 + r);
        s.quadraticCurveTo(x0, y0, x0 + r, y0);
        return s;
      };
      const groep = new THREE.Group();
      /* De chip ligt direct op het kaartvlak (berekend uit de frontface van de
         geometrie) en is dunner uitgevoerd, zodat hij niet boven de pas lijkt te
         zweven. Er is geen aparte donkere bed meer onder de chip. */
      const vlakZ = Number.isFinite(this.faceZ) ? this.faceZ : this.dikte / 2 + 0.024;
      groep.position.set(plaats.x, plaats.y, vlakZ + 0.0006);
      const chipGeo = new THREE.ExtrudeGeometry(rond(plaats.w, plaats.h, Math.min(plaats.w, plaats.h) * 0.15), {
        depth: 0.012,
        bevelEnabled: true,
        bevelThickness: 0.006,
        bevelSize: 0.008,
        bevelSegments: 3,
        curveSegments: 8,
      });
      chipGeo.computeBoundingBox();
      chipGeo.translate(0, 0, -chipGeo.boundingBox.min.z);
      const pos = chipGeo.attributes.position;
      const uv = chipGeo.attributes.uv;
      for (let i = 0; i < pos.count; i++) {
        uv.setXY(i, pos.getX(i) / plaats.w + 0.5, pos.getY(i) / plaats.h + 0.5);
      }
      uv.needsUpdate = true;
      chipGeo.computeVertexNormals();
      const faceMat = new THREE.MeshPhysicalMaterial({
        map: this.maakChipTextuur(type),
        color: 0xffffff,
        metalness: 0.5,
        roughness: 0.28,
        clearcoat: 0.55,
        clearcoatRoughness: 0.12,
        reflectivity: 0.65,
        envMapIntensity: 1.85,
      });
      const kantMat = new THREE.MeshPhysicalMaterial({
        color: palet.rand,
        metalness: 0.72,
        roughness: 0.32,
        clearcoat: 0.4,
        clearcoatRoughness: 0.2,
        envMapIntensity: 1.45,
      });
      const chip = new THREE.Mesh(chipGeo, [faceMat, kantMat]);
      groep.add(chip);
      this.chipGroep = groep;
      this.groep.add(groep);
    },

    pasProfielToe(profiel) {
      if (!this.frontMat || !this.backMat || !this.edgeMat) return;
      const metRuw = profiel.micro === 'borstel' || profiel.micro === 'linnen';
      const m = this.frontMat;
      m.roughness = profiel.ruwheid * (metRuw ? 1.08 : 1);
      m.metalness = profiel.metaal;
      m.clearcoat = profiel.clearcoat;
      m.clearcoatRoughness = profiel.clearcoatRuwheid;
      m.reflectivity = profiel.reflectie;
      m.envMapIntensity = profiel.env;
      m.normalScale.set(profiel.reliëf, profiel.reliëf);
      m.needsUpdate = true;
      const b = this.backMat;
      b.roughness = m.roughness;
      b.metalness = m.metalness;
      b.clearcoat = m.clearcoat;
      b.clearcoatRoughness = m.clearcoatRoughness;
      b.reflectivity = m.reflectivity;
      b.envMapIntensity = m.envMapIntensity;
      b.normalScale.set(profiel.reliëf, profiel.reliëf);
      b.needsUpdate = true;
      this.edgeMat.roughness = profiel.randRuwheid;
      this.edgeMat.metalness = profiel.randMetaal;
      this.edgeMat.envMapIntensity = profiel.env;
      this.edgeMat.clearcoat = profiel.randMetaal > 0.4 ? 0.35 : 0.25;
      this.edgeMat.clearcoatRoughness = 0.28;
      this.edgeMat.needsUpdate = true;
    },

    maakWit(dataUrl) {
      return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => {
          try {
            const c = document.createElement('canvas');
            c.width = img.naturalWidth || img.width;
            c.height = img.naturalHeight || img.height;
            const x = c.getContext('2d');
            x.drawImage(img, 0, 0);
            x.globalCompositeOperation = 'source-in';
            x.fillStyle = '#ffffff';
            x.fillRect(0, 0, c.width, c.height);
            resolve(c.toDataURL('image/png'));
          } catch (fout) {
            reject(fout);
          }
        };
        img.onerror = () => reject(new Error('wit logo'));
        img.src = dataUrl;
      });
    },

    geometrie(stand, inkeping = 'geen', dikte = 0.085) {
      const sleutel = `${stand}:${inkeping || 'geen'}:${Number(dikte).toFixed(3)}`;
      if (this.geometrieen[sleutel]) return this.geometrieen[sleutel];
      const THREE = this.THREE;
      const land = stand !== 'staand';
      const W = land ? 8.56 : 5.4;
      const H = land ? 5.4 : 8.56;
      const D = Number(dikte) || 0.085;
      const R = 0.36;
      const shape = new THREE.Shape();
      const w = W / 2;
      const h = H / 2;
      shape.moveTo(-w + R, -h);
      shape.lineTo(w - R, -h);
      shape.absarc(w - R, -h + R, R, -Math.PI / 2, 0, false);
      /* Herkenningsinkeping in de rechterkant: rond voor de betaalpas,
         vierkant voor de creditcard (Mastercard Touch Card-principe). */
      const yN = -0.229 * H;
      if (inkeping === 'rond') {
        const half = 0.112 * H;
        const diepte = 0.0235 * W;
        shape.lineTo(w, yN - half);
        shape.quadraticCurveTo(w - 2 * diepte, yN, w, yN + half);
      } else if (inkeping === 'vierkant') {
        const half = 0.0634 * H;
        const diepte = 0.028 * W;
        const knik = 0.012 * W;
        shape.lineTo(w, yN - half);
        shape.lineTo(w - diepte + knik, yN - half);
        shape.quadraticCurveTo(w - diepte, yN - half, w - diepte, yN - half + knik);
        shape.lineTo(w - diepte, yN + half - knik);
        shape.quadraticCurveTo(w - diepte, yN + half, w - diepte + knik, yN + half);
        shape.lineTo(w, yN + half);
      }
      shape.lineTo(w, h - R);
      shape.absarc(w - R, h - R, R, 0, Math.PI / 2, false);
      shape.lineTo(-w + R, h);
      shape.absarc(-w + R, h - R, R, Math.PI / 2, Math.PI, false);
      shape.lineTo(-w, -h + R);
      shape.absarc(-w + R, -h + R, R, Math.PI, Math.PI * 1.5, false);

      const ruw = new THREE.ExtrudeGeometry(shape, {
        depth: D,
        steps: 1,
        curveSegments: 8,
        bevelEnabled: true,
        bevelThickness: 0.024,
        bevelSize: 0.024,
        bevelSegments: 3,
      });
      ruw.translate(0, 0, -D / 2);
      ruw.computeVertexNormals();

      const pos = ruw.attributes.position;
      const nor = ruw.attributes.normal;
      const uv = ruw.attributes.uv;
      const groepen = {
        voor: { pos: [], nor: [], uv: [] },
        achter: { pos: [], nor: [], uv: [] },
        rand: { pos: [], nor: [], uv: [] },
      };
      for (let t = 0; t < pos.count; t += 3) {
        const nz = (nor.getZ(t) + nor.getZ(t + 1) + nor.getZ(t + 2)) / 3;
        const soort = nz > 0.55 ? 'voor' : nz < -0.55 ? 'achter' : 'rand';
        const g = groepen[soort];
        for (let j = 0; j < 3; j++) {
          const i = t + j;
          const x = pos.getX(i);
          const y = pos.getY(i);
          g.pos.push(x, y, pos.getZ(i));
          g.nor.push(nor.getX(i), nor.getY(i), nor.getZ(i));
          if (soort === 'rand') {
            g.uv.push(uv.getX(i), uv.getY(i));
          } else {
            const u = (x + w) / W;
            const v = (y + h) / H;
            g.uv.push(soort === 'achter' ? 1 - u : u, v);
          }
        }
      }

      const geo = new THREE.BufferGeometry();
      const samen = (sleutel) => [...groepen.voor[sleutel], ...groepen.achter[sleutel], ...groepen.rand[sleutel]];
      geo.setAttribute('position', new THREE.Float32BufferAttribute(samen('pos'), 3));
      geo.setAttribute('normal', new THREE.Float32BufferAttribute(samen('nor'), 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(samen('uv'), 2));
      const nVoor = groepen.voor.pos.length / 3;
      const nAchter = groepen.achter.pos.length / 3;
      const nRand = groepen.rand.pos.length / 3;
      geo.addGroup(0, nVoor, 0);
      geo.addGroup(nVoor, nAchter, 1);
      geo.addGroup(nVoor + nAchter, nRand, 2);
      geo.computeBoundingSphere();
      geo.computeBoundingBox();
      ruw.dispose();
      this.geometrieen[sleutel] = geo;
      return geo;
    },

    async maakCanvas(bron, W, H, klein, cssPx) {
      if (!bron) throw new Error('geen pasvlak');
      const wrap = document.createElement('div');
      wrap.className = klein ? 'pm-klein' : '';
      wrap.setAttribute(
        'style',
        `width:${W}px;height:${H}px;position:relative;overflow:hidden;background:#101426;--d-sans:"Inter","Helvetica Neue",Arial,sans-serif;--d-mono:ui-monospace,"SF Mono","Roboto Mono",Menlo,Consolas,monospace;`
      );
      const stijl = document.createElement('style');
      stijl.textContent = cssPx;
      wrap.appendChild(stijl);
      const kloon = bron.cloneNode(true);
      kloon.style.position = 'absolute';
      kloon.style.inset = 'auto';
      kloon.style.left = '0';
      kloon.style.top = '0';
      kloon.style.width = W + 'px';
      kloon.style.height = H + 'px';
      kloon.style.transform = 'none';
      kloon.style.setProperty('--pm-radius', '0px');
      if (kloon.classList.contains('pm-achter') && H > W) kloon.setAttribute('data-stand', 'staand');
      /* De chip is in de WebGL-weergave een echt 3D-onderdeel; de platte
         CSS-chip zou er anders als een tweede, lichtere chip onder blijven
         staan. In de CSS-terugval en de miniaturen blijft hij wel zichtbaar. */
      kloon.querySelectorAll('.pm-chip').forEach((chip) => {
        chip.style.display = 'none';
      });
      kloon.querySelectorAll('img').forEach((im) => {
        const naam = (im.getAttribute('src') || '').split('/').pop();
        const wit = im.classList.contains('pm-logo--wit');
        if (wit && this.logoWit[naam]) {
          im.setAttribute('src', this.logoWit[naam]);
          im.classList.remove('pm-logo--wit');
        } else if (this.logoData[naam]) {
          im.setAttribute('src', this.logoData[naam]);
        }
      });
      wrap.appendChild(kloon);
      const xhtml = new XMLSerializer().serializeToString(wrap);
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><foreignObject x="0" y="0" width="${W}" height="${H}">${xhtml}</foreignObject></svg>`;
      const img = new Image();
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
      await Promise.race([
        img.decode(),
        new Promise((_, reject) => setTimeout(() => reject(new Error('textuur-timeout')), 8000)),
      ]);
      const canvas = document.createElement('canvas');
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      ctx.drawImage(img, 0, 0, W, H);
      /* Vang een lege textuur op (bijvoorbeeld een browser die foreignObject
         in een SVG-afbeelding niet tekent); dan valt de studio terug op CSS-3D. */
      let dekkend = 0;
      for (const [fx, fy] of [[0.5, 0.5], [0.2, 0.3], [0.8, 0.3], [0.3, 0.75], [0.7, 0.75]]) {
        const punt = ctx.getImageData(Math.round(W * fx), Math.round(H * fy), 1, 1).data;
        if (punt[3] > 200) dekkend++;
      }
      if (dekkend < 2) throw new Error('lege textuur');
      return canvas;
    },

    async werkTexturen() {
      if (!this.actief) return;
      const token = ++this.token;
      const bank = huidigeBank();
      const land = bank.stand !== 'staand';
      this.stand = land ? 'liggend' : 'staand';
      const weergaveBreedte = this.geefDisplayBreedte();
      const klein = this.isKlein(weergaveBreedte);
      werkKleinStand(klein);
      werkSignatuurBij(staat.naam);
      pasAlleFitsToe();
      const W = this.gewensteTextuurBreedte(weergaveBreedte);
      const H = land ? Math.round((W * 540) / 856) : Math.round((W * 856) / 540);
      const cssPx = this.cssVoorBreedte(W);
      const bronVoor = $('[data-pm-kaart] .pm-voor');
      const bronAchter = $('[data-pm-kaart] .pm-achter');
      if (!bronVoor || !bronAchter) return;
      try {
        const [voorCanvas, achterCanvas] = await Promise.all([
          this.maakCanvas(bronVoor, W, H, klein, cssPx),
          this.maakCanvas(bronAchter, W, H, klein, cssPx),
        ]);
        if (token !== this.token || !this.actief) return;
        const profiel = materiaalVoor(bank);
        const reliefVoor = this.maakRelief(voorCanvas, profiel);
        const reliefAchter = this.maakRelief(achterCanvas, profiel);
        if (token !== this.token || !this.actief) return;
        const oudeVoor = this.textures.voor;
        const oudeAchter = this.textures.achter;
        const oudeReliefVoor = this.reliefs.voor;
        const oudeReliefAchter = this.reliefs.achter;
        this.textures.voor = this.maakTex(voorCanvas, true);
        this.textures.achter = this.maakTex(achterCanvas, true);
        this.reliefs.voor = { normal: this.maakTex(reliefVoor.normal, false), ruw: reliefVoor.ruw ? this.maakTex(reliefVoor.ruw, false) : null };
        this.reliefs.achter = { normal: this.maakTex(reliefAchter.normal, false), ruw: reliefAchter.ruw ? this.maakTex(reliefAchter.ruw, false) : null };
        this.frontMat.map = this.textures.voor;
        this.frontMat.normalMap = this.reliefs.voor.normal;
        this.frontMat.roughnessMap = this.reliefs.voor.ruw;
        this.frontMat.needsUpdate = true;
        this.backMat.map = this.textures.achter;
        this.backMat.normalMap = this.reliefs.achter.normal;
        this.backMat.roughnessMap = this.reliefs.achter.ruw;
        this.backMat.needsUpdate = true;
        if (oudeVoor) oudeVoor.dispose();
        if (oudeAchter) oudeAchter.dispose();
        [oudeReliefVoor, oudeReliefAchter].forEach((set) => {
          if (!set) return;
          if (set.normal) set.normal.dispose();
          if (set.ruw) set.ruw.dispose();
        });
        this.textuurBreedte = W;
        this.textuurKlein = klein;
        this.voltooid += 1;
        this.zetBank(bank);
        if (!this.klaar) {
          this.klaar = true;
          if (stageEl) stageEl.classList.add('is-three');
          const engine = $('[data-pm-engine]');
          if (engine) engine.textContent = 'Three.js · live 3D';
          this.resize();
        }
        this.render();
      } catch (fout) {
        this.mislukt = true;
        this.actief = false;
        if (stageEl) stageEl.classList.remove('is-three');
        const engine = $('[data-pm-engine]');
        if (engine) engine.textContent = '3D-model · live';
        console.warn('Pasmodellen: Three.js-weergave niet beschikbaar, CSS-3D blijft actief.', fout);
      }
    },

    zetBank(bank) {
      if (!this.actief) return;
      const stand = bank.stand === 'staand' ? 'staand' : 'liggend';
      const profiel = materiaalVoor(bank);
      this.profiel = profiel;
      this.stand = stand;
      this.dikte = profiel.dikte;
      const geo = this.geometrie(stand, bank.inkeping || 'geen', profiel.dikte);
      if (!geo.boundingBox) geo.computeBoundingBox();
      this.faceZ = geo.boundingBox ? geo.boundingBox.max.z : profiel.dikte / 2 + 0.024;
      this.mesh.geometry = geo;
      this.pasProfielToe(profiel);
      if (this.edgeMat) {
        this.edgeMat.color.set(bank.rand[1]);
        this.edgeMat.needsUpdate = true;
      }
      this.maakChipGroep(bank, profiel);
      this.werkGlans(stand, bank.inkeping || 'geen');
      this.zetCamera();
      if (this.klaar) this.render();
    },

    zetCamera() {
      if (!this.camera) return;
      const land = this.stand !== 'staand';
      const cardW = land ? 8.56 : 5.4;
      const cardH = land ? 5.4 : 8.56;
      const aspect = this.hoogte > 0 ? this.breedte / this.hoogte : 1;
      const tan = Math.tan((this.camera.fov * Math.PI) / 360);
      const z = Math.max((cardH * 1.2) / (2 * tan), (cardW * 1.08) / (2 * tan * Math.max(aspect, 0.25)));
      this.camera.aspect = aspect;
      this.camera.position.set(0, 0, z);
      this.camera.lookAt(0, 0, 0);
      this.camera.updateProjectionMatrix();
      if (this.schaduw) {
        if (land) {
          this.schaduw.scale.set(8.6, 2.2, 1);
          this.schaduw.position.set(0, -cardH / 2 - 0.5, -1.6);
        } else {
          this.schaduw.scale.set(4.8, 1.6, 1);
          this.schaduw.position.set(0, -cardH / 2 - 0.55, -1.6);
        }
      }
    },

    resize() {
      if (!this.actief || !sceneEl || !this.renderer) return;
      const w = sceneEl.clientWidth;
      const h = sceneEl.clientHeight;
      if (!w || !h) return;
      this.breedte = w;
      this.hoogte = h;
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 3));
      this.renderer.setSize(w, h, false);
      this.zetCamera();
      const weergaveBreedte = this.geefDisplayBreedte();
      const klein = this.isKlein(weergaveBreedte);
      werkKleinStand(klein);
      if (this.klaar) {
        const doelW = this.gewensteTextuurBreedte(weergaveBreedte);
        const afwijking = this.textuurBreedte > 0 ? Math.abs(doelW - this.textuurBreedte) / this.textuurBreedte : 1;
        if (klein !== this.textuurKlein || afwijking > 0.06) this.planTextuurHerteken(180);
        this.render();
      }
    },

    render() {
      if (!this.renderer || !this.scene || !this.camera) return;
      this.renderer.render(this.scene, this.camera);
    },

    frame(nu, info) {
      if (!this.actief || !this.klaar) return;
      const dt = Math.min(0.05, Math.max(0.001, (nu - (this.laatsteTijd || nu)) / 1000));
      this.laatsteTijd = nu;
      const direct = info.sleep || mediaReduce.matches || html.classList.contains('animaties-uit');
      if (direct) {
        this.weergave.rx = info.rx;
        this.weergave.ry = info.ry;
      } else {
        const k = 1 - Math.exp(-dt * 9.5);
        this.weergave.rx += (info.rx - this.weergave.rx) * k;
        this.weergave.ry += (info.ry - this.weergave.ry) * k;
        if (Math.abs(info.rx - this.weergave.rx) < 0.03) this.weergave.rx = info.rx;
        if (Math.abs(info.ry - this.weergave.ry) < 0.03) this.weergave.ry = info.ry;
      }
      const THREE = this.THREE;
      const ry = this.weergave.ry + (info.zweefRy || 0);
      const rx = this.weergave.rx + (info.zweefRx || 0);
      this.groep.rotation.y = THREE.MathUtils.degToRad(ry);
      this.groep.rotation.x = THREE.MathUtils.degToRad(rx);
      this.groep.rotation.z = THREE.MathUtils.degToRad((info.zweefRy || 0) * 0.14);
      this.groep.position.y = (info.zweefY || 0) * 0.02;
      this.werkGlansBij(nu);
      this.render();
    },
  };

  function startThree() {
    if (threeScene) return;
    threeScene = ThreeKaart;
    ThreeKaart.start().catch(() => {
      ThreeKaart.mislukt = true;
      ThreeKaart.actief = false;
      if (stageEl) stageEl.classList.remove('is-three');
    });
  }

  /* ------------------------------------------------------------------ */
  /* 5. Bank, opties en meldingen                                        */
  /* ------------------------------------------------------------------ */
  let meldingTimer = 0;
  function kondigAan(tekst) {
    const live = $('[data-pm-live]');
    if (!live) return;
    clearTimeout(meldingTimer);
    live.textContent = '';
    meldingTimer = setTimeout(() => {
      live.textContent = tekst;
    }, 50);
  }

  function werkSoortBij() {
    $$('[data-pm-soort]').forEach((knop) => knop.setAttribute('aria-pressed', String(knop.dataset.pmSoort === staat.soort)));
    if (creditNote) creditNote.hidden = staat.soort !== 'credit';
  }

  function werkVeldenBij() {
    const credit = staat.soort === 'credit';
    $$('[data-pm-veld="iban"]').forEach((veld) => {
      veld.hidden = credit;
    });
    $$('[data-pm-veld="verval"]').forEach((veld) => {
      veld.hidden = !credit;
    });
    const label = $('[data-pm-label-nummer]');
    if (label) label.textContent = credit ? 'Creditcardnummer' : 'Pasnummer';
    keurIban();
    keurNummer();
    keurVerval();
  }

  function herstartDraai() {
    draai.rx = 0;
    draai.ry = rustHoek();
    draai.sleep = false;
    draai.verplaatst = false;
    draai.laatste = performance.now() - 600;
    if (sceneEl) sceneEl.classList.remove('is-sleep');
    stopZweef();
    clearTimeout(animatieTimer);
    if (kaartEl) {
      kaartEl.classList.add('is-animeer');
      void kaartEl.offsetWidth;
      zetDraai();
      animatieTimer = setTimeout(() => kaartEl.classList.remove('is-animeer'), 780);
    }
  }

  function verversKaart() {
    bouwKaart();
    bouwOpties();
    werkSoortBij();
    werkBankkeuzeBij();
    werkMiniStandenBij();
    werkInfoBij();
    werkKopBij();
    werkKantBij();
    werkVeldenBij();
    werkTekstenBij(0);
  }

  function kiesBank(id, opties = {}) {
    if (!BANK_OP_ID[id]) return;
    const gewenst = opties.soort === 'credit' || opties.soort === 'debit' ? opties.soort : staat.soort;
    const soort = gewenst === 'credit' && !CREDIT_CONFIG[id] ? 'debit' : gewenst;
    const veranderd = staat.bank !== id || staat.soort !== soort;
    staat.bank = id;
    staat.soort = soort;
    herstartDraai();
    verversKaart();
    if (veranderd) {
      const bank = huidigeBank();
      kondigAan(
        `${bank.naam} gekozen: ${bank.soort === 'credit' ? 'creditcard' : 'betaalpas'}, ${netLabel(huidigNetwerk(bank), bank.soort)}.`
      );
    }
    if (opties.scroll) {
      const studio = $('.pm-studio');
      if (studio) studio.scrollIntoView({ behavior: magVloeiendScrollen() ? 'smooth' : 'auto', block: 'start' });
    }
  }

  function kiesSoort(soort) {
    if (soort !== 'credit' && soort !== 'debit') return;
    if (soort === staat.soort) {
      werkSoortBij();
      return;
    }
    if (soort === 'credit' && !CREDIT_CONFIG[staat.bank]) {
      const eerste = BANKEN.find((bank) => CREDIT_CONFIG[bank.id]);
      staat.soort = 'credit';
      if (eerste) staat.bank = eerste.id;
    } else {
      staat.soort = soort;
    }
    herstartDraai();
    verversKaart();
    const bank = huidigeBank();
    kondigAan(
      `${bank.soort === 'credit' ? 'Creditcard' : 'Betaalpas'} gekozen: ${bank.naam}, ${netLabel(huidigNetwerk(bank), bank.soort)}.`
    );
  }

  function kiesOptie(sleutel, waarde) {
    const bank = huidigeBank();
    const actief = optiesVoor(bank);
    const groep = (bank.opties || []).find((item) => item.sleutel === sleutel);
    if (!groep || !groep.waarden.some(([w]) => w === waarde)) return;
    if (actief[sleutel] === waarde) return;
    actief[sleutel] = waarde;
    bouwKaart();
    werkOptiesBij();
    werkKopBij();
    werkKantBij();
    const mini = $(`[data-pm-mini="${bank.id}:${bank.soort}"]`);
    if (mini) mini.outerHTML = bouwMini(bank);
    werkMiniStandenBij();
    werkTekstenBij(0);
    kondigAan(`${groep.titel}: ${groep.waarden.find(([w]) => w === waarde)[1]}.`);
  }

  function wisselBank(stap) {
    const kaarten = alleKaarten();
    const index = kaarten.findIndex((item) => item.id === staat.bank && item.soort === staat.soort);
    const volgende = kaarten[(index + stap + kaarten.length) % kaarten.length];
    if (volgende) kiesBank(volgende.id, { soort: volgende.soort });
  }

  if (bankHouder) {
    bankHouder.addEventListener('click', (ev) => {
      const knop = ev.target.closest('[data-pm-bank]');
      if (knop && !knop.disabled) kiesBank(knop.dataset.pmBank);
    });
  }

  if (soortHouder) {
    soortHouder.addEventListener('click', (ev) => {
      const knop = ev.target.closest('[data-pm-soort]');
      if (knop) kiesSoort(knop.dataset.pmSoort);
    });
  }

  if (optieHouder) {
    optieHouder.addEventListener('click', (ev) => {
      const knop = ev.target.closest('[data-pm-optie]');
      if (knop) kiesOptie(knop.dataset.pmOptie, knop.dataset.pmWaarde);
    });
  }

  if (rail) {
    rail.addEventListener('click', (ev) => {
      const knop = ev.target.closest('[data-pm-mini]');
      if (!knop) return;
      const [id, soort] = knop.dataset.pmMini.split(':');
      kiesBank(id, { soort: soort || 'debit', scroll: true });
    });
  }

  const vorigeKnop = $('[data-pm-vorige]');
  const volgendeKnop = $('[data-pm-volgende]');
  if (vorigeKnop) vorigeKnop.addEventListener('click', () => wisselBank(-1));
  if (volgendeKnop) volgendeKnop.addEventListener('click', () => wisselBank(1));

  const draaiKnop = $('[data-pm-draai]');
  if (draaiKnop) draaiKnop.addEventListener('click', () => draaiOm());
  const rechtKnop = $('[data-pm-recht]');
  if (rechtKnop) rechtKnop.addEventListener('click', zetRecht);
  const autoKnop = $('[data-pm-auto]');
  if (autoKnop) {
    autoKnop.addEventListener('click', () => {
      autoAan = !autoAan;
      if (!autoAan) stopZweef();
      else draai.laatste = performance.now() - 1500;
      werkAutoKnopBij();
    });
  }

  /* ------------------------------------------------------------------ */
  /* 6. Naam en IBAN                                                    */
  /* ------------------------------------------------------------------ */
  function formatteerIban(ruw) {
    const schoon = String(ruw || '')
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, '')
      .slice(0, 18);
    return schoon.replace(/(.{4})/g, '$1 ').trim();
  }

  function ibanGeldig(ruw) {
    const schoon = String(ruw || '')
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, '');
    if (schoon.length !== 18 || !/^NL\d{2}[A-Z]{4}\d{10}$/.test(schoon)) return false;
    const herschikt = schoon.slice(4) + schoon.slice(0, 4);
    let rest = 0;
    for (const teken of herschikt) {
      const waarde = teken >= 'A' ? teken.charCodeAt(0) - 55 : Number(teken);
      rest = (rest * (teken >= 'A' ? 100 : 10) + waarde) % 97;
    }
    return rest === 1;
  }

  function keurIban() {
    if (!ibanInvoer || !ibanHulp) return;
    const schoon = ibanInvoer.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
    ibanInvoer.removeAttribute('aria-invalid');
    ibanHulp.removeAttribute('data-status');
    if (!schoon) {
      ibanHulp.textContent = '18 tekens, bijvoorbeeld NL91 ABNA 0417 1643 00.';
      return;
    }
    if (schoon.length < 18) {
      const over = 18 - schoon.length;
      ibanHulp.textContent = `Nog ${over} ${over === 1 ? 'teken' : 'tekens'} tot een volledig IBAN.`;
      return;
    }
    if (ibanGeldig(schoon)) {
      ibanHulp.textContent = 'Geldig Nederlands IBAN.';
      ibanHulp.dataset.status = 'goed';
    } else {
      ibanInvoer.setAttribute('aria-invalid', 'true');
      ibanHulp.textContent = 'Dit is geen geldig Nederlands IBAN. Controleer de tekens.';
      ibanHulp.dataset.status = 'fout';
    }
  }

  function verwerkIbanInvoer() {
    if (!ibanInvoer) return;
    const ruw = ibanInvoer.value;
    const positie = ibanInvoer.selectionStart ?? ruw.length;
    const aantalVoor = ruw.slice(0, positie).toUpperCase().replace(/[^A-Z0-9]/g, '').length;
    const schoon = ruw.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 18);
    const geformatteerd = schoon.replace(/(.{4})/g, '$1 ').trim();
    ibanInvoer.value = geformatteerd;
    let nieuwePos = geformatteerd.length;
    if (aantalVoor <= 0) {
      nieuwePos = 0;
    } else {
      let geteld = 0;
      for (let i = 0; i < geformatteerd.length; i++) {
        if (geformatteerd[i] !== ' ') geteld++;
        if (geteld === Math.min(aantalVoor, schoon.length)) {
          nieuwePos = i + 1;
          break;
        }
      }
    }
    try {
      ibanInvoer.setSelectionRange(nieuwePos, nieuwePos);
    } catch (_) {
      /* sommige toetsenborden ondersteunen geen selectie */
    }
    staat.iban = geformatteerd;
    keurIban();
    werkTekstenBij();
  }

  function formatteerNummer(ruw) {
    const schoon = String(ruw || '')
      .replace(/[^0-9]/g, '')
      .slice(0, 16);
    return schoon.replace(/(.{4})/g, '$1 ').trim();
  }

  function formatteerVerval(ruw) {
    const schoon = String(ruw || '')
      .replace(/[^0-9]/g, '')
      .slice(0, 4);
    return schoon.length > 2 ? `${schoon.slice(0, 2)}/${schoon.slice(2)}` : schoon;
  }

  function zetCaretNaAantal(invoer, waarde, aantalVoor, totaal) {
    invoer.value = waarde;
    let positie = waarde.length;
    if (aantalVoor <= 0) {
      positie = 0;
    } else {
      let geteld = 0;
      for (let i = 0; i < waarde.length; i++) {
        if (!/[\s/]/.test(waarde[i])) geteld++;
        if (geteld === Math.min(aantalVoor, totaal)) {
          positie = i + 1;
          break;
        }
      }
    }
    try {
      invoer.setSelectionRange(positie, positie);
    } catch (_) {
      /* sommige toetsenborden ondersteunen geen selectie */
    }
  }

  function verwerkNummerInvoer() {
    if (!nummerInvoer) return;
    const ruw = nummerInvoer.value;
    const positie = nummerInvoer.selectionStart ?? ruw.length;
    const aantalVoor = ruw.slice(0, positie).replace(/[^0-9]/g, '').length;
    const geformatteerd = formatteerNummer(ruw);
    zetCaretNaAantal(nummerInvoer, geformatteerd, aantalVoor, geformatteerd.replace(/[^0-9]/g, '').length);
    staat.pasnummer = geformatteerd;
    keurNummer();
    werkTekstenBij();
  }

  function keurNummer() {
    if (!nummerInvoer || !nummerHulp) return;
    const cijfers = nummerInvoer.value.replace(/[^0-9]/g, '');
    nummerInvoer.removeAttribute('aria-invalid');
    nummerHulp.removeAttribute('data-status');
    if (!cijfers) {
      nummerHulp.textContent = '16 cijfers, bijvoorbeeld 5123 4500 6789 0123.';
      return;
    }
    if (cijfers.length < 16) {
      const over = 16 - cijfers.length;
      nummerHulp.textContent = `Nog ${over} ${over === 1 ? 'cijfer' : 'cijfers'} tot een volledig nummer.`;
      return;
    }
    nummerHulp.textContent = '16 cijfers ingevuld.';
    nummerHulp.dataset.status = 'goed';
  }

  function verwerkVervalInvoer() {
    if (!vervalInvoer) return;
    const ruw = vervalInvoer.value;
    const positie = vervalInvoer.selectionStart ?? ruw.length;
    const aantalVoor = ruw.slice(0, positie).replace(/[^0-9]/g, '').length;
    const geformatteerd = formatteerVerval(ruw);
    zetCaretNaAantal(vervalInvoer, geformatteerd, aantalVoor, geformatteerd.replace(/[^0-9]/g, '').length);
    staat.verval = geformatteerd;
    keurVerval();
    werkTekstenBij();
  }

  function keurVerval() {
    if (!vervalInvoer || !vervalHulp) return;
    const cijfers = vervalInvoer.value.replace(/[^0-9]/g, '');
    vervalInvoer.removeAttribute('aria-invalid');
    vervalHulp.removeAttribute('data-status');
    if (!cijfers) {
      vervalHulp.textContent = 'Maand en jaar, bijvoorbeeld 09/29.';
      return;
    }
    const maand = Number(cijfers.slice(0, 2));
    if (cijfers.length >= 2 && (maand < 1 || maand > 12)) {
      vervalInvoer.setAttribute('aria-invalid', 'true');
      vervalHulp.textContent = 'De maand moet tussen 01 en 12 liggen.';
      vervalHulp.dataset.status = 'fout';
      return;
    }
    if (cijfers.length < 4) {
      const over = 4 - cijfers.length;
      vervalHulp.textContent = `Nog ${over} ${over === 1 ? 'cijfer' : 'cijfers'} (MM/JJ).`;
      return;
    }
    vervalHulp.textContent = 'Geldige vervaldatum.';
    vervalHulp.dataset.status = 'goed';
  }

  if (naamInvoer) {
    naamInvoer.addEventListener('input', () => {
      staat.naam = naamInvoer.value.slice(0, 26);
      werkTekstenBij();
    });
  }

  if (ibanInvoer) {
    ibanInvoer.addEventListener('input', verwerkIbanInvoer);
    ibanInvoer.addEventListener('blur', keurIban);
  }

  if (nummerInvoer) {
    nummerInvoer.addEventListener('input', verwerkNummerInvoer);
    nummerInvoer.addEventListener('blur', keurNummer);
  }

  if (vervalInvoer) {
    vervalInvoer.addEventListener('input', verwerkVervalInvoer);
    vervalInvoer.addEventListener('blur', keurVerval);
  }

  const voorbeeldKnop = $('[data-pm-voorbeeld]');
  if (voorbeeldKnop) {
    voorbeeldKnop.addEventListener('click', () => {
      const voorbeeldNummer = formatteerNummer('5123450067890123');
      const voorbeeldVerval = formatteerVerval('0929');
      if (naamInvoer) naamInvoer.value = 'J. Jansen';
      if (ibanInvoer) ibanInvoer.value = formatteerIban('NL91ABNA0417164300');
      if (nummerInvoer) nummerInvoer.value = voorbeeldNummer;
      if (vervalInvoer) vervalInvoer.value = voorbeeldVerval;
      staat.naam = 'J. Jansen';
      staat.iban = ibanInvoer ? ibanInvoer.value : IBAN_PLACEHOLDER;
      staat.pasnummer = voorbeeldNummer;
      staat.verval = voorbeeldVerval;
      keurIban();
      keurNummer();
      keurVerval();
      werkTekstenBij();
    });
  }

  const wisKnop = $('[data-pm-wis]');
  if (wisKnop) {
    wisKnop.addEventListener('click', () => {
      if (naamInvoer) naamInvoer.value = '';
      if (ibanInvoer) ibanInvoer.value = '';
      if (nummerInvoer) nummerInvoer.value = '';
      if (vervalInvoer) vervalInvoer.value = '';
      staat.naam = '';
      staat.iban = '';
      staat.pasnummer = '';
      staat.verval = '';
      keurIban();
      keurNummer();
      keurVerval();
      werkTekstenBij();
    });
  }

  /* ------------------------------------------------------------------ */
  /* 7. URL, opstarten en API                                            */
  /* ------------------------------------------------------------------ */
  function leesUrl() {
    let params;
    try {
      params = new URLSearchParams(location.search);
    } catch (_) {
      return;
    }
    const soortParam = (params.get('soort') || '').toLowerCase();
    if (soortParam === 'credit' || soortParam === 'debit') staat.soort = soortParam;
    const bankParam = (params.get('bank') || '').toLowerCase();
    if (BANK_OP_ID[bankParam]) staat.bank = bankParam;
    if (staat.soort === 'credit' && !CREDIT_CONFIG[staat.bank]) {
      const eerste = BANKEN.find((bank) => CREDIT_CONFIG[bank.id]);
      if (eerste) staat.bank = eerste.id;
      else staat.soort = 'debit';
    }
    const bank = huidigeBank();
    (bank.opties || []).forEach((groep) => {
      const waarde = (params.get(groep.sleutel) || '').toLowerCase();
      if (waarde && groep.waarden.some(([w]) => w === waarde)) {
        optiesVoor(bank)[groep.sleutel] = waarde;
      }
    });
    const naam = params.get('naam');
    if (naam && naamInvoer) {
      staat.naam = naam.slice(0, 26);
      naamInvoer.value = staat.naam;
    }
    const iban = params.get('iban');
    if (iban && ibanInvoer) {
      staat.iban = formatteerIban(iban);
      ibanInvoer.value = staat.iban;
    }
    const nummer = params.get('pasnummer') || params.get('nummer') || params.get('creditcardnummer');
    if (nummer && nummerInvoer) {
      staat.pasnummer = formatteerNummer(nummer);
      nummerInvoer.value = staat.pasnummer;
    }
    const verval = params.get('verval') || params.get('vervaldatum');
    if (verval && vervalInvoer) {
      staat.verval = formatteerVerval(verval);
      vervalInvoer.value = staat.verval;
    }
  }

  if (kaartEl) {
    leesUrl();
  }
  if (bankHouder) bouwBankkeuze();
  if (rail) bouwRail();
  if (kaartEl) {
    bouwKaart();
    bouwOpties();
    werkKleinStand();
    zetDraai();
    werkSoortBij();
    werkBankkeuzeBij();
    werkMiniStandenBij();
    werkInfoBij();
    werkKopBij();
    werkKantBij();
    werkVeldenBij();
    keurIban();
    keurNummer();
    keurVerval();
    werkTekstenBij();
    werkAutoKnopBij();
    requestAnimationFrame(zweeflus);
    startThree();
    const bijFormaat = () => {
      werkKleinStand();
      planFit();
    };
    window.addEventListener('resize', bijFormaat);
    window.addEventListener('load', bijFormaat);
    setTimeout(bijFormaat, 80);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        werkSignatuurBij(staat.naam);
        pasAlleFitsToe();
        if (threeScene && threeScene.actief) threeScene.planTextuurHerteken(60);
      });
    }
  }

  document.addEventListener('deca:animaties', werkAutoKnopBij);
  if (mediaReduce.addEventListener) mediaReduce.addEventListener('change', werkAutoKnopBij);

  window.Pasmodellen = {
    kiesBank: (id, opties = {}) => kiesBank(String(id || '').toLowerCase(), opties),
    kiesSoort: (soort) => kiesSoort(String(soort || '').toLowerCase()),
    zetData: (data = {}) => {
      if (data.naam !== undefined) {
        const naam = String(data.naam).slice(0, 26);
        staat.naam = naam;
        if (naamInvoer) naamInvoer.value = naam;
      }
      if (data.iban !== undefined) {
        const iban = formatteerIban(data.iban);
        staat.iban = iban;
        if (ibanInvoer) ibanInvoer.value = iban;
        keurIban();
      }
      const nummer = data.pasnummer ?? data.nummer ?? data.creditcardnummer;
      if (nummer !== undefined) {
        const geformatteerd = formatteerNummer(nummer);
        staat.pasnummer = geformatteerd;
        if (nummerInvoer) nummerInvoer.value = geformatteerd;
        keurNummer();
      }
      const verval = data.verval ?? data.vervaldatum;
      if (verval !== undefined) {
        const geformatteerd = formatteerVerval(verval);
        staat.verval = geformatteerd;
        if (vervalInvoer) vervalInvoer.value = geformatteerd;
        keurVerval();
      }
      werkTekstenBij();
    },
    zetOptie: (sleutel, waarde) => kiesOptie(String(sleutel || '').toLowerCase(), String(waarde || '').toLowerCase()),
    draaiOm: () => draaiOm(),
    rechtzetten: () => zetRecht(),
    threeActief: () => !!(threeScene && threeScene.actief && threeScene.klaar),
    beeld: () => {
      const t = threeScene;
      return {
        three: !!(t && t.actief && t.klaar),
        klein: kleinStand,
        rustRy: rustHoek(),
        displayBreedte: +geefDisplayBreedte().toFixed(1),
        textuurBreedte: t ? t.textuurBreedte : 0,
        textuurKlein: t ? t.textuurKlein : false,
        voltooid: t ? t.voltooid : 0,
        glans: t
          ? {
              actief: t.glansActief,
              volgende: Math.round(t.glansVolgende),
              opacity: t.glansMat ? +t.glansMat.opacity.toFixed(3) : 0,
              offset: t.glansTexture ? +t.glansTexture.offset.x.toFixed(3) : 0,
            }
          : null,
        dpr: window.devicePixelRatio || 1,
        canvas: t && t.canvas ? [t.canvas.width, t.canvas.height] : null,
      };
    },
    staat: () => ({
      bank: staat.bank,
      soort: staat.soort,
      naam: staat.naam,
      iban: staat.iban,
      pasnummer: staat.pasnummer,
      verval: staat.verval,
      opties: JSON.parse(JSON.stringify(huidigeOpties())),
    }),
  };

  window.addEventListener('message', (ev) => {
    const data = ev.data;
    if (!data || typeof data !== 'object' || data.type !== 'pasmodellen:data') return;
    if (typeof data.bank === 'string' || typeof data.soort === 'string') {
      const doelSoort = data.soort === 'credit' || data.soort === 'debit' ? data.soort : staat.soort;
      const doelBank = typeof data.bank === 'string' ? data.bank.toLowerCase() : staat.bank;
      kiesBank(doelBank, { soort: doelSoort });
    }
    if (data.opties && typeof data.opties === 'object') {
      Object.entries(data.opties).forEach(([sleutel, waarde]) => kiesOptie(String(sleutel).toLowerCase(), String(waarde).toLowerCase()));
    }
    window.Pasmodellen.zetData({
      naam: data.naam,
      iban: data.iban,
      pasnummer: data.pasnummer ?? data.nummer ?? data.creditcardnummer,
      verval: data.verval ?? data.vervaldatum,
    });
  });
})();
