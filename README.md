# Körkort Teori B

## Bilder i frågorna

Vägmärkesbilderna kommer från Transportstyrelsen. PNG-originalen finns lokalt i `assets/road-signs/` och fungerar även offline. `assets/road-signs/sources.json` kopplar bilderna till frågornas id, märkeskod och källans sida och bildfil. Riktning och hastighet har valts för respektive fråga; originalbilderna har inte ritats om. Tidstavlorna i frågorna 819–825 är egna läsbara exempel enligt T6/T18, sammansatta med officiella huvudmärken. Originalet `t6-1.png` bevaras som källreferens men visas inte, eftersom vita siffror på vit bakgrund ger otillräcklig kontrast.

Transportstyrelsen tillåter fri användning av vägmärkesfiler och önskar att de används i sitt rätta sammanhang: https://www.transportstyrelsen.se/sv/om-oss/pressrum/pressbilder/

De 29 trafiksituationerna är egna schematiska SVG-illustrationer, inte officiella provbilder. Fordon, etiketter och kontrast har förbättrats, och vägmärken i schemana använder samma officiella bildfiler. Frågetexter, svar och förklaringar har inte ändrats eller faktagranskats i denna bilduppdatering.

## Parkering – utökad frågebank

445 frågor totalt, varav 97 med bilder. 40 nya frågor (id 800–839), varav 36 med bilder, behandlar lastplats, taxiplats, på- och avstigning, avgift, boendetillstånd, laddplats, P-skiva, tidsangivelser, datumparkering, utsträckning och områdesmärken. Knappen **Parkering · skyltar och situationer** startar ett slumpat pass med 20 frågor för valda behörigheter. Frågorna ingår också i dagens träning, relevanta ämnen och övningsprov via befintliga ämneskvoter.

Varje ny fråga har `sources` och `checkedAt` (2026-12-11). Källorna visas efter svar i träningsläget och vid genomgång av fel; de visas inte under ett pågående övningsprov. Förklaringarna finns offline, men externa källsidor kräver internet. Frågorna är egna övningsfrågor, inte myndigheternas provfrågor. Tidigare frågor och sparade framsteg behåller sina id:n.

Kontroller: `node --test tests/parking.test.js` samt `node --check app.js`, `node --check questions.js` och `node --check sw.js`.

## Om appen
Statisk PWA på svenska. Inga konton eller externa bibliotek. Egna övningsfrågor, inte Trafikverkets provbank. Startbanken innehåller 112 frågor inklusive beräkningsvarianter. Inte heltäckande eller individuellt faktagranskad.

## GitHub Pages
1. Skapa ett GitHub-repository och ladda upp filerna i rotmappen.
2. Settings → Pages → Deploy from a branch → main → / (root) → Save.
3. Öppna den publicerade HTTPS-adressen i mobilen. Installera via webbläsarens meny. Första besöket kräver nätverk.

Lokalt: `python -m http.server 8000` och öppna localhost:8000. Studietid räknas när ett frågepass visas och sidan är synlig, även vid inaktivitet. Övningsprovet använder 50 minuter aktiv visning, inte väggklocka. Fem frågor räknas inte. Frågebanken är obalanserad och inte en exakt provsimulering.

Lägg till frågor i questions.js med unika numeriska id, category, question, options, answer (nollbaserat), explanation. Behåll gamla id. Ändra CACHE-version i sw.js vid publicering av ändringar. Exportera lokala data regelbundet. Ingen synkronisering mellan enheter.

Källor: https://www.trafikverket.se/korkort/ta-korkort/personbil-och-latt-lastbil/ och https://www.transportstyrelsen.se/sv/vagtrafik/ . Kontrollera regeländringar före publicering.

## Version 2 – lugn träning
152 frågor, varav 13 med egna schematiska illustrationer. 57 repetitiva räknevarianter från v1 har tagits bort. Välj 5, 10 eller 20 frågor; dagens riktmärke är frivilligt. Pausa och återuppta, slumpad svarsordning, ämnesvariation och enkel intervallrepetition. Studietiden i träningsläge räknas när sidan är synlig och senast aktiv inom 90 sekunder. Provets timer räknar synlig provtid, inte officiell oavbruten provtid.

Mål: 2 000 redaktionellt granskade frågor, inte automatiska omskrivningar. Frågor och schematiska skyltar behöver individuell faktagranskning. Källor för granskning:
- https://www.transportstyrelsen.se/sv/vagtrafik/trafikregler-och-vagmarken/vagmarken/
- https://www.transportstyrelsen.se/sv/vagtrafik/trafikregler-och-vagmarken/trafikregler/Generella-trafikregler/
- https://www.trafikverket.se/korkort/ta-korkort/personbil-och-latt-lastbil/

Vid uppgradering behålls historik på samma webbursprung; ett pågående pass med borttagna frågor avslutas.

## Version 3 – rättningar
- Övningsprovet: 70 frågor fördelade per ämne (kvoter i `EXAM_QUOTA` i app.js; saknas frågor i ett ämne fylls resten slumpmässigt), nedräkning, översikt 1–70, markera fråga, hoppa över, lämna in. Klockan går även på startsidan så länge appen syns.
- Dagens träning startar inte längre ett pågående prov av misstag – den frågar först.
- Resultatsidan visar bild, ditt svar och rätt svar.
- Repetition: upp till hälften av dagens frågor är mogna repetitionsfrågor; egen knapp "Dags att repetera".
- Statistik per ämne (senaste 30 svaren), "säkra" frågor och "Redo för provet?" (tre godkända prov i rad).
- Sparar till localStorage var 10:e sekund under tidtagning i stället för varje sekund.
- Service worker: ny version visas med knappen "Uppdatera". Höj fortfarande `CACHE` i sw.js vid varje publicering.
- Importerad säkerhetskopia valideras och all text escapas.
- Tangentbord 1–3 / Enter / ←, skärmläsaruppläsning av svaret, aktiv flik i menyn, kompakt rubrik under frågor.
- Svaga ämnen: Dagens träning väljer ämnen viktat efter andel rätt (senaste 30 svaren, minst 5 svar). Vikt 0,5–2, så alla ämnen kommer med. När ett ämnes osedda frågor är slut används sedda frågor med lägst nivå. Knappen "Träna svagaste ämnet" ger 10 frågor ur ämnet med lägst andel rätt (under 85 %). Provet påverkas inte.

## Frågebank v4
289 frågor (tidigare 152): +140 nya, varav 23 vägmärken och 17 trafiksituationer med egna schematiska bilder (totalt 53 bildfrågor). Nya ämnen: hastighetsgränser, släp och B96, stanna/parkera, motortrafikled, spårvagn, belysning, alkoholgränser, narkotika, handledare och övningskörning, viltolyckor och L-ABC, besiktning, försäkring, dubbdäck m.m. Tre restidsfrågor (id 83, 98, 112) är borttagna. Nya id börjar på 400. Nya frågor har distraktorer av liknande längd som rätt svar. Faktagranska före publicering – regler ändras.

## Motorcykel (A) – v5
- Välj behörighet på startsidan eller i inställningarna: B, A eller båda (`state.licenses`).
- Varje fråga har `licenses`: `["A","B"]` (gemensam), `["B"]` (bara bil) eller `["A"]` (bara MC). Frågor utan fältet räknas som gemensamma.
- 405 frågor: 231 gemensamma, 58 bara bil, 113 bara MC (+3 MC-relaterade som gäller båda). Pool A = 347, pool B = 292.
- MC-regler kontrollerade mot Transportstyrelsen: mönsterdjup 1 mm, inget vinterdäckskrav, besiktning 48/24 månader, en passagerare på avsedd plats, förare minst 18 år för passagerare, huvudskydd för barn under 7 år, släp max 125 cm brett.
- Övningsprov per behörighet (70 frågor, 50 min, 52 av 65 – samma format som Trafikverkets prov för A och B). Historik och "Redo för provet?" visas per behörighet.
- Dagens träning, ämnen, bildfrågor, repetition och statistik använder bara frågor för valda behörigheter.

## Granskning och förklaringar – december 2026
- Alla 445 frågor har gåtts igenom (2026-12-11): svar, formuleringar, aktualitet och att bild och text hör ihop. Rättade: 2 (väjningsplikt), 268 (gul sicksacklinje), 295 och 297 (däck), 418 och 421 (Återvändsväg), 420 och 475 (mötesplats: parkeringsförbud, inte stoppförbud), 454 (omkörning till höger, tvetydigt alternativ borttaget), 414 och 449 (släp 80 km/h, 40 km/h för vissa obromsade släp), 618 (kunskapsprovet gäller ett år). Ändrade frågor har `sources` och `checkedAt`.
- Varje fråga har fältet `why`: en kort förklaring per felaktigt alternativ (`null` för rätt svar). Efter ett felsvar visas varför det valda svaret är fel och regeln. I övningsprovet visas det först i resultatgenomgången.
- Knappen **Rapportera fel** finns vid varje fråga och i genomgången av fel. Rapporten innehåller frågans nummer, text, alternativ och ditt svar och öppnas som ett ärende på GitHub eller kopieras. Under övningsprovet avslöjar rapporten inte rätt svar.
- Granskningen är redaktionell, inte en myndighetsgranskning. Kontrollera regeländringar före publicering.
- Kontroller: `node --test tests/`.
