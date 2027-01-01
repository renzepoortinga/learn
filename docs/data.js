/* ==========================================================================
   DE PRODUCTIEHAL — 12-Niveaus Opleiding vanaf 0 (N0 t/m N11)
   Popper & Deutsch · First Principles · Semantic Tree (S1–S8) · 5 Rollen
   ========================================================================== */

window.HAL_DATA = {
  roles: [
    { id: "vakman", num: "1", title: "Vakman", sub: "Meten, zagen, boren, lassen, richten, hijsen" },
    { id: "engineer", num: "2", title: "Engineer", sub: "Krachten, sterkte, materiaal, tekeningen" },
    { id: "leider", num: "3", title: "Productieleider", sub: "Planning, doorstroming, kwaliteit, veiligheid" },
    { id: "ondernemer", num: "4", title: "Ondernemer", sub: "Klanten, kostprijs, offertes, cash, contracten" },
    { id: "directeur", num: "5", title: "Directeur", sub: "Strategie, investeren, risico, automatisering" }
  ],

  chapters: [
    {
      id: "N0",
      level: "Niveau 0",
      phase: "Basis — De Hal",
      role: "Vakman → Directeur",
      stam: ["S1", "S3"],
      dependsOn: "Geen voorkennis (Startpunt van de boom)",
      image: "assets/dag1-hal.jpg",
      imageCaption: "Niveau 0: Je loopt voor het eerst de hal binnen. Wat komt binnen, waar ontstaat waarde en wat kan je doden?",
      title: "De Hal: Waarde, Geldstroom & Wat Je Kan Doden",
      subtitle: "Voordat je één gereedschap aanraakt: hoe werkt een staalbedrijf eigenlijk van vrachtwagen tot factuur?",
      story: "Maandag 08:00 uur. Je stapt een grote staalhal binnen. Links ligt een vrachtwagen vol ruwe grijze stalen balken en platen. Middenin knetteren lasapparaten en glijdt een gele kraan met 2 ton staal over je hoofd. Rechts staat een vrachtwagen klaar met gespoten frames voor een klant. Jij bent 30, weet nog niets van staal, maar moet dit bedrijf ooit tot een succes maken.",
      conjectureQuestion: "Je hebt één grote hal met 10 man personeel. Welke activiteit in deze hal levert uiteindelijk de EURO'S op waar iedereen van betaald wordt?",
      options: [
        { id: "a", text: "Zoveel mogelijk ruw staal op voorraad kopen en de machines 100% van de dag laten draaien.", correct: false },
        { id: "b", text: "Ruw staal omvormen (snijden, lassen, nabewerken) tot een veilig, passend product dat op tijd bij de klant staat en betaald wordt.", correct: true },
        { id: "c", text: "Zorgen dat alle vloeren schoon zijn en elke medewerker continu druk bezig lijkt.", correct: false }
      ],
      labId: "hallMap",
      labTitle: "Interactieve Hal-Plattegrond — Klik op elke zone",
      labInstruction: "Klik op de 5 zones in de hal om te zien wat er binnenkomt, waar waarde ontstaat, waar geld lekt en wat dodelijk gevaarlijk is.",
      assumptions: "Vereenvoudigde hal met 5 hoofd-stappen. Echte bedrijven hebben ook inkoop, werkvoorbereiding, keuring en conservering.",
      handCalc: "Voorbeeld hal-stroom: 1.000 kg ruw staal (€ 1.200) → 12 uur bewerking → € 3.600 verkoopwaarde. Toegevoegde waarde = € 2.400 (daarvan betaal je lonen, huur, machines en winst).",
      explanationPlain: "Een productiehal is een waardemachine: ruw staal komt links binnen (€ 1,20/kg) en verlaat rechts de hal als bruikbaar product (€ 4–€ 12/kg). Alles wat de vorm niet verbetert (zoeken, wachten, krom werk herstellen, voorraad stapelen) kost alleen geld. En de 3 dingen die je op dag 1 kunnen doden: (1) hangende lasten onder de kraan, (2) vallende/omvallende staalpakketten en (3) draaiende machines of gas/brand.",
      explanationTable: {
        headers: ["Hal-zone", "Wat gebeurt hier?", "Grootste gevaar (Veiligheid)"],
        rows: [
          ["1. Staalopslag", "Ruw materiaal komt binnen op vrachtwagen", "Omvallende platen/balken (pletgevaar)"],
          ["2. Zagen / Snijden", "Staal op maat maken", "Scherpe bramen, rondvliegende vonken, klemming"],
          ["3. Lassen / Samenstellen", "Delen aan elkaar smelten", "Lasogen (UV), giftige lasrook, brand, heet staal"],
          ["4. Bovenloopkraan", "Zware delen verplaatsen", "NOOIT onder een hangende last lopen!"]
        ]
      },
      mathTitle: "Basisregel van een maakbedrijf",
      mathBody: "`Toegevoegde waarde = Verkoopprijs − Inkoop grondstof`\n\nAlleen als je sneller en foutlozer waarde toevoegt dan je vaste kosten (lonen, pand, machines) oplopen, blijft er winst én cash over.",
      selfDo: {
        question: "Je ziet een collega onder een stalen balk van 1.500 kg doorlopen die aan de kraan hangt om 'even snel' een rolmaat te pakken. Wat doe je als toekomstig leider?",
        options: [
          { id: "a", text: "Niets zeggen, hij werkt hier al 15 jaar en weet wat hij doet.", correct: false },
          { id: "b", text: "Direct stoppen en aanspreken: onder een hangende last lopen is een absolute rode lijn, zonder uitzondering.", correct: true },
          { id: "c", text: "Alleen iets zeggen als de balk zwaarder is dan 5.000 kg.", correct: false }
        ],
        hint: "Denk aan wat er gebeurt als een kettingschakel of hijsband onzichtbaar beschadigd is — zelfs 200 kg op je hoofd is dodelijk.",
        answer: "Direct stoppen en aanspreken. Veiligheid is geen mening: als jij als leider één keer wegkijkt, maak je onveilig werken de nieuwe norm in de hele hal."
      },
      moneyQuestion: "Waarom is een berg onverkocht ruw staal in je hal geen 'rijkdom', maar een risico voor je bedrijf?",
      moneyAnswer: "Dat staal heb je al betaald (cash is weg van je bankrekening), het neemt vloerruimte in en levert € 0 op totdat een klant het eindproduct betaalt.",
      notValidWhen: "Deze simpele 5-stappen lijn geldt NIET voor zuivere handelsbedrijven (die bewerken niets) of softwarebedrijven (geen fysieke voorraad/gevaar).",
      safetyNote: "Ga in een echte productiehal nooit zonder veiligheidsschoenen (S3), veiligheidsbril en gehoorbescherming de vloer op. Bedien nooit een kraan of machine zonder instructie/certificaat.",
      realWorldTest: "Loop deze week (of kijk op een bouwplaats/werkplaats) 2 minuten rond en wijs 3 plekken aan waar zwaartekracht iets kan laten vallen.",
      companyImpact: { cash: 0, reputation: 5 },
      hats: [
        { hat: "Vakman", action: "Ken altijd je vluchtweg, blijf uit de valzone van lasten en houd je werkplek vrij van struikelgevaar." },
        { hat: "Directeur", action: "Loop elke ochtend één rondje door de hal: waar stapelt werk zich op en waar wachten mensen?" }
      ]
    },
    {
      id: "N1",
      level: "Niveau 1",
      phase: "Basis — Meten & Gewicht van Staal",
      role: "Vakman → Ondernemer",
      stam: ["S1", "S3", "S6"],
      dependsOn: "Niveau 0 (De Hal)",
      image: "assets/pet3-engineer.jpg",
      imageCaption: "Alles in de staalbouw begint met millimeters, volume en gewicht. Wie het gewicht niet weet, kan niet hijsen én geen prijs berekenen.",
      title: "Meten, Eenheden & Gewicht van Staal (7.850 kg/m³)",
      subtitle: "Hoe zwaar is een stalen plaat van 2 meter × 1 meter × 10 mm dik — en wat kost hij aan ruw staal?",
      story: "Een klant stuurt een schets van een stalen voetplaat: 2.000 mm lang, 1.000 mm breed en 10 mm dik. De heftruckchauffeur vraagt: 'Kan ik die met de hand tillen of heb ik de kraan nodig?' En de klant vraagt: 'Wat kost het ruwe staal ongeveer?'",
      conjectureQuestion: "Schat op gevoel (zonder rekenmachine): hoeveel weegt een stalen plaat van 2 meter lang, 1 meter breed en 1 centimeter (10 mm) dik?",
      options: [
        { id: "a", text: "Ongeveer 25 kg — til je makkelijk in je eentje op.", correct: false },
        { id: "b", text: "Ongeveer 157 kg — absoluut NIET met de hand tillen, kraan nodig!", correct: true },
        { id: "c", text: "Ongeveer 1.500 kg — zo zwaar als een personenauto.", correct: false }
      ],
      labId: "steelWeight",
      labTitle: "Interactieve Staalplaat — Afmetingen, Gewicht & Kostprijs",
      labInstruction: "Schuif lengte, breedte en dikte (mm). Zie direct het gewicht in kg, of je het met de hand mag tillen (>23 kg = hulpmiddel!) en de ruwe staalprijs.",
      assumptions: "Standaard constructiestaal heeft een dichtheid van 7.850 kg/m³ (≈ 7,85 kg per liter staal). Ruwe staalprijs indicatief € 1,20/kg (schatting).",
      handCalc: "Handberekening: 2,0 m × 1,0 m × 0,010 m = 0,020 m³. Gewicht = 0,020 × 7.850 = 157 kg. Staalkosten ≈ 157 kg × € 1,20 = € 188,40.",
      explanationPlain: "In de techniek meten we altijd in **millimeters (mm)** (1 meter = 1.000 mm), zodat we geen komma's hoeven te gebruiken op tekeningen. Eén kubieke meter massief staal weegt **7.850 kg** (bijna 8 keer zo zwaar als water!). Handig ezelsbruggetje voor op de werkvloer: **1 vierkante meter staalplaat van 1 mm dik weegt ongeveer 8 kg** (precies 7,85 kg). Dus 2 m² × 10 mm dik ≈ 2 × 10 × 7,85 = **157 kg**!",
      explanationTable: {
        headers: ["Plaat-afmeting", "Oppervlakte", "Gewicht (× 7,85 kg/m²/mm)", "Tillen?"],
        rows: [
          ["1 m × 1 m × 1 mm", "1 m²", "7,85 kg", "Met de hand (handschoenen!)"],
          ["1 m × 1 m × 10 mm", "1 m²", "78,5 kg", "Kraan / magneet / heftruck"],
          ["2 m × 1 m × 10 mm", "2 m²", "157 kg", "Kraan verplicht"],
          ["2 m × 1 m × 20 mm", "2 m²", "314 kg", "Kraan verplicht"]
        ]
      },
      mathTitle: "De 2 formules die je elke dag gebruikt",
      mathBody: "1. **Volume** = `Lengte (m) × Breedte (m) × Dikte (m)`\n2. **Gewicht** = `Volume (m³) × 7.850 kg/m³`\n\n**Snelle hal-truc:** `m² × dikte in mm × 8` geeft je binnen 3 seconden uit je hoofd het gewicht in kilo's!",
      selfDo: {
        question: "Zelf doen (gebruik de hal-truc: m² × mm × 7,85): hoeveel weegt een stalen plaat van 1 meter × 1 meter en 5 mm dik?",
        options: [
          { id: "a", text: "Ongeveer 15 kg", correct: false },
          { id: "b", text: "Ongeveer 39 kg (1 × 5 × 7,85)", correct: true },
          { id: "c", text: "Ongeveer 390 kg", correct: false }
        ],
        hint: "1 m² van 1 mm dik weegt 7,85 kg. Deze plaat is 5 keer zo dik (5 mm). Hoeveel is 5 × 7,85?",
        answer: "1 m² × 5 mm × 7,85 = 39,25 kg (≈ 39 kg). Te zwaar om alleen op te tillen (Arbo-richtlijn handmatig tillen is max ~23 kg)!"
      },
      moneyQuestion: "Geldvraag (S3): Je offreert 20 van deze platen (157 kg/stuk) maar vergist je één nulletje en rekent met 15,7 kg per stuk. Hoeveel euro verlies je alleen al op de staalinkoop (bij € 1,20/kg)?",
      moneyAnswer: "Je koopt 20 × 157 = 3.140 kg (€ 3.768) in plaats van 314 kg (€ 377). Eén komma-fout kost je direct **€ 3.391 verlies** vóórdat er één minuut gewerkt is!",
      notValidWhen: "De factor 7,85 geldt NIET voor aluminium (~2,70 kg/dm³, bijna 3× lichter!), RVS (~8,0) of hout (~0,5–0,8). Altijd materiaal checken!",
      safetyNote: "Scherpe gesneden staalplaten snijden door huid heen. Draag snijbestendige handschoenen en til boven ~23 kg niet alleen met de hand.",
      realWorldTest: "Pak thuis een rolmaat, meet de lengte en breedte van je keukentafel in millimeters en reken uit wat hij zou wegen als het blad van 10 mm staal was.",
      companyImpact: { cash: 1500, reputation: 5 },
      hats: [
        { hat: "Vakman", action: "Schat altijd in 3 seconden het gewicht (m² × mm × 8) voordat je iets optilt of aan een hijsmagneet hangt." },
        { hat: "Ondernemer", action: "Een komma-fout in millimeters vs. meters is de snelste manier om op één offerte duizenden euro's te verliezen." }
      ]
    },
    {
      id: "N2",
      level: "Niveau 2",
      phase: "Krachten, Hefboom & Veilig Hijsen",
      role: "Vakman → Engineer",
      stam: ["S1"],
      dependsOn: "Niveau 1 (Gewicht & Eenheden)",
      image: "assets/dag1-hal.jpg",
      imageCaption: "Krachten hebben een grootte én een richting. Een vlakke ketting knapt niet door het gewicht, maar door geometrie.",
      title: "Krachten, Hefboom & De 1.000 kg Balk aan de Kraan",
      subtitle: "Waarom een ketting van 1.000 kg toch knapt onder een balk van 1.000 kg zodra je hem vlak hijst.",
      story: "Je moet een stalen balk van 1.000 kg op de vrachtwagen hijsen met een tweesprong (twee kettingen). Elke ketting mag maximaal 1.000 kg hebben. Omdat het dak laag is, haakt een collega korte kettingen vast zodat ze erg vlak (schuin) staan. 'Twee kettingen van 1.000 kg kunnen samen 2.000 kg hebben, dus dit zit wel goed,' zegt hij.",
      conjectureQuestion: "De balk blijft precies 1.000 kg. Elke ketting tilt nog steeds 500 kg omhoog. Wat gebeurt er met de totale trekkracht in elke ketting als de hoek vlakker wordt (onder de 30°)?",
      options: [
        { id: "a", text: "Die blijft 500 kg per ketting, want het gewicht van de balk verandert niet.", correct: false },
        { id: "b", text: "Die schiet omhoog tot boven de 1.000 kg — de ketting knapt omdat hij keihard zijwaarts trekt tegen de andere ketting in.", correct: true },
        { id: "c", text: "Die wordt kleiner omdat de last over een breder stuk verdeeld wordt.", correct: false }
      ],
      labId: "crane",
      labTitle: "Interactieve Bovenloopkraan — Krachtenpijlen op Schaal",
      labInstruction: "Sleep de hoek vlakker (< 30°). Kijk naar de groene pijl (omhoog = altijd 500 kg), de oranje pijl (zijwaarts knijpen!) en de totale trekkracht.",
      assumptions: "Statisch hijsen (geen schokken), symmetrisch zwaartepunt in het midden, gewicht kettingen verwaarloosd. Breeklimiet in model = 1.000 kg.",
      handCalc: "Handberekening bij 30°: F_ketting = 500 kg / sin(30°) = 500 / 0,5 = 1.000 kg (exact op de limiet!). Zijwaartse knijpkracht = 500 / tan(30°) = 866 kg.",
      explanationPlain: "Een ketting kan alleen trekken in de lijn waarin hij hangt. Om de balk niet te laten vallen, MOET elke ketting 500 kg recht omhoog leveren (groene pijl). Hoe vlakker de ketting ligt, hoe meer trekkracht er 'verloren' gaat aan zijwaarts touwtrekken tegen de andere ketting in (oranje pijl). Die twee krachten samen maken de schuine kettingkracht enorm — én knijpen de balk zelf naar binnen!",
      explanationTable: {
        headers: ["Hoek t.o.v. balk", "Omhoog (groen)", "Zijwaarts knijpen (oranje)", "Totale kettingkracht"],
        rows: [
          ["90° (recht omhoog)", "500 kg", "0 kg", "500 kg (veilig)"],
          ["60° (normaal)", "500 kg", "289 kg", "577 kg (veilig)"],
          ["30° (kritisch)", "500 kg", "866 kg", "1.000 kg (LIMIET!)"],
          ["15° (extreem vlak)", "500 kg", "1.866 kg", "1.932 kg (GEKNAPT!)"]
        ]
      },
      mathTitle: "De echte formule (Engineer-pet)",
      mathBody: "`F_ketting = (F_last / 2) / sin(hoek t.o.v. balk)`\n\nEenheden: 1 kg ≈ 9,81 Newton (N), dus 1.000 kg ≈ 9.810 N (≈ 9,8 kN).",
      selfDo: {
        question: "Zelf doen: Je hijst een balk van 2.000 kg met twee kettingen onder een hoek van 30° (sin 30° = 0,5). Hoeveel kilo trekkracht staat er op ÉÉN ketting?",
        options: [
          { id: "a", text: "1.000 kg per ketting", correct: false },
          { id: "b", text: "2.000 kg per ketting (1.000 / 0,5)", correct: true },
          { id: "c", text: "4.000 kg per ketting", correct: false }
        ],
        hint: "Elke ketting moet eerst de helft van 2.000 kg (= 1.000 kg) omhoog tillen. Bij 30° verdubbelt de kracht (delen door 0,5).",
        answer: "2.000 kg per ketting! Bij 30° draagt elke afzonderlijke ketting het volledige gewicht van de balk."
      },
      moneyQuestion: "Geldvraag (S3): De hal is te laag voor lange kettingen. Koop je liever een stalen evenaar (hijsbalk) van € 1.200 zodat kettingen recht omlaag hangen, of neem je 'gewoon zwaardere kettingen'?",
      moneyAnswer: "Een evenaar! Zwaardere kettingen onder een vlakke hoek voorkomen kettingbreuk, maar knijpen je product nog steeds met tonnen zijwaartse kracht in elkaar (schade/knik!).",
      notValidWhen: "De formule geldt NIET als het zwaartepunt niet in het midden ligt (scheve last → één ketting krijgt veel meer dan de helft!) of bij schokkend optillen (dynamische stootfactor).",
      safetyNote: "Hijsen boven personen is verboden. Raadpleeg in de praktijk altijd de officiële WLL-hijslabels en EN 818 / NEN-normen; een simulatie maakt je niet hijsbevoegd.",
      realWorldTest: "Houd thuis een zware boodschappentas aan een touw tussen twee handen. Trek je handen steeds verder uit elkaar (vlakker) en voel hoe hard je ineens moet trekken!",
      companyImpact: { cash: 2000, reputation: 10 },
      hats: [
        { hat: "Vakman", action: "Hijs nooit vlakker dan 45°–60° (tophoek max 90°–120°). Gebruik een evenaar bij lage hallen." },
        { hat: "Engineer", action: "Elke schuine kracht splitst zich in een verticale (tillen) en horizontale (knijpen) component." }
      ]
    },
    {
      id: "N3",
      level: "Niveau 3",
      phase: "Spanning, Stijfheid & Buiging",
      role: "Vakman → Engineer",
      stam: ["S2"],
      dependsOn: "Niveau 2 (Krachten & Moment)",
      image: "assets/pet3-engineer.jpg",
      imageCaption: "Sterkte (wanneer breekt het?) en Stijfheid (hoe ver buigt het?) zijn twee totaal verschillende natuurwetten.",
      title: "Doorbuigen vs. Breken: Waarom Duurder Staal Niet Helpt",
      subtitle: "Je balk zakt 28 mm door (max 12 mm toegestaan). Helpt duurder S355-staal — of moet hij hoger worden?",
      story: "Een stalen ligger van 6 meter (IPE 200, S235) draagt een machine en zakt 28 mm door; max 12 mm is toegestaan. De inkoper roept: 'Bestel gewoon S355-staal! Dat is 50% sterker, dan buigt hij minder door.'",
      conjectureQuestion: "Helpt het om precies hetzelfde profiel in 50% sterker (en duurder) S355-staal te bestellen tegen deze doorbuiging?",
      options: [
        { id: "a", text: "Ja, 50% sterker staal geeft flink minder doorbuiging.", correct: false },
        { id: "b", text: "Nee, S355 buigt op de millimeter exact even ver door als S235.", correct: true },
        { id: "c", text: "Ja, maar alleen bij korte balken.", correct: false }
      ],
      labId: "beam",
      labTitle: "Interactieve Balk-Buigtest (S235 vs. S355 vs. Hoogte³)",
      labInstruction: "Wissel tussen S235 en S355 (kijk naar de rode balk: 0,0 mm verschil!). Verhoog daarna de profielhoogte (h) of verkort de lengte (L).",
      assumptions: "Vrij opgelegde elastische ligger met puntlast in het midden. E-modulus voor zowel S235 als S355 = 210 GPa.",
      handCalc: "Handberekening: h gaat van 200 mm naar 280 mm (1,4× hoger). Omdat I met h³ groeit: 1,4³ = 2,74× stijver → doorbuiging zakt van 28 mm naar 28 / 2,74 = 10,2 mm (≤ 12 mm, goedgekeurd!).",
      explanationPlain: "**Stijfheid** (hoeveel staal meeveert) komt uit de atoombinding van ijzer — die is voor S235, S355 en zelfs pantserstaal praktisch gelijk (E ≈ 210 GPa). **Sterkte** bepaalt alleen wanneer het *blijvend* krom blijft staan. Wil je minder doorbuiging? Verander de **vorm**: maak de balk hoger (telt tot de 3e macht!) of korter (telt óók tot de 3e macht!).",
      explanationTable: {
        headers: ["Ingreep", "Effect op doorbuiging", "Mechanisme"],
        rows: [
          ["S235 → S355 (duurder staal)", "0% minder (exact gelijk!)", "E-modulus blijft ~210 GPa"],
          ["Profiel 2× zo HOOG", "8× minder doorbuiging", "Vormstijfheid I groeit met h³"],
          ["Steunpoot in het midden (L / 2)", "8× tot 16× minder!", "Overspanning telt met L³"]
        ]
      },
      mathTitle: "De echte formule (Engineer-pet)",
      mathBody: "`δ = (F · L³) / (48 · E · I)`\n\nLet op: vloeigrens `Re` (235 vs. 355 MPa) komt helemaal NIET voor in deze formule!",
      selfDo: {
        question: "Zelf doen: Je hebt een stalen balk die 32 mm doorbuigt. Je zet precies in het midden een extra steunpoot zodat de overspanning L halveert (L/2). Hoeveel keer kleiner wordt de doorbuiging door dat L³-effect?",
        options: [
          { id: "a", text: "2× kleiner (16 mm)", correct: false },
          { id: "b", text: "Minimaal 8× kleiner (≤ 4 mm), want (1/2)³ = 1/8!", correct: true },
          { id: "c", text: "Blijft gelijk want de last verandert niet.", correct: false }
        ],
        hint: "Lengte L staat tot de DERDE macht (L × L × L). Wat is 0,5 × 0,5 × 0,5?",
        answer: "Minimaal 8× kleiner (zelfs nog gunstiger bij doorgaande ligger). Een simpele steunpoot verslaat elke dure staalsoort!"
      },
      moneyQuestion: "Geldvraag (S3): S355 kost ~10% meer dan S235. Wanneer IS duurder S355 wél slim voor je portemonnee?",
      moneyAnswer: "Wanneer doorbuiging al ruim goed is (korte, hoge ligger of trekstang), en je gewicht wilt besparen op de sterktegrens (bijv. bij een kraanarm of vrachtwagenchassis).",
      notValidWhen: "Geldt NIET meer zodra de spanning boven de vloeigrens (Re) komt — dan veert S235 niet meer terug (blijvend krom), terwijl S355 nog heel blijft. En bij slanke kolommen onder druk domineert Euler-knik!",
      safetyNote: "Dragende bouw- en machineconstructies moeten altijd berekend en getoetst worden door een bevoegd constructeur volgens Eurocode 3 (EN 1993).",
      realWorldTest: "Pak een plastic liniaal: buig hem plat (makkelijk!) en probeer hem daarna op zijn smalle kant te buigen (onmogelijk!). Dat is h³ in je eigen handen.",
      companyImpact: { cash: 2500, reputation: 10 },
      hats: [
        { hat: "Vakman", action: "Plaats kokers en strippen altijd op hun hoge kant als ze moeten dragen." },
        { hat: "Directeur", action: "Voorkom dure foutbestellingen: vraag bij elke staal-upgrade of het probleem sterkte of stijfheid is." }
      ]
    },
    {
      id: "N4",
      level: "Niveau 4",
      phase: "Staal als Materiaal",
      role: "Engineer",
      stam: ["S5"],
      dependsOn: "Niveau 3 (Spanning & Sterkte)",
      image: "assets/pet3-engineer.jpg",
      imageCaption: "Staal is geen dood grijs blok — van binnen verandert de kristalstructuur door hoe snel je afkoelt.",
      title: "Staal van Binnen: Hardheid, Taaiheid & Waterstofscheuren",
      subtitle: "Waarom een dikke las in duur, sterk staal vandaag perfect lijkt — en morgenochtend spontaan knapt.",
      story: "In een koude winterhal (5 °C) last een collega een dikke plaat hogesterktestaal (S460) zonder voor te verwarmen. Om 17:00 uur ziet de las er spiegelglad uit. De volgende ochtend om 08:00 uur zit er een scheur van 15 cm strak naast de las.",
      conjectureQuestion: "Waarom kan duurder, sterker staal (zoals S460) in een gelaste constructie juist GEVAARLIJKER zijn dan gewoon S235-staal?",
      options: [
        { id: "a", text: "Omdat S460 sneller wegsmelt tijdens het lassen.", correct: false },
        { id: "b", text: "Omdat het bij snelle afkoeling keihard en glasbros wordt (martensiet) en door vocht/waterstof uren later spontaan kan scheuren.", correct: true },
        { id: "c", text: "Omdat S460 niet magnetisch is.", correct: false }
      ],
      labId: "steel",
      labTitle: "Interactieve Microstructuur — Afkoelsnelheid na Lassen",
      labInstruction: "Sleep de afkoelsnelheid omhoog (dik koud staal, niet voorverwarmd) en zie hoe taaie korrels veranderen in brosse martensiet-naalden + scheur.",
      assumptions: "Schematisch metallurgisch model voor constructiestaal met hoger koolstofequivalent (Ceq > 0,42).",
      handCalc: "Voorbeeld Ceq = C(0,20) + Mn(1,50)/6 = 0,20 + 0,25 = 0,45 (> 0,40 → voorverwarmen vereist volgens lasprocedure!).",
      explanationPlain: "Sterker staal heeft meer koolstof/legeringselementen. Koelt het na het lassen razendsnel af (omdat de koude dikke plaat alle warmte wegzuigt), dan bevriezen de atomen in keihard, glasbros **martensiet**. Zit er ook een beetje waterstof bij (uit vocht, roest of olie), dan perst dat urenlang tegen de brosse structuur tot hij met een knal scheurt.",
      explanationTable: {
        headers: ["Afkoeling", "Kristalstructuur", "Gedrag in de hal"],
        rows: [
          ["Langzaam (voorverwarmd)", "Ferriet + Perliet", "Taai — buigt eerst voordat het breekt"],
          ["Snel (koud dik staal)", "Martensiet", "Keihard maar glasbros → risico op koude scheuren na 24–48 uur"]
        ]
      },
      mathTitle: "Koolstofequivalent (Engineer-pet)",
      mathBody: "`Ceq = C + Mn/6 + (Cr+Mo+V)/5 + (Ni+Cu)/15`\n\nHoe hoger `Ceq`, hoe sneller martensiet ontstaat bij afkoelen.",
      selfDo: {
        question: "Zelf doen: Je moet dik S460-staal lassen op een koude maandagochtend. Welke 2 dingen doe je VOORAF om scheuren te voorkomen?",
        options: [
          { id: "a", text: "Extra snel afkoelen met water na het lassen.", correct: false },
          { id: "b", text: "Lasnaad kurkdroog/roestvrij maken én het staal voorverwarmen volgens lasprocedure (WPS).", correct: true },
          { id: "c", text: "Gewoon dikker lassen zodat het sterker wordt.", correct: false }
        ],
        hint: "Waterstofscheuren hebben 3 ingrediënten nodig: bros staal (snel afkoelen), waterstof (vocht/roest) en spanning. Neem de eerste twee weg!",
        answer: "Schoon/droog maken (geen waterstof) + voorverwarmen (langzame afkoeling → geen martensiet)."
      },
      moneyQuestion: "Geldvraag (S3): Waarom kost voorverwarmen en droog lassen van € 150 aan gas/tijd je minder dan 'het maar gokken'?",
      moneyAnswer: "Een uitgestelde scheur die pas na levering op de bouwplaats of op een schip wordt ontdekt kost € 15.000+ aan herstel op locatie, kraanhuur en reputatieschade.",
      notValidWhen: "Geldt NIET voor dun zacht S235-plaatwerk (< 15 mm, lage Ceq) waar bijna geen martensiet ontstaat — voorverwarmen zou daar pure tijdverspilling zijn.",
      safetyNote: "Werk bij kritische lassen altijd volgens een gekwalificeerde lasprocedure (WPS / EN ISO 15614) en laat lassen keuren (NDO) na 24–48 uur wachttijd.",
      realWorldTest: "Buig thuis een gewone paperclip (taai staal: buigt ver door) en vergelijk het gevoel met een hard stalen mesje of naald (hard maar knapt ineens).",
      companyImpact: { cash: 2000, reputation: 10 },
      hats: [
        { hat: "Vakman", action: "Slijp roest en vocht weg, droog je elektrodes en schrik hete lassen NOOIT af met water." },
        { hat: "Productieleider", action: "Plan bij hogesterktestaal altijd 24–48 uur wachttijd in vóór de eindkeuring." }
      ]
    },
    {
      id: "N5",
      level: "Niveau 5",
      phase: "Warmte, Lassen & Richten",
      role: "Vakman → Engineer",
      stam: ["S4"],
      dependsOn: "Niveau 4 (Staal & Temperatuur)",
      image: "assets/pet3-engineer.jpg",
      imageCaption: "Warmte is de grootste onzichtbare geldverbrander in de staalbouw — wie krimp snapt, kan krom staal weer rechtstoken.",
      title: "Warmte: Uitzetten, Stuiken, Kromtrekken & Richten",
      subtitle: "Na het lassen staat een 6 meter lange balk 14 mm krom. Welke kant op — en waar zet je de brander?",
      story: "Een lasser legt een doorlopende las aan de BOVENKANT van een kaarsrechte kokerligger van 6 meter. Na afkoeling staat de ligger 14 mm krom als een banaan. De klant weigert hem zo.",
      conjectureQuestion: "Je stookt alleen de BOVENKANT van een rechte stalen balk plaatselijk roodheet en laat hem rustig afkoelen. Trekt de balk na afkoeling HOL of BOL aan de bovenkant?",
      options: [
        { id: "a", text: "BOL boven (bovenkant is uitgezet en langer geworden).", correct: false },
        { id: "b", text: "Weer kaarsrecht (uitzetten en krimpen heffen elkaar op).", correct: false },
        { id: "c", text: "HOL boven (de verhitte bovenkant is korter geworden en trekt de uiteinden omhoog).", correct: true }
      ],
      labId: "heat",
      labTitle: "Interactieve 3-Fasen Animatie — Verhitten, Stuiken & Krimpen",
      labInstruction: "Klik door Stap 1 (Koud) → Stap 2 (Roodheet & Stuiken) → Stap 3 (Afgekoeld = HOL) om het mechanisme met eigen ogen te zien.",
      assumptions: "Vrije stalen balk zonder externe klemmen, lokale verhitting tot ~600 °C (kersrood).",
      handCalc: "Vrije uitzetting: ΔL = 12×10⁻⁶ × 6.000 mm × 600 °C ≈ 43 mm als hij vrij was. Omdat het koude staal blokkeert, wordt een deel plastisch gestuikt → blijvende krimp!",
      explanationPlain: "Roodheet staal wil uitzetten, maar het koude, stijve staal eronder houdt het tegen. Omdat roodheet staal zacht is als klei, wordt het in elkaar gedrukt (**stuiken**). Zodra het daarna afkoelt, krimpt dat al kortere stukje nóg verder. Resultaat: de verhitte (of gelaste) kant wordt **korter** en trekt de balk **HOL**!",
      explanationTable: {
        headers: ["Stap", "Wat gebeurt er in het metaal?", "Vorm van de balk"],
        rows: [
          ["1. Koud", "Alles 20 °C, spanningsvrij", "Kaarsrecht"],
          ["2. Roodheet", "Koud staal blokkeert uitzetting → hete zone wordt ingedrukt (stuiken)", "Tijdelijk licht bol"],
          ["3. Afgekoeld", "Ingedrukte zone krimpt thermisch terug", "Blijvend HOL (korter boven)"]
        ]
      },
      mathTitle: "Thermische uitzetting (Engineer-pet)",
      mathBody: "`ΔL = α · L₀ · ΔT` (voor staal: `α ≈ 12 × 10⁻⁶ /°C`)\n\nHal-regel: **10 meter staal × 10 °C ≈ 1,2 mm** lengteverandering.",
      selfDo: {
        question: "Zelf doen: De balk staat door een las aan de BOVENKANT nu HOL boven (uiteinden wijzen omhoog). Aan welke kant moet je wigvormig warmstoken om hem weer recht te trekken?",
        options: [
          { id: "a", text: "Nog een keer aan de bovenkant stoken.", correct: false },
          { id: "b", text: "Aan de ONDERKANT (de lange/bolle kant), zodat die kant ook korter krimpt!", correct: true },
          { id: "c", text: "Precies in het midden van de zijkant.", correct: false }
        ],
        hint: "Onthoud de wet: warmstoken + afkoelen maakt die kant KORTER. Welke kant is nu te lang?",
        answer: "Aan de ONDERKANT (de lange kant). Door die kant gecontroleerd te verkorten trekt de balk weer kaarsrecht!"
      },
      moneyQuestion: "Geldvraag (S3): Richtwerk met een brander kost 4 uur arbeid (€ 300) + gas. Hoe voorkom je deze kosten bij de volgende 10 balken?",
      moneyAnswer: "Ontwerp en las symmetrisch (boven én onder), gebruik onderbroken (ketting)lassen of span de balk vooraf tegengesteld voor — voorkomen is 10× goedkoper dan richten.",
      notValidWhen: "Geldt NIET als je de hele balk gelijkmatig in een oven verhit (dan zet alles vrij uit zonder blokkade, dus geen stuiken) en let bij fijnkorrelig/veredeld staal op max stooktemperatuur!",
      safetyNote: "Warmstoken met acetyleen/zuurstof mag alleen na instructie en met vlamdovers, brandblusser en brandwacht. Stook constructiestaal niet boven ~650 °C (kersrood).",
      realWorldTest: "Bekijk op een zonnige dag eens een donkere stalen brugleuning of spoorrails (uitzettingsvoegen!) — zonder ruimte zou de rails door dezelfde drukkracht kromknikken.",
      companyImpact: { cash: 1800, reputation: 10 },
      hats: [
        { hat: "Vakman", action: "Las nooit eerst één hele kant vol; wissel links/rechts en boven/onder af om warmte in balans te houden." },
        { hat: "Engineer", action: "Elke overbodige millimeter lasdikte voegt kwadratisch meer warmte en krimp toe. Schrijf geen onnodig dikke lassen voor!" }
      ]
    },
    {
      id: "N6",
      level: "Niveau 6",
      phase: "Tekening, Toleranties & Meten",
      role: "Productieleider → Engineer",
      stam: ["S6"],
      dependsOn: "Niveau 1 (Meten) & Niveau 5 (Uitzetting)",
      image: "assets/pet2-productieleider.jpg",
      imageCaption: "Op een CAD-scherm is alles exact 2.000,000 mm. In de echte hal telt elke halve millimeter op.",
      title: "Toleranties & Meten: Waarom 5 'Goede' Delen Niet Passen",
      subtitle: "Elk los onderdeel valt binnen tekening (±0,5 mm). Toch loopt de montage in de zomer muurvast.",
      story: "Vijf stalen secties van 2.000 mm (±0,5 mm) worden in de winterhal (4 °C) allemaal op 2.000,5 mm gezaagd en goedgekeurd. In de zomer (24 °C) moeten ze op locatie tussen twee ankers van exact 10.000 mm passen.",
      conjectureQuestion: "Alle 5 losse delen vielen keurig binnen ±0,5 mm. Past de rij van 5 delen in de zomer tussen de ankers op 10.000 mm?",
      options: [
        { id: "a", text: "Ja, want elk onderdeel is goedgekeurd door de kwaliteitscontrole.", correct: false },
        { id: "b", text: "Nee, 5 × +0,5 mm (+2,5 mm) én 20 °C opwarming (+2,4 mm) maken het geheel bijna 5 mm te lang!", correct: true },
        { id: "c", text: "Ja, want kleine fouten heffen elkaar altijd automatisch op.", correct: false }
      ],
      labId: "tolerance",
      labTitle: "Interactieve Stack-Up & Temperatuur Simulator",
      labInstruction: "Schuif de zaagafwijking per deel en het temperatuurverschil. Zie hoe 5 'goede' delen samen tegen het anker botsen.",
      assumptions: "5 delen in serie van 2.000 mm (totaal 10.000 mm), staal α = 12×10⁻⁶ /°C, vaste betonnen ankers.",
      handCalc: "Handberekening: Stack-up = 5 × 0,5 = +2,5 mm. Temperatuur = 12×10⁻⁶ × 10.000 × 20 °C = +2,4 mm. Totaal = +4,9 mm te lang!",
      explanationPlain: "Als één zaagmachine structureel iets aan de lange kant zaagt, tellen alle kleine fouten bij elkaar op (**stack-up**). Tel daar het temperatuurverschil tussen een koude winterhal en een warme zomerbouwplaats bij op en je constructie past niet. Daarom meet je altijd vanaf één vast nulpunt (**datum**) én ontwerp je stelruimte (slobgaten/stelplaten).",
      explanationTable: {
        headers: ["Foutbron", "Grootte", "Oplossing"],
        rows: [
          ["5× +0,5 mm in serie", "+2,5 mm", "Meet vanaf één vast referentievlak (datum)"],
          ["20 °C warmer op locatie", "+2,4 mm", "Ontwerp slobgaten of pasplaten aan de uiteinden"],
          ["Totaal verschil", "+4,9 mm", "Krappe toleranties alleen waar functioneel nodig!"]
        ]
      },
      mathTitle: "Stack-up & Thermische meetfout (Engineer-pet)",
      mathBody: "• Worst-case: `T_totaal = |t₁| + |t₂| + ... + |tₙ|`\n• Thermisch: `ΔL = 0,012 × L(m) × ΔT(°C)` (in mm)",
      selfDo: {
        question: "Zelf doen: Je moet 4 stalen platen van 1.000 mm achter elkaar plaatsen, elk met max +0,4 mm afwijking. Wat is de ergste (worst-case) totale afwijking?",
        options: [
          { id: "a", text: "+0,4 mm", correct: false },
          { id: "b", text: "+1,6 mm (4 × 0,4 mm)", correct: true },
          { id: "c", text: "+4,0 mm", correct: false }
        ],
        hint: "In het slechtste geval zijn alle 4 de platen +0,4 mm te lang. Tel ze op.",
        answer: "+1,6 mm. Houd daar op je tekening rekening mee met minimaal 2 mm stelruimte!"
      },
      moneyQuestion: "Geldvraag (S3): Een tekenaar zet overal op een grof frame '±0,1 mm' in plaats van '±1,0 mm'. Wat doet dat met jouw kostprijs?",
      moneyAnswer: "De kostprijs schiet vaak 2× tot 4× omhoog (extra CNC-nabewerking, langzamer werken, meer afkeur) terwijl de klant het verschil niet eens merkt!",
      notValidWhen: "Worst-case optellen is te streng bij grote massaproductie (10.000 stuks met willekeurige spreiding) — daar gebruiken engineers statistische optelling (RSS = √Σt²).",
      safetyNote: "Ga nooit op de bouwplaats met geweld (voorhamer/kettingtakel) een te lange stalen balk tussen kolommen forceren — dat zet enorme onberekende spanningen op het gebouw.",
      realWorldTest: "Leg 5 identieke boeken of plankjes strak tegen elkaar en meet ze één voor één én allemaal samen. Vergelijk de som met de totale lengte.",
      companyImpact: { cash: 2200, reputation: 10 },
      hats: [
        { hat: "Vakman", action: "Controleer altijd of je rolmaat-lipje niet krom is en meet grote lengtes vanaf één vast nulpunt." },
        { hat: "Engineer", action: "Zet op elke tekening alleen krappe toleranties op echte pasvlakken — nooit 'voor de zekerheid' overal." }
      ]
    },
    {
      id: "N7",
      level: "Niveau 7",
      phase: "Beweging, Energie & Trillingen (Dynamica)",
      role: "Vakman → Engineer",
      stam: ["S7"],
      dependsOn: "Niveau 3 (Stijfheid) & Niveau 6 (Verspanen)",
      image: "assets/pet3-engineer.jpg",
      imageCaption: "Elke frees, as en balk heeft een eigen trillingsritme. Raak je dat ritme, dan ontstaat verwoestende resonantie.",
      title: "Dynamica & Trillingen: Waarom Een Freesbank Gaat Gillen",
      subtitle: "Waar blijft het vermogen van een elektromotor tijdens frezen — en hoe stop je chatter in 10 seconden?",
      story: "Tijdens het CNC-frezen van een dunne stalen flens begint de machine oorverdovend te gillen en ontstaan er golven op het metaal (chatter). De operator draait alleen de tafel-snelheid (voeding) omlaag, maar het gegil blijft en de dure frees breekt.",
      conjectureQuestion: "De freesbank gilt en trilt heftig (chatter). Wat lost de oorzaak bij de bron op?",
      options: [
        { id: "a", text: "Toerental gelijk houden maar langzamer door het staal bewegen.", correct: false },
        { id: "b", text: "De opstelling stijver maken (kortere frees, werkstuk beter klemmen) of het toerental uit de resonantie-zone halen.", correct: true },
        { id: "c", text: "Gewoon harder drukken zodat hij stopt met trillen.", correct: false }
      ],
      labId: "vibration",
      labTitle: "Interactieve Resonantie & Chatter Simulator",
      labInstruction: "Schuif het toerental op de rode piek (50 Hz = gillen!). Klik daarna op 'Korte stijve frees' en zie de trilling direct verdwijnen.",
      assumptions: "Enkelvoudig massa-veer-demper model rond eerste eigenfrequentie f₀.",
      handCalc: "Stijfheid van een uitkragende frees schaalt met 1 / L³: een frees 20% korter inspannen maakt hem (1/0,8)³ = 1,95× bijna 2× stijver!",
      explanationPlain: "Net als een schommel heeft elk stuk staal een eigen ritme (**eigenfrequentie f₀**). Slaan de tanden van je frees in exact dat ritme, dan bouwt de trilling zichzelf op (**resonantie / chatter**). Langzamer voeden verandert dat ritme niet! Span je de frees korter in of ondersteun je het werkstuk, dan schiet de stijfheid `k` omhoog en verdwijnt de resonantie direct. En waar blijft de motor-energie? ~75% wordt **warmte** in de spaan!",
      explanationTable: {
        headers: ["Ingreep", "Effect op eigenfrequentie f₀", "Resultaat"],
        rows: [
          ["Frees korter inspannen", "Stijfheid k schiet omhoog → f₀ omhoog", "Chatter stopt direct"],
          ["Werkstuk extra klemmen", "Stijfheid k omhoog + meer demping", "Strak oppervlak"],
          ["Alleen voeding verlagen", "Ritme verandert niet", "Frees wrijft, wordt heet en breekt"]
        ]
      },
      mathTitle: "Vermogen & Eigenfrequentie (Engineer-pet)",
      mathBody: "• Vermogen: `P = Kracht × Snelheid` (in Watt)\n• Eigenfrequentie: `f₀ = (1 / 2π) · √(k / m)`",
      selfDo: {
        question: "Zelf doen: Een lange frees steekt 80 mm uit de houder en trilt enorm. Je spant hem 2× zo kort in (40 mm). Hoeveel keer STIJVER wordt die frees?",
        options: [
          { id: "a", text: "2× stijver", correct: false },
          { id: "b", text: "8× stijver (2³ = 8!)", correct: true },
          { id: "c", text: "4× stijver", correct: false }
        ],
        hint: "Een uitkragende frees buigt net als een balk uit Niveau 3: lengte zit tot de derde macht!",
        answer: "8× stijver! Korter inspannen is de gratis superkracht van elke verspaner."
      },
      moneyQuestion: "Geldvraag (S3): Hoe herken je aan de kleur van stalen spanen of je geld aan het verbranden bent?",
      moneyAnswer: "Blauwe/paarse spanen bij hoog rendement betekenen dat de warmte mooi met de spaan wegvliegt; een gloeiend rood gereedschap of gillend geluid betekent dure gereedschapsslijtage en afkeur.",
      notValidWhen: "Stijver maken werkt NIET tegen contactgeluid door een gebouwvloer — daar wil je juist het omgekeerde: een zachte veer (ontkoppeling) zodat trilling niet doordreunt!",
      safetyNote: "Draaiende verspaningsmachines (draaibank/freesbank) grijpen losse mouwen, ringen en handschoenen. Draag NOOIT handschoenen bij draaiende spillen!",
      realWorldTest: "Houd een liniaal op de rand van een tafel en pluk eraan. Schuif hem steeds korter op tafel en luister: de toon (eigenfrequentie f₀) schiet omhoog!",
      companyImpact: { cash: 1500, reputation: 8 },
      hats: [
        { hat: "Vakman", action: "Span gereedschap altijd zo kort mogelijk in en ondersteun dunne delen strak." },
        { hat: "Productieleider", action: "Chatter kost dure hardmetalen frezen én nabewerkingstijd." }
      ]
    },
    {
      id: "N8",
      level: "Niveau 8",
      phase: "Doorstroming, Bottleneck & Leidinggeven",
      role: "Productieleider",
      stam: ["S3"],
      dependsOn: "Niveau 0 t/m 7 (De hele hal)",
      image: "assets/pet2-productieleider.jpg",
      imageCaption: "Druk bezig zijn ≠ geld verdienen. De traagste schakel in de hal bepaalt je hele maandomzet.",
      title: "Bottleneck & Doorstroming: Waarom 100% Bezetting Geld Kost",
      subtitle: "De laser draait 60%, de lassers 100% (3 weken achterstand). Levert een 2× snellere laser geld op?",
      story: "Je wordt productieleider. De lasafdeling zit 3 weken vol achterstand; de lasersnijder staat 40% van de dag stil. Een verkoper biedt een 2× snellere laser aan voor € 350.000. Ondertussen staan de lassers elke dag 45 minuten te zoeken naar tekeningen en losse onderdelen.",
      conjectureQuestion: "Wat levert een 2× snellere lasersnijder van € 350.000 op voor je maandomzet zolang de lasafdeling de bottleneck blijft?",
      options: [
        { id: "a", text: "Ongeveer 40% meer omzet omdat het begin van de hal sneller gaat.", correct: false },
        { id: "b", text: "€ 0 extra omzet — het stapelt alleen maar meer onafgemaakt staal op voor de lassers.", correct: true },
        { id: "c", text: "Minder achterstand bij de lassers.", correct: false }
      ],
      labId: "factory",
      labTitle: "Interactieve Hal-Flow & Cashflow Simulator",
      labInstruction: "Zet de Laser op 12/dag terwijl Lassers op 4/dag staan: zie de oranje WIP-stapel exploderen terwijl omzet op 4/dag blijft! Verhoog daarna de Lassers.",
      assumptions: "Lineaire productieketen Laser → Lassers → Klant. Bottleneck bepaalt throughput = min(Laser, Lassers).",
      handCalc: "45 min/dag zoeken × 4 lassers = 3 verloren bottleneck-uren/dag. Bij € 200 toegevoegde waarde/uur kost dat € 600/dag = € 12.000/maand aan gemiste omzet!",
      explanationPlain: "Volgens de **Theory of Constraints** (Goldratt) bepaalt alleen de flessenhals (**bottleneck**) hoeveel producten de deur uitrijden. Een uur winst op een niet-bottleneck is een illusie. Een uur winst OP de bottleneck (lassers ontzorgen met klare bouwpakketten en goede tekeningen) levert direct extra omzet en winst op!",
      explanationTable: {
        headers: ["Actie op de vloer", "Investering", "Effect op omzet"],
        rows: [
          ["2× snellere laser kopen (geen bottleneck)", "€ 350.000", "€ 0 (alleen extra WIP-rommel)"],
          ["1 hulpkracht zet pakketten klaar voor lassers", "€ 3.500/mnd", "+15% tot +25% directe omzet!"],
          ["Tekenfouten vóór de hal eruit halen", "€ 0 (discipline)", "Geen stilstand op de bottleneck"]
        ]
      },
      mathTitle: "Theory of Constraints (Productieleider-pet)",
      mathBody: "`Hal-output = min(Capaciteit stap 1, stap 2, ..., stap N)`\n\nBescherm, ontlast en vergroot ALTIJD eerst de bottleneck.",
      selfDo: {
        question: "Zelf doen: Je hebt € 5.000 budget voor deze maand. De lasafdeling is de bottleneck. Waar geef je die € 5.000 aan uit?",
        options: [
          { id: "a", text: "Een snellere zaagmachine (zaag draait maar 50% bezet).", correct: false },
          { id: "b", text: "Slimme lasmallen, extra klemmen en voorbereide materiaalrekken direct naast de lassers.", correct: true },
          { id: "c", text: "Een nieuwe lik verf voor de kantine.", correct: false }
        ],
        hint: "Welke optie verhoogt het aantal gelaste frames per dag bij de lassers?",
        answer: "Lasmallen, klemmen en voorbereide rekken naast de lassers — elke minuut die een lasser niet zoekt of meet, wordt directe omzet."
      },
      moneyQuestion: "Geldvraag (S3): Waarom maakt te veel voorraad (WIP) tussen afdelingen je levertijd langer én je kwaliteit slechter?",
      moneyAnswer: "Als de laser 50 foute platen snijdt die 2 weken op een stapel liggen voordat een lasser het merkt, heb je 50× afkeur in plaats van 1×!",
      notValidWhen: "Zodra de lasafdeling sneller wordt dan de laser of de zetterij, VERSCHUIFT de bottleneck naar die andere afdeling — dan moet je opnieuw meten!",
      safetyNote: "Zet nooit druk op mensen op de bottleneck om 'sneller te werken ten koste van veiligheid'. Sneller werken komt uit beter voorbereiden, niet uit haasten.",
      realWorldTest: "Let bij het koken vanavond op wat de bottleneck is (bijv. één pan of het snijwerk) en merk hoe nutteloos het is om andere stappen extra snel af te hebben.",
      companyImpact: { cash: 4500, reputation: 12 },
      hats: [
        { hat: "Productieleider", action: "Laat je bottleneck nooit wachten op materiaal, tekeningen of kraan." },
        { hat: "Directeur", action: "Beoordeel elke investering op één vraag: vergroot dit de bottleneck van mijn hele bedrijf?" }
      ]
    },
    {
      id: "N9",
      level: "Niveau 9",
      phase: "Geld, Cashflow, Offertes & Contracten",
      role: "Ondernemer → Directeur",
      stam: ["S3"],
      dependsOn: "Niveau 8 (Doorstroming)",
      image: "assets/pet5-ondernemer.jpg",
      imageCaption: "Winst is een mening op papier. Cash op de bank is een feit — en bepaalt of je vrijdag de lonen kunt betalen.",
      title: "Kostprijs, Winst vs. Cashflow & De Idiot Index",
      subtitle: "Hoe een groeiend bedrijf met € 200.000 winst op papier tóch failliet gaat.",
      story: "Je omzet verdubbelt! Op papier maak je € 200.000 winst. Maar je staalleverancier eist betaling binnen 14 dagen, je mensen willen elke maand salaris, en je grote nieuwe klant betaalt pas 90 dagen na oplevering. Vrijdag staat de bankrekening op −€ 45.000.",
      conjectureQuestion: "Kan een bedrijf dat € 200.000 echte winst maakt op papier tóch failliet gaan?",
      options: [
        { id: "a", text: "Nee, als je meer verdient dan je uitgeeft heb je altijd genoeg geld.", correct: false },
        { id: "b", text: "Ja — door het timing-verschil (werkkapitaal): je betaalt staal en lonen maanden vóórdat je klant betaalt.", correct: true },
        { id: "c", text: "Alleen als je boekhouder een rekenfout maakt.", correct: false }
      ],
      labId: "factory",
      labTitle: "Interactieve Cashflow-Klok — Speel met Betaaltermijn",
      labInstruction: "Schuif 'Klant betaalt na' van 90 dagen terug naar 30 of 15 dagen (of aanbetaling!) en kijk naar de rode Cash-lijn in de grafiek rechts.",
      assumptions: "Groeiend bedrijf met constante 14-dagen inkooptermijn en maandelijkse loonkosten.",
      handCalc: "Maandkosten = € 60.000 (€ 2.000/dag). Bij 90 dagen wachten op klant vs. 15 dagen zelf betalen = 75 dagen gat → € 150.000 werkkapitaal nodig op je rekening!",
      explanationPlain: "**Winst** tel je zodra de factuur de deur uit is. **Cash** is wat er vandaag op je bank staat. Groeien vreet cash, omdat je steeds grotere partijen staal en uren moet voorschieten. De oplossing van elke slimme ondernemer: vraag **termijnbetalingen** (bijv. 30% bij opdracht, 40% bij halffabricaat, 30% bij levering) zodat de klant zijn eigen staal financiert!",
      explanationTable: {
        headers: ["Financieel begrip", "Betekenis", "Ondernemers-actie"],
        rows: [
          ["Winst", "Facturen minus kosten (papier)", "Check altijd óók de cashflow-prognose"],
          ["Cashflow", "Echt geld in en uit op de bank", "Werk met 30/40/30 aanbetalingen bij grote projecten"],
          ["Idiot Index", "Eindprijs / Ruwe grondstofprijs", "Hoog getal? Zoek waar verspilling of precisie zit"]
        ]
      },
      mathTitle: "Kostprijs & Idiot Index (Ondernemer-pet)",
      mathBody: "• `Kostprijs = Materiaal + (Uren × Uurtarief incl. overhead) + Uitbesteding + Risico`\n• `Idiot Index = Verkoopprijs / Grondstofkosten`",
      selfDo: {
        question: "Zelf doen: Een grote klant biedt een droomorder aan van € 200.000 (waarvan € 80.000 ruw staal), maar eist: '100% betalen 90 dagen na oplevering.' Je hebt € 35.000 op de bank. Wat doe je?",
        options: [
          { id: "a", text: "Direct tekenen! Zo'n grote order laat je niet lopen.", correct: false },
          { id: "b", text: "Onderhandelen over 40% aanbetaling bij opdracht (dekt het staal!) — en weigeren als hij dat niet wil.", correct: true },
          { id: "c", text: "Tekenen en hopen dat de staalleverancier wel 4 maanden wil wachten.", correct: false }
        ],
        hint: "Je hebt € 35.000 op de bank, maar moet binnen 14 dagen € 80.000 aan staal betalen plus lonen...",
        answer: "Aanbetaling eisen of weigeren! Een 'droomorder' zonder aanbetaling is de nummer-1 oorzaak van faillissement bij groeiende maakbedrijven."
      },
      moneyQuestion: "Geldvraag (S3): Wat is de Idiot Index van een frame met € 240 aan ruw staal dat je verkoopt voor € 2.400 — en is dat automatisch slecht?",
      moneyAnswer: "Idiot Index = 2.400 / 240 = 10. Niet automatisch slecht: als het enkelstuks met krappe CNC-passingen is, is het gerechtvaardigd. Als het komt door herstelwerk en zoeken, is het pure verspilling!",
      notValidWhen: "Aanbetalingen vragen lukt minder makkelijk bij standaard consumentenproducten uit voorraad — daar moet je voorraad-omloopsnelheid razendsnel houden.",
      safetyNote: "Laat grote aannemingscontracten (boeteclausules, aansprakelijkheid) altijd juridisch controleren; één onbeperkte gevolgschade-clausule kan een heel bedrijf wegvagen.",
      realWorldTest: "Maak op één vel papier een schatting van wat er deze maand op je eigen rekening binnenkomt én op welke exacte datum de grote rekeningen eraf gaan (cash-timing!).",
      companyImpact: { cash: 6000, reputation: 10 },
      hats: [
        { hat: "Ondernemer", action: "Verkoop nooit op '100% achteraf' bij groot maatwerk; laat de klant het materiaal voorfinancieren." },
        { hat: "Directeur", action: "Kijk elke maandag naar je 13-weken cashflow-overzicht, niet alleen naar je jaarrekening." }
      ]
    },
    {
      id: "N10",
      level: "Niveau 10",
      phase: "Scheepsbouw, Bouwfysica & Vloeistoffen",
      role: "Engineer → Ondernemer",
      stam: ["S8"],
      dependsOn: "Niveau 2 (Zwaartepunt) & Niveau 5 (Warmte)",
      image: "assets/pet5-ondernemer.jpg",
      imageCaption: "Dezelfde natuurwetten (S1–S8) gelden in de staalhal, op de scheepswerf én op de bouwplaats.",
      title: "Vloeistoffen & Gassen: Kapseizen (b³) & Condens in Gebouwen",
      subtitle: "Waarom een halfvolle scheepstank 8× veiliger wordt door één schot — en waarom verkeerde folie een dak laat rotten.",
      story: "Je bedrijf bouwt nu ook scheepssecties en bedrijfshallen. Op de werf wil iemand een brede ballasttank half vullen met water. Op de bouwplaats wil een onderaannemer de dampremmende folie aan de koude buitenkant van de dakisolatie plakken.",
      conjectureQuestion: "Waarom is een brede, HALFVOLLE watertank onderin een schip gevaarlijker voor de stabiliteit dan een volledig gevulde tank?",
      options: [
        { id: "a", text: "Omdat een halfvolle tank minder weegt.", correct: false },
        { id: "b", text: "Omdat het vrije water bij de kleinste golf naar de lage kant klotst en het schip verder omver duwt.", correct: true },
        { id: "c", text: "Omdat water in een volle tank niet kan bevriezen.", correct: false }
      ],
      labId: "fluids",
      labTitle: "Interactieve Scheepsstabiliteit — Vrij Vloeistofoppervlak",
      labInstruction: "Kantel het schip met de schuif. Schakel daarna 'Met middenschot' AAN en zie hoe het water niet meer naar één kant kan stromen!",
      assumptions: "Dwarsdoorsnede rechthoekige tank; vrij-oppervlak-effect schaalt met L · b³ / 12.",
      handCalc: "Handberekening: Breedte b = 4 m → 4³ = 64. Met 1 middenschot krijg je twee tanks van b = 2 m → 2 × (2³) = 16. Verlies daalt van 64 naar 16 = 4× kleiner (per halve breedte b³ = 1/8)!",
      explanationPlain: "Los water in een brede tank gedraagt zich als een zware bal die bij elke golf naar de laagste hoek rolt (**Free Surface Effect**). Eén simpel middenschot halveert de breedte `b` — en omdat breedte tot de 3e macht telt, reduceer je het kantel-effect drastisch! Bij gebouwen werkt vocht via drukverschil: warme binnenlucht bevat veel waterdamp die naar koud buiten wil. Zit de damprem aan de koude buitenkant, dan condenseert de damp *in* je isolatie.",
      explanationTable: {
        headers: ["Domein", "Valkuil", "First-Principles Oplossing"],
        rows: [
          ["Scheepsbouw", "Brede halfvolle tank", "Vol/leeg houden of langsschotten plaatsen (b³)"],
          ["Bouwfysica", "Damprem aan koude buitenzijde", "Damprem + luchtdichtheid ALTIJD aan de WARME zijde"]
        ]
      },
      mathTitle: "Archimedes & Vrij Oppervlak (Engineer-pet)",
      mathBody: "• Drijfvermogen: `F_A = ρ · g · V` (1 m³ zoet water tilt 1.000 kg)\n• Stabiliteitsverlies door klotsen: evenredig met `breedte³`.",
      selfDo: {
        question: "Zelf doen (Bouwfysica): In een verwarmde Nederlandse bedrijfshal (binnen 20 °C, buiten 0 °C) plaats je isolatie tegen het dak. Aan welke kant moet de dampremmende folie?",
        options: [
          { id: "a", text: "Aan de koude buitenkant tegen de regen.", correct: false },
          { id: "b", text: "Aan de WARME binnenkant (en luchtdicht afgetapet!), zodat vochtige binnenlucht de koude zone niet bereikt.", correct: true },
          { id: "c", text: "Maakt niet uit, zolang het dik genoeg is.", correct: false }
        ],
        hint: "Waar komt de warme, vochtige lucht vandaan, en waar koelt hij af tot condens?",
        answer: "Aan de WARME binnenkant! Alleen zo voorkom je dat warme vochtige lucht condenseert midden in je isolatie."
      },
      moneyQuestion: "Geldvraag (S3): Hoe duur is één simpel stalen middenschot tijdens de bouw van een schip vs. het oplossen van een kapseis-risico na tewaterlating?",
      moneyAnswer: "Tijdens de bouw kost één schot € 800 aan plaat en laswerk; achteraf in een gesloten romp slijpen en lassen kost al snel € 25.000+ en dokkosten!",
      notValidWhen: "De Nederlandse regel 'damprem binnen' draait OM in extreem hete, vochtige tropische klimaten met zware airco binnen (daar is buiten warm/vochtig en binnen koud!).",
      safetyNote: "Scheepsstabiliteit (GM, GZ-krommen) en bouwfysische vochtberekeningen voor echte projecten moeten altijd door een bevoegd scheepsbouwkundige / bouwfysicus worden getoetst.",
      realWorldTest: "Loop door de kamer met een brede platte schaal halfvol water (klotst direct over de rand!) vs. een smal hoog glas (blijft rustig). Dat is b³!",
      companyImpact: { cash: 3500, reputation: 12 },
      hats: [
        { hat: "Engineer", action: "Check op elk schip de tankbreedtes en in elk gebouw aan welke kant de warmte en damp zitten." },
        { hat: "Ondernemer", action: "Dezelfde 8 stamwetten laten je schakelen tussen staalbouw, scheepsbouw en bouw." }
      ]
    },
    {
      id: "N11",
      level: "Niveau 11 · EINDPROEF",
      phase: "Automatisering & Het Hele Bedrijf Leiden",
      role: "Directeur & Ondernemer",
      stam: ["S1", "S2", "S3", "S4", "S6"],
      dependsOn: "Alle niveaus (N0 t/m N10)",
      image: "assets/pet5-ondernemer.jpg",
      imageCaption: "Eindproef: Je staat op het bordes boven je eigen hal. Nu komen techniek, toleranties, mensen en cash samen.",
      title: "De Verleidelijke Lasrobot & Musks 5-Stappen Algoritme",
      subtitle: "Een robot van € 220.000 verdient zich volgens de brochure in 14 maanden terug. Trap je erin?",
      story: "Je bedrijf draait sterk. Een leverancier legt een glimmende offerte op tafel: een lasrobot van € 220.000 last 3× sneller en verdient zich in 14 maanden terug. Maar jij kent je eigen hal: 40 verschillende frames, kleine series van 3 stuks, en het aangeleverde zetwerk wijkt ±2 mm af.",
      conjectureQuestion: "Koop je deze lasrobot van € 220.000 nu direct voor jouw hal met series van 3 stuks en ±2 mm afwijking?",
      options: [
        { id: "a", text: "Ja! 3× sneller lassen op mijn bottleneck is een no-brainer.", correct: false },
        { id: "b", text: "Nee! Een blinde robot faalt bij ±2 mm afwijking en staat bij series van 3 stuks vooral stil voor programmeren en dure mallen.", correct: true },
        { id: "c", text: "Ja, zolang de bank het financiert.", correct: false }
      ],
      labId: "robot",
      labTitle: "Interactieve Lasrobot ROI-Simulator (Brochure vs. Realiteit)",
      labInstruction: "Zet seriegrootte op 3 en maatafwijking op ±2,0 mm. Kijk hoe 14 maanden verandert in 6+ jaar! Schuif daarna naar series van 30 en ±0,4 mm.",
      assumptions: "Investering € 220.000, brochure-ROI 14 mnd bij 100% repeterend werk zonder omstel- of pasvormproblemen.",
      handCalc: "Series van 3 stuks → ~60% omstel/programmeer-verlies; ±2 mm afwijking → naadzoeken/herstel + mallen → echte terugverdientijd schiet van 14 mnd naar > 75 mnd!",
      explanationPlain: "Automatisering van een rommelig proces maakt alleen maar sneller afkeur! Een handlasser corrigeert ±2 mm met zijn oog; een robot last er blind naast (`S6`). Volg altijd **Musks 5-stappen algoritme**: (1) Maak de eisen minder dom, (2) Schrap onderdelen/lassen, (3) Vereenvoudig & standaardiseer, (4) Versnel de flow, (5) Automatiseer **pas als allerlaatste**!",
      explanationTable: {
        headers: ["Musks 5 Stappen", "Wat doe jij in jouw hal?", "Stam"],
        rows: [
          ["1. Eisen bevragen", "Zijn alle 40 varianten en krappe toleranties echt nodig?", "S3, S6"],
          ["2. Schrappen", "Kunnen we 2 gezette platen 1 deel maken (minder lassen)?", "S4"],
          ["3. Vereenvoudigen", "Standaardiseer onderdelen → series van 3 naar 25 stuks", "S3"],
          ["4. Versnellen", "Goede hand-opspanmallen en strak voorwerk (±0,4 mm)", "S6"],
          ["5. Automatiseren", "PAS NU de lasrobot kopen — nu verdient hij zich écht terug!", "S3"]
        ]
      },
      mathTitle: "Ondernemers-formule voor automatisering",
      mathBody: "Rendabele robot = `Grote/gestandaardiseerde series (S3)` + `Strakke toleranties (S6)` + `Laskrimp onder controle (S4)`.",
      selfDo: {
        question: "Eindvraag: Wat is de allerbelangrijkste stap VOORDAT je ooit één euro investeert in een robot of dure machine?",
        options: [
          { id: "a", text: "De goedkoopste offerte kiezen bij 3 leveranciers.", correct: false },
          { id: "b", text: "Eerst het proces vereenvoudigen, standaardiseren en de maatvastheid (±mm) onder controle krijgen op de bottleneck.", correct: true },
          { id: "c", text: "Direct personeel ontslaan om kosten te besparen.", correct: false }
        ],
        hint: "Denk aan Musks 5-stappen algoritme: op welke plek staat 'Automatiseren'?",
        answer: "Eerst schrappen, vereenvoudigen, standaardiseren en toleranties op orde brengen. Automatisering is altijd stap 5, nooit stap 1!"
      },
      moneyQuestion: "Geldvraag (S3): Als je € 220.000 bespaart door de robot 1 jaar uit te stellen en eerst € 25.000 in mallen + standaardisatie steekt, wat gebeurt er met je cash en risico?",
      moneyAnswer: "Je houdt € 195.000 cash op de bank (geen banklening!), je lassers produceren direct 30–40% meer en over een jaar koop je die robot uit eigen winst op een stabiel proces.",
      notValidWhen: "Als je vanaf dag 1 een langlopend contract hebt voor 10.000 identieke, lasergesneden onderdelen (grote serie, strakke tolerantie), dan kan automatiseren wél direct rendabel zijn.",
      safetyNote: "Industriële lasrobots moeten voldoen aan de Machinerichtlijn (CE), lichtschermen/hekwerken en veiligheidskeuringen — kom nooit in een actieve robotcel.",
      realWorldTest: "Kies één terugkerende taak in je eigen werk of week: schrap eerst 1 onnodige stap en vereenvoudig hem voordat je er een tool of app voor koopt.",
      companyImpact: { cash: 15000, reputation: 20 },
      hats: [
        { hat: "Directeur", action: "Verdedig je cash en zeg 'nee' tegen glimmende brochures die niet kloppen met je eigen hal." },
        { hat: "Ondernemer", action: "Jij beheerst nu de 8 fundamenten (S1–S8) van werkvloer tot directiekamer. Nu begint het echte bouwen!" }
      ]
    }
  ],

  stam: [
    { id: "S1", title: "Evenwicht & Krachtenleer", plain: "Waarom dingen blijven staan of omvallen, hefboomwerking en hoe schuine hijskrachten exploderen.", chapterId: "N2" },
    { id: "S2", title: "Spanning, Stijfheid & Stabiliteit", plain: "Het verschil tussen doorbuigen (stijfheid E·I) en breken/blijvend krom (sterkte Re).", chapterId: "N3" },
    { id: "S3", title: "Geld, Schaarste & Systemen", plain: "Bottlenecks in de hal, cashflow vs. winst, Idiot Index en slim investeren.", chapterId: "N8" },
    { id: "S4", title: "Warmte, Uitzetting & Krimp", plain: "Waarom staal uitzet, plastisch stuikt en na het lassen of warmstoken hol kromtrekt.", chapterId: "N5" },
    { id: "S5", title: "Materiaalgedrag & Degradatie", plain: "Afkoelsnelheid, bros martensiet, waterstofscheuren en corrosie.", chapterId: "N4" },
    { id: "S6", title: "Variatie, Geometrie & Meten", plain: "Millimeters, gewicht (7.850 kg/m³), tolerantie-opstapeling en temperatuurverschillen.", chapterId: "N6" },
    { id: "S7", title: "Energie, Beweging & Trillingen", plain: "Waar motor-energie blijft (warmte) en hoe eigenfrequenties machines laten gillen.", chapterId: "N7" },
    { id: "S8", title: "Vloeistoffen, Gassen & Transport", plain: "Drijven, kapseizen door klotsend water (b³) en condensatie in gebouwen.", chapterId: "N10" }
  ],

  glossary: [
    { term: "Millimeter (mm)", stam: "S6", plain: "De standaard eenheid op elke staaltekening. 1 meter = 1.000 mm. 1 centimeter = 10 mm." },
    { term: "Dichtheid van staal (7.850 kg/m³)", stam: "S1", plain: "1 m³ massief staal weegt 7.850 kg. Hal-truc: 1 m² plaat van 1 mm dik weegt ≈ 8 kg (precies 7,85 kg)." },
    { term: "Kracht (Newton, N)", stam: "S1", plain: "Een duw of een trek. 1 kg op aarde trekt met ongeveer 10 Newton (precies 9,81 N) naar beneden." },
    { term: "Moment / Hefboom (Nm)", stam: "S1", plain: "Draaikracht = Kracht × Arm. Een langere koevoet geeft meer draaikracht met minder spierkracht." },
    { term: "Stijfheid (E · I)", stam: "S2", plain: "Weerstand tegen doorbuigen. Hangt bij staal bijna helemaal af van de VORM (hoogte³), niet van S235 vs. S355." },
    { term: "Sterkte / Vloeigrens (Re)", stam: "S2", plain: "De grens waarna staal blijvend krom blijft staan. S355 is sterker dan S235, maar buigt precies even ver door." },
    { term: "Bottleneck (Flessenhals)", stam: "S3", plain: "De traagste schakel in de hal. Alleen die bepaalt hoeveel omzet er aan het eind uitkomt." },
    { term: "Cashflow vs. Winst", stam: "S3", plain: "Winst is een optelsom van facturen op papier. Cashflow is echt geld op je bankrekening vandaag." },
    { term: "Idiot Index", stam: "S3", plain: "Verkoopprijs gedeeld door grondstofprijs. Een zoeklamp om verspilling in ontwerp of productie te vinden." },
    { term: "Stuiken (Upsetting)", stam: "S4", plain: "Roodheet staal wil uitzetten maar koud staal blokkeert het → hete zone wordt ingedrukt en krimpt bij afkoelen korter (HOL)." },
    { term: "Martensiet", stam: "S5", plain: "Keiharde, glasbrosse staalstructuur door te snel afkoelen na het lassen — groot risico op waterstofscheuren." },
    { term: "Tolerantie-stack-up", stam: "S6", plain: "Het optellen van kleine afwijkingen van losse delen waardoor de eindmontage toch vastloopt." },
    { term: "Eigenfrequentie & Chatter", stam: "S7", plain: "Het eigen trillingsritme van een frees of werkstuk. Raak je dat ritme, dan gaat de machine gillen." },
    { term: "Vrij Vloeistofoppervlak", stam: "S8", plain: "Water in een halfvolle brede tank dat vrij klotst en de stabiliteit van een schip sloopt (schaalt met b³)." }
  ],

  seedErrors: [
    {
      id: "err-m0-1",
      date: "2026-12-29",
      source: "N2 / S1",
      stam: "S1",
      assumption: "Geen model voor waarom kettingkracht stijgt bij een vlakkere hijshoek.",
      reality: "Verticale kracht blijft 500 kg/ketting, maar een vlakke ketting trekt enorm zijwaarts → totale trekkracht explodeert.",
      model: "Vlakkere hijshoek = enorme schuine trek- en knijpkracht terwijl de balk geen gram zwaarder is."
    },
    {
      id: "err-m0-2",
      date: "2026-12-29",
      source: "N3 / S2",
      stam: "S2",
      assumption: "S355 is sterker staal, dus lost mogelijk doorbuiging op.",
      reality: "S235 en S355 hebben dezelfde E-modulus (~210 GPa); alleen de vloeigrens verschilt.",
      model: "Sterkte ≠ stijfheid. Doorbuiging los je op met profielhoogte (h³) of kortere overspanning (L³)."
    },
    {
      id: "err-m0-3",
      date: "2026-12-29",
      source: "N9 / S3",
      stam: "S3",
      assumption: "Failliet met winst komt door te veel uitgaven.",
      reality: "Bij winst zijn kosten lager dan omzet; het probleem is timing van geldstromen (werkkapitaal).",
      model: "Winst is papier; faillissement gaat over cash-timing (eerder betalen dan je klant betaalt)."
    },
    {
      id: "err-m0-4",
      date: "2026-12-29",
      source: "N5 / S4",
      stam: "S4",
      assumption: "Eenzijdig warmstoken trekt een balk bol.",
      reality: "Koud staal blokkeert uitzetting → hete zone stuikt → bij afkoelen krimpt die zijde korter.",
      model: "Lokaal verhitten en afkoelen maakt die zijde korter (HOL)."
    }
  ]
};
