/* ==========================================================================
   LEARN — First-Principles Knowledge Base (S1-S8, M0-M13, Domeinen, Boeken)
   ========================================================================== */

window.LEARN_DATA = {
  stam: [
    {
      id: "S1",
      title: "Evenwicht & Krachtenleer",
      formulas: "ΣF = 0  |  ΣM = 0  |  Fw = μ · N  |  F_strop = F_last / (2 · cos(α/2))",
      domains: "Statica, hijsen, opspanmallen, scheepsstabiliteit (G vs. B), funderingen",
      question: "Je hijst een balk van 1000 kg aan een tweesprong. De hoek tussen de kettingen wordt wijder (vlakker). Blijft de kracht per ketting 500 kg, wordt hij kleiner, of groter — en waarom?",
      critique: "De kracht per ketting wordt drastisch GROTER. Elke ketting moet nog steeds 500 kg verticaal omhoog dragen (ΣFv = 0). Naarmate de ketting vlakker ligt, is de verticale component maar een klein deel van de totale trekkracht langs de ketting (cos(α/2) nadert 0), terwijl de horizontale knijpkracht explodeert. Bij 120° tophoek draagt elke ketting al de volledige 1000 kg — bij 170° ruim 5700 kg. Een vlakke strop knapt dus niet door het gewicht, maar door de geometrie."
    },
    {
      id: "S2",
      title: "Spanning, Stijfheid & Stabiliteit",
      formulas: "σ = F / A  |  σ = E · ε  |  σ_buig = (M · y) / I  |  F_knik = (π² · E · I) / Lk²",
      domains: "Balken, frames, rompsterkte (hogging/sagging), vloeren, kolommen",
      question: "Een stalen ligger van S235 buigt te veel door onder een last. Helpt het om precies hetzelfde profiel in S355 te bestellen? Leg het mechanisme uit.",
      critique: "NEE. Doorbuiging wordt bepaald door stijfheid (E · I), niet door sterkte (vloeigrens Re). S235 en S355 hebben nagenoeg exact dezelfde elasticiteitsmodulus (E ≈ 210 GPa). S355 kan wel hogere spanning aan voordat het blijvend vervormt (vloeit), maar in het elastische gebied buigt hij millimeter voor millimeter even ver door. Wil je minder doorbuiging, dan moet het oppervlaktetraagheidsmoment I omhoog (hoger profiel: I groeit met h³)."
    },
    {
      id: "S3",
      title: "Geld, Schaarste & Systemen",
      formulas: "Idiot Index = Eindprijs / Grondstofprijs  |  Cashflow ≠ Winst  |  ToC: Bottleneck bepaalt output",
      domains: "Kostprijs, offertes, werfplanning, bouwbudget, automatisering, contracten",
      question: "Kan een staalbouwbedrijf dit jaar € 200.000 winst maken op papier en toch failliet gaan? En bewijst een hoge Idiot Index automatisch verspilling?",
      critique: "1) JA: winst is boekhoudkundig (omzet minus kosten op factuurdatum), cash is wat er daadwerkelijk op de bank staat. Als je staal binnen 14 dagen moet betalen en lonen elke maand, terwijl klanten pas na 90 dagen betalen (of bij oplevering), groei je jezelf kapot aan werkkapitaal. 2) NEE: een hoge Idiot Index is een zoeklamp, geen automatisch bewijs van verspilling. Hoge precisie, lage seriegrootte, certificering en aansprakelijkheidsrisico kosten echt geld."
    },
    {
      id: "S4",
      title: "Warmte, Uitzetting & Krimp",
      formulas: "Q = m · c · ΔT  |  ΔL = α · L0 · ΔT  |  Q_las = (η · U · I) / v  |  R = d / λ",
      domains: "Lassen, warmstoken/richten, thermisch snijden, koudebruggen, isolatie",
      question: "Je stookt één zijde van een rechte stalen balk plaatselijk roodheet en laat hem daarna rustig afkoelen. Trekt de balk hol of bol aan de gestookte kant — en waarom?",
      critique: "De balk trekt HOL aan de gestookte kant (die kant wordt KORT). Mechanisme: bij verhitten wil de hete zone uitzetten, maar het koude, stijve staal eromheen blokkeert dat. Omdat de vloeigrens van roodheet staal keldert, wordt de hete zone plastisch in elkaar gedrukt (stuiken/upsetting). Bij het afkoelen krimpt die inmiddels kortere zone thermisch terug en trekt de balk naar de gestookte zijde toe. Dit is de exacte fysica achter zowel lasvervorming als warmstoken/richten."
    },
    {
      id: "S5",
      title: "Materiaalgedrag & Degradatie",
      formulas: "Ceq = C + Mn/6 + (Cr+Mo+V)/5 + (Ni+Cu)/15  |  S-N vermoeiingscurve  |  Galvanische reeks",
      domains: "Staalkeuze, waterstofscheuren, snijrandharding, scheepscorrosie, betonrot",
      question: "Waarom kan een sterker staal (hogere vloeigrens, bijv. S460 of Hardox) in een gelaste constructie of schip een SLECHTERE keuze zijn dan S235/S355?",
      critique: "Drie redenen: 1) Hoger koolstofequivalent (Ceq) betekent bij snelle afkoeling na lassen/snijden vorming van hard, bros martensiet in de HAZ — risico op waterstofscheuren (voorverwarmen verplicht = hogere kosten). 2) Vermoeiingssterkte van een lasnaad schaalt nauwelijks mee met de vloeigrens; de kerfwerking van de las domineert. 3) Lagere taaiheid/rek bij breuk geeft minder waarschuwing voorafgaand aan breuk."
    },
    {
      id: "S6",
      title: "Variatie, Geometrie & Meten",
      formulas: "Worst-case stack-up = Σ|ti|  |  RSS = √(Σti²)  |  10 m staal × 10 °C ≈ 1,2 mm",
      domains: "CNC, zetten, mallen, robotlassen, scheepssecties, prefab bouw",
      question: "Vijf losse onderdelen vallen allemaal keurig binnen hun tekeningtolerantie (±0,5 mm). Waarom past de samenstelling in de hal toch niet?",
      critique: "Door tolerantie-accumulatie (stack-up) en verkeerde referentievlakken (datums). Vijf keer +0,5 mm in serie levert +2,5 mm afwijking op — en als elk deel ook nog licht schuin staat (haaksheidsfout), versterken hoeken de fout over lengte. Bovendien: meet je bij 5 °C in de winterhal met een rolmaat op een 10 m constructie, dan heb je alleen door temperatuur al >1 mm systematische meetfout."
    },
    {
      id: "S7",
      title: "Energie, Beweging & Trillingen",
      formulas: "P = F · v  |  P = T · ω  |  f0 = (1 / 2π) · √(k / m)",
      domains: "CNC-verspanen (chatter), robotdynamica, scheepsvoortstuwing, akoestiek",
      question: "Waar blijft de elektrische energie van een freesmotor tijdens het verspanen, en wat veroorzaakt chatter (trillen)?",
      critique: "Vrijwel alle mechanische snij-energie wordt omgezet in WARMTE (ca. 70-80% gaat met de spaan mee weg, de rest in gereedschap en werkstuk). Chatter is zelfopgewekte regeneratieve trilling: de snijfrequentie (tandpassage) sluit aan op een eigenfrequentie f0 = (1/2π)√(k/m) van de zwakste schakel (opspanning, slank werkstuk of lange frees). Oplossing: stijfheid k verhogen, demping toevoegen of toerental verschuiven."
    },
    {
      id: "S8",
      title: "Vloeistoffen, Gassen & Transport",
      formulas: "FA = ρ · g · V  |  p = ρ · g · h  |  FD = ½ · ρ · v² · CD · A  |  Sd = μ · d",
      domains: "Scheepsdrijfvermogen, stabiliteit (GM), weerstand, condensatie, ventilatie",
      question: "Waarom ontstaat er inwendige condensatie IN een geïsoleerde gevel of dak als de dampremmende laag aan de koude (buiten)kant zit?",
      critique: "Warme binnenlucht kan veel meer waterdamp bevatten dan koude buitenlucht; daardoor heerst binnen een hogere dampdruk. Waterdamp beweegt (via diffusie én vooral via luchtlekken) van warm naar koud. Als de dampremmer aan de koude buitenzijde zit, passeert de warme damp de isolatie, koelt af tot onder het dauwpunt tegen de koude folie en condenseert daar in de constructie — wat leidt tot houtrot, schimmel en verlies van isolatiewaarde. Regel: damprem altijd aan de WARME zijde."
    }
  ],

  curriculum: [
    {
      id: "M0",
      phase: "Fase 0 — Nulmeting",
      title: "Diagnostische Nulmeting",
      stam: ["S1", "S2", "S3", "S4"],
      summary: "Vier ongezouten kernvragen om je echte startniveau bloot te leggen voordat je één minuut verspilt aan herhalen wat je al weet.",
      conjecturePrompt: "Beantwoord uit je hoofd (zonder spieken) kort alle 4:\n1. S1: Waarom stijgt de kracht in een tweesprong bij een vlakkere hijshoek?\n2. S2: Lost S355 i.p.v. S235 te veel doorbuiging van een balk op?\n3. S3: Hoe ga je failliet met € 200.000 winst op papier?\n4. S4: Trekt een balk hol of bol aan de eenzijdig roodheet gestookte kant?",
      corePhysics: "Dit is je nulmeting op de vier belangrijkste assen van de maakindustrie: evenwicht (S1), stijfheid vs. sterkte (S2), cashflow vs. winst (S3) en verhinderde thermische uitzetting (S4).",
      practiceCase: "Er is geen casus in M0 — jouw antwoorden bepalen waar we scherp op moeten focussen in M1 t/m M4.",
      critique: "Check je eigen antwoorden eerlijk:\n• S1: Kracht stijgt omdat verticale component F·cos(α/2) gelijk moet blijven aan 500 kg; vlakkere hoek = kleinere cosinus = grotere schuine trekkracht.\n• S2: NEE. Zelfde E-modulus (~210 GPa), dus exact dezelfde doorbuiging. Alleen profielhoogte (I) helpt.\n• S3: Cashflow-timing: je betaalt materiaal/lonen eerder dan je klant betaalt (werkkapitaaltekort).\n• S4: HOL (korter) door plastisch stuiken bij verhitten en daaropvolgende thermische krimp bij afkoeling.\n\nElke vraag die je fout had of niet op mechanisme kon uitleggen → log hem direct in je Error Log!",
      gate: "Alle 4 vragen uit het hoofd beantwoord en elke denkfout eerlijk gelogd in Popper's Error Log."
    },
    {
      id: "M1",
      phase: "Deel 1 — De Universele Stam",
      title: "Evenwicht, VLS & Krachtenpad",
      stam: ["S1"],
      summary: "Vrijlichaamsschema's, zwaartepuntbepaling en krachtenontbinding bij hijsen en construeren.",
      conjecturePrompt: "Scenario A (De scheve last): Een gelast stalen frame van 2400 kg (4 m lang, zware motorsteun aan de linkerkant) moet nu op de vrachtwagen. Het zwaartepunt staat niet op tekening. De chauffeur heeft haast en wil een korte tweesprong (tophoek 130°) aan de twee buitenste hijsogen haken. Wat gebeurt er fysiek als je hem optilt, en wat beslis jij?",
      corePhysics: "Drie wetten sturen elke hijsklus: ΣFx = 0, ΣFy = 0, ΣM = 0. Een last hangt in rust ALTIJD met zijn zwaartepunt G recht onder de kraanhaak. Bij een tophoek van 130° is de halve hoek 65°, cos(65°) ≈ 0,423 → krachtfactor per streng is 1 / (2 · 0,423) ≈ 1,18× het totale lastgewicht als de last symmetrisch was — en door het scheve zwaartepunt draagt de linker streng nog véél meer!",
      practiceCase: "Test dit direct in het interactieve S1 Hijshoek-Lab (tabblad 'Labs'): kijk wat er gebeurt tussen 60°, 120° en 150° tophoek, en bedenk hoe je het zwaartepunt veilig in de praktijk vindt (bijv. eerst 2 cm lichten met lange strengen of evenaar/spreider).",
      critique: "Als je de chauffeur zijn zin geeft: 1) De 130° tophoek overschrijdt de standaard veilige grens (120°) en verdubbelt de horizontale drukkracht in het frame (knikrisico!). 2) Door het asymmetrische zwaartepunt kantelt het frame direct bij loskomen naar links, waardoor de linker streng een schokbelasting krijgt ver boven de WLL. Oplossing: langere hijskettingen (tophoek ≤ 90°) of een evenaar/spreider, een proeflift van 2-5 cm om kanteling te checken, en verstelbare inkortklauwen om G recht onder de haak te brengen. (Epistemische noot: in het echt altijd WLL-tabellen en hijsvoorschriften aanhouden.)",
      gate: "Zelfstandig VLS tekenen, hijshoekkracht berekenen met F/(2·cos(α/2)) en asymmetrische hijs veilig oplossen."
    },
    {
      id: "M2",
      phase: "Deel 1 — De Universele Stam",
      title: "Spanning, Stijfheid, Buiging & Knik",
      stam: ["S2"],
      summary: "Het keiharde verschil tussen sterkte (Re), stijfheid (E·I) en stabiliteit (Euler-knik & kip).",
      conjecturePrompt: "Een 6 meter lange stalen balk (IPE 200, S235) draagt een machine en buigt 28 mm door; max toegestaan is 12 mm. Je inkoper stelt voor: 'Bestel gewoon S355, dat is 50% sterker, dan buigt hij minder door.' En een slanke kolom van 4 m onder druk: waarop faalt die waarschijnlijk het eerst?",
      corePhysics: "Doorbuiging van een vrij opgelegde ligger: δ = (F · L³) / (48 · E · I). Let op de exponenten: overspanning L zit tot de DERDE macht, profielhoogte h (in I) zit tot de DERDE macht, en vloeigrens Re komt NIET in de formule voor! Bij drukstaven bepaalt Euler-knik Fk = (π² · E · I) / Lk² het bezwijken — ook daar is E·I (niet Re) de baas.",
      practiceCase: "Gebruik het S2 Stijfheid-Lab (tabblad 'Labs') om S235 vs. S355 te vergelijken met het vergroten van de profielhoogte.",
      critique: "De inkoper zit er naast: S355 verlaagt de doorbuiging met 0,0 mm (E is gelijk aan ~210 GPa). Om van 28 mm naar <12 mm te gaan moet E·I minimaal 2,33× groter worden (bijv. van IPE 200 naar IPE 270, of een tussensteunpunt zodat L halveert → doorbuiging wordt 8× kleiner!). De slanke 4 m kolom bezwijkt waarschijnlijk op elastische KNIK (zijdelings uitbuigen) ruim voordat het materiaal de vloeigrens bereikt.",
      gate: "Sterkte vs. stijfheid feilloos scheiden en de invloed van L³ en h³ uit het hoofd kunnen beredeneren."
    },
    {
      id: "M3",
      phase: "Deel 1 — De Universele Stam",
      title: "Geld, Cashflow, Idiot Index & Bottlenecks",
      stam: ["S3"],
      summary: "Waarom een volle fabriek toch geld verliest, en hoe de Idiot Index en Theory of Constraints elke investering sturen.",
      conjecturePrompt: "Je hebt een staalbedrijf. De lasersnijder draait op 60% bezetting, de lasafdeling op 100% (met 3 weken achterstand), en de zetterij op 70%. Een verkoper biedt een 2× snellere lasersnijder aan voor € 350.000. Verdient die machine zichzelf terug? En hoe bereken je de Idiot Index van een gelast frame van 200 kg dat je verkoopt voor € 2.400 (ruw staal € 1,20/kg)?",
      corePhysics: "Theory of Constraints: een uur tijdwinst op een niet-bottleneck (laser) levert € 0 extra omzet op — het creëert alleen meer onderhanden werk (WIP) voor de lasafdeling en vreet cash op. Idiot Index = € 2.400 / (200 kg × € 1,20) = € 2.400 / € 240 = 10.",
      practiceCase: "Reken dit door in het S3 Idiot Index & Cashflow Lab (tabblad 'Labs') en speel met betaaltermijnen van leverancier vs. klant.",
      critique: "De nieuwe lasersnijder is kapitaalvernietiging: je output wordt begrensd door de lasafdeling (bottleneck). Elke euro moet naar het ontlasten van de lassers (betere werkvoorbereiding, slimme mallen, lasvolume reduceren in ontwerp). De Idiot Index van 10 wijst aan waar je moet zoeken: is het verschil (€ 2.160) verspilling (herstelwerk, over-gespecificeerde toleranties) of echte waarde (krappe passingen, enkelstuks, certificering)?",
      gate: "Bottleneck-regel, cashflow-gat en Idiot Index (inclusief nuance) foutloos toepassen."
    },
    {
      id: "M4",
      phase: "Deel 1 — De Universele Stam",
      title: "Warmte, Uitzetting, Krimp & Geleiding",
      stam: ["S4"],
      summary: "Laskrimp, warmstoken/richten en warmtetransport door een gebouwschil (Rc en U-waarde).",
      conjecturePrompt: "Scenario B (De kromme balk): Een 6 m lange kokerligger krijgt aan de bovenzijde een doorlopende hoeklas voor een montageplaat. Na het lassen staat de ligger 14 mm krom. Welke kant op staat hij krom (hol boven of bol boven), en hoe los je dit op met de brander — waar stook je precies?",
      corePhysics: "Laskrimp is verhinderde thermische uitzetting + stollingskrimp: de lasnaad krimpt bij afkoeling en trekt de bovenzijde korter → ligger trekt HOL aan de bovenkant (uiteinden omhoog). Warmstoken om te richten werkt via exact hetzelfde principe aan de TEGENOVERGESTELDE (onder)zijde: een wigvormige stookplek aan de onderzijde stuikt het hete staal en trekt bij afkoeling de onderzijde korter.",
      practiceCase: "Check in het S4 Thermische Uitzetting Lab hoeveel millimeter een 10 m stalen constructie uitzet bij een temperatuurverschil van 15 °C.",
      critique: "De ligger staat hol boven (uiteinden omhoog). Je richt hem door wigvormig (punt naar boven, breed aan de onderzijde) warm te stoken aan de ONDERZIJDE (de lange/bolle kant), nooit boven! Let op metallurgie (S5): niet boven ~650 °C (kersrood) bij standaard constructiestaal en niet afschrikken met water als je martensietvorming wilt voorkomen. Beter nog voor de volgende serie: voorkom de fout door symmetrisch te lassen, voor te spannen of onderbroken (ketting)lassen toe te passen.",
      gate: "Verhinderde uitzetting (stuiken), krimpvolgorde en warmteweerstand R = d/λ uit first principles uitleggen."
    },
    {
      id: "M5",
      phase: "Deel 1 — De Universele Stam",
      title: "Materiaalgedrag, Metallurgie, Vermoeiing & Corrosie",
      stam: ["S5"],
      summary: "IJzer-koolstofdiagram, koolstofequivalent (Ceq), waterstofscheuren, S-N vermoeiing en galvanische corrosie.",
      conjecturePrompt: "1) Een lasser last een dikke S460-plaat in een koude hal zonder voorverwarmen; 24 uur later zit er een scheur naast de las (in de HAZ). Wat is er gebeurd?\n2) Op een aluminium werkschip monteert iemand RVS-bouten direct in de aluminium huid onder water. Wat gebeurt er na 6 maanden?",
      corePhysics: "1) Snelle afkoeling in dik koud staal met hoog Ceq vormt hard, bros martensiet in de HAZ. In combinatie met ingesloten waterstof (uit vocht/roest/olie) en resttrekspanning ontstaan uitgestelde waterstofscheuren (cold cracking).\n2) Galvanische corrosie: twee verschillende metalen in een elektrolyt (zeewater) vormen een batterij; het onedelere metaal (aluminium) offert zich razendsnel op rond de RVS-bout.",
      practiceCase: "Bedenk voor beide gevallen de technische maatregel aan de bron (voorverwarmen/droge elektrode vs. isolerende bussen of zinkanodes).",
      critique: "Waterstofscheuren treden vaak pas uren na het lassen op — daarom keur je kritische lassen in hogesterktestaal pas na 24-48 uur! Voorkomen doe je door: voorverwarmen (vertraagt afkoeling → geen martensiet), schone/droge lasnaad (geen waterstof) en lage-waterstof toevoegmateriaal. Bij het schip vreet het grote kathode-oppervlak of de directe koppeling het aluminium rondom de RVS-bout weg; altijd elektrisch isoleren en kathodische bescherming (anodes) ontwerpen.",
      gate: "Ceq, martensiet, S-N vermoeiing en galvanische corrosie correct koppelen aan praktijkfouten."
    },
    {
      id: "M6",
      phase: "Deel 1 — De Universele Stam",
      title: "Variatie, Tolerantieketens, GD&T & Meten",
      stam: ["S6"],
      summary: "Stack-up analyse, datums, GD&T en meetonzekerheid bij grote staal- en bouwconstructies.",
      conjecturePrompt: "Een 12 meter lang stalen frame wordt in de winter (4 °C in de hal) op exact 12.000 mm gezaagd en gelast. In de zomer wordt het op een warme fabrieksvloer (24 °C) gemonteerd tussen twee bestaande ankers op 12.000 mm. Past het? Hoeveel millimeter scheelt het?",
      corePhysics: "ΔL = α · L0 · ΔT = 12×10⁻⁶ × 12.000 mm × 20 °C = 2,88 mm langer! Voeg daar de tolerantieketen van 4 gekoppelde subframes aan toe en je zit al snel op 5+ mm fout.",
      practiceCase: "Gebruik het S4 Thermische Lab om de uitzetting bij 12 m en ΔT = 20 °C te verifiëren.",
      critique: "Het frame is bijna 3 mm te lang puur door temperatuurverschil — nog los van laskrimp en meetfout! Oplossing in ontwerp (DFM): werk met slobgaten of verstelbare pasplaten op de eindmontage, en kies één hoofd-datum (referentievlak) in plaats van kettingmaatvoering.",
      gate: "Worst-case vs. RSS stack-up, datumkeuze en thermische meetfout kwantificeren."
    },
    {
      id: "M7",
      phase: "Deel 1 — De Universele Stam",
      title: "Vloeistoffen, Gassen & Transport",
      stam: ["S8"],
      summary: "Archimedes, scheepsstabiliteit (G, B, M), stromingsweerstand en vocht-/luchttransport in gebouwen.",
      conjecturePrompt: "1) Scheepsbouw: Een halfgevulde brede ballasttank in een schip — waarom is die gevaarlijker voor de stabiliteit dan een volledig gevulde tank?\n2) Bouwfysica: Een perfect geïsoleerd dak heeft één klein kiertje van 2 mm in de dampremmende folie aan de binnenzijde. Waarom kan dat ene kiertje meer vochtschade geven dan 10 m² dampdoorlatend materiaal?",
      corePhysics: "1) Vrij vloeistofoppervlak (Free Surface Effect): zodra het schip slagzij maakt, stroomt het water naar de lage kant, waardoor het zwaartepunt G verschuift en de virtuele metacenterhoogte GM dramatisch daalt.\n2) Convectief luchttransport verplaatst tot 100× meer waterdamp dan pure dampdiffusie door materiaal.",
      practiceCase: "Analyseer een scheeps-tankindeling (langsschotten halveren de breedte b → effect daalt met b³!) en een luchtdicht dakdetail.",
      critique: "Bij het schip telt de breedte van het vrije oppervlak tot de DERDE macht (I_tank ∝ L · b³). Eén middenschot in de tank halveert b en reduceert het stabiliteitsverlies met factor 8! In de bouw is luchtdichtheid (convectie stoppen) daarom altijd belangrijker dan alleen een hoge Sd-waarde op papier.",
      gate: "Free Surface Effect (b³) en convectief vs. diffuus vochttransport uit first principles uitleggen."
    },
    {
      id: "M8",
      phase: "Deel 1 — De Universele Stam",
      title: "Energie, Vermogen, Beweging & Trillingen",
      stam: ["S7"],
      summary: "Vermogensbalans bij verspanen en voortstuwing, eigenfrequenties en geluidsoverdracht.",
      conjecturePrompt: "1) Tijdens het CNC-frezen van een dunwandige stalen flens begint de machine te gillen en ontstaan er golven op het oppervlak (chatter). De operator verlaagt alleen de voeding — lost dat de oorzaak op?\n2) Waarom helpt een dunne isolatielaag nauwelijks tegen doordreunend contactgeluid van voetstappen op een vloer?",
      corePhysics: "Eigenfrequentie f0 = (1/2π)√(k/m). Chatter ontstaat door lage stijfheid k van opspanning/werkstuk in combinatie met tandpassage-frequentie. Contactgeluid reist via vaste structurele koppeling; alleen massa-veer-massa ontkoppeling (zwevende dekvloer) breekt het krachtenpad.",
      practiceCase: "Bedenk 3 directe ingrepen tegen chatter (opspanning verstevigen, kortere frees, toerental/snijdiepte aanpassen).",
      critique: "Alleen voeding verlagen laat het gereedschap vaak juist wrijven i.p.v. snijden (meer warmte, snellere slijtage) zonder de resonantie op te heffen. Je moet de dynamische stijfheid k verhogen (werkstuk ondersteunen/klemmen, kortere gereedschapshouder) of de toerental-stabiliteitslob kiezen. Voor geluid geldt: zolang er één harde mechanische brug (schroef/rand) is, werkt je veer niet.",
      gate: "Vermogensbalans P = F·v en eigenfrequentie f0 toepassen op verspaning én akoestiek."
    },
    {
      id: "M9",
      phase: "Deel 2 — Domein-Specialisaties",
      title: "Maakindustrie: Bewerken & Maken",
      stam: ["S2", "S4", "S5", "S6", "S7"],
      summary: "Integrale productievolgorde: snijden, zetten (walsrichting/K-factor), lassen, warmstoken en CNC-nabewerken.",
      conjecturePrompt: "Je moet 10 gelaste stalen machineframes (S355) maken met twee parallelle lagerpassingen (H7-tolerantie, vlakheid 0,05 mm). De werkvoorbereider wil eerst alle lagerblokken CNC-nabewerken en daarna aan het frame lassen. Wat gaat er fout en wat is de juiste volgorde?",
      corePhysics: "Lassen introduceert onvermijdelijke krimp en restspanningen (S4) in de orde van millimeters — 20× tot 100× groter dan een H7-passing (0,025 mm)!",
      practiceCase: "Stel de complete bewerkingsvolgorde op: snijden → zetten (let op walsrichting!) → hechten/lassen (symmetrisch) → eventueel spanningsarm gloeien → richten → ALS LAATSTE CNC-nabewerken op de kritische vlakken.",
      critique: "Vooraf CNC-bewerken en daarna lassen is gegarandeerde afkeur. Ook subtiel: als je dikke plaat plasma-snijdt en de snijkant later wilt tappen of frezen, vernielt de martensiet-hardingsrand (S5) je gereedschap. En bij kanten/zetten van S355: buig loodrecht op de walsrichting om scheuren op de buitenradius te voorkomen.",
      gate: "Foutloze productievolgorde opstellen zonder krimp-, hardingsrand- of walsrichtingvalkuilen."
    },
    {
      id: "M10",
      phase: "Deel 2 — Domein-Specialisaties",
      title: "Maakindustrie: Systeem, Mallen & Robotica",
      stam: ["S1", "S3", "S4", "S6", "S7"],
      summary: "Musks 5-stappen algoritme, opspanmallen en wanneer een lasrobot juist geld verbrandt.",
      conjecturePrompt: "Scenario C (De verleidelijke lasrobot): Een robotleverancier rekent voor dat een lasrobot van € 220.000 zich in 14 maanden terugverdient omdat hij 3× sneller last dan een handlasser. Jij produceert 40 verschillende soorten frames in series van 2 tot 5 stuks, en het aangeleverde zetwerk wijkt ±2 mm af. Koop je de robot?",
      corePhysics: "Musks Algoritme: 1. Eisen ter discussie → 2. Schrappen → 3. Vereenvoudigen & stabiliseren → 4. Versnellen → 5. Pas als laatste: automatiseren. Een robot heeft hoge herhaalnauwkeurigheid maar is BLIND voor ±2 mm variatie in het voorwerk (S6).",
      practiceCase: "Bereken de echte cyclustijd inclusief programmeren, malwissel, hechten en nabewerken van misgelaste naden bij seriegrootte 3.",
      critique: "NEE — dit is een klassieke faillissementsval. Bij seriegrootte 2-5 vreet de programmeer- en omsteltijd alle tijdwinst op, en met ±2 mm zetwerk-variatie last de robot naast de naad (tenzij je peperdure seam-tracking toevoegt én je hele voortraject stabiliseert). Automatiseer nooit chaos: stabiliseer eerst je snij-/zetwerk en standaardiseer je frames.",
      gate: "Musks 5-stappen algoritme en echte TCO/terugverdientijd onderbouwen voor een robotinvestering."
    },
    {
      id: "M11",
      phase: "Deel 2 — Domein-Specialisaties",
      title: "Scheepsbouw: Stabiliteit, Romp & Werf",
      stam: ["S1", "S2", "S3", "S5", "S8"],
      summary: "Drijfvermogen, GZ-stabiliteit, langssterkte (hogging/sagging), huidplaat-vervorming en werf-bottlenecks.",
      conjecturePrompt: "Een 24 m stalen werkschip krijgt op het achterdek een zware kraan die niet in het oorspronkelijke ontwerp zat. Noem de drie fysieke gevolgen (stabiliteit, trim/diepgang, rompsterkte) en wat op een scheepswerf meestal de echte bottleneck is.",
      corePhysics: "Extra gewicht hoog achterop: 1) Verhoogt het zwaartepunt G → verlaagt metacenterhoogte GM (minder stabiliteit, S1/S8). 2) Veroorzaakt koplast/achterover trimmen en minder vrijboord achter (S8). 3) Geeft hoge lokale knik-/buigbelasting in dek en langssterkte (S2).",
      practiceCase: "Beoordeel waarom outfitting (leidingen/kabels inbouwen vóór secties worden dichtgelast) de doorlooptijd op een werf halveert (S3).",
      critique: "Een zware kraan hoog op het dek is dubbel gevaarlijk zodra de kraan een last over boord zwenkt: de last werkt dan aan de kraantop (extreem hoog virtueel zwaartepunt G!). Op de werf is het dok / de helling bijna altijd de bottleneck — alles wat je in voorgemonteerde secties kunt afbouwen bespaart dure doktijd.",
      gate: "Stabiliteit (GM), langssterkte en werf-bottleneck integraal beoordelen."
    },
    {
      id: "M12",
      phase: "Deel 2 — Domein-Specialisaties",
      title: "Bouwfysica & Bouwkunde: Schil & Details",
      stam: ["S1", "S2", "S3", "S4", "S7", "S8"],
      summary: "Warmte, vocht, luchtdichtheid, geluid en draagstructuur samengebracht op het kritische bouwdetail.",
      conjecturePrompt: "Een stalen balkonligger steekt vanuit een warme woning ononderbroken door de geïsoleerde gevel naar buiten. Welke drie bouwfysische problemen ontstaan direct binnen rond deze ligger in de winter?",
      corePhysics: "Staal heeft een warmtegeleiding λ ≈ 50 W/(m·K) — ruim 1.400× hoger dan minerale wol (λ ≈ 0,035 W/(m·K)). De balk is een enorme koelvin (koudebrug, S4).",
      practiceCase: "Ontwerp de thermische onderbreking (isokorf / druk- en trekstaven in RVS met isolatieblok) en controleer krachtsafdracht (S1/S2).",
      critique: "1) Enorm warmteverlies (koudebrug). 2) De binnenzijde van de stalen balk daalt onder het dauwpunt van de binnenlucht → oppervlaktecondensatie en schimmelvorming (S8). 3) Inwendige condensatie en corrosie in de gevelspouw (S5). Oplossing: de draagconstructie thermisch onderbreken (bijv. RVS-anker met lagere λ ≈ 15 W/(m·K) en minimale doorsnede + isolatiekern) of het balkon op eigen kolommen buiten de schil zetten.",
      gate: "Warmte-, vocht-, lucht- en constructierisico's in één bouwdetail foutloos opsporen."
    },
    {
      id: "M13",
      phase: "Deel 3 — Eindexamen",
      title: "De Integrale Ondernemerscasus",
      stam: ["S1", "S2", "S3", "S4", "S5", "S6", "S7", "S8"],
      summary: "End-to-end verdediging van ontwerp, maakbaarheid, toleranties, contractrisico en cashflow op een multidisciplinair project.",
      conjecturePrompt: "Kies je eigen eindexamen-project (een stalen werkschip, een prefab staal-bouwkundige bedrijfshal, of een nieuwe productielijn in een maakbedrijf) en schrijf een 1-pagina First-Principles plan dat alle 8 stam-principes (S1–S8) dekt.",
      corePhysics: "Alle 8 fundamenten tegelijk zonder tegenstrijdigheden.",
      practiceCase: "Verdedig dit plan tegen kritiek in een echte sessie (met AI of een vakgenoot) en toets minstens één onderdeel in de echte wereld voor Mastery Niveau 4.",
      critique: "Check of je plan nergens leunt op 'dat komt later wel': zijn de krachtenpaden (S1/S2), warmte/vocht (S4/S8), materiaalkeuze (S5), toleranties (S6), trillingen (S7) én cashflow/contractrisico (S3) expliciet doorgerekend?",
      gate: "Alle modules M0–M12 afgerond en integraal plan zonder kritieke fouten verdedigd."
    }
  ],

  domains: {
    maakindustrie: {
      title: "Maakindustrie & Staalbouw",
      lead: "Van vrijlichaamsschema en laskrimp tot CNC-verspaning, robotisering en harde fabriekseconomie.",
      groups: [
        {
          name: "A. Engineering — Wat moet het zijn?",
          items: [
            { tak: "Statica & Constructieleer", stam: ["S1", "S2"], kern: "Krachtenpad naar de grond, VLS, buigmomenten, knik, kip, excentriciteit." },
            { tak: "Verbindingstechniek (Bout & Las)", stam: ["S1", "S2", "S5"], kern: "Afschuiving, stuik, voorspanning, wrijving vs. glijden. Wanneer is lassen het probleem i.p.v. de oplossing?" },
            { tak: "Vermoeiing & Breuk", stam: ["S2", "S5"], kern: "S-N curves, kerfwerking bij lassen (waar constructies écht op bezwijken, ver onder de vloeigrens)." },
            { tak: "Maakbaar Ontwerpen (DFM)", stam: ["S1", "S3", "S6"], kern: "Welk onderdeel kan weg? Minimaliseren van lasvolume, toleranties en instelwerk." }
          ]
        },
        {
          name: "B. Maken — Hoe krijgt het zijn vorm?",
          items: [
            { tak: "Hijsen, Koppelen & Veiligheid", stam: ["S1", "S2"], kern: "Zwaartepunt in de praktijk, hijshoeken, dynamische schokbelasting, evenaar/spreider." },
            { tak: "Thermisch Snijden", stam: ["S4", "S5", "S6"], kern: "Kerf, hardingsranden (martensiet bij nabewerking/lassen), walshuid en roest." },
            { tak: "Zetten, Kanten & Walsen", stam: ["S2", "S5", "S6"], kern: "K-factor, terugvering (springback), minimale buigradius en walsrichting." },
            { tak: "Lassen & Warmstoken/Richten", stam: ["S4", "S5"], kern: "Warmte-inbreng Q, HAZ, krimp, Ceq, waterstofscheuren en gecontroleerd stuiken." },
            { tak: "CNC-Verspanen & Meten", stam: ["S2", "S6", "S7"], kern: "Snijkrachten, opspanstijfheid (chatter), thermische drift, GD&T en datums." }
          ]
        },
        {
          name: "C. Systeem & Ondernemen",
          items: [
            { tak: "Procesflow & Bottlenecks", stam: ["S3", "S6"], kern: "Doorlooptijd, WIP, omsteltijd, hal-lay-out. Winst buiten de bottleneck is een illusie." },
            { tak: "Mallen & Robotisering", stam: ["S3", "S6", "S7"], kern: "Musks 5-stappen algoritme, blindheid voor slecht voorwerk, echte terugverdientijd." },
            { tak: "Kostprijs, Verkoop, Cash & Mensen", stam: ["S3"], kern: "Idiot Index, contractrisico, betalingscondities, incentives en leverage." }
          ]
        }
      ],
      leaves: "EN 1993 (Eurocode 3), EN 1090, ISO 3834, ISO 5817, ISO 9606, WPS/WPQR, ISO 13920, ISO 2768, CE/ISO 10218, CAD/CAM/FEA."
    },
    scheepsbouw: {
      title: "Scheepsbouw",
      lead: "Drijvende constructiebouw in een agressief milieu: deelt S1–S7 met de maakindustrie, met S8 als beslissende uitbreiding.",
      groups: [
        {
          name: "A. Hydrostatica & Hydrodynamica",
          items: [
            { tak: "Drijfvermogen & Trim", stam: ["S1", "S8"], kern: "Archimedes (FA = ρ·g·V), waterverplaatsing, zoet vs. zout water, gewichts- en zwaartepuntsberekening." },
            { tak: "Intact & Lekstabiliteit", stam: ["S1", "S8"], kern: "G, B, M, metacenterhoogte GM, GZ-curve en vrij vloeistofoppervlak (b³)." },
            { tak: "Rompweerstand & Voortstuwing", stam: ["S7", "S8"], kern: "Wrijvings- vs. golfweerstand (Froude-getal), cavitatie, schroefrendement." }
          ]
        },
        {
          name: "B. Scheepsconstructie & Werf",
          items: [
            { tak: "Langs- en Dwarssterkte", stam: ["S1", "S2"], kern: "Schip als kokerligger op golven (hogging/sagging), spanten, wrangen, waterdichte schotten." },
            { tak: "Materialen, Corrosie & Scheepslassen", stam: ["S4", "S5", "S6"], kern: "Grade A/AH36, aluminium, galvanische corrosie, anodes, dunne huidplaten zonder knik lassen." },
            { tak: "Werfproces, Sectiebouw & Contracten", stam: ["S3", "S6"], kern: "Outfitting vóór koppelen, doktijd als bottleneck, mijlpaalbetalingen en gewichtsgaranties." }
          ]
        }
      ],
      leaves: "Lloyd's Register, DNV, Bureau Veritas, SOLAS, MARPOL, ISO 12215, ES-TRIN, Rhino/Orca3D, Delftship, NAPA."
    },
    bouwfysica: {
      title: "Bouwfysica & Bouwkunde",
      lead: "Krachten veilig naar de fundering (S1, S2) én warmte (S4), vocht/lucht (S8) en geluid (S7) beheersen in de schil.",
      groups: [
        {
          name: "A. Bouwfysica — De Gebouwschil",
          items: [
            { tak: "Warmtetransport & Koudebruggen", stam: ["S4"], kern: "λ-waarde, R = d/λ, U-waarde, thermische massa, lineaire Ψ-waarde en oververhitting." },
            { tak: "Vochttransport & Condensatie", stam: ["S4", "S8"], kern: "Relatieve vochtigheid, dauwpunt, Sd-waarde, Glaser-methode, capillariteit." },
            { tak: "Luchtdichtheid & Ventilatie", stam: ["S4", "S8"], kern: "Convectief vochttransport (100× groter dan diffusie), wind/schoorsteeneffect, WTW." },
            { tak: "Akoestiek & Geluid", stam: ["S7"], kern: "Lucht- vs. contactgeluid, massawet, massa-veer-massa ontkoppeling, flankering." }
          ]
        },
        {
          name: "B. Bouwkunde & Bouwproces",
          items: [
            { tak: "Draagstructuur & Materialen", stam: ["S1", "S2", "S5"], kern: "Belastingen, stabiliteitswanden, beton (druk vs. wapening), staal (brand), hout (vocht/kruip)." },
            { tak: "Detaillering & Prefab vs. Bouwplaats", stam: ["S3", "S4", "S6", "S8"], kern: "Kozijn-gevel-dakrand aansluitingen, toleranties, faalkosten en Total Cost of Ownership." }
          ]
        }
      ],
      leaves: "Bbl, Eurocodes (EN 1990–1999), NEN 1068, NEN 2778, NEN 5077, BENG, Revit/BIM, WUFI, THERM."
    }
  },

  starterBooks: [
    {
      id: "book-goal",
      title: "The Goal",
      author: "Eliyahu Goldratt",
      domain: "Maakindustrie",
      stam: ["S3"],
      status: "Te lezen",
      core: "Output van een fabriek wordt uitsluitend bepaald door de bottleneck (Theory of Constraints).",
      critique: "Gaat uit van relatief stabiele productmix; bij extreem wisselend enkelstuks verschuift de bottleneck continu."
    },
    {
      id: "book-structures",
      title: "Structures: Or Why Things Don't Fall Down",
      author: "J.E. Gordon",
      domain: "Constructieleer",
      stam: ["S1", "S2", "S5"],
      status: "Te lezen",
      core: "Intuïtieve first-principles uitleg van spanning, rek, stijfheid, scheurgroei en waarom constructies breken.",
      critique: "Kwalitatief sterk, maar moet aangevuld worden met kwantitatieve VLS- en knikberekeningen."
    },
    {
      id: "book-infinity",
      title: "The Beginning of Infinity",
      author: "David Deutsch",
      domain: "Epistemologie",
      stam: ["S1", "S3"],
      status: "Te lezen",
      core: "Goede verklaringen zijn 'hard to vary'; alle kennis groeit via conjecture & criticism.",
      critique: "Filosofisch raamwerk — moet actief vertaald worden naar concrete natuurkundige en zakelijke toetsen."
    },
    {
      id: "book-ship",
      title: "Basic Ship Theory",
      author: "Rawson & Tupper",
      domain: "Scheepsbouw",
      stam: ["S1", "S2", "S7", "S8"],
      status: "Te lezen",
      core: "Standaardwerk voor hydrostatica, stabiliteit (GM/GZ), langssterkte en hydrodynamica.",
      critique: "Theoretisch zwaar; direct koppelen aan echte werf- en stabiliteitscasussen."
    },
    {
      id: "book-bouwfysica",
      title: "Bouwfysica",
      author: "A.C. van der Linden",
      domain: "Bouwfysica",
      stam: ["S4", "S7", "S8"],
      status: "Te lezen",
      core: "Warmte-, vocht-, lucht- en geluidstransport in gebouwconstructies.",
      critique: "Let op vereenvoudigde stationaire modellen (zoals Glaser); dynamisch vochtgedrag vereist soms WUFI."
    }
  ],

  glossary: [
    {
      term: "Kracht (F) & Newton (N)",
      stam: "S1",
      plain: "Een duw of trek op een voorwerp. 1 kilogram op aarde trekt door de zwaartekracht met ongeveer 10 Newton (precies 9,81 N) omlaag.",
      example: "Een stalen balk van 1000 kg trekt met ca. 10.000 N (10 kN) naar beneden."
    },
    {
      term: "Moment (M) / Hefboomwerking",
      stam: "S1",
      plain: "Een draaikracht: kracht maal de loodrechte afstand tot het draaipunt (M = F × arm). Hoe langer de arm, hoe groter het draaieffect.",
      example: "Een vastgeroeste bout krijg je met een korte sleutel niet los, maar met een lange pijp erop wel — zelfde spierkracht, grotere arm."
    },
    {
      term: "Vrijlichaamsschema (VLS)",
      stam: "S1",
      plain: "Een simpele schets waarin je één onderdeel helemaal 'losknipt' uit zijn omgeving en alle krachten die erop duwen of trekken als pijlen tekent.",
      example: "Bij een hangende balk teken je de balk alleen, met één pijl omlaag (gewicht) en twee schuine pijlen omhoog (de hijskettingen)."
    },
    {
      term: "Zwaartepunt (G)",
      stam: "S1",
      plain: "Het denkbeeldige balanspunt waarin je al het gewicht van een voorwerp kunt samenballen. Een hangend voorwerp draait altijd totdat G recht onder de haak hangt.",
      example: "Een hamer balanceert niet in het midden van de steel, maar vlak bij de zware stalen kop."
    },
    {
      term: "WLL (Working Load Limit)",
      stam: "S1",
      plain: "De maximale veilige werkbelasting die een hijsketting, strop of sluiting volgens de fabrikant mag dragen (met ingebouwde veiligheidsfactor).",
      example: "Een ketting met WLL 2000 kg mag nooit met 2500 kg belast worden — ook niet als de last zelf maar 1500 kg weegt maar de hijshoek te vlak is."
    },
    {
      term: "Stijfheid vs. Sterkte",
      stam: "S2",
      plain: "Stijfheid is hoeveel kracht het kost om iets een stukje om te buigen terwijl het nog terugveert. Sterkte is hoeveel kracht het aankan voordat het blijvend verbuigt of breekt.",
      example: "Glas is heel stijf (buigt nauwelijks), maar niet taai/sterk onder schok. Een elastiek is slap (lage stijfheid), maar rekt ver uit voordat het knapt."
    },
    {
      term: "Vloeigrens (Re) — bijv. S235 vs. S355",
      stam: "S2",
      plain: "De spanning (in MPa = N/mm²) waarbij staal stopt met terugveren en BLIJVEND krom blijft staan ('vloeien'). S235 vloeit bij 235 MPa; S355 pas bij 355 MPa.",
      example: "Buig een paperclip een klein beetje → hij veert terug (onder vloeigrens). Buig hem verder → hij blijft krom (voorbij vloeigrens)."
    },
    {
      term: "Elasticiteitsmodulus (E-modulus)",
      stam: "S2",
      plain: "De intrinsieke materiaalstijfheid: hoe stug het materiaal zelf aanvoelt zolang het elastisch terugveert. Voor vrijwel alle staalsoorten (S235, S355, S460) is E vrijwel gelijk (~210 GPa).",
      example: "Daarom buigt een S355-balk precies even ver door als een S235-balk van dezelfde vorm. Aluminium heeft E ≈ 70 GPa en buigt dus 3× zo ver door als staal."
    },
    {
      term: "Oppervlaktetraagheidsmoment (I)",
      stam: "S2",
      plain: "De vormstijfheid van een profiel: hoe slim het materiaal ver weg van het midden is geplaatst. De hoogte van een balk telt tot de DERDE macht mee (h³).",
      example: "Leg een plastic liniaal plat → je buigt hem met één vinger. Zet dezelfde liniaal op zijn kant → je krijgt hem amper bewogen. Zelfde materiaal, enorme I."
    },
    {
      term: "Knik (Euler-knik)",
      stam: "S2",
      plain: "Het plotseling zijdelings uitbuigen van een slanke staaf of kolom waarop gedrukt wordt — lang voordat het materiaal echt geplet wordt.",
      example: "Duw op de uiteinden van een rechtopstaande plastic liniaal of rietje: hij knakt ineens opzij."
    },
    {
      term: "Cashflow vs. Winst",
      stam: "S3",
      plain: "Winst is een rekensom op papier (verkoopfacturen minus kosten). Cashflow is het echte geld dat op een bepaald moment je bankrekening op en af stroomt.",
      example: "Je verkoopt een machine voor € 100.000 (winst op papier € 20.000), maar je moet € 60.000 staal nu betalen en je klant betaalt pas over 90 dagen → je rekening staat leeg."
    },
    {
      term: "Werkkapitaal",
      stam: "S3",
      plain: "Het geld dat tijdelijk 'vastzit' in voorraad, onderhanden werk (half-affe machines) en nog niet betaalde klantfacturen.",
      example: "Hoe harder een maakbedrijf groeit met lange betaaltermijnen, hoe meer werkkapitaal het nodig heeft om rekeningen te blijven betalen."
    },
    {
      term: "Idiot Index",
      stam: "S3",
      plain: "De verhouding tussen de eindprijs van een product en de kale prijs van de ruwe grondstoffen erin (Eindprijs / Grondstofprijs).",
      example: "Een frame van 100 kg staal (€ 120 grondstof) dat € 2.400 kost heeft een Idiot Index van 20. Dat wijst aan waar je moet onderzoeken of het proces onnodig duur is."
    },
    {
      term: "Bottleneck (Theory of Constraints)",
      stam: "S3",
      plain: "De ene schakel in je fabriek of werf met de laagste capaciteit die het tempo van de hele keten bepaalt.",
      example: "Als je lasafdeling maar 5 frames per week aankan, levert een snellere zaagmachine van 50 frames per week nul extra omzet op — alleen een grotere stapel staal."
    },
    {
      term: "Thermische uitzetting (ΔL) & Stuiken",
      stam: "S4",
      plain: "Warm staal wil groter worden (ΔL = α · L0 · ΔT). Als koud omliggend staal dat blokkeert, wordt het zachte hete staal in elkaar gedrukt (stuiken). Bij afkoelen krimpt die plek dan KORT.",
      example: "Daarom trekt een balk altijd HOL aan de kant waar je gelast of roodheet gestookt hebt."
    },
    {
      term: "Warmtegeleiding (λ) & R-waarde / U-waarde",
      stam: "S4",
      plain: "λ (lambda) geeft aan hoe makkelijk warmte door een materiaal stroomt (staal ≈ 50, isolatiewol ≈ 0,035). R = d/λ is de isolatieweerstand (hoger = beter); U ≈ 1/R is het warmteverlies (lager = beter).",
      example: "Een stalen lepel in hete thee wordt direct heet (hoge λ); een houten lepel blijft koel (lage λ)."
    },
    {
      term: "HAZ (Warmtebeïnvloede Zone)",
      stam: "S5",
      plain: "De strook staal vlak naast een las of snijkant die niet is gesmolten, maar wél zo heet werd dat de kristalstructuur van het staal veranderde.",
      example: "Scheuren ontstaan vaak niet midden in de las, maar precies in deze HAZ-strook ernaast."
    },
    {
      term: "Martensiet & Koolstofequivalent (Ceq)",
      stam: "S5",
      plain: "Als koolstofrijk/sterk staal (hoog Ceq) na het lassen te snel afkoelt, vormt zich martensiet: een keiharde maar glas-brosse kristalstructuur die makkelijk scheurt.",
      example: "Daarom moet je dik S460-staal voorverwarmen voor het lassen: zo koelt het trager af en blijft het taai."
    },
    {
      term: "Vermoeiing (S-N curve)",
      stam: "S5",
      plain: "Het langzaam groeien van een microscheur tot plotselinge breuk door duizenden of miljoenen kleine herhaalde belastingen — ver onder de normale vloeigrens.",
      example: "Een paperclip één keer buigen breekt hem niet; tien keer heen en weer buigen breekt hem moeiteloos."
    },
    {
      term: "Galvanische corrosie",
      stam: "S5",
      plain: "Versnelde roest/invreting wanneer twee verschillende metalen (bijv. aluminium en RVS) elkaar raken in water/zeewater: ze vormen samen een kleine batterij waarbij het minst edele metaal wegvreet.",
      example: "Daarom zitten er zink- of aluminiumblokjes (anodes) onder een stalen schip: die offeren zich op zodat de romp heel blijft."
    },
    {
      term: "Tolerantieketen (Stack-up) & Datum",
      stam: "S6",
      plain: "Kleine toegestane maatafwijkingen van losse delen kunnen bij elkaar optellen zodat het geheel niet meer past. Een datum is het ene vaste referentievlak vanaf waar je alles meet.",
      example: "5 tegels die elk 1 mm te groot zijn, komen samen 5 mm te breed uit voor het kozijn."
    },
    {
      term: "Chatter & Eigenfrequentie (f0)",
      stam: "S7",
      plain: "Elk voorwerp heeft een natuurlijke trillingsfrequentie (f0). Als de tikken van een draaiende frees precies op dat ritme vallen, gaat het geheel heftig meezingen en gillen (chatter).",
      example: "Zoals een schommel die steeds hoger gaat als je op precies het juiste moment een klein duwtje geeft."
    },
    {
      term: "Wet van Archimedes & Metacenterhoogte (GM)",
      stam: "S8",
      plain: "Een schip blijft drijven omdat de opwaartse kracht gelijk is aan het gewicht van het verplaatste water. GM is de maat voor hoe sterk een schip zichzelf weer rechtop drukt als het scheef gaat.",
      example: "Zet je zware lading hoog op het dek, dan wordt GM kleiner en voelt het schip 'rank' (wiebelig) aan — net als een topzware kano."
    },
    {
      term: "Dauwpunt & Dampdiffusie (Sd-waarde)",
      stam: "S8",
      plain: "Warme lucht kan veel meer onzichtbare waterdamp vasthouden dan koude lucht. Koelt vochtige lucht af tot het dauwpunt, dan wordt damp weer vloeibaar water (condens). Sd geeft aan hoe dampdicht een folie is.",
      example: "Een koud blikje cola uit de koelkast wordt buiten nat: de warme kamerlucht koelt tegen het blikje af tot onder het dauwpunt."
    }
  ]
};

