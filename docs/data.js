/* ==========================================================================
   DE PRODUCTIEHAL — Vanaf 0 naar Maker, Productieleider, Engineer,
   Directeur & Ondernemer (Popper & Deutsch · Stam S1–S8)
   ========================================================================== */

window.HAL_DATA = {
  roles: [
    { id: "maker", num: "1", title: "De Maker", sub: "Werkvloer: handen, ogen & gereedschap", stam: ["S1", "S2", "S4", "S6"] },
    { id: "leider", num: "2", title: "De Productieleider", sub: "Doorstroming, bottlenecks & tijd", stam: ["S3", "S6", "S7"] },
    { id: "engineer", num: "3", title: "De Engineer", sub: "Fysica & simpele wiskunde als gereedschap", stam: ["S1", "S2", "S4", "S5", "S7", "S8"] },
    { id: "directeur", num: "4", title: "De Directeur", sub: "Cashflow, kostprijs & risico", stam: ["S3"] },
    { id: "ondernemer", num: "5", title: "De Ondernemer", sub: "Systemen, schaal & winstgevend bouwen", stam: ["S1", "S3", "S6", "S8"] }
  ],

  chapters: [
    {
      id: "L0",
      day: "Dag 1 · 08:00",
      phase: "Fase 1 — De Werkvloer (Vanaf 0)",
      role: "De Maker",
      stam: ["S1"],
      image: "assets/dag1-hal.jpg",
      imageCaption: "Dag 1, 08:00 uur. Je staat in de hal zonder voorkennis. Alles begint met kijken, voelen en testen.",
      title: "Beginnen bij 0: Gewicht, Kracht & de Hefboom",
      subtitle: "Geen wiskunde nodig. Leer in 5 minuten hoe een koevoet van € 30 je net zo sterk maakt als vijf man.",
      story: "Je loopt op maandagochtend voor het eerst de productiehal binnen. In de hoek staat een stalen machinevoet van 200 kg die 5 centimeter opzij moet. Met blote handen krijg je er geen beweging in. Een oude monteur geeft je een lange stalen koevoet en een houten blokje. 'Gebruik je verstand, niet je rug,' zegt hij.",
      labId: "lever",
      labTitle: "Interactieve Animatie — De Koevoet (Hefboom)",
      labInstruction: "Sleep het houten steunpunt dichter naar het zware blok van 200 kg. Kijk hoeveel kilo duwkracht jij nog nodig hebt.",
      conjectureQuestion: "Je wilt een blok van 200 kg optillen met een koevoet van 2 meter. Waar leg je het houten steunpunt neer om zo min mogelijk kracht te hoeven zetten?",
      options: [
        { id: "a", text: "Precies in het midden van de koevoet, dan is alles netjes in balans.", correct: false },
        { id: "b", text: "Zo dicht mogelijk bij het zware blok, zodat jouw kant van de stang zo lang mogelijk is.", correct: true },
        { id: "c", text: "Zo dicht mogelijk bij jouw eigen handen, dan heb je meer controle.", correct: false }
      ],
      explanationPlain: "Hoe langer jouw arm (de afstand van jouw handen tot het steunpunt), hoe minder kracht je nodig hebt. Maar let op de natuurwet: je krijgt niets gratis! Als je 4× minder kracht zet, moet je jouw handen wel 4× zo ver naar beneden duwen. Kracht × Afstand links = Kracht × Afstand rechts. Dat heet een 'moment' (draaikracht).",
      explanationTable: {
        headers: ["Jouw arm", "Blok-arm", "Jouw duwkracht voor 200 kg", "Hoe ver duw je voor 5 cm lift?"],
        rows: [
          ["1,0 m (midden)", "1,0 m", "200 kg (onmogelijk)", "5 cm"],
          ["1,5 m", "0,5 m", "67 kg (zwaar)", "15 cm"],
          ["1,8 m", "0,2 m", "22 kg (makkelijk met één hand!)", "45 cm"]
        ]
      },
      mathTitle: "De simpele wiskunde (Engineer-pet)",
      mathBody: "Een kracht met een arm noemen engineers een **Moment (M)**:\n\n`M = Kracht × Arm` (in Newtonmeter, Nm)\n\nIn rust is links gelijk aan rechts (`ΣM = 0`): `F_jij × L_jij = F_blok × L_blok`.\nEzelsbruggetje voor eenheden: **1 kg** op aarde trekt naar beneden met ongeveer **10 Newton** (precies 9,81 N). Dus 200 kg ≈ 2.000 N.",
      hats: [
        { hat: "Maker", action: "Verleng je arm (langere sleutel, koevoet) bij zware klussen — maar let op dat de stang zelf niet buigt of wegschiet." },
        { hat: "Engineer", action: "Elke balk, kraanarm en boutverbinding is stiekem een hefboom. Vraag altijd: waar zit het draaipunt en hoe lang is de arm?" },
        { hat: "Ondernemer", action: "Hefboomwerking geldt ook voor geld en machines: een slim hulpmiddel van € 300 bespaart elke dag 2 manuren." }
      ]
    },
    {
      id: "L1",
      day: "Dag 1 · 10:30",
      phase: "Fase 1 — De Werkvloer (Vanaf 0)",
      role: "De Maker",
      stam: ["S1"],
      image: "assets/dag1-hal.jpg",
      imageCaption: "Een balk van 1.000 kg aan twee kettingen van 1.000 kg elk. Lijkt veilig — tot je de hoek vlakker zet.",
      title: "De 1.000 kg Balk: Waarom Een Sterke Ketting Toch Knapt",
      subtitle: "Zonder één formule zie je waarom geometrie dodelijker is dan gewicht.",
      story: "Twee uur later moet een stalen balk van 1.000 kg de vrachtwagen op. Je haakt hem aan de bovenloopkraan met twee kettingen. Op elke ketting staat: maximaal 1.000 kg. Omdat het dak laag is, kiest een collega korte kettingen waardoor ze heel schuin (vlak) komen te staan. 'Geen probleem,' zegt hij, 'twee kettingen van 1.000 kg kunnen samen 2.000 kg hebben.'",
      labId: "crane",
      labTitle: "Interactieve Animatie — De Bovenloopkraan",
      labInstruction: "Sleep de schuif naar links (vlakkere hoek) en kijk wat er met de ketting en de grafiek gebeurt onder de 30°.",
      conjectureQuestion: "De balk blijft precies 1.000 kg. Elke ketting tilt nog steeds 500 kg omhoog. Waarom knapt een 1.000 kg-ketting tóch zodra de kettingen vlakker dan 30° staan?",
      options: [
        { id: "a", text: "Omdat een schuine ketting minder sterk staal heeft dan een rechte ketting.", correct: false },
        { id: "b", text: "Omdat een vlakke ketting niet alleen omhoog tilt, maar ook keihard zijwaarts trekt tegen de andere ketting in.", correct: true },
        { id: "c", text: "Omdat het gewicht van de balk verdubbelt zodra hij van de grond komt.", correct: false }
      ],
      explanationPlain: "Elke ketting moet hoe dan ook 500 kg recht omhoog tillen (anders valt de balk). Maar een ketting kan alleen trekken in de richting waarin hij hangt. Als de ketting bijna horizontaal ligt, gaat bijna al zijn trekkracht verloren aan zijwaarts 'touwtrekken' tegen de andere ketting in (waardoor hij de balk ook nog eens naar binnen knijpt!). Om toch 500 kg omhoog te krijgen, explodeert de totale trekkracht in de ketting.",
      explanationTable: {
        headers: ["Hoek t.o.v. de balk", "Omhoog per ketting", "Zijwaarts knijpen", "Totale kracht in 1 ketting"],
        rows: [
          ["90° (recht omhoog)", "500 kg", "0 kg", "500 kg (veilig)"],
          ["60° (normaal)", "500 kg", "289 kg", "577 kg (veilig)"],
          ["30° (kritisch!)", "500 kg", "866 kg", "1.000 kg (limiet bereikt!)"],
          ["15° (extreem vlak)", "500 kg", "1.866 kg", "1.932 kg (GEKNAPT!)"]
        ]
      },
      mathTitle: "De simpele wiskunde (Engineer-pet)",
      mathBody: "In een rechthoekige driehoek is de verhouding tussen 'omhoog' en 'schuin' de **sinus** van de hoek:\n\n`Kracht in ketting = 500 kg / sin(hoek)`\n\nBij 30° is `sin(30°) = 0,5`. Delen door 0,5 is hetzelfde als **× 2**! Daarom is de kracht bij 30° precies 2 × 500 = 1.000 kg.\n*(Epistemische noot: in een echte hal werk je met veiligheidsfactoren en WLL-tabellen; belast een ketting nooit tot de breeklimiet.)*",
      hats: [
        { hat: "Maker", action: "Hijs nooit vlakker dan 45°–60° (tophoek max 90°–120°). Is de hal te laag? Gebruik een evenaar (hijsbalk) zodat kettingen recht omlaag hangen." },
        { hat: "Productieleider", action: "Een geknapte ketting legt je hele hal stil, kost mensenlevens en vernietigt je reputatie. Goede hijsmiddelen kosten een fractie van één ongeval." },
        { hat: "Engineer", action: "Krachten hebben altijd een richting (vectoren). Splits schuine krachten altijd op in 'omhoog/omlaag' en 'links/rechts'." }
      ]
    },
    {
      id: "L2",
      day: "Dag 2 · 09:00",
      phase: "Fase 1 — De Werkvloer (Vanaf 0)",
      role: "De Maker → Engineer",
      stam: ["S2"],
      image: "assets/pet3-engineer.jpg",
      imageCaption: "Sterkte en stijfheid zijn twee totaal verschillende dingen — een van de duurste misverstanden in de staalbouw.",
      title: "Buigen vs. Breken: Waarom Duurder Staal Niet Helpt",
      subtitle: "Een stalen balk zakt te ver door. Bestel je duurder, sterker staal — of maak je hem hoger?",
      story: "Je bouwt een stalen drager van 6 meter lang waar een zware machine op komt. Bij de proefbelasting zakt de balk 28 millimeter door — veel te veel, want de klant staat maximaal 12 mm toe. De inkoper roept: 'Bestel gewoon S355-staal in plaats van S235! Dat is 50% sterker, dus dan buigt hij minder door.'",
      labId: "beam",
      labTitle: "Interactieve Animatie — De Doorbuigende Balk",
      labInstruction: "Wissel eerst tussen S235 en S355 (kijk naar de doorbuiging!). Verhoog daarna de balkhoogte (h) of verkort de lengte (L).",
      conjectureQuestion: "Helpt het om precies hetzelfde balkprofiel in sterker (en duurder) S355-staal te bestellen om de doorbuiging van 28 mm terug te brengen?",
      options: [
        { id: "a", text: "Ja, 50% sterker staal geeft ongeveer 50% minder doorbuiging.", correct: false },
        { id: "b", text: "Nee, S355 buigt op de millimeter precies even ver door als S235.", correct: true },
        { id: "c", text: "Ja, maar alleen als de balk langer is dan 4 meter.", correct: false }
      ],
      explanationPlain: "Sterkte en stijfheid zijn twee compleet andere eigenschappen! **Stijfheid** (hoeveel iets meeveert) komt uit de atoombindingen van ijzer — en die zijn voor bijna alle staalsoorten (S235, S355, zelfs pantserstaal) exact gelijk! **Sterkte** bepaalt alleen wanneer hij *blijvend* krom blijft staan. Wil je minder doorbuiging? Dan moet je de **vorm** veranderen: maak de balk hoger (of korter).",
      explanationTable: {
        headers: ["Ingreep", "Effect op doorbuiging", "Waarom?"],
        rows: [
          ["S235 → S355 (duurder staal)", "0% minder (exact gelijk!)", "Stijfheid van staal (E) verandert niet"],
          ["Balk 2× zo breed maken", "2× minder doorbuiging", "Recht evenredig met de breedte"],
          ["Balk 2× zo HOOG maken", "8× minder doorbuiging!", "Hoogte telt tot de 3e macht (2 × 2 × 2 = 8)"],
          ["Extra steunpoot in het midden", "8× tot 16× minder!", "Lengte telt tot de 3e macht"]
        ]
      },
      mathTitle: "De simpele wiskunde (Engineer-pet)",
      mathBody: "De doorbuiging van een balk in het midden is:\n\n`Doorbuiging = (Kracht × Lengte³) / (48 × E × I)`\n\n• **E** = materiaalstijfheid (voor alle staal ~210.000 MPa)\n• **I** = vormstijfheid (groeit met `hoogte³`!)\n• Let op: de **sterkte (vloeigrens)** staat niet eens in deze formule!",
      hats: [
        { hat: "Maker", action: "Leg een plank of koker altijd op zijn kant (hoog), nooit plat. Dat voel je meteen: 8× stijver voor hetzelfde gewicht!" },
        { hat: "Directeur", action: "Je hebt zojuist duizenden euro's aan onnodig duur S355-staal en een mislukte levering voorkomen." },
        { hat: "Engineer", action: "Scheid altijd: 'Buigt hij te ver door?' (Stijfheid E·I) vs. 'Blijft hij krom of breekt hij?' (Sterkte Re)." }
      ]
    },
    {
      id: "L3",
      day: "Dag 3 · 08:30",
      phase: "Fase 2 — De Productieleider & Directeur",
      role: "Productieleider → Directeur",
      stam: ["S3"],
      image: "assets/pet2-productieleider.jpg",
      imageCaption: "Druk bezig zijn in de hal is niet hetzelfde als geld verdienen. Kijk waar het werk zich opstapelt.",
      title: "Geld & Flow: Waarom Een Volle Hal Toch Failliet Gaat",
      subtitle: "Twee wetten die elke ondernemer moet kennen: de Bottleneck en het verschil tussen Winst en Cash.",
      story: "De orders stromen binnen! De hal staat vol met half-afgewerkte frames. Op papier maak je dit jaar € 200.000 winst. Toch belt de bank dat je de salarissen vrijdag niet kunt betalen. Tegelijk staat er een machineverkoper op de stoep: 'Koop een 2× snellere lasersnijder voor € 350.000!' Terwijl je laser maar 60% van de dag draait en de lasafdeling 3 weken achterloopt.",
      labId: "factory",
      labTitle: "Interactieve Animatie — Bottleneck & Cashflow-klok",
      labInstruction: "Test wat er gebeurt als je de Lasersnijder (geen bottleneck) versnelt versus de Lasafdeling (wel bottleneck). Schuif daarna met de betaaltermijn van klanten.",
      conjectureQuestion: "Je lasafdeling is de flessenhals (100% vol, 3 weken achterstand). Je lasersnijder draait maar 60%. Wat levert een 2× snellere lasersnijder van € 350.000 op voor je maandomzet?",
      options: [
        { id: "a", text: "Ongeveer 30% tot 50% meer omzet, want het begin van de lijn gaat twee keer zo snel.", correct: false },
        { id: "b", text: "€ 0 extra omzet — het stapelt alleen maar meer onafgemaakt staal op voor de lassers en vreet je bankrekening leeg.", correct: true },
        { id: "c", text: "Meer winst omdat je minder stroom verbruikt per plaat.", correct: false }
      ],
      explanationPlain: "Een fabriek is een ketting: de zwakste schakel (de **bottleneck**, hier de lassers) bepaalt hoeveel producten er aan het eind de deur uitrijden. Alles wat je vóór de bottleneck sneller maakt, wordt een berg duur metaal op de vloer (onderhanden werk). En over dat faillissement met € 200.000 winst: **winst** staat op papier zodra je een factuur stuurt, maar **cash** staat pas op je bank als de klant betaalt. Als jij staal na 14 dagen betaalt en je klant pas na 90 dagen, groei je jezelf kapot.",
      explanationTable: {
        headers: ["Begrip", "Wat het echt betekent in de hal", "Valkuil"],
        rows: [
          ["Bottleneck (ToC)", "De traagste stap bepaalt de totale omzet", "Geld uitgeven aan snellere machines op de verkeerde plek"],
          ["Winst vs. Cashflow", "Winst = papier; Cash = geld op de bank vandaag", "Snel groeien met lange betaaltermijnen → failliet met winst"],
          ["Idiot Index", "Eindprijs gedeeld door grondstofprijs", "Hoge index = zoeklamp: is het verspilling of echte precisie?"]
        ]
      },
      mathTitle: "De simpele wiskunde (Directeur-pet)",
      mathBody: "• **Idiot Index** = `Verkoopprijs / Grondstofkosten`\n  Voorbeeld: frame van 200 kg staal (€ 1,20/kg = € 240 materiaal) verkocht voor € 2.400 → Idiot Index = **10**.\n• **Werkkapitaal-gat** = `(Dagen tot klant betaalt − Dagen tot jij betaalt) × Dagelijkse kosten`.",
      hats: [
        { hat: "Productieleider", action: "Bescherm de bottleneck (lassers): laat hen nooit zoeken naar tekeningen, materiaal of gereedschap. Elk verloren uur op de bottleneck is voorgoed verloren omzet." },
        { hat: "Directeur", action: "Vraag aanbetalingen (bijv. 30% bij opdracht, 40% bij halffabricaat) zodat de klant jouw staalinkoop financiert." },
        { hat: "Ondernemer", action: "Investeer pas in nieuwe machines als ze aantoonbaar de bottleneck vergroten." }
      ]
    },
    {
      id: "L4",
      day: "Dag 4 · 11:00",
      phase: "Fase 1 & 3 — Werkvloer naar Engineer",
      role: "De Maker → Engineer",
      stam: ["S4"],
      image: "assets/pet3-engineer.jpg",
      imageCaption: "Warmte is de grootste onzichtbare geldverbrander in de staalbouw — tenzij je weet hoe krimp werkt.",
      title: "Vuur & Staal: Waarom Warmstoken Een Balk Korter Maakt",
      subtitle: "Na het lassen staat je dure balk 14 mm krom. Welke kant op — en hoe buig je hem met een brander weer recht?",
      story: "Een lasser heeft aan de bovenkant van een kaarsrechte stalen balk van 6 meter een lange las gelegd. Nadat de balk is afgekoeld, ligt hij als een banaan op de bokken: 14 millimeter krom! De klant weigert hem zo. Je moet kiezen: weggooien (€ 1.800 schade) of rechtstoken met de gasbrander.",
      labId: "heat",
      labTitle: "Interactieve Animatie — Verhitten, Stuiken & Krimpen",
      labInstruction: "Klik door de 3 fases (1. Koud → 2. Roodheet gestookt → 3. Afgekoeld) en zie waarom de verhitte zijde korter wordt!",
      conjectureQuestion: "Je stookt alleen de BOVENKANT van een rechte stalen balk plaatselijk roodheet en laat hem daarna rustig afkoelen. Hoe staat de balk na afkoeling?",
      options: [
        { id: "a", text: "BOL aan de bovenkant (bovenkant langer geworden door de warmte).", correct: false },
        { id: "b", text: "Weer kaarsrecht, want wat uitzet krimpt precies even ver terug.", correct: false },
        { id: "c", text: "HOL aan de bovenkant (bovenkant is korter geworden en trekt de uiteinden omhoog).", correct: true }
      ],
      explanationPlain: "Dit voelt tegenintuïtief, maar is puur gezond verstand als je het in 3 stappen ziet: (1) Het rode hete stukje staal *wil* uitzetten, maar het koude, keiharde staal eromheen houdt het tegen. (2) Roodheet staal is zo zacht als klei: het wordt door het koude staal in elkaar gedrukt (**stuiken** — het wordt iets dikker en korter). (3) Als het daarna afkoelt, krimpt dat al ingedrukte stukje nóg verder. Resultaat: de hete kant wordt **korter** en trekt de balk **hol**!",
      explanationTable: {
        headers: ["Fase", "Wat gebeurt er in het staal?", "Vorm van de balk"],
        rows: [
          ["1. Koud", "Alles op kamertemperatuur", "Kaarsrecht"],
          ["2. Roodheet (600 °C)", "Hete zone wil uitzetten, koud staal blokkeert → plastisch in elkaar gedrukt (stuiken)", "Tijdelijk licht bol"],
          ["3. Afgekoeld", "Ingedrukte zone krimpt thermisch terug", "Blijvend HOL (korter aan hete zijde)"]
        ]
      },
      mathTitle: "De simpele wiskunde (Engineer-pet)",
      mathBody: "Vrije uitzetting van staal:\n\n`ΔL = α × Lengte × ΔT`\n\nEzelsbruggetje voor in de hal: **10 meter staal** wordt bij **10 °C** temperatuurverschil ongeveer **1,2 mm** langer of korter (`α ≈ 12 × 10⁻⁶ /°C`).",
      hats: [
        { hat: "Maker", action: "Staat een balk hol boven door een las bovenop? Stook dan wigvormig aan de ONDERKANT (de lange kant) om hem weer recht te trekken." },
        { hat: "Engineer", action: "Voorkom kromtrekken op tekening: las symmetrisch (boven én onder), gebruik onderbroken lassen of span de balk vooraf tegengesteld voor." },
        { hat: "Directeur", action: "Herstelwerk (richten) kost makkelijk 20% van je projectmarge. Voorkomen in het ontwerp is 10× goedkoper dan richten op de vloer." }
      ]
    },
    {
      id: "L5",
      day: "Dag 5 · 10:00",
      phase: "Fase 3 — De Engineer",
      role: "De Engineer",
      stam: ["S5"],
      image: "assets/pet3-engineer.jpg",
      imageCaption: "Staal is geen dood blok grijs metaal — van binnen is het een kristalstructuur die reageert op hoe snel je afkoelt.",
      title: "Staal van Binnen: Waarom Sterker Staal Kan Scheuren",
      subtitle: "Een dikke las lijkt vandaag perfect — en scheurt morgenochtend spontaan doormidden.",
      story: "Je last een dikke, extra sterke staalplaat (S460) in een koude winterhal (5 °C) zonder voor te verwarmen. Om 17:00 uur ziet de las er schitterend uit. De volgende ochtend om 08:00 uur hoor je een droge knal: naast de las zit een scheur van 15 centimeter.",
      labId: "steel",
      labTitle: "Interactieve Animatie — Afkoelsnelheid & Staalstructuur",
      labInstruction: "Sleep de afkoelsnelheid omhoog (koud dik staal, niet voorverwarmd) en kijk wat er in het kristalrooster gebeurt.",
      conjectureQuestion: "Waarom kan een duurdere, sterkere staalsoort (zoals S460) in een gelaste constructie gevaarlijker zijn dan gewoon S235-staal?",
      options: [
        { id: "a", text: "Omdat sterk staal sneller roest dan gewoon staal.", correct: false },
        { id: "b", text: "Omdat sterk staal bij snel afkoelen keihard en glasbros wordt (martensiet) en door ingesloten waterstof uren later kan scheuren.", correct: true },
        { id: "c", text: "Omdat S460 smelt bij een lagere temperatuur.", correct: false }
      ],
      explanationPlain: "Sterk staal bevat extra koolstof en legeringselementen. Als je dat heet last en het koelt razendsnel af (omdat de dikke koude plaat alle warmte wegzuigt), krijgen de atomen geen tijd om netjes te gaan liggen. Ze bevriezen in een keiharde, glasbrosse structuur (**martensiet**). Zit er een spoortje vocht/roest bij de las (waterstof), dan bouwt dat urenlang druk op tot het brosse staal knapt — zonder waarschuwing!",
      explanationTable: {
        headers: ["Afkoeling na lassen", "Structuur in het staal", "Gedrag in de praktijk"],
        rows: [
          ["Langzaam (voorverwarmd)", "Ferriet / Perliet", "Taai — buigt eerst voordat het breekt (veilig)"],
          ["Razendsnel (koud + dik)", "Martensiet", "Keihard maar glasbros — risico op plotselinge scheuren na 24 uur"]
        ]
      },
      mathTitle: "De simpele wiskunde (Engineer-pet)",
      mathBody: "Lasbaarheid schat je in met het **Koolstofequivalent (Ceq)**:\n\n`Ceq = C + Mn/6 + (Cr+Mo+V)/5 + (Ni+Cu)/15`\n\nVuistregel: bij `Ceq > 0,40` en dikke platen → **voorverwarmen** en droog lassen verplicht!",
      hats: [
        { hat: "Maker", action: "Maak lasnaden altijd droog, schoon en roestvrij. Dik sterk staal? Altijd voorverwarmen volgens lasprocedure." },
        { hat: "Engineer", action: "Kies nooit blind 'sterker staal'. Vermoeiingsscheuren bij lassen groeien in S460 vaak net zo snel als in S235." },
        { hat: "Directeur", action: "Kritische lassen in hogesterktestaal keur je pas na 24–48 uur. Een scheur op locatie bij de klant kost je het hele project." }
      ]
    },
    {
      id: "L6",
      day: "Dag 6 · 09:00",
      phase: "Fase 2 & 3 — Productieleider & Engineer",
      role: "Productieleider → Engineer",
      stam: ["S6"],
      image: "assets/pet2-productieleider.jpg",
      imageCaption: "Op papier is alles exact. In de echte wereld heeft elke zaagsnede een afwijking — en fouten tellen op.",
      title: "Meten & Passen: Waarom 5 'Goede' Delen Toch Niet Passen",
      subtitle: "Elk onderdeel valt netjes binnen de tekening. Toch past het frame op de bouwplaats niet tussen de ankers.",
      story: "Je produceert vijf koppelbare stalen secties van elk 2.000 mm, met een toegestane afwijking van ±0,5 mm. De kwaliteitscontroleur meet elk deel los op in de winterhal (4 °C): alle vijf zijn 2.000,5 mm — goedgekeurd! In de zomer (24 °C) probeert de montageploeg ze op locatie (10.000 mm ruimte) ertussen te krijgen. Het past niet.",
      labId: "tolerance",
      labTitle: "Interactieve Animatie — Tolerantie-opstapeling & Temperatuur",
      labInstruction: "Schuif de fout per onderdeel en het temperatuurverschil tussen hal en bouwplaats. Zie hoe kleine fouten een groot probleem worden.",
      conjectureQuestion: "Alle 5 onderdelen vallen binnen ±0,5 mm. Waarom past de rij van 5 delen in de zomer tóch niet in het gat van 10.000 mm?",
      options: [
        { id: "a", text: "Omdat 5 keer +0,5 mm al +2,5 mm optelt, én het staal door 20 °C opwarming nog eens ~2,4 mm langer wordt (totaal bijna 5 mm te lang!).", correct: true },
        { id: "b", text: "Omdat de rolmaat in de zomer korter wordt.", correct: false },
        { id: "c", text: "Omdat fouten elkaar altijd automatisch opheffen tot 0.", correct: false }
      ],
      explanationPlain: "In de praktijk heffen fouten elkaar niet magisch op — zeker niet als één zaagmachine structureel 0,5 mm te lang zaagt. Vijf 'goede' delen van +0,5 mm zijn samen **+2,5 mm** te lang (tolerantie-opstapeling of *stack-up*). Tel daar de thermische uitzetting van 10 meter staal bij 20 °C temperatuurverschil bij op (**+2,4 mm**) en je staat op de bouwplaats met een constructie die bijna **5 mm** te lang is.",
      explanationTable: {
        headers: ["Oorzaak", "Afwijking", "Oplossing in ontwerp (DFM)"],
        rows: [
          ["5× +0,5 mm zaagfout (stack-up)", "+2,5 mm", "Meet vanaf één vast nulpunt (datum) i.p.v. doorstapelen"],
          ["20 °C warmer op bouwplaats", "+2,4 mm", "Maak slobgaten of verstelbare pasplaten op de eindmontage"],
          ["Totaal probleem op locatie", "+4,9 mm (past niet!)", "Krappe toleranties kosten exponentieel geld — alleen waar nodig"]
        ]
      },
      mathTitle: "De simpele wiskunde (Engineer-pet)",
      mathBody: "• **Worst-case stack-up:** `Totaal = t₁ + t₂ + t₃ + t₄ + t₅ = 5 × 0,5 = 2,5 mm`\n• **Thermische uitzetting:** `ΔL = 12×10⁻⁶ × 10.000 mm × 20 °C = 2,4 mm`\n• **Totaal:** `4,9 mm` afwijking terwijl elk deel 'goedgekeurd' was.",
      hats: [
        { hat: "Maker", action: "Meet grote constructies altijd vanaf één vast referentiepunt (nulpunt), niet steeds vanaf het vorige gat." },
        { hat: "Engineer", action: "Ontwerp altijd stelruimte (slobgaten, stelplaten) waar staal op beton of op bestaande bouw aansluit." },
        { hat: "Ondernemer", action: "Een onnodige tolerantie van ±0,1 mm op een tekening maakt een onderdeel makkelijk 3× duurder zonder dat de klant er iets aan heeft." }
      ]
    },
    {
      id: "L7",
      day: "Dag 7 · 14:00",
      phase: "Fase 3 — De Engineer",
      role: "De Maker → Engineer",
      stam: ["S7"],
      image: "assets/pet3-engineer.jpg",
      imageCaption: "Alles in het universum heeft een eigen trillingsritme. Duw je in dat ritme mee, dan explodeert de beweging.",
      title: "Energie & Trillingen: Waarom Een Freesbank Gaat Gillen",
      subtitle: "Wat hebben een schommel, een gillende CNC-frees en dreunende voetstappen met elkaar gemeen?",
      story: "Op de CNC-freesbank bewerk je een dunwandige stalen flens. Zodra de frees het staal raakt, begint de hele machine oorverdovend te gillen en ontstaan er lelijke golven op het metaal (*chatter*). De operator draait alleen de snelheid waarmee de tafel beweegt (voeding) omlaag — maar het gegil blijft en de dure frees breekt.",
      labId: "vibration",
      labTitle: "Interactieve Animatie — Eigenfrequentie & Chatter",
      labInstruction: "Schuif het toerental richting de rode eigenfrequentie en zie de trilling exploderen. Verhoog daarna de stijfheid (kortere frees / betere klem)!",
      conjectureQuestion: "De freesbank gilt en trilt (resonantie / chatter). Wat is de meest effectieve manier om dit direct bij de bron op te lossen?",
      options: [
        { id: "a", text: "Het toerental precies gelijk houden maar langzamer door het staal schuiven.", correct: false },
        { id: "b", text: "De opstelling stijver maken (kortere frees, werkstuk beter klemmen) of het toerental uit de resonantie-zone halen.", correct: true },
        { id: "c", text: "Meer koelolie spuiten zodat het metaal gladder wordt.", correct: false }
      ],
      explanationPlain: "Denk aan een kind op een schommel: als je elke keer op exact het juiste ritme (de **eigenfrequentie**) een klein duwtje geeft, gaat de schommel enorm hoog. Precies dat gebeurt als de tanden van een frees op het eigen trillingsritme van een slank werkstuk slaan. Alleen langzamer voeden lost het ritme niet op! Maak je de opspanning stijver (kortere frees, extra steunblok), dan verschuift het ritme omhoog en sterft de trilling direct uit.",
      explanationTable: {
        headers: ["Situatie", "Wat trilt er?", "Oplossing vanuit fysica (f₀)"],
        rows: [
          ["CNC-chatter", "Lange frees of dunne wand", "Kortere gereedschapshouder, werkstuk ondersteunen, toerental aanpassen"],
          ["Scheepsschroef / motor", "Aandrijfas of fundatie", "Rubberen trillingsdempers, toerental buiten resonantie"],
          ["Contactgeluid vloer", "Harde vloer + draagbalk", "Zwevende dekvloer (massa-veer-massa ontkoppeling)"]
        ]
      },
      mathTitle: "De simpele wiskunde (Engineer-pet)",
      mathBody: "De eigenfrequentie van elk trillend object:\n\n`f₀ = (1 / 2π) × √(stijfheid k / massa m)`\n\nHogere stijfheid (`k`) → hogere eigenfrequentie → veel minder last van trillingen! En waar blijft de motor-energie bij frezen? Ongeveer **75% wordt warmte** die met de hete spaan mee moet vliegen.",
      hats: [
        { hat: "Maker", action: "Span gereedschap altijd zo kort mogelijk in. Een 2× langere frees is maar liefst 8× slapper (wéér die derde macht van S2!)." },
        { hat: "Engineer", action: "Geluid en trillingen los je op door stijfheid te verhogen óf het pad fysiek te onderbreken met een veer/demper." },
        { hat: "Productieleider", action: "Chatter vreet dure hardmetalen frezen en veroorzaakt afkeur. Goede opspanmallen verdienen zichzelf in weken terug." }
      ]
    },
    {
      id: "L8",
      day: "Dag 8 · 10:00",
      phase: "Fase 3 & 5 — Scheepsbouw & Bouwfysica",
      role: "Engineer → Ondernemer",
      stam: ["S8"],
      image: "assets/pet5-ondernemer.jpg",
      imageCaption: "Dezelfde natuurwetten van vloeistoffen en gassen gelden op de scheepswerf én op de bouwplaats.",
      title: "Water, Schepen & Condens: Onzichtbare Krachten",
      subtitle: "Waarom een halfvolle tank een schip laat kapseizen — en één kiertje in een dak houtrot veroorzaakt.",
      story: "Je bedrijf groeit en krijgt twee nieuwe opdrachten: een stalen werkschip met een brede ballasttank én een geïsoleerde bedrijfshal. Op de werf wil men een brede tank half vullen met water om het schip iets dieper te leggen. In de bouw wil de aannemer de dampremmende folie voor het gemak aan de koude buitenkant van de isolatie plakken.",
      labId: "fluids",
      labTitle: "Interactieve Animatie — Halfvolle Scheepstank (Vrij Oppervlak)",
      labInstruction: "Kantel het schip met de schuif. Schakel daarna het middenschot in de tank AAN en zie hoe het kantelgevaar 8× kleiner wordt!",
      conjectureQuestion: "Waarom is een brede, HALFVOLLE watertank onderin een schip veel gevaarlijker voor de stabiliteit dan een volledig gevulde tank?",
      options: [
        { id: "a", text: "Omdat een halfvolle tank lichter is.", correct: false },
        { id: "b", text: "Omdat het losse water bij de kleinste golf direct naar de lage kant klotst en het schip verder omver duwt.", correct: true },
        { id: "c", text: "Omdat er lucht in de tank zit die het schip omhoog drukt.", correct: false }
      ],
      explanationPlain: "In een volle tank kan water niet bewegen: het gedraagt zich als een vast blok. In een halfvolle brede tank klotst het water zodra het schip iets scheef gaat razendsnel naar de lage zijde (**Free Surface Effect**). Daardoor verschuift het zwaartepunt naar de gevaarlijke kant en verliest het schip zijn oprichtend vermogen. Plaats je één simpel middenschot in de lengte van de tank? Dan halveert de breedte en wordt het slinger-effect maar liefst **8× kleiner**! En bij een geïsoleerde gevel: warme binnenlucht zit vol waterdamp. Zit de damprem aan de koude buitenkant, dan koelt de warme damp af tegen de koude folie en ontstaat er condens (water!) midden in je isolatie.",
      explanationTable: {
        headers: ["Domein", "Het gevaar", "De first-principles oplossing"],
        rows: [
          ["Scheepsbouw", "Vrij vloeistofoppervlak (halfvolle brede tank)", "Tank vol of leeg houden, óf langsschotten plaatsen (breedte³!)"],
          ["Bouwfysica", "Warme binnenlucht condenseert in koude schil", "Damprem altijd aan de WARME zijde + luchtdicht afplakken"]
        ]
      },
      mathTitle: "De simpele wiskunde (Engineer-pet)",
      mathBody: "• **Opwaartse kracht (Archimedes):** `F = ρ × g × Volume` (1 m³ verplaatst water tilt 1.000 kg)\n• **Vrij oppervlak effect:** schaalt met `breedte³`! Breedte halveren met 1 schot → `(1/2)³ = 1/8` (8× veiliger!).",
      hats: [
        { hat: "Engineer", action: "Check bij elk schip op vrije vloeistofoppervlakken en bij elk gebouw op damprem + luchtdichtheid aan de warme zijde." },
        { hat: "Ondernemer", action: "Kennis van S1–S8 maakt dat je moeiteloos schakelt tussen maakindustrie, scheepsbouw en bouw — daar zit unieke marge." }
      ]
    },
    {
      id: "L9",
      day: "Dag 9 · Eindexamen",
      phase: "Fase 4 & 5 — De Ondernemer",
      role: "Directeur → Ondernemer",
      stam: ["S1", "S2", "S3", "S4", "S6"],
      image: "assets/pet5-ondernemer.jpg",
      imageCaption: "Je staat op het bordes boven je eigen hal. Nu komen techniek, mensen en euro's samen in één beslissing.",
      title: "De Ondernemer: De Verleidelijke Lasrobot",
      subtitle: "Een verkoper belooft dat een robot van € 220.000 zichzelf in 14 maanden terugverdient. Trap je erin?",
      story: "Je bedrijf loopt goed. Een robotleverancier legt een glimmende berekening op tafel: een lasrobot van € 220.000 last 3× sneller dan een handlasser en verdient zich terug in 14 maanden. Maar jij kent je eigen hal: je maakt 40 verschillende frames in kleine series van 3 stuks, en het aangeleverde zetwerk wijkt ±2 mm af.",
      labId: "robot",
      labTitle: "Interactieve Simulator — De Echte Terugverdientijd (ROI)",
      labInstruction: "Zet de schuiven op jouw echte hal-situatie (kleine series, maatafwijking ±2 mm, dure mallen) en kijk wat er overblijft van die '14 maanden'.",
      conjectureQuestion: "Koop je deze lasrobot van € 220.000 nu direct voor jouw hal met 40 verschillende frames in series van 3 stuks en ±2 mm maatafwijking?",
      options: [
        { id: "a", text: "Ja! 3× sneller lassen betekent direct 3× meer capaciteit op mijn bottleneck.", correct: false },
        { id: "b", text: "Nee! Een blinde robot kan niet omgaan met ±2 mm afwijking en bij series van 3 stuks ben je langer bezig met programmeren en mallen dan met lassen.", correct: true },
        { id: "c", text: "Alleen als ik er direct twee koop voor extra korting.", correct: false }
      ],
      explanationPlain: "Een handlasser ziet direct dat een spleet 2 mm breder is en past zijn handbeweging aan. Een lasrobot last blind op coördinaten — bij ±2 mm afwijking (`S6`) last hij dwars naast de naad! Bovendien kosten 40 verschillende nauwkeurige opspanmallen al snel € 60.000+ en staat de robot bij series van 3 stuks 70% van de dag stil voor programmeren en omstellen (`S3`). Volg altijd **Musks 5-stappen algoritme**: (1) Maak eisen minder dom, (2) Schrap onderdelen/lassen, (3) Vereenvoudig en standaardiseer, (4) Versnel, (5) Automatiseer **pas als allerlaatste**!",
      explanationTable: {
        headers: ["Wat de verkoper rekent", "Wat er in jouw hal echt gebeurt", "Stam"],
        rows: [
          ["Robot last 8 uur/dag continu", "Bij series van 3 stuks staat hij 60% stil (omstellen/programmeren)", "S3"],
          ["Geen extra voorwerk nodig", "Zetwerk van ±2 mm moet eerst naar ±0,3 mm + dure mallen", "S6"],
          ["Terugverdientijd: 14 maanden", "Werkelijke terugverdientijd: 5 tot 9 jaar (cashflow-val!)", "S3"]
        ]
      },
      mathTitle: "De Ondernemers-regel (S1–S8 samen)",
      mathBody: "Echte automatisering werkt pas wanneer:\n`Stabiele toleranties (S6)` + `Standaardisatie / grotere series (S3)` + `Laskrimp onder controle (S4)`.\nAutomatiseren van een rommelig proces maakt alleen maar sneller afkeur!",
      hats: [
        { hat: "Maker", action: "Verbeter eerst de pasvorm (snijden/zetten) en bouw slimme hand-opspanmallen die elke lasser 40% sneller maken." },
        { hat: "Productieleider", action: "Standaardiseer onderdelen over meerdere producten heen zodat seriegroottes stijgen." },
        { hat: "Directeur & Ondernemer", action: "Houd je € 220.000 op zak, verhoog eerst de marge zonder schulden, en automatiseer pas het stabiele, repeterende werk." }
      ]
    }
  ],

  stam: [
    { id: "S1", title: "Evenwicht & Krachtenleer", plain: "Waarom dingen blijven staan of omvallen, en hoe krachten zich splitsen (hefboom, hijsen).", chapterId: "L1" },
    { id: "S2", title: "Spanning, Stijfheid & Stabiliteit", plain: "Het verschil tussen doorbuigen (stijfheid) en breken/blijvend vervormen (sterkte).", chapterId: "L2" },
    { id: "S3", title: "Geld, Schaarste & Systemen", plain: "Cashflow op je bank vs. winst op papier, bottlenecks in de hal en slim investeren.", chapterId: "L3" },
    { id: "S4", title: "Warmte, Uitzetting & Krimp", plain: "Waarom staal uitzet, plastisch stuikt en na het lassen of stoken hol kromtrekt.", chapterId: "L4" },
    { id: "S5", title: "Materiaalgedrag & Degradatie", plain: "Wat er in staal gebeurt bij snel afkoelen (scheuren) en waarom twee metalen in water roesten.", chapterId: "L5" },
    { id: "S6", title: "Variatie, Geometrie & Meten", plain: "Waarom kleine meetfouten en temperatuurverschillen samen ervoor zorgen dat werk niet past.", chapterId: "L6" },
    { id: "S7", title: "Energie, Beweging & Trillingen", plain: "Waar motor-energie blijft (warmte) en hoe eigenfrequenties machines laten gillen.", chapterId: "L7" },
    { id: "S8", title: "Vloeistoffen, Gassen & Transport", plain: "Drijven, kapseizen door klotsend water (scheepsbouw) en condensatie in gebouwen.", chapterId: "L8" }
  ],

  glossary: [
    { term: "Kracht (Newton, N)", stam: "S1", plain: "Een duw of een trek. 1 kg op aarde trekt met ongeveer 10 Newton naar beneden. Houd een pak melk vast: dat is 10 N." },
    { term: "Moment / Hefboom (Nm)", stam: "S1", plain: "Draaikracht = Kracht × Arm. Een lange koevoet geeft veel draaikracht met weinig spierkracht." },
    { term: "Zwaartepunt (G)", stam: "S1", plain: "Het balanspunt van een object. Als je iets hijst, draait het altijd tot dit punt recht onder de kraanhaak hangt." },
    { term: "Stijfheid (E · I)", stam: "S2", plain: "Hoeveel weerstand iets biedt tegen doorbuigen. Hangt bij staal bijna helemaal af van de VORM (hoogte³), niet van duurdere staalsoorten." },
    { term: "Sterkte / Vloeigrens (Re)", stam: "S2", plain: "De grens waarna staal niet meer terugveert maar blijvend krom blijft staan. S355 is sterker dan S235, maar niet stijver." },
    { term: "Knik (Euler-knik)", stam: "S2", plain: "Een lange dunne paal waarop je duwt klapt plotseling zijwaarts dubbel (zoals een plastic liniaal), lang voordat het staal zelf bezwijkt." },
    { term: "Bottleneck (Flessenhals)", stam: "S3", plain: "De traagste schakel in je fabriek. Alleen die plek bepaalt hoeveel geld er per maand binnenkomt." },
    { term: "Cashflow vs. Winst", stam: "S3", plain: "Winst is een optelsom van facturen op papier. Cashflow is echt geld op je bankrekening vandaag." },
    { term: "Idiot Index", stam: "S3", plain: "Verkoopprijs gedeeld door ruwe grondstofprijs. Een zoeklamp om verspilling in ontwerp of productie op te sporen." },
    { term: "Stuiken (Upsetting)", stam: "S4", plain: "Als roodheet staal wil uitzetten maar koud staal het blokkeert, wordt het hete deel in elkaar gedrukt. Bij afkoelen wordt het korter." },
    { term: "Martensiet", stam: "S5", plain: "Keiharde maar glasbrosse staalstructuur die ontstaat als sterk staal na het lassen te snel afkoelt." },
    { term: "Tolerantie-stack-up", stam: "S6", plain: "Het optellen van kleine afwijkingen van losse onderdelen, waardoor het eindproduct toch niet past." },
    { term: "Eigenfrequentie & Resonantie", stam: "S7", plain: "Het natuurlijke trillingsritme van een object. Duw je in dat ritme mee, dan explodeert de trilling (chatter)." },
    { term: "Vrij Vloeistofoppervlak", stam: "S8", plain: "Water in een halfvolle scheepstank dat vrij kan klotsen en zo de stabiliteit van een schip onderuit haalt." },
    { term: "Conjecture & Criticism", stam: "S1", plain: "De methode van Karl Popper & David Deutsch: eerst zelf een gok wagen, dan genadeloos testen tegen de werkelijkheid." }
  ],

  seedErrors: [
    {
      id: "err-m0-1",
      date: "2026-12-29",
      source: "Dag 1 / S1",
      stam: "S1",
      assumption: "Geen model voor waarom kettingkracht stijgt bij een vlakkere hijshoek.",
      reality: "Verticale kracht blijft 500 kg per ketting, maar een vlakke ketting trekt enorm zijwaarts mee → totale trekkracht explodeert.",
      model: "Vlakkere hijshoek = enorme schuine trek- en knijpkracht, terwijl de balk geen gram zwaarder is."
    },
    {
      id: "err-m0-2",
      date: "2026-12-29",
      source: "Dag 2 / S2",
      stam: "S2",
      assumption: "S355 is sterker staal, dus lost mogelijk doorbuiging op.",
      reality: "S235 en S355 hebben dezelfde stijfheid (E ≈ 210 GPa); alleen de vloeigrens verschilt.",
      model: "Sterkte ≠ stijfheid. Doorbuiging los je op met profielhoogte (h³) of kortere overspanning (L³)."
    },
    {
      id: "err-m0-3",
      date: "2026-12-29",
      source: "Dag 3 / S3",
      stam: "S3",
      assumption: "Failliet met winst komt door te veel uitgaven.",
      reality: "Bij winst zijn kosten lager dan omzet; het probleem is timing van geldstromen (werkkapitaal).",
      model: "Winst is papier; faillissement gaat over cash-timing (eerder betalen dan je betaald krijgt)."
    },
    {
      id: "err-m0-4",
      date: "2026-12-29",
      source: "Dag 4 / S4",
      stam: "S4",
      assumption: "Eenzijdig warmstoken trekt een balk bol.",
      reality: "Koud staal blokkeert uitzetting → hete zone stuikt → bij afkoelen krimpt die zijde korter.",
      model: "Lokaal verhitten en afkoelen maakt die zijde korter (HOL)."
    }
  ]
};
