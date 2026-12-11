const QUESTIONS = [
  {
    "id": 1,
    "category": "Trafikregler",
    "question": "Vad innebär stopplikt?",
    "options": [
      "Sakta bara ner",
      "Stanna helt",
      "Tuta och kör"
    ],
    "answer": 1,
    "explanation": "Du måste stanna helt före stopplinjen eller infarten.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Att bara sakta ner räcker inte – stopplikt kräver att hjulen står helt still.",
      null,
      "Ljudsignal ger ingen rätt att köra och ersätter aldrig stoppet."
    ]
  },
  {
    "id": 2,
    "category": "Trafikregler",
    "question": "Vad innebär väjningsplikt?",
    "options": [
      "Du har företräde",
      "Alltid stanna i tio sekunder",
      "Lämna företräde, vid behov genom att sakta ner eller stanna"
    ],
    "answer": 2,
    "explanation": "Väjningsplikt betyder att du ska lämna företräde åt andra genom att i god tid sakta ner eller stanna, så att de kan fortsätta utan att behöva bromsa eller väja.",
    "licenses": [
      "A",
      "B"
    ],
    "checkedAt": "2026-12-11",
    "why": [
      "Det är tvärtom: den som har väjningsplikt ska lämna företräde.",
      "Det finns ingen tidsregel. Du stannar bara om det behövs för att lämna företräde.",
      null
    ]
  },
  {
    "id": 3,
    "category": "Trafikregler",
    "question": "Vad gäller i en oskyltad korsning utan andra särskilda regler?",
    "options": [
      "Störst bil först",
      "Vänsterregeln",
      "Högerregeln"
    ],
    "answer": 2,
    "explanation": "Lämna företräde åt trafik från höger.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Fordonets storlek påverkar aldrig vem som har företräde.",
      "Det finns ingen vänsterregel i Sverige – det är trafik från höger som har företräde.",
      null
    ]
  },
  {
    "id": 4,
    "category": "Trafikregler",
    "question": "Vem lämnar du företräde åt vid infart i en cirkulationsplats?",
    "options": [
      "Bara bussar",
      "Ingen",
      "Trafik i cirkulationen"
    ],
    "answer": 2,
    "explanation": "Infart har väjningsplikt mot trafik i cirkulationen.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Väjningsplikten gäller alla fordon i cirkulationen, inte bara bussar.",
      "Vid infart ska du väja för den som redan kör i cirkulationen.",
      null
    ]
  },
  {
    "id": 5,
    "category": "Trafikregler",
    "question": "När ska du ge tecken vid utfart ur en cirkulationsplats?",
    "options": [
      "Efter utfarten",
      "Före utfarten",
      "Aldrig"
    ],
    "answer": 1,
    "explanation": "Visa högertecken i god tid.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Tecknet ska ges innan du kör ut, så att andra hinner förstå din avsikt.",
      null,
      "Du ska alltid visa högertecken när du lämnar cirkulationsplatsen."
    ]
  },
  {
    "id": 6,
    "category": "Trafikregler",
    "question": "Vad gör du vid rött trafikljus?",
    "options": [
      "Stannar",
      "Kör om vägen är fri",
      "Ökar farten"
    ],
    "answer": 0,
    "explanation": "Rött innebär stopp.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Rött betyder stopp även om korsningen verkar fri.",
      "Att öka farten mot rött är både förbjudet och farligt."
    ]
  },
  {
    "id": 7,
    "category": "Trafikregler",
    "question": "Vad betyder gult fast trafikljus?",
    "options": [
      "Öka farten",
      "Parkera",
      "Stanna om det kan ske säkert"
    ],
    "answer": 2,
    "explanation": "Gult innebär stopp om du kan stanna säkert.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Gult betyder stopp om du kan stanna säkert – inte att du ska hinna före rött.",
      "Trafiksignalen säger ingenting om parkering.",
      null
    ]
  },
  {
    "id": 8,
    "category": "Trafikregler",
    "question": "Vad gäller om en polis ger tecken som strider mot trafikljuset?",
    "options": [
      "Följ ljuset",
      "Följ bilen framför",
      "Följ polisens tecken"
    ],
    "answer": 2,
    "explanation": "Polisens anvisning har företräde.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Polisens tecken går före trafiksignaler, vägmärken och trafikregler.",
      "Du ansvarar själv – andra förares agerande ger ingen vägledning.",
      null
    ]
  },
  {
    "id": 9,
    "category": "Trafikregler",
    "question": "Får du hålla mobilen i handen när du kör?",
    "options": [
      "Ja vid låg fart",
      "Ja på motorväg",
      "Nej"
    ],
    "answer": 2,
    "explanation": "Handhållen kommunikationsutrustning är förbjuden under körning.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Förbudet gäller oavsett hastighet.",
      "Förbudet gäller på alla vägar, även motorväg.",
      null
    ]
  },
  {
    "id": 10,
    "category": "Trafikregler",
    "question": "Vad gör du när ett utryckningsfordon kräver fri väg?",
    "options": [
      "Tävlar med det",
      "Underlättar passage säkert",
      "Stannar alltid mitt i vägen"
    ],
    "answer": 1,
    "explanation": "Skapa fri väg utan att utsätta andra för fara.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Att tävla med ett utryckningsfordon skapar fara och hindrar det.",
      null,
      "Du ska ge fri väg på ett säkert sätt, inte stanna så att du blockerar."
    ]
  },
  {
    "id": 11,
    "category": "Trafikregler",
    "question": "Får du backa på motorväg?",
    "options": [
      "Nej",
      "Ja på vägrenen",
      "Ja vid missad avfart"
    ],
    "answer": 0,
    "explanation": "Backning på motorväg är förbjuden.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Backning är förbjuden på hela motorvägen, även på vägrenen.",
      "En missad avfart är inget undantag – kör vidare till nästa."
    ]
  },
  {
    "id": 12,
    "category": "Trafikregler",
    "question": "Vad gör du om du missar motorvägsavfarten?",
    "options": [
      "Vänder",
      "Backar",
      "Fortsätter till nästa avfart"
    ],
    "answer": 2,
    "explanation": "Fortsätt säkert till nästa avfart.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Det är förbjudet att vända på motorväg.",
      "Det är förbjudet att backa på motorväg.",
      null
    ]
  },
  {
    "id": 13,
    "category": "Trafikregler",
    "question": "Vad gäller vid utfart från en parkeringsplats?",
    "options": [
      "Väjningsplikt",
      "Högerregeln ger alltid företräde",
      "Ingen skyldighet"
    ],
    "answer": 0,
    "explanation": "Utfartsregeln innebär väjningsplikt.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Högerregeln gäller inte när du kör ut från en parkeringsplats – då gäller utfartsregeln.",
      "Du har väjningsplikt mot all trafik på vägen du kör ut på."
    ]
  },
  {
    "id": 14,
    "category": "Trafikregler",
    "question": "Vad gäller vid ett obevakat övergångsställe?",
    "options": [
      "Bilister har alltid företräde",
      "Tuta åt gående",
      "Väjningsplikt mot gående som gått ut eller just ska gå ut"
    ],
    "answer": 2,
    "explanation": "Anpassa farten och lämna gående företräde.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Vid obevakat övergångsställe har du väjningsplikt mot gående.",
      "Att tuta åt gående är fel – du ska lämna företräde.",
      null
    ]
  },
  {
    "id": 15,
    "category": "Trafikregler",
    "question": "Får du köra om strax före ett obevakat övergångsställe?",
    "options": [
      "Nej",
      "Ja om bilen är långsam",
      "Ja med helljus"
    ],
    "answer": 0,
    "explanation": "Omkörning där är förbjuden.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Hastigheten på bilen framför gör inget undantag från förbudet.",
      "Helljus ger ingen rätt att köra om – och kan blända."
    ]
  },
  {
    "id": 16,
    "category": "Trafiksäkerhet",
    "question": "Vad händer med bromssträckan när hastigheten fördubblas under samma förhållanden?",
    "options": [
      "Den blir ungefär fyra gånger längre",
      "Den är oförändrad",
      "Den halveras"
    ],
    "answer": 0,
    "explanation": "Bromssträckan är ungefär proportionell mot hastigheten i kvadrat.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Rörelseenergin ökar med farten, så bromssträckan förändras.",
      "Högre fart ger längre, inte kortare, bromssträcka."
    ]
  },
  {
    "id": 17,
    "category": "Trafiksäkerhet",
    "question": "Vad ingår i stoppsträckan?",
    "options": [
      "Bara bromssträcka",
      "Bara bilens längd",
      "Reaktionssträcka och bromssträcka"
    ],
    "answer": 2,
    "explanation": "Stoppsträckan omfattar båda delarna.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Reaktionssträckan, innan du hinner bromsa, ingår också.",
      "Bilens längd har inget med stoppsträckan att göra.",
      null
    ]
  },
  {
    "id": 18,
    "category": "Trafiksäkerhet",
    "question": "Vad gör du vid vattenplaning?",
    "options": [
      "Svänger kraftigt",
      "Släpper gasen mjukt och undviker kraftiga rörelser",
      "Bromsar hårt direkt"
    ],
    "answer": 1,
    "explanation": "Mjuka rörelser hjälper dig återfå greppet.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Kraftig styrning kan ge sladd när däcken får grepp igen.",
      null,
      "Hård inbromsning när däcken saknar grepp kan göra bilen ostyrbar."
    ]
  },
  {
    "id": 19,
    "category": "Trafiksäkerhet",
    "question": "Hur påverkar dimma körningen?",
    "options": [
      "Reaktionstiden försvinner",
      "Greppet förbättras alltid",
      "Sikten försämras"
    ],
    "answer": 2,
    "explanation": "Anpassa hastigheten till sikten.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Du har alltid en reaktionstid, även i dimma.",
      "Dimma gör ofta vägen fuktig – greppet blir inte bättre.",
      null
    ]
  },
  {
    "id": 20,
    "category": "Trafiksäkerhet",
    "question": "Var kan halka uppstå tidigt?",
    "options": [
      "Aldrig på asfalt",
      "Bara i tunnlar",
      "På broar"
    ],
    "answer": 2,
    "explanation": "Broar kyls ofta snabbare än omgivande väg.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Asfalt kan bli mycket hal vid frost och is.",
      "Halka kan uppstå på många ställen, inte bara i tunnlar.",
      null
    ]
  },
  {
    "id": 21,
    "category": "Trafiksäkerhet",
    "question": "Vad är lämpligt när du närmar dig barn vid vägen?",
    "options": [
      "Sänk farten och var beredd att stanna",
      "Håll alltid skyltad maxfart",
      "Tuta och accelerera"
    ],
    "answer": 0,
    "explanation": "Barn kan agera oförutsägbart.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Skyltad hastighet är en högsta gräns – vid barn kan den vara för hög.",
      "Att tuta och accelerera kan skrämma barnet och ökar risken."
    ]
  },
  {
    "id": 22,
    "category": "Trafiksäkerhet",
    "question": "Vad hjälper mot bländning från mötande trafik?",
    "options": [
      "Blunda",
      "Stirra in i ljuset",
      "Rikta blicken mot höger vägkant"
    ],
    "answer": 2,
    "explanation": "Undvik att fixera mötande ljus.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Du får aldrig blunda när du kör.",
      "Att stirra in i ljuset bländar dig ännu mer.",
      null
    ]
  },
  {
    "id": 23,
    "category": "Trafiksäkerhet",
    "question": "Vad bör du göra vid tät trafik framför dig?",
    "options": [
      "Ligga nära bilen framför",
      "Öka säkerhetsmarginalen",
      "Titta bara på närmaste bil"
    ],
    "answer": 1,
    "explanation": "Avstånd och framförhållning minskar risken.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Kort avstånd ger dig för lite tid att reagera.",
      null,
      "Du behöver blicka långt fram för att upptäcka risker i tid."
    ]
  },
  {
    "id": 24,
    "category": "Personliga förutsättningar",
    "question": "Vad gör du om du blir sömnig vid ratten?",
    "options": [
      "Ökar farten",
      "Stannar säkert och vilar",
      "Öppnar fönstret och fortsätter i timmar"
    ],
    "answer": 1,
    "explanation": "Vila är det viktiga mot trötthet.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Högre fart ökar risken när du redan är trött.",
      null,
      "Frisk luft hjälper bara en kort stund – trötthet kräver vila."
    ]
  },
  {
    "id": 25,
    "category": "Personliga förutsättningar",
    "question": "Hur påverkar alkohol omdömet?",
    "options": [
      "Det försämras",
      "Det förbättras",
      "Det påverkas aldrig"
    ],
    "answer": 0,
    "explanation": "Alkohol försämrar bland annat omdöme och reaktion.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Alkohol gör aldrig omdömet bättre.",
      "Även små mängder alkohol påverkar omdömet."
    ]
  },
  {
    "id": 26,
    "category": "Personliga förutsättningar",
    "question": "Vad bör du kontrollera innan körning med nytt läkemedel?",
    "options": [
      "Om det påverkar körförmågan",
      "Bara förpackningens färg",
      "Ingenting"
    ],
    "answer": 0,
    "explanation": "Läs informationen och fråga vård eller apotek vid osäkerhet.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Förpackningens färg säger inget om läkemedlets effekt.",
      "Många läkemedel kan påverka körförmågan och måste kontrolleras."
    ]
  },
  {
    "id": 27,
    "category": "Personliga förutsättningar",
    "question": "Vad innebär grupptryck i trafiken?",
    "options": [
      "Bilen bromsar bättre",
      "Andra kan påverka dina riskbeslut",
      "Sikten ökar"
    ],
    "answer": 1,
    "explanation": "Du ansvarar själv för säkra beslut.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Grupptryck handlar om människors beteende, inte om bilens teknik.",
      null,
      "Grupptryck har ingen påverkan på sikten."
    ]
  },
  {
    "id": 28,
    "category": "Personliga förutsättningar",
    "question": "Hur kan stress påverka körning?",
    "options": [
      "Alltid förbättra säkerheten",
      "Öka risken för förhastade beslut",
      "Eliminera trötthet"
    ],
    "answer": 1,
    "explanation": "Stress kan försämra uppmärksamhet och omdöme.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Stress försämrar ofta säkerheten.",
      null,
      "Stress tar inte bort trötthet – den kan dölja den."
    ]
  },
  {
    "id": 29,
    "category": "Personliga förutsättningar",
    "question": "Vad är ett tecken på trötthet?",
    "options": [
      "Bättre mörkerseende",
      "Kortare bromssträcka",
      "Upprepade gäspningar"
    ],
    "answer": 2,
    "explanation": "Gäspningar och koncentrationssvårigheter är varningstecken.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Trötthet försämrar synen och uppmärksamheten.",
      "Trötthet ger längre reaktionstid och därmed längre stoppsträcka.",
      null
    ]
  },
  {
    "id": 30,
    "category": "Miljö",
    "question": "Vilket körsätt sparar normalt bränsle?",
    "options": [
      "Kör med lågt däcktryck",
      "Planera och undvik onödiga accelerationer",
      "Accelerera hårt mot rött"
    ],
    "answer": 1,
    "explanation": "Jämn och förutseende körning sparar energi.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "För lågt däcktryck ökar rullmotståndet och förbrukningen.",
      null,
      "Hård acceleration mot rött slösar energi som sedan bromsas bort."
    ]
  },
  {
    "id": 31,
    "category": "Miljö",
    "question": "Hur påverkar onödig takbox bränsleförbrukningen?",
    "options": [
      "Minskar den alltid",
      "Ingen påverkan",
      "Ökar den normalt"
    ],
    "answer": 2,
    "explanation": "Luftmotståndet ökar.",
    "licenses": [
      "B"
    ],
    "why": [
      "En takbox ökar luftmotståndet – den minskar inte förbrukningen.",
      "Takboxen påverkar luftmotståndet och därmed förbrukningen.",
      null
    ]
  },
  {
    "id": 32,
    "category": "Miljö",
    "question": "Vad kan för lågt däcktryck orsaka?",
    "options": [
      "Ökat rullmotstånd",
      "Mindre slitage alltid",
      "Gratis energi"
    ],
    "answer": 0,
    "explanation": "Rätt tryck minskar onödigt motstånd.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Lågt tryck ger ofta mer och ojämnare slitage.",
      "Lågt tryck kostar energi – det ger ingen energi."
    ]
  },
  {
    "id": 33,
    "category": "Miljö",
    "question": "Vad är en fördel med motorbromsning i en modern bensinbil med växel ilagd?",
    "options": [
      "Bränsletillförseln kan upphöra",
      "Däcken fylls med luft",
      "Motorn måste alltid få mer bränsle"
    ],
    "answer": 0,
    "explanation": "Bränsleavstängning kan ske vid motorbromsning.",
    "licenses": [
      "B"
    ],
    "why": [
      null,
      "Motorbromsning har ingenting med lufttrycket i däcken att göra.",
      "Tvärtom kan bränsletillförseln stängas av vid motorbromsning."
    ]
  },
  {
    "id": 34,
    "category": "Miljö",
    "question": "Vad minskar utsläppen från korta bilresor?",
    "options": [
      "Välj längre omväg",
      "Värm bilen länge på tomgång",
      "Gå eller cykla när det är möjligt"
    ],
    "answer": 2,
    "explanation": "Att undvika onödiga bilresor sparar energi.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "En längre väg ger mer utsläpp.",
      "Tomgång ger utsläpp utan att bilen rör sig.",
      null
    ]
  },
  {
    "id": 35,
    "category": "Fordonskännedom",
    "question": "Vad är ABS-systemets uppgift?",
    "options": [
      "Mäta bränslenivån",
      "Motverka hjullåsning vid bromsning",
      "Öka motorstyrkan"
    ],
    "answer": 1,
    "explanation": "ABS hjälper föraren att behålla styrbarhet vid hård bromsning.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Bränslenivån visas av bränslemätaren, inte ABS.",
      null,
      "ABS påverkar bromsarna, inte motorns effekt."
    ]
  },
  {
    "id": 36,
    "category": "Fordonskännedom",
    "question": "Vad hjälper antisladdsystemet med?",
    "options": [
      "Stabilitet vid sladdtendenser",
      "Att ersätta vinterdäck",
      "Att ta bort all olycksrisk"
    ],
    "answer": 0,
    "explanation": "Systemet kan bromsa enskilda hjul men kan inte upphäva fysiken.",
    "licenses": [
      "B"
    ],
    "why": [
      null,
      "Antisladdsystemet kan inte ersätta däckens grepp på vinterväg.",
      "Inget system kan ta bort all risk – fysikens lagar gäller fortfarande."
    ]
  },
  {
    "id": 37,
    "category": "Fordonskännedom",
    "question": "Hur ska tung last normalt placeras?",
    "options": [
      "Löst på hatthyllan",
      "Lågt och säkrad",
      "Högt utan förankring"
    ],
    "answer": 1,
    "explanation": "Säkrad låg last minskar risk vid bromsning och kurvor.",
    "licenses": [
      "B"
    ],
    "why": [
      "Lösa föremål på hatthyllan kan bli projektiler vid en inbromsning.",
      null,
      "Hög och osäkrad last försämrar stabiliteten och kan flyttas."
    ]
  },
  {
    "id": 38,
    "category": "Fordonskännedom",
    "question": "När kontrolleras däcktryck lämpligen?",
    "options": [
      "Bara efter lång motorvägskörning",
      "När däcken är kalla",
      "Aldrig"
    ],
    "answer": 1,
    "explanation": "Trycket jämförs normalt med rekommendationen för kalla däck.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Efter körning är däcken varma, så trycket visas för högt.",
      null,
      "Däcktrycket ska kontrolleras regelbundet."
    ]
  },
  {
    "id": 39,
    "category": "Fordonskännedom",
    "question": "Vad gör du om oljetryckets röda varningslampa tänds under körning?",
    "options": [
      "Ökar motorvarvet",
      "Stannar säkert och stänger av motorn",
      "Fortsätter som vanligt"
    ],
    "answer": 1,
    "explanation": "Lågt oljetryck kan snabbt skada motorn.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Högre varvtal belastar motorn mer när oljetrycket är lågt.",
      null,
      "Att köra vidare kan snabbt förstöra motorn."
    ]
  },
  {
    "id": 40,
    "category": "Fordonskännedom",
    "question": "Hur ska bilbältet ligga?",
    "options": [
      "Bakom ryggen",
      "Under armen",
      "Nära kroppen utan vridning"
    ],
    "answer": 2,
    "explanation": "Rätt placering ger bättre skydd.",
    "licenses": [
      "B"
    ],
    "why": [
      "Bältet bakom ryggen skyddar inte överkroppen.",
      "Bältet under armen kan ge allvarliga skador vid krock.",
      null
    ]
  },
  {
    "id": 41,
    "category": "Fordonskännedom",
    "question": "Varför ska nackskyddet vara rätt inställt?",
    "options": [
      "Minska risken för nackskada",
      "Förbättra bränslemätaren",
      "Öka motoreffekten"
    ],
    "answer": 0,
    "explanation": "Nackskyddet hjälper vid bland annat påkörning bakifrån.",
    "licenses": [
      "B"
    ],
    "why": [
      null,
      "Nackskyddet har inget med bränslemätaren att göra.",
      "Nackskyddet påverkar inte motorns effekt."
    ]
  },
  {
    "id": 42,
    "category": "Trafiksäkerhet",
    "question": "Vad gör du först om du kommer till en olycksplats?",
    "options": [
      "Springer blint ut i körbanan",
      "Bedömer risker och skyddar dig själv",
      "Filmar"
    ],
    "answer": 1,
    "explanation": "Undvik att skapa fler olyckor och larma vid behov.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Att springa ut utan att se dig för kan skapa en ny olycka.",
      null,
      "Att filma hjälper ingen – fokus ska vara säkerhet och hjälp."
    ]
  },
  {
    "id": 43,
    "category": "Trafiksäkerhet",
    "question": "Vilket nummer ringer du vid akut fara i Sverige?",
    "options": [
      "112",
      "1177",
      "114 14"
    ],
    "answer": 0,
    "explanation": "112 används vid akuta nödsituationer.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "1177 är sjukvårdsrådgivning, inte larmnummer.",
      "114 14 är polisens nummer för ärenden som inte är akuta."
    ]
  },
  {
    "id": 44,
    "category": "Trafiksäkerhet",
    "question": "Vad gör du före ett körfältsbyte?",
    "options": [
      "Bara ger tecken",
      "Byter utan kontroll",
      "Kontrollerar speglar, döda vinkeln och ger tecken"
    ],
    "answer": 2,
    "explanation": "Tecken ger inte automatiskt företräde.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Tecken ger inte företräde – du måste också kontrollera att det är fritt.",
      "Att byta körfält utan kontroll är farligt.",
      null
    ]
  },
  {
    "id": 45,
    "category": "Trafiksäkerhet",
    "question": "Vad gör du när sikten är kortare än stoppsträckan?",
    "options": [
      "Släcker ljuset",
      "Ökar hastigheten",
      "Sänker hastigheten"
    ],
    "answer": 2,
    "explanation": "Du måste kunna stanna inom överblickbar sträcka.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Utan ljus ser du ännu mindre.",
      "Högre fart förlänger stoppsträckan ännu mer.",
      null
    ]
  },
  {
    "id": 46,
    "category": "Personliga förutsättningar",
    "question": "Vad behandlar riskutbildningens första del för B?",
    "options": [
      "Alkohol, droger, trötthet och riskbeteenden",
      "Bara motorteknik",
      "Bara parkering"
    ],
    "answer": 0,
    "explanation": "Riskettan handlar om mänskliga riskfaktorer.",
    "licenses": [
      "B"
    ],
    "why": [
      null,
      "Motorteknik ingår inte i riskettan.",
      "Riskettan handlar om mänskliga riskfaktorer, inte bara parkering."
    ]
  },
  {
    "id": 47,
    "category": "Personliga förutsättningar",
    "question": "Vad behandlar riskutbildningens andra del för B?",
    "options": [
      "Bara trafikskyltars färg",
      "Bara bilköp",
      "Hastighet, säkerhet och olika vägförhållanden"
    ],
    "answer": 2,
    "explanation": "Risktvåan handlar bland annat om praktiska risker.",
    "licenses": [
      "B"
    ],
    "why": [
      "Skyltarnas färger hör till teorin, inte till risktvåan.",
      "Bilköp ingår inte i riskutbildningen.",
      null
    ]
  },
  {
    "id": 48,
    "category": "Miljö",
    "question": "Vad är regenerativ bromsning?",
    "options": [
      "Återvinning av rörelseenergi till batteriet",
      "Förbränning av däck",
      "En typ av parkeringsskylt"
    ],
    "answer": 0,
    "explanation": "El- och hybridbilar kan återvinna energi vid inbromsning.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Regenerativ bromsning har inget med att förbränna däck att göra.",
      "Det är en teknik i fordonet, inte en skylt."
    ]
  },
  {
    "id": 49,
    "category": "Fordonskännedom",
    "question": "Varför kontrollerar du lamporna före körning?",
    "options": [
      "För att förkorta reaktionstiden",
      "För att öka däcktrycket",
      "För att se och synas"
    ],
    "answer": 2,
    "explanation": "Fungerande belysning är viktig för säkerheten.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Lamporna påverkar inte din reaktionstid.",
      "Lamporna har ingenting med däcktrycket att göra.",
      null
    ]
  },
  {
    "id": 53,
    "category": "Trafiksäkerhet",
    "question": "Du kör i 30 km/h. Reaktionstiden är 1 sekund. Hur lång är reaktionssträckan ungefär?",
    "options": [
      "8,3 m",
      "16,6 m",
      "4,2 m"
    ],
    "answer": 0,
    "explanation": "30 / 3,6 × 1 ≈ 8,3 m. Detta är reaktionssträckan, inte stoppsträckan.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "16,6 m motsvarar 2 sekunders reaktionstid.",
      "4,2 m motsvarar en halv sekunds reaktionstid."
    ]
  },
  {
    "id": 65,
    "category": "Trafiksäkerhet",
    "question": "Du kör i 70 km/h. Reaktionstiden är 1 sekund. Hur lång är reaktionssträckan ungefär?",
    "options": [
      "19,4 m",
      "38,8 m",
      "9,7 m"
    ],
    "answer": 0,
    "explanation": "70 / 3,6 × 1 ≈ 19,4 m. Detta är reaktionssträckan, inte stoppsträckan.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "38,8 m motsvarar 2 sekunders reaktionstid.",
      "9,7 m motsvarar en halv sekunds reaktionstid."
    ]
  },
  {
    "id": 76,
    "category": "Trafiksäkerhet",
    "question": "Du kör i 100 km/h. Reaktionstiden är 3 sekunder. Hur lång är reaktionssträckan ungefär?",
    "options": [
      "83,3 m",
      "166,6 m",
      "41,6 m"
    ],
    "answer": 0,
    "explanation": "100 / 3,6 × 3 ≈ 83,3 m. Detta är reaktionssträckan, inte stoppsträckan.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "166,6 m motsvarar 6 sekunders reaktionstid.",
      "41,6 m motsvarar 1,5 sekunders reaktionstid."
    ]
  },
  {
    "id": 255,
    "category": "Trafikregler",
    "question": "Du närmar dig en buss som blinkar ut från en hållplats på en väg med 50 km/h. Vad gör du?",
    "options": [
      "Stannar alltid bakom bussen",
      "Kör förbi utan att ändra fart",
      "Saktar ner och ger bussen möjlighet att köra ut"
    ],
    "answer": 2,
    "explanation": "Vid högst 50 km/h ska du ge bussen möjlighet att lämna hållplatsen.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Du behöver inte alltid stanna – sakta ner och ge bussen möjlighet att köra ut.",
      "Du ska ge bussen möjlighet att köra ut, inte köra förbi i oförändrad fart.",
      null
    ]
  },
  {
    "id": 256,
    "category": "Trafikregler",
    "question": "En bil vill köra om dig. Hur ska du agera?",
    "options": [
      "Underlätta omkörningen utan att öka farten",
      "Flytta åt vänster",
      "Öka farten"
    ],
    "answer": 0,
    "explanation": "Du får inte försvåra en omkörning.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Att flytta dig åt vänster försvårar omkörningen.",
      "Det är förbjudet att öka farten när någon kör om dig."
    ]
  },
  {
    "id": 257,
    "category": "Trafikregler",
    "question": "Vad betyder en heldragen linje mellan körfält?",
    "options": [
      "Du får normalt inte korsa linjen",
      "Den gäller bara lastbilar",
      "Du måste byta körfält"
    ],
    "answer": 0,
    "explanation": "Heldragen linje begränsar körfältsbyten, med särskilda undantag.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Linjen gäller alla fordon.",
      "Linjen betyder att du inte får korsa den – inte att du måste byta körfält."
    ]
  },
  {
    "id": 258,
    "category": "Trafikregler",
    "question": "Hur nära före ett övergångsställe får du normalt stanna eller parkera?",
    "options": [
      "Fem meter",
      "Inte inom tio meter",
      "En meter"
    ],
    "answer": 1,
    "explanation": "Förbudet skyddar sikten vid övergångsstället.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Fem meter är för nära – gränsen är tio meter.",
      null,
      "En meter är alldeles för nära – gränsen är tio meter."
    ]
  },
  {
    "id": 259,
    "category": "Trafikregler",
    "question": "Får du parkera på ett övergångsställe?",
    "options": [
      "Ja med varningsblinkers",
      "Ja under en minut",
      "Nej"
    ],
    "answer": 2,
    "explanation": "Övergångsstället måste hållas fritt.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Varningsblinkers ger inget undantag.",
      "Det är förbjudet att parkera på ett övergångsställe, oavsett tid.",
      null
    ]
  },
  {
    "id": 260,
    "category": "Trafikregler",
    "question": "Vad gäller vid en cykelöverfart när en cyklist just ska köra ut?",
    "options": [
      "Cyklisten har alltid väjningsplikt",
      "Du behöver bara tuta",
      "Du har väjningsplikt"
    ],
    "answer": 2,
    "explanation": "Fordonsförare har väjningsplikt mot cyklande på eller just på väg ut på cykelöverfarten.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Vid cykelöverfart är det fordonsföraren som har väjningsplikt.",
      "Att tuta ersätter inte väjningsplikten.",
      null
    ]
  },
  {
    "id": 261,
    "category": "Trafikregler",
    "question": "Vad innebär ett gångfartsområde för bilens hastighet?",
    "options": [
      "Högst 20 km/h",
      "Högst gångfart",
      "Högst 30 km/h"
    ],
    "answer": 1,
    "explanation": "Hastigheten får inte överstiga gångfart.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Gränsen är gångfart, ungefär 7 km/h – inte 20 km/h.",
      null,
      "Gränsen är gångfart, inte 30 km/h."
    ]
  },
  {
    "id": 262,
    "category": "Trafikregler",
    "question": "Var får du parkera i ett gångfartsområde?",
    "options": [
      "På särskilt anordnade parkeringsplatser",
      "På gångbanan",
      "Var som helst"
    ],
    "answer": 0,
    "explanation": "Parkering är bara tillåten på anordnade platser.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Gångbanan är till för gående – där får du inte parkera.",
      "Parkering är bara tillåten på särskilt anordnade platser."
    ]
  },
  {
    "id": 263,
    "category": "Trafikregler",
    "question": "Vilken regel gäller när du lämnar en bensinstation och kör ut på vägen?",
    "options": [
      "Utfartsregeln",
      "Högerregeln oavsett situation",
      "Bilen på vägen ska alltid stanna"
    ],
    "answer": 0,
    "explanation": "Du har väjningsplikt mot trafiken på vägen.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Högerregeln gäller inte när du kör ut från en bensinstation.",
      "Det är du som kör ut som ska väja, inte trafiken på vägen."
    ]
  },
  {
    "id": 264,
    "category": "Trafikregler",
    "question": "Vad betyder grönt ljus om korsningen är blockerad?",
    "options": [
      "Vänta tills du kan komma igenom",
      "Kör ut och vänta mitt i korsningen",
      "Tuta tills andra flyttar sig"
    ],
    "answer": 0,
    "explanation": "Du ska undvika att blockera korsningen.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Du får inte köra in i korsningen om du riskerar att bli stående där.",
      "Att tuta är inte tillåtet för att få andra att flytta sig."
    ]
  },
  {
    "id": 265,
    "category": "Trafikregler",
    "question": "Vad gör du när järnvägsbommarnas röda signal blinkar?",
    "options": [
      "Stannar före korsningen",
      "Kör om inget tåg syns",
      "Kör om bommen är uppe"
    ],
    "answer": 0,
    "explanation": "Rött blinkande ljus betyder stopp.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Blinkande rött betyder stopp, även om inget tåg syns.",
      "Bommen kan vara på väg ner – blinkande rött betyder stopp."
    ]
  },
  {
    "id": 266,
    "category": "Trafikregler",
    "question": "Vad innebär en hastighetsgräns på 70 km/h?",
    "options": [
      "Minsta tillåtna fart",
      "Alltid säker fart",
      "Högsta tillåtna fart under lämpliga förhållanden"
    ],
    "answer": 2,
    "explanation": "Du måste även anpassa hastigheten efter omständigheterna.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Skylten anger högsta tillåtna hastighet, inte lägsta.",
      "Hastigheten måste alltid anpassas efter förhållandena.",
      null
    ]
  },
  {
    "id": 267,
    "category": "Trafikregler",
    "question": "Vad gäller när du öppnar bildörren mot trafiken?",
    "options": [
      "Cyklister ska alltid väja",
      "Öppna snabbt så att andra ser dörren",
      "Kontrollera att det kan ske utan fara"
    ],
    "answer": 2,
    "explanation": "Du får inte skapa fara eller onödig olägenhet.",
    "licenses": [
      "B"
    ],
    "why": [
      "Du får inte skapa fara – cyklister ska inte behöva väja för en dörr.",
      "En dörr som öppnas snabbt kan skada någon.",
      null
    ]
  },
  {
    "id": 268,
    "category": "Trafikregler",
    "question": "Vad betyder en gul sicksacklinje vid körbanans kant, t.ex. vid en busshållplats?",
    "options": [
      "Den förstärker ett förbud mot att stanna eller parkera där",
      "Den visar en cykelbana",
      "Den anger rekommenderad hastighet"
    ],
    "answer": 0,
    "explanation": "Gul sicksacklinje (M23) förstärker ett förbud mot att stanna och parkera eller mot att parkera. Platsen ska hållas fri, t.ex. för bussar.",
    "licenses": [
      "A",
      "B"
    ],
    "sources": [
      {
        "title": "Transportstyrelsen: M23 Förbud mot att stanna och parkera eller att parkera",
        "url": "https://www.transportstyrelsen.se/sv/vagtrafik/trafikregler-och-vagmarken/vagmarken/vagmarkeringar/forbud-mot-att-stanna-och-parkera-eller-att-parkera/"
      }
    ],
    "checkedAt": "2026-12-11",
    "why": [
      null,
      "Cykelbanor markeras inte med gul sicksacklinje.",
      "Sicksacklinjen säger ingenting om hastighet."
    ]
  },
  {
    "id": 269,
    "category": "Trafikregler",
    "question": "Var ska du normalt placera bilen inför en högersväng?",
    "options": [
      "Längst till vänster",
      "Mitt över två körfält",
      "Nära körbanans högra kant"
    ],
    "answer": 2,
    "explanation": "Placeringen ska tydliggöra avsikten och underlätta svängen.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Längst till vänster placerar du dig inför en vänstersväng.",
      "Att placera bilen över två körfält är otydligt och farligt.",
      null
    ]
  },
  {
    "id": 270,
    "category": "Trafikregler",
    "question": "Vad måste du kontrollera när du svänger vänster på landsväg?",
    "options": [
      "Bara hastighetsmätaren",
      "Bara trafik från höger",
      "Mötande och bakomvarande trafik"
    ],
    "answer": 2,
    "explanation": "En vänstersväng kräver god uppsikt åt flera håll.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Hastighetsmätaren räcker inte – du måste ha uppsikt runt bilen.",
      "Du måste också ha uppsikt framåt och bakåt.",
      null
    ]
  },
  {
    "id": 271,
    "category": "Trafikregler",
    "question": "Vad gäller när du kör in på motorväg via accelerationsfält?",
    "options": [
      "Anpassa hastigheten och samspela med trafiken",
      "Tvinga andra att bromsa",
      "Stanna alltid längst ut i fältet"
    ],
    "answer": 0,
    "explanation": "Anpassa farten och välj en säker lucka.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Du får inte tvinga andra att bromsa – du ska anpassa dig.",
      "Att stanna i accelerationsfältet är farligt om det inte är nödvändigt."
    ]
  },
  {
    "id": 272,
    "category": "Trafikregler",
    "question": "Får du använda vägrenen som parkeringsplats på motorväg utan nödsituation?",
    "options": [
      "Nej",
      "Ja om det är mörkt",
      "Ja med blinkers"
    ],
    "answer": 0,
    "explanation": "Stannande och parkering är normalt förbjudet på motorväg utanför särskilda platser.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Mörker ger inget undantag.",
      "Blinkers ger ingen rätt att parkera på vägrenen."
    ]
  },
  {
    "id": 273,
    "category": "Trafikregler",
    "question": "När får du använda ljudsignal?",
    "options": [
      "För att hälsa på vänner",
      "För att stressa framförvarande",
      "När det behövs för att förebygga fara"
    ],
    "answer": 2,
    "explanation": "Ljudsignal är till för att förebygga eller avvärja fara.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Ljudsignal får inte användas för att hälsa.",
      "Ljudsignal får inte användas för att stressa andra.",
      null
    ]
  },
  {
    "id": 274,
    "category": "Trafikregler",
    "question": "Vad innebär ett körfält reserverat för linjetrafik?",
    "options": [
      "Fältet är alltid en parkeringsplats",
      "Alla personbilar får köra där",
      "Följ skyltningen om vilka fordon som får använda fältet"
    ],
    "answer": 2,
    "explanation": "Behörigheten framgår av regler och eventuell tilläggstavla.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Fältet är till för linjetrafik, inte för parkering.",
      "Vanliga personbilar får inte köra där.",
      null
    ]
  },
  {
    "id": 275,
    "category": "Trafiksäkerhet",
    "question": "En boll rullar ut mellan parkerade bilar. Vad gör du?",
    "options": [
      "Byter till högre växel",
      "Kör vidare om bollen passerat",
      "Bromsar och är beredd på ett barn"
    ],
    "answer": 2,
    "explanation": "Ett barn kan följa efter bollen.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Att byta växel hjälper inte – du måste vara beredd att stanna.",
      "Ett barn kan springa efter bollen, så faran är inte över.",
      null
    ]
  },
  {
    "id": 276,
    "category": "Trafiksäkerhet",
    "question": "Du ser en älg vid vägkanten. Vad är lämpligast?",
    "options": [
      "Släck alla lampor",
      "Sänk farten och var beredd att stanna",
      "Öka farten för att passera snabbt"
    ],
    "answer": 1,
    "explanation": "Djur kan plötsligt röra sig ut på vägen.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Släckta lampor gör att du och älgen syns ännu sämre.",
      null,
      "Hög fart ger längre stoppsträcka och kraftigare krock."
    ]
  },
  {
    "id": 277,
    "category": "Trafiksäkerhet",
    "question": "En lastbil skymmer sikten vid ett övergångsställe. Vad gör du?",
    "options": [
      "Följer lastbilen tätt",
      "Kör om direkt",
      "Saktar ner så att du kan stanna"
    ],
    "answer": 2,
    "explanation": "En fotgängare kan vara dold bakom lastbilen.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Tätt bakom lastbilen ser du ännu mindre.",
      "Omkörning före ett övergångsställe är förbjuden och farlig.",
      null
    ]
  },
  {
    "id": 278,
    "category": "Trafiksäkerhet",
    "question": "Vad är risken med att ligga nära en lastbil?",
    "options": [
      "Sämre sikt och kortare tid att reagera",
      "Mindre risk för stenskott",
      "Bättre bromsförmåga"
    ],
    "answer": 0,
    "explanation": "Avstånd ger tid och bättre överblick.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Närheten ökar risken för stenskott.",
      "Bromsförmågan påverkas inte av avståndet."
    ]
  },
  {
    "id": 279,
    "category": "Trafiksäkerhet",
    "question": "Du möter en bil på en smal väg med lös grusvägren. Vad gör du?",
    "options": [
      "Sänker farten och undviker häftig styrning",
      "Behåller hög fart",
      "Styr snabbt ut i gruset"
    ],
    "answer": 0,
    "explanation": "Löst grus ger sämre grepp.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Hög fart ökar risken att tappa kontrollen i lösgruset.",
      "En hastig styrning ut i gruset kan göra att du tappar greppet."
    ]
  },
  {
    "id": 280,
    "category": "Trafiksäkerhet",
    "question": "Varför är första regnet efter en torr period riskabelt?",
    "options": [
      "Smuts och olja kan göra vägen hal",
      "Bromsarna upphör alltid att fungera",
      "Däcken blir automatiskt kalla och hårda"
    ],
    "answer": 0,
    "explanation": "Vägbanans föroreningar kan försämra friktionen.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Bromsarna fungerar fortfarande, men greppet blir sämre.",
      "Det är smuts och olja på vägen som är problemet, inte däckens temperatur."
    ]
  },
  {
    "id": 281,
    "category": "Trafiksäkerhet",
    "question": "Vad bör du göra före en skarp kurva?",
    "options": [
      "Frikoppla hela kurvan",
      "Bromsa maximalt mitt i kurvan",
      "Anpassa farten före kurvan"
    ],
    "answer": 2,
    "explanation": "Lägre ingångsfart minskar behovet av kraftig bromsning i kurvan.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Att frikoppla ger sämre kontroll i kurvan.",
      "Kraftig bromsning i kurvan kan få bilen att tappa greppet.",
      null
    ]
  },
  {
    "id": 282,
    "category": "Trafiksäkerhet",
    "question": "Hur påverkar tung last bilens köregenskaper?",
    "options": [
      "Den gör alltid bilen stabilare",
      "Den kan förändra stabilitet och bromsbehov",
      "Den påverkar bara färgen på avgaserna"
    ],
    "answer": 1,
    "explanation": "Last påverkar tyngdpunkt och rörelseenergi.",
    "licenses": [
      "B"
    ],
    "why": [
      "Tung last kan försämra stabiliteten, särskilt om den ligger högt.",
      null,
      "Last påverkar framför allt köregenskaper och bromssträcka."
    ]
  },
  {
    "id": 283,
    "category": "Trafiksäkerhet",
    "question": "Vad är ett säkert sätt att passera en cyklist?",
    "options": [
      "Passera nära i hög fart",
      "Håll tillräckligt sidavstånd och vänta vid möte om det behövs",
      "Tuta hela tiden"
    ],
    "answer": 1,
    "explanation": "Cyklister kan behöva väja för hinder eller vind.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Att passera nära i hög fart skrämmer och kan skada cyklisten.",
      null,
      "Att tuta hela tiden skrämmer och hjälper inte."
    ]
  },
  {
    "id": 284,
    "category": "Trafiksäkerhet",
    "question": "En bil bakom dig ligger mycket nära. Vad kan du göra?",
    "options": [
      "Öka farten över gränsen",
      "Bromstesta bilen",
      "Öka avståndet framåt och bromsa mjukt"
    ],
    "answer": 2,
    "explanation": "Extra marginal framåt minskar behovet av plötslig bromsning.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Att köra fortare än gränsen är förbjudet och ökar risken.",
      "Att bromstesta den bakom är farligt och kan orsaka en krock.",
      null
    ]
  },
  {
    "id": 285,
    "category": "Trafiksäkerhet",
    "question": "Vad är faran med snörök bakom en lastbil?",
    "options": [
      "Sikten kan försämras kraftigt",
      "Vägen blir alltid torr",
      "Bromssträckan försvinner"
    ],
    "answer": 0,
    "explanation": "Snörök kan dölja fordon och vägmarkeringar.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Snörök gör inte vägen torr.",
      "Bromssträckan finns alltid kvar – den kan bli längre."
    ]
  },
  {
    "id": 286,
    "category": "Trafiksäkerhet",
    "question": "Hur bör du köra när solen står lågt?",
    "options": [
      "Kör med stängda ögon korta stunder",
      "Sänk farten om sikten försämras",
      "Titta direkt mot solen"
    ],
    "answer": 1,
    "explanation": "Anpassa farten till den sikt du faktiskt har.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Du får aldrig blunda när du kör.",
      null,
      "Att titta in i solen bländar dig."
    ]
  },
  {
    "id": 287,
    "category": "Trafiksäkerhet",
    "question": "Vad gör du om ett däck plötsligt tappar luft i hög fart?",
    "options": [
      "Ryck i ratten",
      "Håll stadigt i ratten och minska farten kontrollerat",
      "Dra omedelbart åt parkeringsbromsen"
    ],
    "answer": 1,
    "explanation": "Häftiga manövrer kan orsaka kontrollförlust.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Ett ryck i ratten kan få bilen att sladda.",
      null,
      "Plötslig bromsning med parkeringsbromsen kan ge sladd."
    ]
  },
  {
    "id": 288,
    "category": "Trafiksäkerhet",
    "question": "Vad ska du särskilt tänka på vid utfart ur en tunnel?",
    "options": [
      "Ögonen behöver anpassa sig till ljuset",
      "Släcka belysningen före utfarten",
      "Alltid accelerera kraftigt"
    ],
    "answer": 0,
    "explanation": "Ljusskillnader kan tillfälligt försämra sikten.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Belysningen ska vara tänd – den behövs vid ljusväxlingen.",
      "Du behöver inte accelerera kraftigt när du kör ut."
    ]
  },
  {
    "id": 289,
    "category": "Trafiksäkerhet",
    "question": "Varför är en backkamera inte tillräcklig vid backning?",
    "options": [
      "Den ersätter bromsen",
      "Den täcker inte alla riskområden",
      "Den visar alltid fel färg"
    ],
    "answer": 1,
    "explanation": "Kontrollera hela omgivningen.",
    "licenses": [
      "B"
    ],
    "why": [
      "Kameran kan aldrig ersätta bromsen.",
      null,
      "Problemet är att kameran inte ser allt, inte färgerna."
    ]
  },
  {
    "id": 290,
    "category": "Trafiksäkerhet",
    "question": "Vad gör du om du får motorstopp på järnvägsspåret och inte kan flytta bilen?",
    "options": [
      "Lämna bilen, få alla i säkerhet och larma 112",
      "Sitt kvar och vänta på hjälp",
      "Ställ dig på spåret"
    ],
    "answer": 0,
    "explanation": "Liv går före egendom.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Att sitta kvar i bilen kan vara livsfarligt om ett tåg kommer.",
      "Att ställa sig på spåret är livsfarligt."
    ]
  },
  {
    "id": 291,
    "category": "Trafiksäkerhet",
    "question": "Vad bör du göra om bilen börjar brinna?",
    "options": [
      "Stanna säkert, utrym bilen och larma",
      "Fortsätt till destinationen",
      "Öppna motorhuven helt utan försiktighet"
    ],
    "answer": 0,
    "explanation": "Skydda människor från brand och rök.",
    "licenses": [
      "B"
    ],
    "why": [
      null,
      "Att köra vidare i en brinnande bil är livsfarligt.",
      "Om du öppnar motorhuven helt kan elden få mer syre."
    ]
  },
  {
    "id": 292,
    "category": "Trafiksäkerhet",
    "question": "Varför bör du undvika omkörning före ett backkrön?",
    "options": [
      "Vägens lutning gör all omkörning laglig",
      "Motorn blir kall",
      "Mötande trafik kan vara dold"
    ],
    "answer": 2,
    "explanation": "Du behöver tillräcklig fri sikt för hela omkörningen.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Lutningen gör inte omkörningen laglig – sikten är för dålig.",
      "Motortemperaturen har ingenting med saken att göra.",
      null
    ]
  },
  {
    "id": 293,
    "category": "Trafiksäkerhet",
    "question": "Vad kan sidvind göra vid passage av en lastbil?",
    "options": [
      "Bilen kan förskjutas när vindskyddet upphör",
      "Den gör styrning onödig",
      "Den förbättrar alltid greppet"
    ],
    "answer": 0,
    "explanation": "Var beredd på förändrade vindkrafter.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Du måste fortfarande styra – ofta mer än vanligt.",
      "Vinden förbättrar inte greppet."
    ]
  },
  {
    "id": 294,
    "category": "Trafiksäkerhet",
    "question": "Hur ska du agera nära en ryttare?",
    "options": [
      "Tuta för att hälsa",
      "Accelerera intill hästen",
      "Sakta ner och passera med gott avstånd"
    ],
    "answer": 2,
    "explanation": "Hästar kan bli skrämda av ljud och snabba rörelser.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Ljud kan skrämma hästen.",
      "Acceleration nära hästen kan skrämma den.",
      null
    ]
  },
  {
    "id": 295,
    "category": "Fordonskännedom",
    "question": "Vilket minsta mönsterdjup gäller för sommardäck på personbil?",
    "options": [
      "1,6 mm",
      "5 mm",
      "0,5 mm"
    ],
    "answer": 0,
    "explanation": "Lagkravet är 1,6 mm, mätt i huvudmönstret. Större djup ger bättre marginal mot vattenplaning.",
    "licenses": [
      "B"
    ],
    "checkedAt": "2026-12-11",
    "why": [
      null,
      "5 mm är inget lagkrav – minimikravet för sommardäck är 1,6 mm.",
      "0,5 mm är långt under lagkravet."
    ]
  },
  {
    "id": 296,
    "category": "Fordonskännedom",
    "question": "Vad är minsta mönsterdjup för personbil vid vinterväglag under vinterdäckskravet?",
    "options": [
      "8 mm",
      "1 mm",
      "3 mm"
    ],
    "answer": 2,
    "explanation": "Vinterdäck ska då ha minst 3 mm mönsterdjup.",
    "licenses": [
      "B"
    ],
    "why": [
      "8 mm är inget lagkrav – minimikravet vid vinterväglag är 3 mm.",
      "1 mm gäller motorcykel, inte personbil vid vinterväglag.",
      null
    ]
  },
  {
    "id": 297,
    "category": "Fordonskännedom",
    "question": "När ska en personbil normalt ha vinterdäck vid vinterväglag?",
    "options": [
      "1 december–31 mars, när det är vinterväglag",
      "Hela oktober oavsett väglag",
      "Endast januari"
    ],
    "answer": 0,
    "explanation": "Vinterdäckskravet gäller 1 december–31 mars när det råder vinterväglag.",
    "licenses": [
      "B"
    ],
    "checkedAt": "2026-12-11",
    "why": [
      null,
      "Kravet gäller inte i oktober.",
      "Kravet gäller 1 december–31 mars, inte bara januari."
    ]
  },
  {
    "id": 298,
    "category": "Fordonskännedom",
    "question": "Vad bör du kontrollera om bilen drar åt ena sidan vid bromsning?",
    "options": [
      "Radions antenn",
      "Spolarvätskans färg",
      "Bromssystem och däck på verkstad"
    ],
    "answer": 2,
    "explanation": "Ojämn bromsverkan kan vara farlig.",
    "licenses": [
      "B"
    ],
    "why": [
      "Antennen påverkar inte bromsarna.",
      "Spolarvätskan har inget med bromsningen att göra.",
      null
    ]
  },
  {
    "id": 299,
    "category": "Fordonskännedom",
    "question": "Vad innebär en röd bromsvarning som inte beror på parkeringsbromsen?",
    "options": [
      "Öka farten",
      "Stanna säkert och undersök felet",
      "Kör vidare tills nästa service"
    ],
    "answer": 1,
    "explanation": "Ett allvarligt bromsfel kan föreligga.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Högre fart är farligt om bromsarna inte fungerar.",
      null,
      "Ett bromsfel måste undersökas direkt."
    ]
  },
  {
    "id": 300,
    "category": "Fordonskännedom",
    "question": "Vad gör du när motorns temperaturvarning visar överhettning?",
    "options": [
      "Stannar säkert och följer instruktionsboken",
      "Öppnar genast ett hett kylsystem",
      "Kör snabbare"
    ],
    "answer": 0,
    "explanation": "Het kylvätska kan orsaka brännskador.",
    "licenses": [
      "B"
    ],
    "why": [
      null,
      "Om du öppnar ett hett kylsystem kan du bli skållad av kokande vätska.",
      "Mer fart ökar belastningen på motorn."
    ]
  },
  {
    "id": 301,
    "category": "Fordonskännedom",
    "question": "Vad är syftet med servostyrning?",
    "options": [
      "Minska kraften som behövs för att styra",
      "Låsa hjulen vid bromsning",
      "Öka motorns utsläpp"
    ],
    "answer": 0,
    "explanation": "Servon hjälper föraren att vrida ratten.",
    "licenses": [
      "B"
    ],
    "why": [
      null,
      "Det är ABS som motverkar hjullåsning.",
      "Servostyrning har inget med utsläppen att göra."
    ]
  },
  {
    "id": 302,
    "category": "Fordonskännedom",
    "question": "Vad kan en sliten stötdämpare orsaka?",
    "options": [
      "Sämre hjulkontakt med vägen",
      "Bättre grepp på ojämn väg",
      "Lägre behov av bromsar"
    ],
    "answer": 0,
    "explanation": "Stötdämparen hjälper däcket att följa vägbanan.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Slitna stötdämpare ger sämre grepp.",
      "Slitna stötdämpare kan ge längre bromssträcka."
    ]
  },
  {
    "id": 303,
    "category": "Fordonskännedom",
    "question": "Varför behövs frostskydd i spolarvätskan vintertid?",
    "options": [
      "För att höja däcktrycket",
      "För att smörja bromsarna",
      "För att vätskan inte ska frysa"
    ],
    "answer": 2,
    "explanation": "Frusna spolarmunstycken kan försämra sikten.",
    "licenses": [
      "B"
    ],
    "why": [
      "Spolarvätskan påverkar inte däcktrycket.",
      "Spolarvätskan ska inte komma i kontakt med bromsarna.",
      null
    ]
  },
  {
    "id": 304,
    "category": "Fordonskännedom",
    "question": "Vad bör du göra med is på bilens tak före avfärd?",
    "options": [
      "Låta den blåsa av under körning",
      "Täcka den med en filt",
      "Ta bort den"
    ],
    "answer": 2,
    "explanation": "Is och snö kan falla av och skada andra.",
    "licenses": [
      "B"
    ],
    "why": [
      "Is som lossnar kan träffa andra trafikanter.",
      "En filt löser inte problemet – isen måste bort.",
      null
    ]
  },
  {
    "id": 305,
    "category": "Fordonskännedom",
    "question": "När bör du kontrollera om en barnstol är kompatibel med bilen?",
    "options": [
      "Bara när bilen är ny",
      "Först efter en kollision",
      "Före montering och användning"
    ],
    "answer": 2,
    "explanation": "Följ både stolens och bilens anvisningar.",
    "licenses": [
      "B"
    ],
    "why": [
      "Barnstolen måste passa varje bil den används i.",
      "Det är för sent att kontrollera efter en kollision.",
      null
    ]
  },
  {
    "id": 306,
    "category": "Fordonskännedom",
    "question": "Vad gäller en bakåtvänd barnstol framför en aktiv frontkrockkudde?",
    "options": [
      "Det räcker att dra åt bältet",
      "Den får inte placeras där",
      "Den är alltid säker där"
    ],
    "answer": 1,
    "explanation": "Krockkudden kan skada barnet allvarligt.",
    "licenses": [
      "B"
    ],
    "why": [
      "Bältet skyddar inte mot krockkuddens kraft.",
      null,
      "Platsen är farlig för barnet om krockkudden löser ut."
    ]
  },
  {
    "id": 307,
    "category": "Fordonskännedom",
    "question": "Vad visar bilens registreringsbevis om tillåten last?",
    "options": [
      "Uppgifter om bland annat vikter",
      "Dagens trafikläge",
      "Däckens faktiska lufttryck"
    ],
    "answer": 0,
    "explanation": "Viktuppgifterna behövs för säker och tillåten lastning.",
    "licenses": [
      "B"
    ],
    "why": [
      null,
      "Registreringsbeviset visar inte trafikläget.",
      "Lufttrycket står inte i registreringsbeviset."
    ]
  },
  {
    "id": 308,
    "category": "Fordonskännedom",
    "question": "Vad betyder tjänstevikt i princip?",
    "options": [
      "Vikten av all möjlig last",
      "Enbart karossens vikt",
      "Fordonets vikt i körklart skick enligt viktdefinitionen"
    ],
    "answer": 2,
    "explanation": "Tjänstevikten omfattar bland annat föraren enligt definitionen.",
    "licenses": [
      "B"
    ],
    "why": [
      "Det låter mer som totalvikt.",
      "Tjänstevikten är mer än karossen.",
      null
    ]
  },
  {
    "id": 309,
    "category": "Fordonskännedom",
    "question": "Hur beräknas totalvikten för ett fordon?",
    "options": [
      "Enbart aktuell last",
      "Maxlast minus tjänstevikt",
      "Tjänstevikt plus maxlast"
    ],
    "answer": 2,
    "explanation": "Totalvikten är en fastställd viktuppgift.",
    "licenses": [
      "B"
    ],
    "why": [
      "Lasten ensam är inte totalvikt.",
      "Det är fel räknesätt – vikterna ska läggas ihop.",
      null
    ]
  },
  {
    "id": 310,
    "category": "Fordonskännedom",
    "question": "Vad är bruttovikt?",
    "options": [
      "Alltid samma som totalvikt",
      "Fordonets faktiska vikt vid tillfället",
      "Enbart släpets maxlast"
    ],
    "answer": 1,
    "explanation": "Bruttovikten varierar med aktuell last.",
    "licenses": [
      "B"
    ],
    "why": [
      "Bruttovikten varierar, medan totalvikten är fast.",
      null,
      "Bruttovikt gäller hela fordonet, inte bara ett släp."
    ]
  },
  {
    "id": 311,
    "category": "Fordonskännedom",
    "question": "Varför ska lasten säkras även vid korta resor?",
    "options": [
      "Den kan förflyttas vid en kraftig inbromsning",
      "Regler gäller bara på motorväg",
      "Den blir tyngre efter en kilometer"
    ],
    "answer": 0,
    "explanation": "Lösa föremål kan orsaka skador även i låg fart.",
    "licenses": [
      "B"
    ],
    "why": [
      null,
      "Reglerna om säker last gäller överallt.",
      "Lasten blir inte tyngre – men den kan röra sig."
    ]
  },
  {
    "id": 312,
    "category": "Fordonskännedom",
    "question": "Vad är risken med för högt kultryck på en släpvagn?",
    "options": [
      "Släpet får automatiskt bättre bromsar",
      "Bilens köregenskaper och belastning kan påverkas negativt",
      "Det påverkar bara bränslemätaren"
    ],
    "answer": 1,
    "explanation": "Följ bilens och kopplingens tillåtna värden.",
    "licenses": [
      "B"
    ],
    "why": [
      "Kultrycket gör inte släpets bromsar bättre.",
      null,
      "Kultrycket påverkar köregenskaperna, inte bara bränslemätaren."
    ]
  },
  {
    "id": 313,
    "category": "Fordonskännedom",
    "question": "Vad kontrollerar du efter att ha kopplat ett släp?",
    "options": [
      "Bara släpets färg",
      "Koppling, säkerhetsanordning, belysning och stödben eller stödhjul",
      "Bara registreringsskylten"
    ],
    "answer": 1,
    "explanation": "Kontrollera att släpet är rätt kopplat och körklart.",
    "licenses": [
      "B"
    ],
    "why": [
      "Färgen är oviktig för säkerheten.",
      null,
      "Skylten räcker inte – kopplingen och belysningen måste fungera."
    ]
  },
  {
    "id": 314,
    "category": "Fordonskännedom",
    "question": "Vad innebär en blinkande motorvarningslampa ofta?",
    "options": [
      "Att hastigheten är laglig",
      "Att bränsletanken är full",
      "Ett fel som kan kräva omedelbar åtgärd enligt instruktionsboken"
    ],
    "answer": 2,
    "explanation": "Följ tillverkarens varningsinformation och undvik fortsatt belastning vid allvarligt fel.",
    "licenses": [
      "B"
    ],
    "why": [
      "Lampan säger inget om hastigheten.",
      "Lampan säger inget om bränslenivån.",
      null
    ]
  },
  {
    "id": 315,
    "category": "Miljö",
    "question": "Vilken effekt har hög fart på luftmotståndet?",
    "options": [
      "Det ökar kraftigt",
      "Det försvinner över 90 km/h",
      "Det minskar alltid"
    ],
    "answer": 0,
    "explanation": "Luftmotståndet växer ungefär med hastigheten i kvadrat.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Luftmotståndet ökar med farten – det försvinner inte.",
      "Högre fart ger mer luftmotstånd."
    ]
  },
  {
    "id": 316,
    "category": "Miljö",
    "question": "Hur kan du minska onödiga kallstarter?",
    "options": [
      "Starta bilen flera gånger före avfärd",
      "Köra korta turer i onödan",
      "Samordna flera ärenden i en resa"
    ],
    "answer": 2,
    "explanation": "En kall motor ger ofta högre förbrukning och utsläpp.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Varje start med kall motor ökar förbrukningen.",
      "Korta turer ger fler kallstarter.",
      null
    ]
  },
  {
    "id": 317,
    "category": "Miljö",
    "question": "Varför bör du undvika onödig tomgång?",
    "options": [
      "Den laddar alltid en elbil",
      "Den förbrukar energi utan att föra bilen framåt",
      "Den förbättrar alltid luftkvaliteten"
    ],
    "answer": 1,
    "explanation": "Tomgång med förbränningsmotor ger onödiga utsläpp.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Tomgång laddar inte en elbil.",
      null,
      "Tomgång försämrar luftkvaliteten."
    ]
  },
  {
    "id": 318,
    "category": "Miljö",
    "question": "Hur påverkar jämn hastighet normalt energiförbrukningen?",
    "options": [
      "Ökar alltid förbrukningen",
      "Minskar onödiga accelerationer och bromsningar",
      "Påverkar bara däcken"
    ],
    "answer": 1,
    "explanation": "Förutseende körning sparar energi.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Jämn fart minskar ofta förbrukningen.",
      null,
      "Jämn fart påverkar hela energiförbrukningen."
    ]
  },
  {
    "id": 319,
    "category": "Miljö",
    "question": "Vad är en miljöfördel med att planera rutten?",
    "options": [
      "Mer tomgång",
      "Fler kallstarter",
      "Färre onödiga kilometer"
    ],
    "answer": 2,
    "explanation": "Kortare körsträcka kan minska energiåtgången.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Mer tomgång ökar utsläppen.",
      "Kallstarter ökar förbrukningen.",
      null
    ]
  },
  {
    "id": 320,
    "category": "Miljö",
    "question": "Vilket alternativ minskar ofta biltrafikens utsläpp per resenär?",
    "options": [
      "Att välja en längre väg utan anledning",
      "Samåkning",
      "Att alla kör varsin bil"
    ],
    "answer": 1,
    "explanation": "Fler personer delar resans energianvändning.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "En längre väg ökar utsläppen.",
      null,
      "Fler bilar ger mer utsläpp per resenär."
    ]
  },
  {
    "id": 321,
    "category": "Miljö",
    "question": "Vad gör katalysatorn i en bensinbil?",
    "options": [
      "Omvandlar vissa skadliga avgaser",
      "Filtrerar kupéluften",
      "Tar bort alla koldioxidutsläpp"
    ],
    "answer": 0,
    "explanation": "Katalysatorn minskar vissa föroreningar men inte all klimatpåverkan.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Katalysatorn renar avgaserna, inte kupéluften.",
      "Koldioxid tas inte bort av katalysatorn."
    ]
  },
  {
    "id": 322,
    "category": "Miljö",
    "question": "Vad fångar ett partikelfilter huvudsakligen?",
    "options": [
      "Sotpartiklar i avgaserna",
      "Allt koldioxid",
      "Regnvatten"
    ],
    "answer": 0,
    "explanation": "Filtret minskar partikelutsläpp från motorn.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Ett partikelfilter fångar inte koldioxid.",
      "Filtret sitter i avgassystemet och har inget med regnvatten att göra."
    ]
  },
  {
    "id": 323,
    "category": "Miljö",
    "question": "Vad bidrar däck- och vägslitage till?",
    "options": [
      "Enbart vattenånga",
      "Partiklar i luften och miljön",
      "Ingen miljöpåverkan"
    ],
    "answer": 1,
    "explanation": "Även fordon utan avgasutsläpp orsakar slitagepartiklar.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Slitage ger partiklar, inte bara vattenånga.",
      null,
      "Slitagepartiklar påverkar miljön och hälsan."
    ]
  },
  {
    "id": 324,
    "category": "Miljö",
    "question": "Var ska spillolja från bilen lämnas?",
    "options": [
      "I dagvattenbrunnen",
      "På en godkänd mottagningsplats för farligt avfall",
      "I naturen"
    ],
    "answer": 1,
    "explanation": "Spillolja kan förorena mark och vatten.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Dagvattenbrunnen leder ofta direkt ut i naturen.",
      null,
      "Olja förorenar mark och vatten."
    ]
  },
  {
    "id": 325,
    "category": "Miljö",
    "question": "Vad kan motorvärmare bidra till vid kyla om den används lämpligt?",
    "options": [
      "Öka antalet nödvändiga kallstarter",
      "Minska belastningen från kallstart",
      "Ersätta vinterdäck"
    ],
    "answer": 1,
    "explanation": "Uppvärmning kan ge effektivare start, men användningstiden spelar roll.",
    "licenses": [
      "B"
    ],
    "why": [
      "Motorvärmare minskar belastningen från kallstart – den ökar inte antalet.",
      null,
      "Motorvärmare har inget med däcken att göra."
    ]
  },
  {
    "id": 326,
    "category": "Miljö",
    "question": "Varför kan en elbil ändå ha klimatpåverkan?",
    "options": [
      "Den förbrukar bensin vid varje start",
      "Den har alltid ett avgasrör",
      "Tillverkning och elproduktion kan orsaka utsläpp"
    ],
    "answer": 2,
    "explanation": "Hela livscykeln behöver beaktas.",
    "licenses": [
      "B"
    ],
    "why": [
      "En elbil förbrukar inte bensin.",
      "En elbil har inget avgasrör.",
      null
    ]
  },
  {
    "id": 327,
    "category": "Personliga förutsättningar",
    "question": "Vad är riskkompensation?",
    "options": [
      "Att kontrollera däcktrycket",
      "Att alltid hålla längre avstånd",
      "Att ta större risker när man känner sig skyddad"
    ],
    "answer": 2,
    "explanation": "Säkerhetssystem får inte bli en anledning att köra mer riskfyllt.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Riskkompensation är ett beteende, inte en kontroll.",
      "Det är tvärtom: man tar större risker.",
      null
    ]
  },
  {
    "id": 328,
    "category": "Personliga förutsättningar",
    "question": "Vad är tunnelseende i en stressig situation?",
    "options": [
      "Uppmärksamheten kan bli begränsad",
      "Synfältet blir alltid större",
      "Reaktionstiden blir alltid noll"
    ],
    "answer": 0,
    "explanation": "Stress kan göra att viktiga detaljer förbises.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Synfältet blir mindre, inte större.",
      "Reaktionstiden blir aldrig noll."
    ]
  },
  {
    "id": 329,
    "category": "Personliga förutsättningar",
    "question": "Varför är handsfree inte riskfritt?",
    "options": [
      "Samtalet kan ta mental uppmärksamhet",
      "Det gör bromsarna svagare",
      "Det blockerar alltid vindrutan"
    ],
    "answer": 0,
    "explanation": "Kognitiv distraktion kan påverka körningen även med fria händer.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Samtalet påverkar inte bromsarna.",
      "Handsfree blockerar inte vindrutan – risken är att tankarna lämnar trafiken."
    ]
  },
  {
    "id": 330,
    "category": "Personliga förutsättningar",
    "question": "En passagerare pressar dig att köra fortare. Vad gör du?",
    "options": [
      "Anpassar farten till passagerarens krav",
      "Behåller en säker och laglig fart",
      "Stänger av hastighetsmätaren"
    ],
    "answer": 1,
    "explanation": "Föraren ansvarar för körningen.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Du ska inte låta passageraren bestämma farten.",
      null,
      "Att stänga av mätaren är farligt och löser inget."
    ]
  },
  {
    "id": 331,
    "category": "Personliga förutsättningar",
    "question": "Vad är en risk med att överskatta sin körförmåga?",
    "options": [
      "Man kan välja för små säkerhetsmarginaler",
      "Man blir immun mot trötthet",
      "Man får automatiskt bättre reaktionstid"
    ],
    "answer": 0,
    "explanation": "Realistisk självbedömning är viktig.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Ingen är immun mot trötthet.",
      "Reaktionstiden blir inte bättre av att man överskattar sig."
    ]
  },
  {
    "id": 332,
    "category": "Personliga förutsättningar",
    "question": "Vad kan en mikrosömn innebära?",
    "options": [
      "Att kroppen blir utvilad för resten av resan",
      "Att man ser bättre i mörker",
      "Tillfällig förlust av uppmärksamhet och kontroll"
    ],
    "answer": 2,
    "explanation": "Sekunder utan kontroll kan räcka för en olycka.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Mikrosömn gör dig inte utvilad.",
      "Mikrosömn ger inte bättre mörkerseende.",
      null
    ]
  },
  {
    "id": 333,
    "category": "Personliga förutsättningar",
    "question": "Vad bör du göra om du är mycket upprörd före körning?",
    "options": [
      "Vänta tills du kan koncentrera dig",
      "Köra aggressivt för att lugna dig",
      "Köra snabbare än vanligt"
    ],
    "answer": 0,
    "explanation": "Starka känslor kan påverka besluten.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Aggressiv körning ökar risken.",
      "Högre fart ger mindre marginaler."
    ]
  },
  {
    "id": 334,
    "category": "Personliga förutsättningar",
    "question": "Hur påverkar alkohol och sömnbrist tillsammans körförmågan?",
    "options": [
      "De förbättrar koncentrationen",
      "De tar alltid ut varandra",
      "Riskerna kan förstärka varandra"
    ],
    "answer": 2,
    "explanation": "Båda kan försämra omdöme och reaktion.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Både alkohol och sömnbrist försämrar koncentrationen.",
      "Effekterna tar inte ut varandra – de förstärker varandra.",
      null
    ]
  },
  {
    "id": 335,
    "category": "Personliga förutsättningar",
    "question": "Kan kaffe garantera att en alkoholpåverkad förare blir nykter?",
    "options": [
      "Ja efter en kopp",
      "Ja om kaffet är kallt",
      "Nej"
    ],
    "answer": 2,
    "explanation": "Kaffe påskyndar inte alkoholens nedbrytning på ett tillförlitligt sätt.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Kaffe gör dig inte nykter.",
      "Kaffets temperatur spelar ingen roll.",
      null
    ]
  },
  {
    "id": 336,
    "category": "Personliga förutsättningar",
    "question": "Vad innebär prövotid för ett nytt B-körkort?",
    "options": [
      "Man får köra utan regler",
      "Alla böter återkallar automatiskt körkortet",
      "Vid återkallelse under prövotiden krävs normalt nytt förarprov"
    ],
    "answer": 2,
    "explanation": "Prövotiden innebär särskilda följder vid återkallelse.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Alla trafikregler gäller under prövotiden.",
      "Inte alla böter leder till återkallelse.",
      null
    ]
  },
  {
    "id": 337,
    "category": "Personliga förutsättningar",
    "question": "Vad bör du göra om glasögon krävs som körkortsvillkor?",
    "options": [
      "Lämna dem hemma vid korta resor",
      "Bara använda dem på natten",
      "Använda föreskriven synkorrigering"
    ],
    "answer": 2,
    "explanation": "Körkortsvillkoret ska följas.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Villkoret gäller all körning, även korta resor.",
      "Villkoret gäller dygnet runt.",
      null
    ]
  },
  {
    "id": 338,
    "category": "Personliga förutsättningar",
    "question": "Varför är ovana förare särskilt sårbara i komplex trafik?",
    "options": [
      "De kan inte lära sig riskbedömning",
      "De har alltid sämre syn",
      "De kan behöva mer uppmärksamhet för grundläggande manövrer"
    ],
    "answer": 2,
    "explanation": "Erfarenhet hjälper till att automatisera vissa moment.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Riskbedömning kan tränas.",
      "Det handlar om erfarenhet, inte om syn.",
      null
    ]
  },
  {
    "id": 339,
    "category": "Vägmärken",
    "question": "Vad måste du göra vid detta märke?",
    "options": [
      "Sakta bara ner",
      "Fortsätta om vägen är fri",
      "Stanna helt"
    ],
    "answer": 2,
    "explanation": "Stopplikt kräver fullständigt stopp.",
    "image": "<img class=\"road-sign\" src=\"assets/road-signs/b2-1.png\" alt=\"Åttakantigt rött märke med texten STOP\" decoding=\"async\">",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Det räcker inte att sakta ner vid stopplikt.",
      "Du måste stanna även om vägen är fri.",
      null
    ]
  },
  {
    "id": 340,
    "category": "Vägmärken",
    "question": "Vilken skyldighet visar märket?",
    "options": [
      "Huvudled",
      "Väjningsplikt",
      "Stopplikt i alla lägen"
    ],
    "answer": 1,
    "explanation": "Du ska lämna företräde.",
    "image": "<img class=\"road-sign\" src=\"assets/road-signs/b1-1.png\" alt=\"Nedåtvänd gul triangel med röd kant\" decoding=\"async\">",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Huvudled visas med en gul romb.",
      null,
      "Stopplikt visas med en åttkantig STOP-skylt."
    ]
  },
  {
    "id": 341,
    "category": "Vägmärken",
    "question": "Vilken typ av väg anger märket?",
    "options": [
      "Huvudled",
      "Motorväg",
      "Gångfartsområde"
    ],
    "answer": 0,
    "explanation": "Märket anger huvudled.",
    "image": "<img class=\"road-sign\" src=\"assets/road-signs/b4-1.png\" alt=\"Gul romb med vit och svart kant\" decoding=\"async\">",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Motorväg har en blå skylt med motorvägssymbol.",
      "Gångfartsområde visas med en blå skylt."
    ]
  },
  {
    "id": 342,
    "category": "Vägmärken",
    "question": "Vad betyder märket?",
    "options": [
      "Minsta hastighet 50 km/h",
      "Rekommenderad hastighet 50 km/h",
      "Högsta tillåtna hastighet 50 km/h"
    ],
    "answer": 2,
    "explanation": "Hastigheten får inte överstiga 50 km/h.",
    "image": "<img class=\"road-sign\" src=\"assets/road-signs/c31-5.png\" alt=\"Runt gult märke med röd kant och talet 50\" decoding=\"async\">",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Minsta hastighet visas på ett blått påbudsmärke.",
      "Rekommenderad hastighet visas på en fyrkantig tilläggstavla.",
      null
    ]
  },
  {
    "id": 343,
    "category": "Vägmärken",
    "question": "Vad förbjuder märket?",
    "options": [
      "Enbart lastbilstrafik",
      "Parkering",
      "Infart med fordon"
    ],
    "answer": 2,
    "explanation": "Märket anger förbud mot infart med fordon.",
    "image": "<img class=\"road-sign\" src=\"assets/road-signs/c1-1.png\" alt=\"Rött runt märke med gult vågrätt streck\" decoding=\"async\">",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Märket gäller alla fordon, inte bara lastbilar.",
      "Parkeringsförbud har ett annat märke.",
      null
    ]
  },
  {
    "id": 344,
    "category": "Vägmärken",
    "question": "Vad betyder detta märke?",
    "options": [
      "Parkering är förbjuden",
      "Parkering är påbjuden",
      "Stannande är alltid förbjudet"
    ],
    "answer": 0,
    "explanation": "Märket förbjuder parkering men inte allt stannande.",
    "image": "<img class=\"road-sign\" src=\"assets/road-signs/c35-1.png\" alt=\"Blått runt märke med röd kant och ett rött snedstreck\" decoding=\"async\">",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Påbud visas på blå runda märken utan röd kant.",
      "Ett rött kryss betyder förbud att stanna – här är det ett snedstreck."
    ]
  },
  {
    "id": 345,
    "category": "Vägmärken",
    "question": "Vad betyder detta märke?",
    "options": [
      "Tillåten korttidsparkering",
      "Förbud mot att stanna och parkera",
      "Endast parkeringsförbud"
    ],
    "answer": 1,
    "explanation": "Märket förbjuder både stannande och parkering, med lagstadgade undantag.",
    "image": "<img class=\"road-sign\" src=\"assets/road-signs/c39-1.png\" alt=\"Blått runt märke med röd kant och rött kryss\" decoding=\"async\">",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Märket förbjuder både stannande och parkering.",
      null,
      "Krysset betyder att även stannande är förbjudet."
    ]
  },
  {
    "id": 346,
    "category": "Vägmärken",
    "question": "Vilken riktning är påbjuden?",
    "options": [
      "Åt vänster",
      "Åt höger",
      "Valfri riktning"
    ],
    "answer": 1,
    "explanation": "Följ den påbjudna färdriktningen.",
    "image": "<img class=\"road-sign\" src=\"assets/road-signs/d1-2.png\" alt=\"Blått runt märke med vit pil åt höger\" decoding=\"async\">",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Pilen pekar åt höger.",
      null,
      "Påbudsmärket kräver en viss riktning."
    ]
  },
  {
    "id": 347,
    "category": "Vägmärken",
    "question": "Vilken typ av risk visar märket?",
    "options": [
      "Halka",
      "Stenskott",
      "Vägarbete"
    ],
    "answer": 0,
    "explanation": "Varning för slirig väg. Anpassa farten.",
    "image": "<img class=\"road-sign\" src=\"assets/road-signs/a10-1.png\" alt=\"Triangulärt märke med en bil och slingrande spår\" decoding=\"async\">",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Stenskott har ett annat varningsmärke.",
      "Vägarbete visas med en person som gräver."
    ]
  },
  {
    "id": 348,
    "category": "Trafiksituationer",
    "question": "Du kör blå bil A rakt fram. B kommer från höger. Inga skyltar eller särskilda regler finns. Vem ska lämna företräde?",
    "options": [
      "Ingen",
      "A",
      "B"
    ],
    "answer": 1,
    "explanation": "Högerregeln innebär att A lämnar företräde åt B.",
    "image": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-8 -8 256 216\" role=\"img\" aria-label=\"Schematisk korsning med bilar och färdriktning\" font-family=\"Arial, sans-serif\"><rect width=\"256\" height=\"216\" fill=\"#dce9dc\" x=\"-8\" y=\"-8\" /><path d=\"M0 65H240V135H0Z M85 0H155V200H85Z\" fill=\"#53616c\" stroke=\"#c2ccc7\" stroke-width=\"4\" stroke-linejoin=\"round\" /><path d=\"M0 65H240V135H0Z M85 0H155V200H85Z\" fill=\"#53616c\" /><path d=\"M120 0V60 M120 140V200 M0 100H80 M160 100H240\" stroke=\"white\" stroke-dasharray=\"8 7\" stroke-width=\"2\" /><g transform=\"translate(137 168) rotate(0)\"><rect x=\"-14\" y=\"-12\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-14\" y=\"10\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-11\" y=\"-21\" width=\"22\" height=\"42\" rx=\"6\" fill=\"#155ab0\" stroke=\"#fff\" stroke-width=\"1.2\" /><path d=\"M-8 -9 L-6 -15 H6 L8 -9Z\" fill=\"#c4e7ef\" /><path d=\"M-8 12H8L6 17H-6Z\" fill=\"#102f43\" /><path d=\"M-7 -19H-4 M4 -19H7\" stroke=\"#fff7c0\" stroke-width=\"2\" /><path d=\"M-7 19H-4 M4 19H7\" stroke=\"#ffb5a7\" stroke-width=\"2\" /><path d=\"M0 -19L-3 -16H3Z\" fill=\"#fff\" /></g><g transform=\"translate(208 83) rotate(-90)\"><rect x=\"-14\" y=\"-12\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-14\" y=\"10\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-11\" y=\"-21\" width=\"22\" height=\"42\" rx=\"6\" fill=\"#b33a32\" stroke=\"#fff\" stroke-width=\"1.2\" /><path d=\"M-8 -9 L-6 -15 H6 L8 -9Z\" fill=\"#c4e7ef\" /><path d=\"M-8 12H8L6 17H-6Z\" fill=\"#102f43\" /><path d=\"M-7 -19H-4 M4 -19H7\" stroke=\"#fff7c0\" stroke-width=\"2\" /><path d=\"M-7 19H-4 M4 19H7\" stroke=\"#ffb5a7\" stroke-width=\"2\" /><path d=\"M0 -19L-3 -16H3Z\" fill=\"#fff\" /></g><text x=\"137\" y=\"173.0\" fill=\"white\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"#263c48\" stroke-width=\"1.2\" stroke-linejoin=\"round\">A</text><text x=\"208\" y=\"88.0\" fill=\"white\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"#263c48\" stroke-width=\"1.2\" stroke-linejoin=\"round\">B</text></svg>",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Någon måste lämna företräde – här gäller högerregeln.",
      null,
      "B kommer från höger och har företräde."
    ]
  },
  {
    "id": 349,
    "category": "Trafiksituationer",
    "question": "Du kör blå bil A rakt fram. B kommer från vänster. Inga skyltar eller särskilda regler finns. Vem ska lämna företräde?",
    "options": [
      "B",
      "Ingen",
      "A"
    ],
    "answer": 0,
    "explanation": "B har A till höger och ska lämna företräde.",
    "image": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-8 -8 256 216\" role=\"img\" aria-label=\"Schematisk korsning med bilar och färdriktning\" font-family=\"Arial, sans-serif\"><rect width=\"256\" height=\"216\" fill=\"#dce9dc\" x=\"-8\" y=\"-8\" /><path d=\"M0 65H240V135H0Z M85 0H155V200H85Z\" fill=\"#53616c\" stroke=\"#c2ccc7\" stroke-width=\"4\" stroke-linejoin=\"round\" /><path d=\"M0 65H240V135H0Z M85 0H155V200H85Z\" fill=\"#53616c\" /><path d=\"M120 0V60 M120 140V200 M0 100H80 M160 100H240\" stroke=\"white\" stroke-dasharray=\"8 7\" stroke-width=\"2\" /><g transform=\"translate(137 168) rotate(0)\"><rect x=\"-14\" y=\"-12\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-14\" y=\"10\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-11\" y=\"-21\" width=\"22\" height=\"42\" rx=\"6\" fill=\"#155ab0\" stroke=\"#fff\" stroke-width=\"1.2\" /><path d=\"M-8 -9 L-6 -15 H6 L8 -9Z\" fill=\"#c4e7ef\" /><path d=\"M-8 12H8L6 17H-6Z\" fill=\"#102f43\" /><path d=\"M-7 -19H-4 M4 -19H7\" stroke=\"#fff7c0\" stroke-width=\"2\" /><path d=\"M-7 19H-4 M4 19H7\" stroke=\"#ffb5a7\" stroke-width=\"2\" /><path d=\"M0 -19L-3 -16H3Z\" fill=\"#fff\" /></g><g transform=\"translate(32 117) rotate(90)\"><rect x=\"-14\" y=\"-12\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-14\" y=\"10\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-11\" y=\"-21\" width=\"22\" height=\"42\" rx=\"6\" fill=\"#b33a32\" stroke=\"#fff\" stroke-width=\"1.2\" /><path d=\"M-8 -9 L-6 -15 H6 L8 -9Z\" fill=\"#c4e7ef\" /><path d=\"M-8 12H8L6 17H-6Z\" fill=\"#102f43\" /><path d=\"M-7 -19H-4 M4 -19H7\" stroke=\"#fff7c0\" stroke-width=\"2\" /><path d=\"M-7 19H-4 M4 19H7\" stroke=\"#ffb5a7\" stroke-width=\"2\" /><path d=\"M0 -19L-3 -16H3Z\" fill=\"#fff\" /></g><text x=\"137\" y=\"173.0\" fill=\"white\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"#263c48\" stroke-width=\"1.2\" stroke-linejoin=\"round\">A</text><text x=\"32\" y=\"122.0\" fill=\"white\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"#263c48\" stroke-width=\"1.2\" stroke-linejoin=\"round\">B</text></svg>",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Någon måste lämna företräde – här gäller högerregeln.",
      "A har B till vänster och har därför företräde."
    ]
  },
  {
    "id": 350,
    "category": "Trafiksituationer",
    "question": "Du kör A och ska svänga vänster. Mötande B ska rakt fram. Vem måste vänta?",
    "options": [
      "Ingen",
      "A",
      "B"
    ],
    "answer": 1,
    "explanation": "Vid vänstersväng får du inte hindra mötande trafik.",
    "image": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-8 -8 256 216\" role=\"img\" aria-label=\"Schematisk korsning med bilar och färdriktning\" font-family=\"Arial, sans-serif\"><rect width=\"256\" height=\"216\" fill=\"#dce9dc\" x=\"-8\" y=\"-8\" /><path d=\"M0 65H240V135H0Z M85 0H155V200H85Z\" fill=\"#53616c\" stroke=\"#c2ccc7\" stroke-width=\"4\" stroke-linejoin=\"round\" /><path d=\"M0 65H240V135H0Z M85 0H155V200H85Z\" fill=\"#53616c\" /><path d=\"M120 0V60 M120 140V200 M0 100H80 M160 100H240\" stroke=\"white\" stroke-dasharray=\"8 7\" stroke-width=\"2\" /><g transform=\"translate(137 168) rotate(0)\"><rect x=\"-14\" y=\"-12\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-14\" y=\"10\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-11\" y=\"-21\" width=\"22\" height=\"42\" rx=\"6\" fill=\"#155ab0\" stroke=\"#fff\" stroke-width=\"1.2\" /><path d=\"M-8 -9 L-6 -15 H6 L8 -9Z\" fill=\"#c4e7ef\" /><path d=\"M-8 12H8L6 17H-6Z\" fill=\"#102f43\" /><path d=\"M-7 -19H-4 M4 -19H7\" stroke=\"#fff7c0\" stroke-width=\"2\" /><path d=\"M-7 19H-4 M4 19H7\" stroke=\"#ffb5a7\" stroke-width=\"2\" /><path d=\"M0 -19L-3 -16H3Z\" fill=\"#fff\" /></g><g transform=\"translate(103 32) rotate(180)\"><rect x=\"-14\" y=\"-12\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-14\" y=\"10\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-11\" y=\"-21\" width=\"22\" height=\"42\" rx=\"6\" fill=\"#b33a32\" stroke=\"#fff\" stroke-width=\"1.2\" /><path d=\"M-8 -9 L-6 -15 H6 L8 -9Z\" fill=\"#c4e7ef\" /><path d=\"M-8 12H8L6 17H-6Z\" fill=\"#102f43\" /><path d=\"M-7 -19H-4 M4 -19H7\" stroke=\"#fff7c0\" stroke-width=\"2\" /><path d=\"M-7 19H-4 M4 19H7\" stroke=\"#ffb5a7\" stroke-width=\"2\" /><path d=\"M0 -19L-3 -16H3Z\" fill=\"#fff\" /></g><path d=\"M137 140V108Q137 92 110 92H65\" stroke=\"#92d9ff\" stroke-width=\"4\" fill=\"none\" /><text x=\"137\" y=\"173.0\" fill=\"white\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"#263c48\" stroke-width=\"1.2\" stroke-linejoin=\"round\">A</text><text x=\"103\" y=\"37.0\" fill=\"white\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"#263c48\" stroke-width=\"1.2\" stroke-linejoin=\"round\">B</text></svg>",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Någon måste vänta – den som svänger vänster.",
      null,
      "B kör rakt fram och ska inte behöva vänta på A."
    ]
  },
  {
    "id": 351,
    "category": "Trafiksituationer",
    "question": "Du kör A mot en stopplinje. Var ska du stanna?",
    "options": [
      "Före den vita linjen",
      "Mitt i korsningen",
      "Efter korsningen"
    ],
    "answer": 0,
    "explanation": "Stanna före stopplinjen.",
    "image": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-8 -8 256 216\" role=\"img\" aria-label=\"Schematisk korsning med bilar och färdriktning\" font-family=\"Arial, sans-serif\"><rect width=\"256\" height=\"216\" fill=\"#dce9dc\" x=\"-8\" y=\"-8\" /><path d=\"M0 65H240V135H0Z M85 0H155V200H85Z\" fill=\"#53616c\" stroke=\"#c2ccc7\" stroke-width=\"4\" stroke-linejoin=\"round\" /><path d=\"M0 65H240V135H0Z M85 0H155V200H85Z\" fill=\"#53616c\" /><path d=\"M120 0V60 M120 140V200 M0 100H80 M160 100H240\" stroke=\"white\" stroke-dasharray=\"8 7\" stroke-width=\"2\" /><g transform=\"translate(137 175) rotate(0)\"><rect x=\"-14\" y=\"-12\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-14\" y=\"10\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-11\" y=\"-21\" width=\"22\" height=\"42\" rx=\"6\" fill=\"#155ab0\" stroke=\"#fff\" stroke-width=\"1.2\" /><path d=\"M-8 -9 L-6 -15 H6 L8 -9Z\" fill=\"#c4e7ef\" /><path d=\"M-8 12H8L6 17H-6Z\" fill=\"#102f43\" /><path d=\"M-7 -19H-4 M4 -19H7\" stroke=\"#fff7c0\" stroke-width=\"2\" /><path d=\"M-7 19H-4 M4 19H7\" stroke=\"#ffb5a7\" stroke-width=\"2\" /><path d=\"M0 -19L-3 -16H3Z\" fill=\"#fff\" /></g><path d=\"M121 145H155\" stroke=\"white\" stroke-width=\"5\" /><image href=\"assets/road-signs/b2-1.png\" x=\"166.0\" y=\"144.0\" width=\"30.0\" height=\"30.0\" /><text x=\"137\" y=\"180.0\" fill=\"white\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"#263c48\" stroke-width=\"1.2\" stroke-linejoin=\"round\">A</text></svg>",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Du får inte stanna mitt i korsningen.",
      "Du ska stanna före korsningen, inte efter."
    ]
  },
  {
    "id": 400,
    "category": "Vägmärken",
    "question": "Vad varnar märket för?",
    "options": [
      "En vägkorsning",
      "Ett sjukhus i närheten",
      "En järnvägskorsning"
    ],
    "answer": 0,
    "explanation": "Varning för vägkorsning. Om inget annat anges gäller högerregeln i korsningen.",
    "image": "<img class=\"road-sign\" src=\"assets/road-signs/a28-1.png\" alt=\"Varningsmärke med svart kors\" decoding=\"async\">",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Sjukhus visas med en blå upplysningsskylt, inte med ett varningsmärke.",
      "Järnvägskorsning har egna varningsmärken med bom eller lok."
    ]
  },
  {
    "id": 401,
    "category": "Vägmärken",
    "question": "Vad varnar märket för?",
    "options": [
      "Trafiksignaler ur funktion",
      "Trafiksignal längre fram",
      "Polis som dirigerar trafiken"
    ],
    "answer": 1,
    "explanation": "Varning för trafiksignal. Var beredd på att signalen kan visa rött.",
    "image": "<img class=\"road-sign\" src=\"assets/road-signs/a22-1.png\" alt=\"Varningsmärke med trafikljus\" decoding=\"async\">",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Märket säger inte att signalen är ur funktion – bara att en signal kommer.",
      null,
      "Polisdirigering har inget eget varningsmärke av den här typen."
    ]
  },
  {
    "id": 402,
    "category": "Vägmärken",
    "question": "Vad betyder märket med utropstecken?",
    "options": [
      "Olycksdrabbad sträcka med fartkamera",
      "Allmän hastighetsbegränsning",
      "Varning för annan fara"
    ],
    "answer": 2,
    "explanation": "Varning för annan fara. En tilläggstavla anger ofta vilken fara det gäller.",
    "image": "<img class=\"road-sign\" src=\"assets/road-signs/a40-1.png\" alt=\"Varningsmärke med utropstecken\" decoding=\"async\">",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Fartkameror visas med en egen skylt om trafiksäkerhetskontroll.",
      "Hastighetsbegränsningar visas med runda förbudsmärken.",
      null
    ]
  },
  {
    "id": 403,
    "category": "Vägmärken",
    "question": "Vad varnar märket för?",
    "options": [
      "Farlig kurva åt höger",
      "Påbjuden högersväng",
      "Huvudleden svänger höger"
    ],
    "answer": 0,
    "explanation": "Varning för farlig kurva. Sänk farten före kurvan.",
    "image": "<img class=\"road-sign\" src=\"assets/road-signs/a1-2.png\" alt=\"Varningsmärke med böjd pil åt höger\" decoding=\"async\">",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Påbjuden körriktning visas på ett runt blått märke.",
      "Att huvudleden svänger visas med en tilläggstavla."
    ]
  },
  {
    "id": 404,
    "category": "Vägmärken",
    "question": "Vad innebär märket?",
    "options": [
      "Viltstängsel börjar här",
      "Risk för älg på vägen",
      "Jakt pågår i området"
    ],
    "answer": 1,
    "explanation": "Varning för älg. Risken är störst i gryning och skymning – sänk farten och var beredd att stanna.",
    "image": "<img class=\"road-sign\" src=\"assets/road-signs/a19-1.png\" alt=\"Varningsmärke med älg\" decoding=\"async\">",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Märket varnar för älg, inte för var ett viltstängsel börjar.",
      null,
      "Jakt har inget eget vägmärke."
    ]
  },
  {
    "id": 405,
    "category": "Vägmärken",
    "question": "Vad varnar märket för?",
    "options": [
      "Gångfartsområde börjar efter märket",
      "Gågata eller torg längre fram",
      "Barn, t.ex. vid skola eller lekplats"
    ],
    "answer": 2,
    "explanation": "Varning för barn. Barn kan röra sig oförutsägbart – sänk farten.",
    "image": "<img class=\"road-sign\" src=\"assets/road-signs/a15-1.png\" alt=\"Varningsmärke med två barn\" decoding=\"async\">",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Gångfartsområde har ett eget blått märke.",
      "Gågata har ett eget blått märke.",
      null
    ]
  },
  {
    "id": 406,
    "category": "Vägmärken",
    "question": "Vad varnar märket för?",
    "options": [
      "Övergångsställe längre fram",
      "Påbjuden gångbana",
      "Förbud mot gångtrafik"
    ],
    "answer": 0,
    "explanation": "Varning för övergångsställe. Var beredd att lämna gående företräde.",
    "image": "<img class=\"road-sign\" src=\"assets/road-signs/a13-1.png\" alt=\"Varningsmärke med gående på övergångsställe\" decoding=\"async\">",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Påbjuden gångbana visas på ett runt blått märke.",
      "Förbud mot gångtrafik visas på ett runt förbudsmärke."
    ]
  },
  {
    "id": 407,
    "category": "Vägmärken",
    "question": "Vad varnar märket för?",
    "options": [
      "Påbjuden cykelbana",
      "Cyklande och mopedförare",
      "Cykelparkering"
    ],
    "answer": 1,
    "explanation": "Varning för cyklande och mopedförare som kan korsa eller färdas på vägen.",
    "image": "<img class=\"road-sign\" src=\"assets/road-signs/a16-1.png\" alt=\"Varningsmärke med cykel\" decoding=\"async\">",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Påbjuden cykelbana visas på ett runt blått märke.",
      null,
      "Cykelparkering visas med P-märke och cykelsymbol."
    ]
  },
  {
    "id": 408,
    "category": "Vägmärken",
    "question": "Vad varnar märket för?",
    "options": [
      "Ras eller stenskott",
      "Grusväg utan beläggning",
      "Vägarbete"
    ],
    "answer": 2,
    "explanation": "Varning för vägarbete. Personal och maskiner kan finnas på eller nära vägen.",
    "image": "<img class=\"road-sign\" src=\"assets/road-signs/a20-1.png\" alt=\"Varningsmärke med person som gräver\" decoding=\"async\">",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Ras och stenskott har egna varningsmärken.",
      "Grusväg har ett eget varningsmärke.",
      null
    ]
  },
  {
    "id": 409,
    "category": "Vägmärken",
    "question": "Vad betyder märket?",
    "options": [
      "Huvudled upphör",
      "Huvudled börjar",
      "Förbud mot omkörning upphör"
    ],
    "answer": 0,
    "explanation": "Huvudleden upphör. Därefter gäller vanliga regler, t.ex. högerregeln, om inget annat är utmärkt.",
    "image": "<img class=\"road-sign\" src=\"assets/road-signs/b5-1.png\" alt=\"Gul romb med svarta diagonala streck\" decoding=\"async\">",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Huvudled börjar visas med en gul romb utan streck.",
      "Förbud mot omkörning upphör har ett eget runt märke."
    ]
  },
  {
    "id": 410,
    "category": "Vägmärken",
    "question": "Vad betyder märket?",
    "options": [
      "Två körfält i samma riktning",
      "Förbud mot omkörning",
      "Varning för köbildning"
    ],
    "answer": 1,
    "explanation": "Du får inte köra om motordrivna fordon med fler än två hjul. Cyklar och motorcyklar får köras om.",
    "image": "<img class=\"road-sign\" src=\"assets/road-signs/c27-1.png\" alt=\"Förbudsmärke med röd och svart bil\" decoding=\"async\">",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Två körfält i samma riktning visas med ett blått upplysningsmärke.",
      null,
      "Köbildning har ett eget varningsmärke."
    ]
  },
  {
    "id": 411,
    "category": "Vägmärken",
    "question": "Vad betyder märket?",
    "options": [
      "Påbjuden körriktning vänster",
      "Förbud mot U-sväng",
      "Förbud mot sväng till vänster"
    ],
    "answer": 2,
    "explanation": "Märket förbjuder vänstersväng i korsningen.",
    "image": "<img class=\"road-sign\" src=\"assets/road-signs/c25-1.png\" alt=\"Förbudsmärke med vänsterpil och röd snedstreck\" decoding=\"async\">",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Påbjuden körriktning visas på ett runt blått märke.",
      "U-sväng visas med en U-formad pil.",
      null
    ]
  },
  {
    "id": 412,
    "category": "Vägmärken",
    "question": "Vad betyder märket?",
    "options": [
      "Förbud mot U-sväng",
      "Förbud mot sväng vänster",
      "Vändplats"
    ],
    "answer": 0,
    "explanation": "Märket förbjuder U-sväng.",
    "image": "<img class=\"road-sign\" src=\"assets/road-signs/c26-1.png\" alt=\"Förbudsmärke med U-formad pil och röd snedstreck\" decoding=\"async\">",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Förbud mot vänstersväng visas med en pil åt vänster.",
      "Vändplats visas med en blå upplysningsskylt."
    ]
  },
  {
    "id": 413,
    "category": "Vägmärken",
    "question": "Vad betyder märket?",
    "options": [
      "Rekommenderad hastighet 30 km/h",
      "Högsta tillåtna hastighet 30 km/h",
      "Lägsta tillåtna hastighet 30 km/h"
    ],
    "answer": 1,
    "explanation": "Hastighetsbegränsning: du får inte köra fortare än 30 km/h.",
    "image": "<img class=\"road-sign\" src=\"assets/road-signs/c31-3.png\" alt=\"Runt förbudsmärke med talet 30\" decoding=\"async\">",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Rekommenderad hastighet visas på en fyrkantig tilläggstavla.",
      null,
      "Lägsta hastighet visas på ett blått påbudsmärke."
    ]
  },
  {
    "id": 414,
    "category": "Vägmärken",
    "question": "Du kör personbil med släpvagn förbi märket. Vilken högsta hastighet gäller för dig?",
    "options": [
      "90 km/h",
      "100 km/h",
      "80 km/h"
    ],
    "answer": 2,
    "explanation": "Med släpvagn gäller normalt högst 80 km/h (bromsat släp eller lätt obromsat släp), även där högre hastighet är skyltad. För vissa obromsade släp gäller 40 km/h.",
    "image": "<img class=\"road-sign\" src=\"assets/road-signs/c31-9.png\" alt=\"Runt förbudsmärke med talet 90\" decoding=\"async\">",
    "licenses": [
      "B"
    ],
    "sources": [
      {
        "title": "Transportstyrelsen: Köra personbil eller lätt lastbil med släp- eller husvagn",
        "url": "https://www.transportstyrelsen.se/hastighet-slap"
      },
      {
        "title": "Trafikförordningen (1998:1276), 4 kap. 20 §",
        "url": "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/trafikforordning-19981276_sfs-1998-1276/"
      }
    ],
    "checkedAt": "2026-12-11",
    "why": [
      "90 km/h är skyltat, men med släpvagn gäller normalt högst 80 km/h.",
      "Med släpvagn gäller normalt högst 80 km/h.",
      null
    ]
  },
  {
    "id": 415,
    "category": "Vägmärken",
    "question": "Vad betyder märket?",
    "options": [
      "Påbjuden cykelbana",
      "Varning för cyklister",
      "Cykelförbud"
    ],
    "answer": 0,
    "explanation": "Påbjuden cykelbana. Bilar får inte köra där.",
    "image": "<img class=\"road-sign\" src=\"assets/road-signs/d4-1.png\" alt=\"Blått runt märke med vit cykel\" decoding=\"async\">",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Varning för cyklister visas på ett triangulärt varningsmärke.",
      "Cykelförbud visas på ett runt förbudsmärke med röd kant."
    ]
  },
  {
    "id": 416,
    "category": "Vägmärken",
    "question": "Vad betyder märket?",
    "options": [
      "Varning för gående",
      "Påbjuden gångbana",
      "Gågata"
    ],
    "answer": 1,
    "explanation": "Påbjuden gångbana – avsedd för gående.",
    "image": "<img class=\"road-sign\" src=\"assets/road-signs/d5-1.png\" alt=\"Blått runt märke med vit gående\" decoding=\"async\">",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Varning för gående visas på ett triangulärt varningsmärke.",
      null,
      "Gågata har ett eget blått, fyrkantigt märke."
    ]
  },
  {
    "id": 417,
    "category": "Vägmärken",
    "question": "Vad betyder märket?",
    "options": [
      "Sväng höger i nästa korsning",
      "Utfart till höger",
      "Passera till höger om märket"
    ],
    "answer": 2,
    "explanation": "Påbjuden passage: du ska passera på höger sida om märket, t.ex. vid en refug.",
    "image": "<img class=\"road-sign\" src=\"assets/road-signs/d2-1.png\" alt=\"Blått runt märke med vit pil snett nedåt höger\" decoding=\"async\">",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Märket pekar snett nedåt och anger var du ska passera.",
      "Utfart visas inte på det här sättet.",
      null
    ]
  },
  {
    "id": 418,
    "category": "Vägmärken",
    "question": "Vad betyder märket?",
    "options": [
      "Cirkulationsplats",
      "Vändplats",
      "Återvändsväg"
    ],
    "answer": 0,
    "explanation": "Cirkulationsplats. Trafiken går moturs runt mittön. Väjningsplikt anges oftast med ett eget märke.",
    "image": "<img class=\"road-sign\" src=\"assets/road-signs/d3-1.png\" alt=\"Blått runt märke med tre vita pilar i en cirkel\" decoding=\"async\">",
    "licenses": [
      "A",
      "B"
    ],
    "checkedAt": "2026-12-11",
    "why": [
      null,
      "Vändplats visas på en blå upplysningsskylt.",
      "Återvändsväg visas med en blå skylt med rött tvärstreck."
    ]
  },
  {
    "id": 419,
    "category": "Vägmärken",
    "question": "Vad betyder märket?",
    "options": [
      "Polisstation",
      "Parkering",
      "Pendlarhållplats"
    ],
    "answer": 1,
    "explanation": "Anvisningsmärke för parkering. Tilläggstavlor kan ange tider och villkor.",
    "image": "<img class=\"road-sign\" src=\"assets/road-signs/e19-1.png\" alt=\"Blå skylt med vitt P\" decoding=\"async\">",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Polisstation har en egen skylt.",
      null,
      "Pendlarhållplats visas inte med bara ett P."
    ]
  },
  {
    "id": 420,
    "category": "Vägmärken",
    "question": "Vad är en plats med detta märke till för?",
    "options": [
      "Korttidsparkering för högst 15 minuter",
      "Plats för att vända med fordonet",
      "Att möta eller släppa förbi andra fordon"
    ],
    "answer": 2,
    "explanation": "Mötesplats (E18) är till för att möta eller släppa förbi andra fordon. Det är förbjudet att parkera på en mötesplats.",
    "image": "<img class=\"road-sign\" src=\"assets/road-signs/e18-1.png\" alt=\"Blå skylt med vitt M\" decoding=\"async\">",
    "licenses": [
      "A",
      "B"
    ],
    "sources": [
      {
        "title": "Transportstyrelsen: Stanna och parkera",
        "url": "https://www.transportstyrelsen.se/sv/vagtrafik/trafikregler-och-vagmarken/trafikregler/generella-trafikregler/stanna-och-parkera/"
      }
    ],
    "checkedAt": "2026-12-11",
    "why": [
      "Platsen får inte användas för parkering, inte ens en kort stund.",
      "Vändning är inte platsens syfte.",
      null
    ]
  },
  {
    "id": 421,
    "category": "Vägmärken",
    "question": "Vad betyder märket?",
    "options": [
      "Återvändsväg",
      "Vägen tar slut för lastbilar",
      "Förbud mot genomfart med cykel"
    ],
    "answer": 0,
    "explanation": "Återvändsväg (E17) – vägen saknar genomfart.",
    "image": "<img class=\"road-sign\" src=\"assets/road-signs/e17-1.png\" alt=\"Blå skylt med vit stapel och rött tvärstreck\" decoding=\"async\">",
    "licenses": [
      "A",
      "B"
    ],
    "checkedAt": "2026-12-11",
    "why": [
      null,
      "Märket gäller alla fordon, inte bara lastbilar.",
      "Märket säger inget om cykel."
    ]
  },
  {
    "id": 422,
    "category": "Vägmärken",
    "question": "Vad betyder märket?",
    "options": [
      "Påbjuden körriktning i nästa korsning",
      "Enkelriktad trafik",
      "Motorväg börjar"
    ],
    "answer": 1,
    "explanation": "Enkelriktad trafik i pilens riktning.",
    "image": "<img class=\"road-sign\" src=\"assets/road-signs/e16-1.png\" alt=\"Blå avlång skylt med vit pil\" decoding=\"async\">",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Påbjuden körriktning visas på ett runt blått märke.",
      null,
      "Motorväg visas med en skylt med motorvägssymbol."
    ]
  },
  {
    "id": 423,
    "category": "Vägmärken",
    "question": "Hur ser varningsmärken ut?",
    "options": [
      "Runda med röd kant och gul botten",
      "Fyrkantiga och blå med vit symbol",
      "Trekantiga med röd kant och gul botten"
    ],
    "answer": 2,
    "explanation": "Varningsmärken är trianglar med röd kant och gul botten.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Runda med röd kant är förbudsmärken.",
      "Blå fyrkantiga skyltar är ofta upplysningsmärken.",
      null
    ]
  },
  {
    "id": 424,
    "category": "Vägmärken",
    "question": "Hur ser påbudsmärken ut?",
    "options": [
      "Runda och blå med vit symbol",
      "Runda med röd kant och gul botten",
      "Fyrkantiga och gröna"
    ],
    "answer": 0,
    "explanation": "Påbudsmärken är runda och blå. De talar om vad du ska göra.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Runda med röd kant är förbudsmärken.",
      "Påbudsmärken är inte gröna eller fyrkantiga."
    ]
  },
  {
    "id": 425,
    "category": "Vägmärken",
    "question": "Vad är det som kännetecknar förbudsmärken?",
    "options": [
      "Blå fyrkantig skylt",
      "Rund form med röd kant",
      "Gul romb med vit kant"
    ],
    "answer": 1,
    "explanation": "Förbudsmärken är runda med röd kant.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Blå fyrkantiga skyltar är upplysningsmärken.",
      null,
      "En gul romb anger huvudled."
    ]
  },
  {
    "id": 426,
    "category": "Vägmärken",
    "question": "Polis, trafiksignal, vägmärke och trafikregel säger olika saker. Vad gäller i första hand?",
    "options": [
      "Vägmärket",
      "Trafiksignalen",
      "Polisens tecken"
    ],
    "answer": 2,
    "explanation": "Ordningen är: polisens tecken, trafiksignal, vägmärke och sist de allmänna trafikreglerna.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Vägmärken går efter polisens tecken och trafiksignaler.",
      "Trafiksignaler går efter polisens tecken.",
      null
    ]
  },
  {
    "id": 427,
    "category": "Vägmärken",
    "question": "Vad gör en tilläggstavla under ett vägmärke?",
    "options": [
      "Preciserar eller begränsar märkets betydelse",
      "Upphäver märket under natten och helger",
      "Visar avståndet till närmaste större ort"
    ],
    "answer": 0,
    "explanation": "Tilläggstavlan kan ange t.ex. tid, avstånd eller vilka fordon märket gäller.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Tilläggstavlan upphäver inte märket – den preciserar det.",
      "Avstånd till orter visas på vägvisare."
    ]
  },
  {
    "id": 428,
    "category": "Vägmärken",
    "question": "Hur ser en väjningslinje ut?",
    "options": [
      "En heldragen bred linje tvärs över körfältet",
      "En rad vita trianglar tvärs över körfältet",
      "Gul sicksacklinje längs körbanans kant"
    ],
    "answer": 1,
    "explanation": "Väjningslinjen består av trianglar (\"hajtänder\") och visar var du ska stanna om du behöver lämna företräde.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "En heldragen bred linje tvärs över körfältet är en stopplinje.",
      null,
      "Gul sicksacklinje gäller stannande och parkering."
    ]
  },
  {
    "id": 429,
    "category": "Vägmärken",
    "question": "Vad betyder en varningslinje (långa streck med korta mellanrum)?",
    "options": [
      "Att det är förbjudet att korsa linjen i båda riktningar",
      "Att det finns en parkeringsficka längre fram",
      "Att du ska vara extra uppmärksam, t.ex. på skymd sikt"
    ],
    "answer": 2,
    "explanation": "Varningslinjen får korsas, men den varnar för att sikten eller trafiken gör det riskabelt.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Det är en heldragen spärrlinje som inte får korsas.",
      "Varningslinjen säger inget om parkeringsfickor.",
      null
    ]
  },
  {
    "id": 430,
    "category": "Trafiksituationer",
    "question": "A kör rakt fram på huvudled. B kommer från höger och har väjningsplikt. Vem ska lämna företräde?",
    "options": [
      "A",
      "B",
      "Den som kommer först"
    ],
    "answer": 1,
    "explanation": "Huvudled går före högerregeln. B har väjningsplikt.",
    "image": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-8 -8 256 216\" role=\"img\" aria-label=\"Korsning där A kör på huvudled och B kommer från höger med väjningsplikt\" font-family=\"Arial, sans-serif\"><rect width=\"256\" height=\"216\" fill=\"#dce9dc\" x=\"-8\" y=\"-8\" /><path d=\"M0 65H240V135H0Z M85 0H155V200H85Z\" fill=\"#53616c\" stroke=\"#c2ccc7\" stroke-width=\"4\" stroke-linejoin=\"round\" /><path d=\"M0 65H240V135H0Z M85 0H155V200H85Z\" fill=\"#53616c\" /><path d=\"M120 0V60 M120 140V200 M0 100H80 M160 100H240\" stroke=\"white\" stroke-dasharray=\"8 7\" stroke-width=\"2\" /><image href=\"assets/road-signs/b4-1.png\" x=\"157\" y=\"145\" width=\"30\" height=\"30\" /><image href=\"assets/road-signs/b1-1.png\" x=\"190.0\" y=\"38.0\" width=\"30.0\" height=\"27.0\" /><g transform=\"translate(137 172) rotate(0)\"><rect x=\"-14\" y=\"-12\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-14\" y=\"10\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-11\" y=\"-21\" width=\"22\" height=\"42\" rx=\"6\" fill=\"#155ab0\" stroke=\"#fff\" stroke-width=\"1.2\" /><path d=\"M-8 -9 L-6 -15 H6 L8 -9Z\" fill=\"#c4e7ef\" /><path d=\"M-8 12H8L6 17H-6Z\" fill=\"#102f43\" /><path d=\"M-7 -19H-4 M4 -19H7\" stroke=\"#fff7c0\" stroke-width=\"2\" /><path d=\"M-7 19H-4 M4 19H7\" stroke=\"#ffb5a7\" stroke-width=\"2\" /><path d=\"M0 -19L-3 -16H3Z\" fill=\"#fff\" /></g><text x=\"137\" y=\"177\" font-size=\"13\" font-weight=\"700\" font-family=\"Arial, sans-serif\" fill=\"white\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"#263c48\" stroke-width=\"1.2\" stroke-linejoin=\"round\">A</text><g transform=\"translate(205 83) rotate(-90)\"><rect x=\"-14\" y=\"-12\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-14\" y=\"10\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-11\" y=\"-21\" width=\"22\" height=\"42\" rx=\"6\" fill=\"#c62828\" stroke=\"#fff\" stroke-width=\"1.2\" /><path d=\"M-8 -9 L-6 -15 H6 L8 -9Z\" fill=\"#c4e7ef\" /><path d=\"M-8 12H8L6 17H-6Z\" fill=\"#102f43\" /><path d=\"M-7 -19H-4 M4 -19H7\" stroke=\"#fff7c0\" stroke-width=\"2\" /><path d=\"M-7 19H-4 M4 19H7\" stroke=\"#ffb5a7\" stroke-width=\"2\" /><path d=\"M0 -19L-3 -16H3Z\" fill=\"#fff\" /></g><text x=\"205\" y=\"88\" font-size=\"13\" font-weight=\"700\" font-family=\"Arial, sans-serif\" fill=\"white\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"#263c48\" stroke-width=\"1.2\" stroke-linejoin=\"round\">B</text></svg>",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "A kör på huvudleden och har företräde.",
      null,
      "Ordningen bestäms av reglerna, inte av vem som kommer först."
    ]
  },
  {
    "id": 431,
    "category": "Trafiksituationer",
    "question": "A har väjningsplikt (se märket). B kommer från vänster. Vem ska lämna företräde?",
    "options": [
      "B, eftersom A har B till vänster",
      "A",
      "Ingen, båda kör samtidigt"
    ],
    "answer": 1,
    "explanation": "Väjningspliktsmärket gäller före högerregeln. A ska lämna företräde åt trafik från båda hållen.",
    "image": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-8 -8 256 216\" role=\"img\" aria-label=\"Korsning där A har väjningsplikt och B kommer från vänster\" font-family=\"Arial, sans-serif\"><rect width=\"256\" height=\"216\" fill=\"#dce9dc\" x=\"-8\" y=\"-8\" /><path d=\"M0 65H240V135H0Z M85 0H155V200H85Z\" fill=\"#53616c\" stroke=\"#c2ccc7\" stroke-width=\"4\" stroke-linejoin=\"round\" /><path d=\"M0 65H240V135H0Z M85 0H155V200H85Z\" fill=\"#53616c\" /><path d=\"M120 0V60 M120 140V200 M0 100H80 M160 100H240\" stroke=\"white\" stroke-dasharray=\"8 7\" stroke-width=\"2\" /><image href=\"assets/road-signs/b1-1.png\" x=\"157.0\" y=\"140.0\" width=\"30.0\" height=\"27.0\" /><g transform=\"translate(137 172) rotate(0)\"><rect x=\"-14\" y=\"-12\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-14\" y=\"10\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-11\" y=\"-21\" width=\"22\" height=\"42\" rx=\"6\" fill=\"#155ab0\" stroke=\"#fff\" stroke-width=\"1.2\" /><path d=\"M-8 -9 L-6 -15 H6 L8 -9Z\" fill=\"#c4e7ef\" /><path d=\"M-8 12H8L6 17H-6Z\" fill=\"#102f43\" /><path d=\"M-7 -19H-4 M4 -19H7\" stroke=\"#fff7c0\" stroke-width=\"2\" /><path d=\"M-7 19H-4 M4 19H7\" stroke=\"#ffb5a7\" stroke-width=\"2\" /><path d=\"M0 -19L-3 -16H3Z\" fill=\"#fff\" /></g><text x=\"137\" y=\"177\" font-size=\"13\" font-weight=\"700\" font-family=\"Arial, sans-serif\" fill=\"white\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"#263c48\" stroke-width=\"1.2\" stroke-linejoin=\"round\">A</text><g transform=\"translate(35 117) rotate(90)\"><rect x=\"-14\" y=\"-12\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-14\" y=\"10\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-11\" y=\"-21\" width=\"22\" height=\"42\" rx=\"6\" fill=\"#c62828\" stroke=\"#fff\" stroke-width=\"1.2\" /><path d=\"M-8 -9 L-6 -15 H6 L8 -9Z\" fill=\"#c4e7ef\" /><path d=\"M-8 12H8L6 17H-6Z\" fill=\"#102f43\" /><path d=\"M-7 -19H-4 M4 -19H7\" stroke=\"#fff7c0\" stroke-width=\"2\" /><path d=\"M-7 19H-4 M4 19H7\" stroke=\"#ffb5a7\" stroke-width=\"2\" /><path d=\"M0 -19L-3 -16H3Z\" fill=\"#fff\" /></g><text x=\"35\" y=\"122\" font-size=\"13\" font-weight=\"700\" font-family=\"Arial, sans-serif\" fill=\"white\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"#263c48\" stroke-width=\"1.2\" stroke-linejoin=\"round\">B</text></svg>",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Väjningsplikt gäller före högerregeln.",
      null,
      "A har väjningsplikt och ska lämna företräde."
    ]
  },
  {
    "id": 432,
    "category": "Trafiksituationer",
    "question": "A har stopplikt. B är långt bort till vänster och vägen är i övrigt fri. Vad gäller för A?",
    "options": [
      "A får rulla sakta igenom utan att stanna",
      "A måste stanna helt vid stopplinjen",
      "A behöver bara stanna om B är nära"
    ],
    "answer": 1,
    "explanation": "Stopplikt innebär alltid ett fullständigt stopp, även när vägen är fri.",
    "image": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-8 -8 256 216\" role=\"img\" aria-label=\"Korsning med stoppmärke för A och en bil B långt bort till vänster\" font-family=\"Arial, sans-serif\"><rect width=\"256\" height=\"216\" fill=\"#dce9dc\" x=\"-8\" y=\"-8\" /><path d=\"M0 65H240V135H0Z M85 0H155V200H85Z\" fill=\"#53616c\" stroke=\"#c2ccc7\" stroke-width=\"4\" stroke-linejoin=\"round\" /><path d=\"M0 65H240V135H0Z M85 0H155V200H85Z\" fill=\"#53616c\" /><path d=\"M120 0V60 M120 140V200 M0 100H80 M160 100H240\" stroke=\"white\" stroke-dasharray=\"8 7\" stroke-width=\"2\" /><path d=\"M121 142H155\" stroke=\"white\" stroke-width=\"5\" /><image href=\"assets/road-signs/b2-1.png\" x=\"159.0\" y=\"139.0\" width=\"26.0\" height=\"26.0\" /><g transform=\"translate(137 172) rotate(0)\"><rect x=\"-14\" y=\"-12\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-14\" y=\"10\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-11\" y=\"-21\" width=\"22\" height=\"42\" rx=\"6\" fill=\"#155ab0\" stroke=\"#fff\" stroke-width=\"1.2\" /><path d=\"M-8 -9 L-6 -15 H6 L8 -9Z\" fill=\"#c4e7ef\" /><path d=\"M-8 12H8L6 17H-6Z\" fill=\"#102f43\" /><path d=\"M-7 -19H-4 M4 -19H7\" stroke=\"#fff7c0\" stroke-width=\"2\" /><path d=\"M-7 19H-4 M4 19H7\" stroke=\"#ffb5a7\" stroke-width=\"2\" /><path d=\"M0 -19L-3 -16H3Z\" fill=\"#fff\" /></g><text x=\"137\" y=\"177\" font-size=\"13\" font-weight=\"700\" font-family=\"Arial, sans-serif\" fill=\"white\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"#263c48\" stroke-width=\"1.2\" stroke-linejoin=\"round\">A</text><g transform=\"translate(18 117) rotate(90)\"><rect x=\"-14\" y=\"-12\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-14\" y=\"10\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-11\" y=\"-21\" width=\"22\" height=\"42\" rx=\"6\" fill=\"#c62828\" stroke=\"#fff\" stroke-width=\"1.2\" /><path d=\"M-8 -9 L-6 -15 H6 L8 -9Z\" fill=\"#c4e7ef\" /><path d=\"M-8 12H8L6 17H-6Z\" fill=\"#102f43\" /><path d=\"M-7 -19H-4 M4 -19H7\" stroke=\"#fff7c0\" stroke-width=\"2\" /><path d=\"M-7 19H-4 M4 19H7\" stroke=\"#ffb5a7\" stroke-width=\"2\" /><path d=\"M0 -19L-3 -16H3Z\" fill=\"#fff\" /></g><text x=\"18\" y=\"122\" font-size=\"13\" font-weight=\"700\" font-family=\"Arial, sans-serif\" fill=\"white\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"#263c48\" stroke-width=\"1.2\" stroke-linejoin=\"round\">B</text></svg>",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Stopplikt kräver alltid ett helt stopp.",
      null,
      "Stopplikt gäller även när vägen är fri."
    ]
  },
  {
    "id": 433,
    "category": "Trafiksituationer",
    "question": "T-korsning utan skyltar. A kör rakt fram. B kommer från vägen till höger om A. Vem ska lämna företräde?",
    "options": [
      "A",
      "B, eftersom vägen tar slut för B",
      "Den som kör fortast"
    ],
    "answer": 0,
    "explanation": "Högerregeln gäller även i T-korsningar. B kommer från höger, så A ska väja.",
    "image": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-8 -8 256 216\" role=\"img\" aria-label=\"T-korsning där A kommer från vänster och B kommer upp från vägen till höger om A\" font-family=\"Arial, sans-serif\"><rect width=\"256\" height=\"216\" fill=\"#dce9dc\" x=\"-8\" y=\"-8\" /><path d=\"M0 65H240V135H0Z M85 135H155V200H85Z\" fill=\"#53616c\" stroke=\"#c2ccc7\" stroke-width=\"4\" stroke-linejoin=\"round\" /><path d=\"M0 65H240V135H0Z M85 135H155V200H85Z\" fill=\"#53616c\" /><path d=\"M0 100H240 M120 140V200\" stroke=\"white\" stroke-dasharray=\"8 7\" stroke-width=\"2\" /><g transform=\"translate(35 117) rotate(90)\"><rect x=\"-14\" y=\"-12\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-14\" y=\"10\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-11\" y=\"-21\" width=\"22\" height=\"42\" rx=\"6\" fill=\"#155ab0\" stroke=\"#fff\" stroke-width=\"1.2\" /><path d=\"M-8 -9 L-6 -15 H6 L8 -9Z\" fill=\"#c4e7ef\" /><path d=\"M-8 12H8L6 17H-6Z\" fill=\"#102f43\" /><path d=\"M-7 -19H-4 M4 -19H7\" stroke=\"#fff7c0\" stroke-width=\"2\" /><path d=\"M-7 19H-4 M4 19H7\" stroke=\"#ffb5a7\" stroke-width=\"2\" /><path d=\"M0 -19L-3 -16H3Z\" fill=\"#fff\" /></g><text x=\"35\" y=\"122\" font-size=\"13\" font-weight=\"700\" font-family=\"Arial, sans-serif\" fill=\"white\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"#263c48\" stroke-width=\"1.2\" stroke-linejoin=\"round\">A</text><g transform=\"translate(137 182) rotate(0)\"><rect x=\"-14\" y=\"-12\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-14\" y=\"10\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-11\" y=\"-21\" width=\"22\" height=\"42\" rx=\"6\" fill=\"#c62828\" stroke=\"#fff\" stroke-width=\"1.2\" /><path d=\"M-8 -9 L-6 -15 H6 L8 -9Z\" fill=\"#c4e7ef\" /><path d=\"M-8 12H8L6 17H-6Z\" fill=\"#102f43\" /><path d=\"M-7 -19H-4 M4 -19H7\" stroke=\"#fff7c0\" stroke-width=\"2\" /><path d=\"M-7 19H-4 M4 19H7\" stroke=\"#ffb5a7\" stroke-width=\"2\" /><path d=\"M0 -19L-3 -16H3Z\" fill=\"#fff\" /></g><text x=\"137\" y=\"187\" font-size=\"13\" font-weight=\"700\" font-family=\"Arial, sans-serif\" fill=\"white\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"#263c48\" stroke-width=\"1.2\" stroke-linejoin=\"round\">B</text></svg>",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Högerregeln gäller även när vägen tar slut i en T-korsning.",
      "Farten avgör aldrig företrädet."
    ]
  },
  {
    "id": 434,
    "category": "Trafiksituationer",
    "question": "T-korsning utan skyltar. A ska svänga vänster. B kommer från vänster och ska rakt fram. Vem ska lämna företräde?",
    "options": [
      "A, eftersom A svänger",
      "A, eftersom A:s väg tar slut",
      "B"
    ],
    "answer": 2,
    "explanation": "B har A till höger och ska därför väja enligt högerregeln.",
    "image": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-8 -8 256 216\" role=\"img\" aria-label=\"T-korsning där A ska svänga vänster och B kommer från vänster\" font-family=\"Arial, sans-serif\"><rect width=\"256\" height=\"216\" fill=\"#dce9dc\" x=\"-8\" y=\"-8\" /><path d=\"M0 65H240V135H0Z M85 135H155V200H85Z\" fill=\"#53616c\" stroke=\"#c2ccc7\" stroke-width=\"4\" stroke-linejoin=\"round\" /><path d=\"M0 65H240V135H0Z M85 135H155V200H85Z\" fill=\"#53616c\" /><path d=\"M0 100H240 M120 140V200\" stroke=\"white\" stroke-dasharray=\"8 7\" stroke-width=\"2\" /><g transform=\"translate(137 182) rotate(0)\"><rect x=\"-14\" y=\"-12\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-14\" y=\"10\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-11\" y=\"-21\" width=\"22\" height=\"42\" rx=\"6\" fill=\"#155ab0\" stroke=\"#fff\" stroke-width=\"1.2\" /><path d=\"M-8 -9 L-6 -15 H6 L8 -9Z\" fill=\"#c4e7ef\" /><path d=\"M-8 12H8L6 17H-6Z\" fill=\"#102f43\" /><path d=\"M-7 -19H-4 M4 -19H7\" stroke=\"#fff7c0\" stroke-width=\"2\" /><path d=\"M-7 19H-4 M4 19H7\" stroke=\"#ffb5a7\" stroke-width=\"2\" /><path d=\"M0 -19L-3 -16H3Z\" fill=\"#fff\" /></g><text x=\"137\" y=\"187\" font-size=\"13\" font-weight=\"700\" font-family=\"Arial, sans-serif\" fill=\"white\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"#263c48\" stroke-width=\"1.2\" stroke-linejoin=\"round\">A</text><g transform=\"translate(35 117) rotate(90)\"><rect x=\"-14\" y=\"-12\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-14\" y=\"10\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-11\" y=\"-21\" width=\"22\" height=\"42\" rx=\"6\" fill=\"#c62828\" stroke=\"#fff\" stroke-width=\"1.2\" /><path d=\"M-8 -9 L-6 -15 H6 L8 -9Z\" fill=\"#c4e7ef\" /><path d=\"M-8 12H8L6 17H-6Z\" fill=\"#102f43\" /><path d=\"M-7 -19H-4 M4 -19H7\" stroke=\"#fff7c0\" stroke-width=\"2\" /><path d=\"M-7 19H-4 M4 19H7\" stroke=\"#ffb5a7\" stroke-width=\"2\" /><path d=\"M0 -19L-3 -16H3Z\" fill=\"#fff\" /></g><text x=\"35\" y=\"122\" font-size=\"13\" font-weight=\"700\" font-family=\"Arial, sans-serif\" fill=\"white\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"#263c48\" stroke-width=\"1.2\" stroke-linejoin=\"round\">B</text><path d=\"M137 155 V115 Q137 83 108 83 H72\" stroke=\"#7fd0ff\" stroke-width=\"4\" fill=\"none\" stroke-linecap=\"round\" /><polygon points=\"60.0,83.0 72.0,74.6 72.0,91.4\" fill=\"#7fd0ff\" /></svg>",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Svängen ensam gör inte att A måste väja här.",
      "Högerregeln gäller även när vägen tar slut.",
      null
    ]
  },
  {
    "id": 435,
    "category": "Trafiksituationer",
    "question": "Korsning utan skyltar. Alla ska rakt fram. I vilken ordning kör de?",
    "options": [
      "A, B, C",
      "B, A, C",
      "C, A, B"
    ],
    "answer": 1,
    "explanation": "B har ingen trafik från höger och kör först. Sedan A (B var till höger) och sist C (A var till höger).",
    "image": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-8 -8 256 216\" role=\"img\" aria-label=\"Korsning utan skyltar med A nerifrån, B från höger och C från vänster\" font-family=\"Arial, sans-serif\"><rect width=\"256\" height=\"216\" fill=\"#dce9dc\" x=\"-8\" y=\"-8\" /><path d=\"M0 65H240V135H0Z M85 0H155V200H85Z\" fill=\"#53616c\" stroke=\"#c2ccc7\" stroke-width=\"4\" stroke-linejoin=\"round\" /><path d=\"M0 65H240V135H0Z M85 0H155V200H85Z\" fill=\"#53616c\" /><path d=\"M120 0V60 M120 140V200 M0 100H80 M160 100H240\" stroke=\"white\" stroke-dasharray=\"8 7\" stroke-width=\"2\" /><g transform=\"translate(137 172) rotate(0)\"><rect x=\"-14\" y=\"-12\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-14\" y=\"10\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-11\" y=\"-21\" width=\"22\" height=\"42\" rx=\"6\" fill=\"#155ab0\" stroke=\"#fff\" stroke-width=\"1.2\" /><path d=\"M-8 -9 L-6 -15 H6 L8 -9Z\" fill=\"#c4e7ef\" /><path d=\"M-8 12H8L6 17H-6Z\" fill=\"#102f43\" /><path d=\"M-7 -19H-4 M4 -19H7\" stroke=\"#fff7c0\" stroke-width=\"2\" /><path d=\"M-7 19H-4 M4 19H7\" stroke=\"#ffb5a7\" stroke-width=\"2\" /><path d=\"M0 -19L-3 -16H3Z\" fill=\"#fff\" /></g><text x=\"137\" y=\"177\" font-size=\"13\" font-weight=\"700\" font-family=\"Arial, sans-serif\" fill=\"white\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"#263c48\" stroke-width=\"1.2\" stroke-linejoin=\"round\">A</text><g transform=\"translate(205 83) rotate(-90)\"><rect x=\"-14\" y=\"-12\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-14\" y=\"10\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-11\" y=\"-21\" width=\"22\" height=\"42\" rx=\"6\" fill=\"#c62828\" stroke=\"#fff\" stroke-width=\"1.2\" /><path d=\"M-8 -9 L-6 -15 H6 L8 -9Z\" fill=\"#c4e7ef\" /><path d=\"M-8 12H8L6 17H-6Z\" fill=\"#102f43\" /><path d=\"M-7 -19H-4 M4 -19H7\" stroke=\"#fff7c0\" stroke-width=\"2\" /><path d=\"M-7 19H-4 M4 19H7\" stroke=\"#ffb5a7\" stroke-width=\"2\" /><path d=\"M0 -19L-3 -16H3Z\" fill=\"#fff\" /></g><text x=\"205\" y=\"88\" font-size=\"13\" font-weight=\"700\" font-family=\"Arial, sans-serif\" fill=\"white\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"#263c48\" stroke-width=\"1.2\" stroke-linejoin=\"round\">B</text><g transform=\"translate(35 117) rotate(90)\"><rect x=\"-14\" y=\"-12\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-14\" y=\"10\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-11\" y=\"-21\" width=\"22\" height=\"42\" rx=\"6\" fill=\"#2e7d32\" stroke=\"#fff\" stroke-width=\"1.2\" /><path d=\"M-8 -9 L-6 -15 H6 L8 -9Z\" fill=\"#c4e7ef\" /><path d=\"M-8 12H8L6 17H-6Z\" fill=\"#102f43\" /><path d=\"M-7 -19H-4 M4 -19H7\" stroke=\"#fff7c0\" stroke-width=\"2\" /><path d=\"M-7 19H-4 M4 19H7\" stroke=\"#ffb5a7\" stroke-width=\"2\" /><path d=\"M0 -19L-3 -16H3Z\" fill=\"#fff\" /></g><text x=\"35\" y=\"122\" font-size=\"13\" font-weight=\"700\" font-family=\"Arial, sans-serif\" fill=\"white\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"#263c48\" stroke-width=\"1.2\" stroke-linejoin=\"round\">C</text></svg>",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "A har B till höger och måste vänta på B.",
      null,
      "C har A till höger och måste vänta."
    ]
  },
  {
    "id": 436,
    "category": "Trafiksituationer",
    "question": "A ska svänga höger. En gående går över övergångsstället på vägen A svänger in på. Vad gör A?",
    "options": [
      "Låter den gående gå över först",
      "Svänger före den gående om det går snabbt",
      "Tutar för att visa att A kommer"
    ],
    "answer": 0,
    "explanation": "Den som svänger ska lämna företräde åt gående som går över på den väg man svänger in på.",
    "image": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-8 -8 256 216\" role=\"img\" aria-label=\"A svänger höger mot ett övergångsställe där en gående går\" font-family=\"Arial, sans-serif\"><rect width=\"256\" height=\"216\" fill=\"#dce9dc\" x=\"-8\" y=\"-8\" /><path d=\"M0 65H240V135H0Z M85 0H155V200H85Z\" fill=\"#53616c\" stroke=\"#c2ccc7\" stroke-width=\"4\" stroke-linejoin=\"round\" /><path d=\"M0 65H240V135H0Z M85 0H155V200H85Z\" fill=\"#53616c\" /><path d=\"M120 0V60 M120 140V200 M0 100H80 M160 100H240\" stroke=\"white\" stroke-dasharray=\"8 7\" stroke-width=\"2\" /><rect x=\"165\" y=\"67.0\" width=\"24\" height=\"6.0\" fill=\"white\" /><rect x=\"165\" y=\"79.0\" width=\"24\" height=\"6.0\" fill=\"white\" /><rect x=\"165\" y=\"91.0\" width=\"24\" height=\"6.0\" fill=\"white\" /><rect x=\"165\" y=\"103.0\" width=\"24\" height=\"6.0\" fill=\"white\" /><rect x=\"165\" y=\"115.0\" width=\"24\" height=\"6.0\" fill=\"white\" /><rect x=\"165\" y=\"127.0\" width=\"24\" height=\"6.0\" fill=\"white\" /><circle cx=\"177\" cy=\"86.8\" r=\"3.15\" fill=\"#162f46\" /><path d=\"M177 90.4 L177 100.3 M177 100.3 L172.95 112 M177 100.3 L181.5 112 M177 92.2 L172.5 98.5 M177 92.2 L181.95 97.6\" stroke=\"#162f46\" stroke-width=\"2.7\" stroke-linecap=\"round\" fill=\"none\" /><g transform=\"translate(137 172) rotate(0)\"><rect x=\"-14\" y=\"-12\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-14\" y=\"10\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-11\" y=\"-21\" width=\"22\" height=\"42\" rx=\"6\" fill=\"#155ab0\" stroke=\"#fff\" stroke-width=\"1.2\" /><path d=\"M-8 -9 L-6 -15 H6 L8 -9Z\" fill=\"#c4e7ef\" /><path d=\"M-8 12H8L6 17H-6Z\" fill=\"#102f43\" /><path d=\"M-7 -19H-4 M4 -19H7\" stroke=\"#fff7c0\" stroke-width=\"2\" /><path d=\"M-7 19H-4 M4 19H7\" stroke=\"#ffb5a7\" stroke-width=\"2\" /><path d=\"M0 -19L-3 -16H3Z\" fill=\"#fff\" /></g><text x=\"137\" y=\"177\" font-size=\"13\" font-weight=\"700\" font-family=\"Arial, sans-serif\" fill=\"white\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"#263c48\" stroke-width=\"1.2\" stroke-linejoin=\"round\">A</text><path d=\"M137 150 V128 Q137 117 152 117 H200\" stroke=\"#7fd0ff\" stroke-width=\"4\" fill=\"none\" stroke-linecap=\"round\" /><polygon points=\"214.0,117.0 202.0,125.4 202.0,108.6\" fill=\"#7fd0ff\" /></svg>",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Du får inte pressa dig före den gående.",
      "Tutan ger inte företräde."
    ]
  },
  {
    "id": 437,
    "category": "Trafiksituationer",
    "question": "A ska svänga höger och korsar då cykelbanan där en cyklist kör rakt fram. Vem ska vänta?",
    "options": [
      "Cyklisten, eftersom bilen är större",
      "A",
      "Den som kommer sist fram"
    ],
    "answer": 1,
    "explanation": "Den som svänger ska lämna företräde åt cyklister på en cykelbana som korsas. Kontrollera döda vinkeln.",
    "image": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-8 -8 256 216\" role=\"img\" aria-label=\"A svänger höger och korsar en cykelbana där en cyklist kör rakt fram\" font-family=\"Arial, sans-serif\"><rect width=\"256\" height=\"216\" fill=\"#dce9dc\" x=\"-8\" y=\"-8\" /><path d=\"M0 65H240V135H0Z M85 0H155V200H85Z\" fill=\"#53616c\" stroke=\"#c2ccc7\" stroke-width=\"4\" stroke-linejoin=\"round\" /><path d=\"M0 65H240V135H0Z M85 0H155V200H85Z\" fill=\"#53616c\" /><path d=\"M120 0V60 M120 140V200 M0 100H80 M160 100H240\" stroke=\"white\" stroke-dasharray=\"8 7\" stroke-width=\"2\" /><rect x=\"157\" y=\"135\" width=\"14\" height=\"65\" fill=\"#7a8088\" /><rect x=\"157\" y=\"0\" width=\"14\" height=\"65\" fill=\"#7a8088\" /><path d=\"M157 65V135 M171 65V135\" stroke=\"white\" stroke-width=\"2\" stroke-dasharray=\"5 4\" /><g transform=\"translate(164 160) rotate(0)\"><path d=\"M0 -16V-8 M0 8V16\" stroke=\"#172b35\" stroke-width=\"3\" stroke-linecap=\"round\" /><path d=\"M0 -8V9 M-5 -6H5\" stroke=\"#fff\" stroke-width=\"2\" /><ellipse cx=\"0\" cy=\"3\" rx=\"4\" ry=\"6\" fill=\"#e5753a\" /><circle cx=\"0\" cy=\"-4\" r=\"3.5\" fill=\"#fff\" stroke=\"#172b35\" /></g><g transform=\"translate(137 172) rotate(0)\"><rect x=\"-14\" y=\"-12\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-14\" y=\"10\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-11\" y=\"-21\" width=\"22\" height=\"42\" rx=\"6\" fill=\"#155ab0\" stroke=\"#fff\" stroke-width=\"1.2\" /><path d=\"M-8 -9 L-6 -15 H6 L8 -9Z\" fill=\"#c4e7ef\" /><path d=\"M-8 12H8L6 17H-6Z\" fill=\"#102f43\" /><path d=\"M-7 -19H-4 M4 -19H7\" stroke=\"#fff7c0\" stroke-width=\"2\" /><path d=\"M-7 19H-4 M4 19H7\" stroke=\"#ffb5a7\" stroke-width=\"2\" /><path d=\"M0 -19L-3 -16H3Z\" fill=\"#fff\" /></g><text x=\"137\" y=\"177\" font-size=\"13\" font-weight=\"700\" font-family=\"Arial, sans-serif\" fill=\"white\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"#263c48\" stroke-width=\"1.2\" stroke-linejoin=\"round\">A</text><path d=\"M137 150 V128 Q137 117 152 117 H200\" stroke=\"#7fd0ff\" stroke-width=\"4\" fill=\"none\" stroke-linecap=\"round\" /><polygon points=\"214.0,117.0 202.0,125.4 202.0,108.6\" fill=\"#7fd0ff\" /></svg>",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Fordonets storlek ger inget företräde.",
      null,
      "Den som svänger ska väja oavsett vem som kommer först."
    ]
  },
  {
    "id": 438,
    "category": "Trafiksituationer",
    "question": "A ska köra in i cirkulationsplatsen. B kör redan i den. Vem ska vänta?",
    "options": [
      "B, eftersom A kommer från höger",
      "Den som har störst fart",
      "A"
    ],
    "answer": 2,
    "explanation": "Vid infart till cirkulationsplats med väjningspliktsmärke ska du lämna företräde åt fordon i cirkulationen.",
    "image": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-8 -8 256 216\" role=\"img\" aria-label=\"Cirkulationsplats där A ska köra in och B redan kör i cirkulationen\" font-family=\"Arial, sans-serif\"><rect width=\"256\" height=\"216\" fill=\"#dce9dc\" x=\"-8\" y=\"-8\" /><path d=\"M0 72H240V128H0Z M92 0H148V200H92Z\" fill=\"#53616c\" stroke=\"#c2ccc7\" stroke-width=\"4\" stroke-linejoin=\"round\" /><path d=\"M0 72H240V128H0Z M92 0H148V200H92Z\" fill=\"#53616c\" /><circle cx=\"120\" cy=\"100\" r=\"58\" fill=\"#53616c\" /><circle cx=\"120\" cy=\"100\" r=\"24\" fill=\"#dce9dc\" stroke=\"white\" stroke-width=\"2\" /><image href=\"assets/road-signs/b1-1.png\" x=\"145.0\" y=\"156.0\" width=\"30.0\" height=\"27.0\" /><g transform=\"translate(134 182) rotate(0)\"><rect x=\"-14\" y=\"-12\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-14\" y=\"10\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-11\" y=\"-21\" width=\"22\" height=\"42\" rx=\"6\" fill=\"#155ab0\" stroke=\"#fff\" stroke-width=\"1.2\" /><path d=\"M-8 -9 L-6 -15 H6 L8 -9Z\" fill=\"#c4e7ef\" /><path d=\"M-8 12H8L6 17H-6Z\" fill=\"#102f43\" /><path d=\"M-7 -19H-4 M4 -19H7\" stroke=\"#fff7c0\" stroke-width=\"2\" /><path d=\"M-7 19H-4 M4 19H7\" stroke=\"#ffb5a7\" stroke-width=\"2\" /><path d=\"M0 -19L-3 -16H3Z\" fill=\"#fff\" /></g><text x=\"134\" y=\"187\" font-size=\"13\" font-weight=\"700\" font-family=\"Arial, sans-serif\" fill=\"white\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"#263c48\" stroke-width=\"1.2\" stroke-linejoin=\"round\">A</text><g transform=\"translate(91 129) rotate(135)\"><rect x=\"-14\" y=\"-12\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-14\" y=\"10\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-11\" y=\"-21\" width=\"22\" height=\"42\" rx=\"6\" fill=\"#c62828\" stroke=\"#fff\" stroke-width=\"1.2\" /><path d=\"M-8 -9 L-6 -15 H6 L8 -9Z\" fill=\"#c4e7ef\" /><path d=\"M-8 12H8L6 17H-6Z\" fill=\"#102f43\" /><path d=\"M-7 -19H-4 M4 -19H7\" stroke=\"#fff7c0\" stroke-width=\"2\" /><path d=\"M-7 19H-4 M4 19H7\" stroke=\"#ffb5a7\" stroke-width=\"2\" /><path d=\"M0 -19L-3 -16H3Z\" fill=\"#fff\" /></g><text x=\"91\" y=\"134\" font-size=\"13\" font-weight=\"700\" font-family=\"Arial, sans-serif\" fill=\"white\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"#263c48\" stroke-width=\"1.2\" stroke-linejoin=\"round\">B</text></svg>",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "A har väjningsplikt mot trafiken i cirkulationen.",
      "Farten avgör inte företrädet.",
      null
    ]
  },
  {
    "id": 439,
    "category": "Trafiksituationer",
    "question": "A kör ut från en parkeringsplats. B kommer på vägen från vänster. Vem ska lämna företräde?",
    "options": [
      "A",
      "B, eftersom A kommer från höger",
      "Den som blinkar först"
    ],
    "answer": 0,
    "explanation": "Utfartsregeln: den som kör ut från parkering, tomt eller liknande har väjningsplikt mot all trafik på vägen.",
    "image": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-8 -8 256 216\" role=\"img\" aria-label=\"A kör ut från en parkeringsplats och B kommer på vägen från vänster\" font-family=\"Arial, sans-serif\"><rect width=\"256\" height=\"216\" fill=\"#dce9dc\" x=\"-8\" y=\"-8\" /><path d=\"M0 65H240V135H0Z\" fill=\"#53616c\" stroke=\"#c2ccc7\" stroke-width=\"4\" stroke-linejoin=\"round\" /><path d=\"M0 65H240V135H0Z\" fill=\"#53616c\" /><path d=\"M0 100H240\" stroke=\"white\" stroke-dasharray=\"8 7\" stroke-width=\"2\" /><rect x=\"148\" y=\"135\" width=\"92\" height=\"65\" fill=\"#7b8288\" /><path d=\"M190 160V200\" stroke=\"white\" stroke-width=\"2\" /><path d=\"M215 160V200\" stroke=\"white\" stroke-width=\"2\" /><text x=\"225\" y=\"152\" font-size=\"14\" font-weight=\"700\" fill=\"white\" font-family=\"Arial\" text-anchor=\"middle\">P</text><g transform=\"translate(166 165) rotate(0)\"><rect x=\"-14\" y=\"-12\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-14\" y=\"10\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-11\" y=\"-21\" width=\"22\" height=\"42\" rx=\"6\" fill=\"#155ab0\" stroke=\"#fff\" stroke-width=\"1.2\" /><path d=\"M-8 -9 L-6 -15 H6 L8 -9Z\" fill=\"#c4e7ef\" /><path d=\"M-8 12H8L6 17H-6Z\" fill=\"#102f43\" /><path d=\"M-7 -19H-4 M4 -19H7\" stroke=\"#fff7c0\" stroke-width=\"2\" /><path d=\"M-7 19H-4 M4 19H7\" stroke=\"#ffb5a7\" stroke-width=\"2\" /><path d=\"M0 -19L-3 -16H3Z\" fill=\"#fff\" /></g><text x=\"166\" y=\"170\" font-size=\"13\" font-weight=\"700\" font-family=\"Arial, sans-serif\" fill=\"white\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"#263c48\" stroke-width=\"1.2\" stroke-linejoin=\"round\">A</text><g transform=\"translate(40 117) rotate(90)\"><rect x=\"-14\" y=\"-12\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-14\" y=\"10\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-11\" y=\"-21\" width=\"22\" height=\"42\" rx=\"6\" fill=\"#c62828\" stroke=\"#fff\" stroke-width=\"1.2\" /><path d=\"M-8 -9 L-6 -15 H6 L8 -9Z\" fill=\"#c4e7ef\" /><path d=\"M-8 12H8L6 17H-6Z\" fill=\"#102f43\" /><path d=\"M-7 -19H-4 M4 -19H7\" stroke=\"#fff7c0\" stroke-width=\"2\" /><path d=\"M-7 19H-4 M4 19H7\" stroke=\"#ffb5a7\" stroke-width=\"2\" /><path d=\"M0 -19L-3 -16H3Z\" fill=\"#fff\" /></g><text x=\"40\" y=\"122\" font-size=\"13\" font-weight=\"700\" font-family=\"Arial, sans-serif\" fill=\"white\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"#263c48\" stroke-width=\"1.2\" stroke-linejoin=\"round\">B</text><path d=\"M166 142 Q166 117 190 117 H214\" stroke=\"#7fd0ff\" stroke-width=\"4\" fill=\"none\" stroke-linecap=\"round\" /><polygon points=\"226.0,117.0 214.0,125.4 214.0,108.6\" fill=\"#7fd0ff\" /></svg>",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Högerregeln gäller inte vid utfart från parkering.",
      "Blinkers ger inget företräde."
    ]
  },
  {
    "id": 440,
    "category": "Trafiksituationer",
    "question": "Båda har grönt ljus. A ska svänga vänster, mötande B ska rakt fram. Vem ska vänta?",
    "options": [
      "B, eftersom A redan är i korsningen",
      "A",
      "Ingen – grönt betyder fri väg för båda"
    ],
    "answer": 1,
    "explanation": "Grönt ljus tar inte bort skyldigheten att släppa fram mötande trafik när du svänger vänster.",
    "image": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-8 -8 256 216\" role=\"img\" aria-label=\"Korsning med grönt ljus där A svänger vänster och mötande B kör rakt fram\" font-family=\"Arial, sans-serif\"><rect width=\"256\" height=\"216\" fill=\"#dce9dc\" x=\"-8\" y=\"-8\" /><path d=\"M0 65H240V135H0Z M85 0H155V200H85Z\" fill=\"#53616c\" stroke=\"#c2ccc7\" stroke-width=\"4\" stroke-linejoin=\"round\" /><path d=\"M0 65H240V135H0Z M85 0H155V200H85Z\" fill=\"#53616c\" /><path d=\"M120 0V60 M120 140V200 M0 100H80 M160 100H240\" stroke=\"white\" stroke-dasharray=\"8 7\" stroke-width=\"2\" /><rect x=\"165\" y=\"132\" width=\"14\" height=\"36\" rx=\"3\" fill=\"#111\" /><circle cx=\"172\" cy=\"139\" r=\"4\" fill=\"#333\" /><circle cx=\"172\" cy=\"150\" r=\"4\" fill=\"#333\" /><circle cx=\"172\" cy=\"161\" r=\"4\" fill=\"#43a047\" /><g transform=\"translate(137 172) rotate(0)\"><rect x=\"-14\" y=\"-12\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-14\" y=\"10\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-11\" y=\"-21\" width=\"22\" height=\"42\" rx=\"6\" fill=\"#155ab0\" stroke=\"#fff\" stroke-width=\"1.2\" /><path d=\"M-8 -9 L-6 -15 H6 L8 -9Z\" fill=\"#c4e7ef\" /><path d=\"M-8 12H8L6 17H-6Z\" fill=\"#102f43\" /><path d=\"M-7 -19H-4 M4 -19H7\" stroke=\"#fff7c0\" stroke-width=\"2\" /><path d=\"M-7 19H-4 M4 19H7\" stroke=\"#ffb5a7\" stroke-width=\"2\" /><path d=\"M0 -19L-3 -16H3Z\" fill=\"#fff\" /></g><text x=\"137\" y=\"177\" font-size=\"13\" font-weight=\"700\" font-family=\"Arial, sans-serif\" fill=\"white\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"#263c48\" stroke-width=\"1.2\" stroke-linejoin=\"round\">A</text><g transform=\"translate(103 28) rotate(180)\"><rect x=\"-14\" y=\"-12\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-14\" y=\"10\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-11\" y=\"-21\" width=\"22\" height=\"42\" rx=\"6\" fill=\"#c62828\" stroke=\"#fff\" stroke-width=\"1.2\" /><path d=\"M-8 -9 L-6 -15 H6 L8 -9Z\" fill=\"#c4e7ef\" /><path d=\"M-8 12H8L6 17H-6Z\" fill=\"#102f43\" /><path d=\"M-7 -19H-4 M4 -19H7\" stroke=\"#fff7c0\" stroke-width=\"2\" /><path d=\"M-7 19H-4 M4 19H7\" stroke=\"#ffb5a7\" stroke-width=\"2\" /><path d=\"M0 -19L-3 -16H3Z\" fill=\"#fff\" /></g><text x=\"103\" y=\"33\" font-size=\"13\" font-weight=\"700\" font-family=\"Arial, sans-serif\" fill=\"white\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"#263c48\" stroke-width=\"1.2\" stroke-linejoin=\"round\">B</text><path d=\"M137 150 V115 Q137 83 108 83 H72\" stroke=\"#7fd0ff\" stroke-width=\"4\" fill=\"none\" stroke-linecap=\"round\" /><polygon points=\"60.0,83.0 72.0,74.6 72.0,91.4\" fill=\"#7fd0ff\" /><path d=\"M103 52 V170\" stroke=\"#7fd0ff\" stroke-width=\"4\" fill=\"none\" stroke-linecap=\"round\" /><polygon points=\"103.0,184.0 94.6,172.0 111.4,172.0\" fill=\"#7fd0ff\" /></svg>",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Att A står i korsningen ger inget företräde mot mötande.",
      null,
      "Grönt ljus tar inte bort väjningsplikten vid vänstersväng."
    ]
  },
  {
    "id": 441,
    "category": "Trafiksituationer",
    "question": "A och B kör båda på huvudleden. A ska svänga vänster, mötande B ska rakt fram. Vem ska vänta?",
    "options": [
      "B, eftersom huvudled ger A företräde",
      "Den som kommer från höger",
      "A"
    ],
    "answer": 2,
    "explanation": "Den som svänger vänster får inte hindra mötande trafik, även på huvudled.",
    "image": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-8 -8 256 216\" role=\"img\" aria-label=\"A kör på huvudled och ska svänga vänster medan mötande B på huvudleden kör rakt fram\" font-family=\"Arial, sans-serif\"><rect width=\"256\" height=\"216\" fill=\"#dce9dc\" x=\"-8\" y=\"-8\" /><path d=\"M0 65H240V135H0Z M85 0H155V200H85Z\" fill=\"#53616c\" stroke=\"#c2ccc7\" stroke-width=\"4\" stroke-linejoin=\"round\" /><path d=\"M0 65H240V135H0Z M85 0H155V200H85Z\" fill=\"#53616c\" /><path d=\"M120 0V60 M120 140V200 M0 100H80 M160 100H240\" stroke=\"white\" stroke-dasharray=\"8 7\" stroke-width=\"2\" /><image href=\"assets/road-signs/b4-1.png\" x=\"157\" y=\"145\" width=\"30\" height=\"30\" /><g transform=\"translate(137 172) rotate(0)\"><rect x=\"-14\" y=\"-12\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-14\" y=\"10\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-11\" y=\"-21\" width=\"22\" height=\"42\" rx=\"6\" fill=\"#155ab0\" stroke=\"#fff\" stroke-width=\"1.2\" /><path d=\"M-8 -9 L-6 -15 H6 L8 -9Z\" fill=\"#c4e7ef\" /><path d=\"M-8 12H8L6 17H-6Z\" fill=\"#102f43\" /><path d=\"M-7 -19H-4 M4 -19H7\" stroke=\"#fff7c0\" stroke-width=\"2\" /><path d=\"M-7 19H-4 M4 19H7\" stroke=\"#ffb5a7\" stroke-width=\"2\" /><path d=\"M0 -19L-3 -16H3Z\" fill=\"#fff\" /></g><text x=\"137\" y=\"177\" font-size=\"13\" font-weight=\"700\" font-family=\"Arial, sans-serif\" fill=\"white\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"#263c48\" stroke-width=\"1.2\" stroke-linejoin=\"round\">A</text><g transform=\"translate(103 28) rotate(180)\"><rect x=\"-14\" y=\"-12\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-14\" y=\"10\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-11\" y=\"-21\" width=\"22\" height=\"42\" rx=\"6\" fill=\"#c62828\" stroke=\"#fff\" stroke-width=\"1.2\" /><path d=\"M-8 -9 L-6 -15 H6 L8 -9Z\" fill=\"#c4e7ef\" /><path d=\"M-8 12H8L6 17H-6Z\" fill=\"#102f43\" /><path d=\"M-7 -19H-4 M4 -19H7\" stroke=\"#fff7c0\" stroke-width=\"2\" /><path d=\"M-7 19H-4 M4 19H7\" stroke=\"#ffb5a7\" stroke-width=\"2\" /><path d=\"M0 -19L-3 -16H3Z\" fill=\"#fff\" /></g><text x=\"103\" y=\"33\" font-size=\"13\" font-weight=\"700\" font-family=\"Arial, sans-serif\" fill=\"white\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"#263c48\" stroke-width=\"1.2\" stroke-linejoin=\"round\">B</text><path d=\"M137 150 V115 Q137 83 108 83 H72\" stroke=\"#7fd0ff\" stroke-width=\"4\" fill=\"none\" stroke-linecap=\"round\" /><polygon points=\"60.0,83.0 72.0,74.6 72.0,91.4\" fill=\"#7fd0ff\" /></svg>",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Huvudleden ger inte företräde mot mötande när du svänger vänster.",
      "Högerregeln gäller inte mellan mötande fordon på huvudled.",
      null
    ]
  },
  {
    "id": 442,
    "category": "Trafiksituationer",
    "question": "Den gående vid det obevakade övergångsstället ska just gå ut. Vad gör A?",
    "options": [
      "Kör förbi innan den gående hunnit ut på vägen",
      "Anpassar farten och stannar för att släppa fram den gående",
      "Blinkar med helljuset och fortsätter i samma fart"
    ],
    "answer": 1,
    "explanation": "Vid obevakat övergångsställe har du väjningsplikt mot gående som har gått ut eller just ska gå ut.",
    "image": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-8 -8 256 216\" role=\"img\" aria-label=\"Obevakat övergångsställe där en gående står vid kanten och ska gå över\" font-family=\"Arial, sans-serif\"><rect width=\"256\" height=\"216\" fill=\"#dce9dc\" x=\"-8\" y=\"-8\" /><path d=\"M85 0H155V200H85Z\" fill=\"#53616c\" stroke=\"#c2ccc7\" stroke-width=\"4\" stroke-linejoin=\"round\" /><path d=\"M85 0H155V200H85Z\" fill=\"#53616c\" /><path d=\"M120 0V200\" stroke=\"white\" stroke-dasharray=\"8 7\" stroke-width=\"2\" /><rect x=\"87.0\" y=\"88\" width=\"6.0\" height=\"22\" fill=\"white\" /><rect x=\"99.0\" y=\"88\" width=\"6.0\" height=\"22\" fill=\"white\" /><rect x=\"111.0\" y=\"88\" width=\"6.0\" height=\"22\" fill=\"white\" /><rect x=\"123.0\" y=\"88\" width=\"6.0\" height=\"22\" fill=\"white\" /><rect x=\"135.0\" y=\"88\" width=\"6.0\" height=\"22\" fill=\"white\" /><rect x=\"147.0\" y=\"88\" width=\"6.0\" height=\"22\" fill=\"white\" /><circle cx=\"170\" cy=\"86.8\" r=\"3.15\" fill=\"#162f46\" /><path d=\"M170 90.4 L170 100.3 M170 100.3 L165.95 112 M170 100.3 L174.5 112 M170 92.2 L165.5 98.5 M170 92.2 L174.95 97.6\" stroke=\"#162f46\" stroke-width=\"2.7\" stroke-linecap=\"round\" fill=\"none\" /><g transform=\"translate(137 172) rotate(0)\"><rect x=\"-14\" y=\"-12\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-14\" y=\"10\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-11\" y=\"-21\" width=\"22\" height=\"42\" rx=\"6\" fill=\"#155ab0\" stroke=\"#fff\" stroke-width=\"1.2\" /><path d=\"M-8 -9 L-6 -15 H6 L8 -9Z\" fill=\"#c4e7ef\" /><path d=\"M-8 12H8L6 17H-6Z\" fill=\"#102f43\" /><path d=\"M-7 -19H-4 M4 -19H7\" stroke=\"#fff7c0\" stroke-width=\"2\" /><path d=\"M-7 19H-4 M4 19H7\" stroke=\"#ffb5a7\" stroke-width=\"2\" /><path d=\"M0 -19L-3 -16H3Z\" fill=\"#fff\" /></g><text x=\"137\" y=\"177\" font-size=\"13\" font-weight=\"700\" font-family=\"Arial, sans-serif\" fill=\"white\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"#263c48\" stroke-width=\"1.2\" stroke-linejoin=\"round\">A</text></svg>",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Du har väjningsplikt även när den gående bara ska gå ut.",
      null,
      "Helljus ger ingen rätt att köra före den gående."
    ]
  },
  {
    "id": 443,
    "category": "Trafiksituationer",
    "question": "Korsning utan skyltar och signaler. En spårvagn kommer från vänster. Vad gäller för A?",
    "options": [
      "A har företräde eftersom spårvagnen kommer från vänster",
      "A ska lämna företräde åt spårvagnen",
      "Den som tutar först har företräde"
    ],
    "answer": 1,
    "explanation": "Fordonsförare har som huvudregel väjningsplikt mot spårvagn, oavsett från vilket håll den kommer.",
    "image": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-8 -8 256 216\" role=\"img\" aria-label=\"Korsning där en spårvagn kommer från vänster och A kör rakt fram\" font-family=\"Arial, sans-serif\"><rect width=\"256\" height=\"216\" fill=\"#dce9dc\" x=\"-8\" y=\"-8\" /><path d=\"M0 65H240V135H0Z M85 0H155V200H85Z\" fill=\"#53616c\" stroke=\"#c2ccc7\" stroke-width=\"4\" stroke-linejoin=\"round\" /><path d=\"M0 65H240V135H0Z M85 0H155V200H85Z\" fill=\"#53616c\" /><path d=\"M120 0V60 M120 140V200 M0 100H80 M160 100H240\" stroke=\"white\" stroke-dasharray=\"8 7\" stroke-width=\"2\" /><path d=\"M0 94H240 M0 106H240\" stroke=\"#333\" stroke-width=\"2\" /><rect x=\"6\" y=\"89\" width=\"74\" height=\"22\" rx=\"6\" fill=\"#ef6c00\" stroke=\"white\" /><text x=\"43\" y=\"104\" font-size=\"11\" font-weight=\"700\" fill=\"white\" font-family=\"Arial\" text-anchor=\"middle\">SPÅRVAGN</text><g transform=\"translate(137 172) rotate(0)\"><rect x=\"-14\" y=\"-12\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-14\" y=\"10\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-11\" y=\"-21\" width=\"22\" height=\"42\" rx=\"6\" fill=\"#155ab0\" stroke=\"#fff\" stroke-width=\"1.2\" /><path d=\"M-8 -9 L-6 -15 H6 L8 -9Z\" fill=\"#c4e7ef\" /><path d=\"M-8 12H8L6 17H-6Z\" fill=\"#102f43\" /><path d=\"M-7 -19H-4 M4 -19H7\" stroke=\"#fff7c0\" stroke-width=\"2\" /><path d=\"M-7 19H-4 M4 19H7\" stroke=\"#ffb5a7\" stroke-width=\"2\" /><path d=\"M0 -19L-3 -16H3Z\" fill=\"#fff\" /></g><text x=\"137\" y=\"177\" font-size=\"13\" font-weight=\"700\" font-family=\"Arial, sans-serif\" fill=\"white\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"#263c48\" stroke-width=\"1.2\" stroke-linejoin=\"round\">A</text><path d=\"M74 93V107 M12 93V107\" stroke=\"#284757\" stroke-width=\"3\" /><path d=\"M20 91H65 M20 109H65\" stroke=\"#284757\" stroke-width=\"2\" /></svg>",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Spårvagnen har normalt företräde, även från vänster.",
      null,
      "Ljudsignalen ger inget företräde."
    ]
  },
  {
    "id": 444,
    "category": "Trafiksituationer",
    "question": "A kör i accelerationsfältet in mot motorvägen. B kör i högra körfältet. Vem har väjningsplikt?",
    "options": [
      "B",
      "A",
      "Den som kör fortast"
    ],
    "answer": 1,
    "explanation": "Den som kör in på motorvägen har väjningsplikt. Anpassa farten och hitta en lucka – B kan underlätta om det går säkert.",
    "image": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-8 -8 256 216\" role=\"img\" aria-label=\"Påfart till motorväg där A kör i accelerationsfältet och B i högra körfältet\" font-family=\"Arial, sans-serif\"><rect width=\"256\" height=\"216\" fill=\"#dce9dc\" x=\"-8\" y=\"-8\" /><path d=\"M0 40H240V110H0Z\" fill=\"#53616c\" stroke=\"#c2ccc7\" stroke-width=\"4\" stroke-linejoin=\"round\" /><path d=\"M0 40H240V110H0Z\" fill=\"#53616c\" /><path d=\"M0 145 L150 112 H240 V110 H140 L0 128Z\" fill=\"#53616c\" stroke=\"#c2ccc7\" stroke-width=\"4\" stroke-linejoin=\"round\" /><path d=\"M0 145 L150 112 H240 V110 H140 L0 128Z\" fill=\"#53616c\" /><path d=\"M0 75H240\" stroke=\"white\" stroke-dasharray=\"10 8\" stroke-width=\"2\" /><path d=\"M0 40H240 M0 110H130\" stroke=\"white\" stroke-width=\"2\" /><g transform=\"translate(66 130) rotate(77)\"><rect x=\"-14\" y=\"-12\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-14\" y=\"10\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-11\" y=\"-21\" width=\"22\" height=\"42\" rx=\"6\" fill=\"#155ab0\" stroke=\"#fff\" stroke-width=\"1.2\" /><path d=\"M-8 -9 L-6 -15 H6 L8 -9Z\" fill=\"#c4e7ef\" /><path d=\"M-8 12H8L6 17H-6Z\" fill=\"#102f43\" /><path d=\"M-7 -19H-4 M4 -19H7\" stroke=\"#fff7c0\" stroke-width=\"2\" /><path d=\"M-7 19H-4 M4 19H7\" stroke=\"#ffb5a7\" stroke-width=\"2\" /><path d=\"M0 -19L-3 -16H3Z\" fill=\"#fff\" /></g><text x=\"66\" y=\"135\" font-size=\"13\" font-weight=\"700\" font-family=\"Arial, sans-serif\" fill=\"white\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"#263c48\" stroke-width=\"1.2\" stroke-linejoin=\"round\">A</text><g transform=\"translate(118 92) rotate(90)\"><rect x=\"-14\" y=\"-12\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-14\" y=\"10\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-11\" y=\"-21\" width=\"22\" height=\"42\" rx=\"6\" fill=\"#c62828\" stroke=\"#fff\" stroke-width=\"1.2\" /><path d=\"M-8 -9 L-6 -15 H6 L8 -9Z\" fill=\"#c4e7ef\" /><path d=\"M-8 12H8L6 17H-6Z\" fill=\"#102f43\" /><path d=\"M-7 -19H-4 M4 -19H7\" stroke=\"#fff7c0\" stroke-width=\"2\" /><path d=\"M-7 19H-4 M4 19H7\" stroke=\"#ffb5a7\" stroke-width=\"2\" /><path d=\"M0 -19L-3 -16H3Z\" fill=\"#fff\" /></g><text x=\"118\" y=\"97\" font-size=\"13\" font-weight=\"700\" font-family=\"Arial, sans-serif\" fill=\"white\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"#263c48\" stroke-width=\"1.2\" stroke-linejoin=\"round\">B</text></svg>",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "B kör redan på motorvägen och har företräde.",
      null,
      "Farten avgör inte företrädet."
    ]
  },
  {
    "id": 445,
    "category": "Trafiksituationer",
    "question": "Ljuset har just slagit om till grönt för A, men en gående är kvar på övergångsstället. Vad gör A?",
    "options": [
      "Kör, eftersom A har grönt",
      "Tutar så att den gående skyndar sig",
      "Väntar tills den gående har gått klart"
    ],
    "answer": 2,
    "explanation": "Gående som redan är på övergångsstället när signalen slår om ska få gå klart.",
    "image": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-8 -8 256 216\" role=\"img\" aria-label=\"Övergångsställe med trafiksignal som är grön för A medan en gående fortfarande går över\" font-family=\"Arial, sans-serif\"><rect width=\"256\" height=\"216\" fill=\"#dce9dc\" x=\"-8\" y=\"-8\" /><path d=\"M85 0H155V200H85Z\" fill=\"#53616c\" stroke=\"#c2ccc7\" stroke-width=\"4\" stroke-linejoin=\"round\" /><path d=\"M85 0H155V200H85Z\" fill=\"#53616c\" /><path d=\"M120 0V200\" stroke=\"white\" stroke-dasharray=\"8 7\" stroke-width=\"2\" /><rect x=\"87.0\" y=\"88\" width=\"6.0\" height=\"22\" fill=\"white\" /><rect x=\"99.0\" y=\"88\" width=\"6.0\" height=\"22\" fill=\"white\" /><rect x=\"111.0\" y=\"88\" width=\"6.0\" height=\"22\" fill=\"white\" /><rect x=\"123.0\" y=\"88\" width=\"6.0\" height=\"22\" fill=\"white\" /><rect x=\"135.0\" y=\"88\" width=\"6.0\" height=\"22\" fill=\"white\" /><rect x=\"147.0\" y=\"88\" width=\"6.0\" height=\"22\" fill=\"white\" /><circle cx=\"112\" cy=\"86.8\" r=\"3.15\" fill=\"#162f46\" /><path d=\"M112 90.4 L112 100.3 M112 100.3 L107.95 112 M112 100.3 L116.5 112 M112 92.2 L107.5 98.5 M112 92.2 L116.95 97.6\" stroke=\"#162f46\" stroke-width=\"2.7\" stroke-linecap=\"round\" fill=\"none\" /><rect x=\"165\" y=\"122\" width=\"14\" height=\"36\" rx=\"3\" fill=\"#111\" /><circle cx=\"172\" cy=\"129\" r=\"4\" fill=\"#333\" /><circle cx=\"172\" cy=\"140\" r=\"4\" fill=\"#333\" /><circle cx=\"172\" cy=\"151\" r=\"4\" fill=\"#43a047\" /><g transform=\"translate(137 172) rotate(0)\"><rect x=\"-14\" y=\"-12\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-14\" y=\"10\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-11\" y=\"-21\" width=\"22\" height=\"42\" rx=\"6\" fill=\"#155ab0\" stroke=\"#fff\" stroke-width=\"1.2\" /><path d=\"M-8 -9 L-6 -15 H6 L8 -9Z\" fill=\"#c4e7ef\" /><path d=\"M-8 12H8L6 17H-6Z\" fill=\"#102f43\" /><path d=\"M-7 -19H-4 M4 -19H7\" stroke=\"#fff7c0\" stroke-width=\"2\" /><path d=\"M-7 19H-4 M4 19H7\" stroke=\"#ffb5a7\" stroke-width=\"2\" /><path d=\"M0 -19L-3 -16H3Z\" fill=\"#fff\" /></g><text x=\"137\" y=\"177\" font-size=\"13\" font-weight=\"700\" font-family=\"Arial, sans-serif\" fill=\"white\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"#263c48\" stroke-width=\"1.2\" stroke-linejoin=\"round\">A</text></svg>",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Gående på övergångsstället ska få gå klart.",
      "Att tuta stressar den gående och ökar risken.",
      null
    ]
  },
  {
    "id": 446,
    "category": "Trafiksituationer",
    "question": "Hastighetsgränsen är 50 km/h. Bussen blinkar för att köra ut från hållplatsen. Vad gäller för A?",
    "options": [
      "A ska sänka farten och vid behov stanna så att bussen kan köra ut",
      "A ska köra förbi innan bussen hinner köra ut",
      "Bussen ska vänta tills vägen bakom den är helt fri"
    ],
    "answer": 0,
    "explanation": "På väg med högst 50 km/h ska du ge en buss som blinkar ut från hållplats möjlighet att köra ut.",
    "image": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-8 -8 256 216\" role=\"img\" aria-label=\"Buss vid hållplats som blinkar för att köra ut, A närmar sig bakifrån på väg med 50 km/h\" font-family=\"Arial, sans-serif\"><rect width=\"256\" height=\"216\" fill=\"#dce9dc\" x=\"-8\" y=\"-8\" /><path d=\"M0 65H240V135H0Z\" fill=\"#53616c\" stroke=\"#c2ccc7\" stroke-width=\"4\" stroke-linejoin=\"round\" /><path d=\"M0 65H240V135H0Z\" fill=\"#53616c\" /><path d=\"M0 100H240\" stroke=\"white\" stroke-dasharray=\"8 7\" stroke-width=\"2\" /><rect x=\"150\" y=\"113\" width=\"62\" height=\"20\" rx=\"4\" fill=\"#fbc02d\" stroke=\"white\" /><text x=\"181\" y=\"127\" font-size=\"10\" font-weight=\"700\" fill=\"#333\" font-family=\"Arial\" text-anchor=\"middle\">BUSS</text><circle cx=\"207\" cy=\"114\" r=\"3\" fill=\"#ff9800\" /><g transform=\"translate(40 117) rotate(90)\"><rect x=\"-14\" y=\"-12\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-14\" y=\"10\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-11\" y=\"-21\" width=\"22\" height=\"42\" rx=\"6\" fill=\"#155ab0\" stroke=\"#fff\" stroke-width=\"1.2\" /><path d=\"M-8 -9 L-6 -15 H6 L8 -9Z\" fill=\"#c4e7ef\" /><path d=\"M-8 12H8L6 17H-6Z\" fill=\"#102f43\" /><path d=\"M-7 -19H-4 M4 -19H7\" stroke=\"#fff7c0\" stroke-width=\"2\" /><path d=\"M-7 19H-4 M4 19H7\" stroke=\"#ffb5a7\" stroke-width=\"2\" /><path d=\"M0 -19L-3 -16H3Z\" fill=\"#fff\" /></g><text x=\"40\" y=\"122\" font-size=\"13\" font-weight=\"700\" font-family=\"Arial, sans-serif\" fill=\"white\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"#263c48\" stroke-width=\"1.2\" stroke-linejoin=\"round\">A</text><image href=\"assets/road-signs/c31-5.png\" x=\"213\" y=\"138\" width=\"24\" height=\"24\" /><path d=\"M204 118V129 M155 118V129\" stroke=\"#284757\" stroke-width=\"4\" /><path d=\"M161 115H199 M161 131H199\" stroke=\"#284757\" stroke-width=\"2\" /></svg>",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Du ska ge bussen möjlighet att köra ut, inte tävla med den.",
      "Regeln innebär att du ska ge bussen möjlighet att köra ut."
    ]
  },
  {
    "id": 447,
    "category": "Trafikregler",
    "question": "Vilken högsta hastighet gäller utanför tättbebyggt område om inget annat är skyltat?",
    "options": [
      "80 km/h",
      "70 km/h",
      "90 km/h"
    ],
    "answer": 1,
    "explanation": "Bashastigheten utanför tättbebyggt område är 70 km/h.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "80 km/h är inte bashastigheten.",
      null,
      "90 km/h är inte bashastigheten."
    ]
  },
  {
    "id": 448,
    "category": "Trafikregler",
    "question": "Vilken högsta hastighet gäller inom tättbebyggt område om inget annat är skyltat?",
    "options": [
      "50 km/h",
      "40 km/h",
      "30 km/h"
    ],
    "answer": 0,
    "explanation": "Inom tättbebyggt område är bashastigheten 50 km/h. Kommunen kan skylta lägre.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "40 km/h är inte bashastigheten.",
      "30 km/h måste skyltas."
    ]
  },
  {
    "id": 449,
    "category": "Trafikregler",
    "question": "Vilken högsta hastighet gäller för personbil med släpvagn?",
    "options": [
      "70 km/h",
      "90 km/h",
      "80 km/h"
    ],
    "answer": 2,
    "explanation": "Med släpvagn får du normalt köra högst 80 km/h, även där högre hastighet är skyltad. För vissa obromsade släp gäller 40 km/h.",
    "licenses": [
      "B"
    ],
    "sources": [
      {
        "title": "Transportstyrelsen: Köra personbil eller lätt lastbil med släp- eller husvagn",
        "url": "https://www.transportstyrelsen.se/hastighet-slap"
      },
      {
        "title": "Trafikförordningen (1998:1276), 4 kap. 20 §",
        "url": "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/trafikforordning-19981276_sfs-1998-1276/"
      }
    ],
    "checkedAt": "2026-12-11",
    "why": [
      "70 km/h är lägre än gränsen med släpvagn.",
      "90 km/h är högre än gränsen med släpvagn.",
      null
    ]
  },
  {
    "id": 450,
    "category": "Trafikregler",
    "question": "På vilken sida av en dubbelriktad väg ska du stanna eller parkera?",
    "options": [
      "På höger sida i färdriktningen",
      "På den sida där det finns plats",
      "På vänster sida så att du ser mötande"
    ],
    "answer": 0,
    "explanation": "På dubbelriktad väg stannar och parkerar du på höger sida. På enkelriktad väg får du använda båda sidor.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "På dubbelriktad väg stannar du på höger sida.",
      "Du får inte stanna mot färdriktningen på dubbelriktad väg."
    ]
  },
  {
    "id": 451,
    "category": "Trafikregler",
    "question": "Hur nära en vägkorsning får du stanna eller parkera?",
    "options": [
      "Inte närmare än 5 meter",
      "Inte närmare än 10 meter",
      "Så nära du vill om du inte står i korsningen"
    ],
    "answer": 1,
    "explanation": "Du får inte stanna eller parkera i en korsning eller närmare än 10 meter från den korsande körbanan.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Gränsen är tio meter, inte fem.",
      null,
      "Gränsen är tio meter från den korsande körbanan."
    ]
  },
  {
    "id": 452,
    "category": "Trafikregler",
    "question": "Får du parkera på en huvudled?",
    "options": [
      "Ja, om du har varningsblinkers på",
      "Ja, under dagtid",
      "Nej"
    ],
    "answer": 2,
    "explanation": "Parkering på huvudled är förbjuden.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Varningsblinkers ger inget undantag.",
      "Förbudet gäller hela dygnet.",
      null
    ]
  },
  {
    "id": 453,
    "category": "Trafikregler",
    "question": "Hur nära en plankorsning med järnväg får du parkera?",
    "options": [
      "Inte inom 30 meter",
      "Inte inom 10 meter",
      "Inte inom 5 meter"
    ],
    "answer": 0,
    "explanation": "Du får inte parkera inom 30 meter från en plankorsning.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Gränsen är 30 meter.",
      "Gränsen är 30 meter."
    ]
  },
  {
    "id": 454,
    "category": "Trafikregler",
    "question": "I vilket av fallen får du köra om ett fordon till höger?",
    "options": [
      "När bilen framför kör långsammare än tillåten hastighet",
      "När föraren framför har placerat sig för att svänga vänster",
      "Aldrig, omkörning ska alltid ske till vänster"
    ],
    "answer": 1,
    "explanation": "Omkörning ska normalt ske till vänster. Du ska köra om till höger när föraren framför har placerat sig för att svänga vänster.",
    "licenses": [
      "A",
      "B"
    ],
    "sources": [
      {
        "title": "Trafikförordningen (1998:1276), 3 kap.",
        "url": "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/trafikforordning-19981276_sfs-1998-1276/"
      }
    ],
    "checkedAt": "2026-12-11",
    "why": [
      "Att bilen framför kör långsamt ger ingen rätt att köra om till höger.",
      null,
      "Omkörning till höger är tillåten när föraren framför ska svänga vänster."
    ]
  },
  {
    "id": 455,
    "category": "Trafikregler",
    "question": "Får du köra om i en vägkorsning?",
    "options": [
      "Ja, alltid om sikten genom korsningen är god",
      "Nej, aldrig – inte ens på huvudled eller vid signal",
      "Normalt inte – undantag på huvudled och i signalreglerad korsning"
    ],
    "answer": 2,
    "explanation": "Omkörning i korsning är förbjuden, utom när du kör på huvudled eller korsningen regleras med trafiksignaler.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Sikten gör inte omkörningen tillåten i en korsning.",
      "Det finns undantag: på huvudled och i signalreglerad korsning.",
      null
    ]
  },
  {
    "id": 456,
    "category": "Trafikregler",
    "question": "Får du köra om i eller strax före en plankorsning med järnväg?",
    "options": [
      "Nej",
      "Ja, om bommarna är uppe",
      "Ja, om inget tåg syns"
    ],
    "answer": 0,
    "explanation": "Omkörning i eller strax före en plankorsning är förbjuden.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Uppfällda bommar gör inte omkörning tillåten.",
      "Att inget tåg syns gör inte omkörning tillåten."
    ]
  },
  {
    "id": 457,
    "category": "Trafikregler",
    "question": "Vad gäller för ett spärrområde (målat område med diagonala linjer)?",
    "options": [
      "Det får användas vid omkörning",
      "Du får inte köra på det",
      "Det är en parkeringsyta"
    ],
    "answer": 1,
    "explanation": "Spärrområden får inte köras på.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Spärrområdet får inte användas vid omkörning.",
      null,
      "Spärrområdet är ingen parkeringsplats."
    ]
  },
  {
    "id": 458,
    "category": "Trafikregler",
    "question": "Vilka får inte färdas på en motortrafikled?",
    "options": [
      "Bussar och lastbilar med släp under rusningstid",
      "Personbilar med släpvagn över 750 kg",
      "Gående, cyklister och mopedförare"
    ],
    "answer": 2,
    "explanation": "Motortrafikled är förbjuden för bland annat gående, cyklister och mopeder.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Bussar och lastbilar får köra på motortrafikled.",
      "Personbilar med släp får köra där.",
      null
    ]
  },
  {
    "id": 459,
    "category": "Trafikregler",
    "question": "Får du vända eller backa på en motortrafikled?",
    "options": [
      "Nej",
      "Ja, på vägrenen",
      "Ja, om sikten är god"
    ],
    "answer": 0,
    "explanation": "Det är förbjudet att vända och backa på motortrafikled, precis som på motorväg.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Du får inte backa eller vända på vägrenen.",
      "God sikt ger inget undantag."
    ]
  },
  {
    "id": 460,
    "category": "Trafikregler",
    "question": "Vilka fordon får inte köras på motorväg?",
    "options": [
      "Personbilar med släpvagn eller takbox",
      "Fordon som inte kan eller får köras i minst 40 km/h",
      "Elbilar och laddhybrider med låg laddning"
    ],
    "answer": 1,
    "explanation": "Fordon som inte kan eller får köras i minst 40 km/h är förbjudna på motorväg.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Personbilar med släp och takbox får köra på motorväg.",
      null,
      "Låg laddning ger inget förbud."
    ]
  },
  {
    "id": 461,
    "category": "Trafikregler",
    "question": "Vilket körfält ska du normalt använda på motorväg?",
    "options": [
      "Det vänstra, eftersom det är snabbast",
      "Valfritt körfält så länge du håller hastigheten",
      "Det högra – vänster används för omkörning"
    ],
    "answer": 2,
    "explanation": "Håll till höger och använd vänster körfält för omkörning.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Vänster körfält används för omkörning.",
      "Du ska normalt hålla till höger.",
      null
    ]
  },
  {
    "id": 462,
    "category": "Trafikregler",
    "question": "Vad betyder gult blinkande ljus i en trafiksignal?",
    "options": [
      "Iaktta särskild försiktighet",
      "Du måste alltid stanna helt",
      "Du har alltid företräde"
    ],
    "answer": 0,
    "explanation": "Gult blinkande betyder särskild försiktighet. Vägmärken och vanliga regler gäller.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Gult blinkande betyder inte att du alltid måste stanna.",
      "Gult blinkande ger dig inte företräde."
    ]
  },
  {
    "id": 463,
    "category": "Trafikregler",
    "question": "Vad betyder rött och gult ljus samtidigt?",
    "options": [
      "Kör om korsningen är fri",
      "Stopp – grönt kommer snart",
      "Signalen gäller bara bussar"
    ],
    "answer": 1,
    "explanation": "Rött och gult samtidigt betyder fortfarande stopp. Grönt ljus kommer strax.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Rött och gult betyder fortfarande stopp.",
      null,
      "Signalen gäller all trafik."
    ]
  },
  {
    "id": 464,
    "category": "Trafikregler",
    "question": "Vilken belysning ska bilen ha tänd när du kör i dagsljus?",
    "options": [
      "Ingen belysning behövs",
      "Parkeringsljus räcker",
      "Halvljus eller varselljus"
    ],
    "answer": 2,
    "explanation": "Bilen ska ha halvljus eller varselljus tänt dygnet runt.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Bilen ska ha belysning tänd även i dagsljus.",
      "Parkeringsljus räcker inte.",
      null
    ]
  },
  {
    "id": 465,
    "category": "Trafikregler",
    "question": "När ska du blända av från helljus?",
    "options": [
      "I god tid före möte så att du inte bländar",
      "Först när den mötande har bländat av",
      "Bara på vägar med gatubelysning tänd"
    ],
    "answer": 0,
    "explanation": "Blända av i god tid vid möte och när du kör nära bakom andra fordon.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Du ska blända av i god tid, även om den andra inte gör det.",
      "Du ska blända av vid möte även utan gatubelysning."
    ]
  },
  {
    "id": 466,
    "category": "Trafikregler",
    "question": "När får du använda bakre dimljus?",
    "options": [
      "Så fort det är mörkt ute på landsväg",
      "När sikten är kraftigt nedsatt, t.ex. i tät dimma",
      "Vid allt regn, oavsett hur bra sikten är"
    ],
    "answer": 1,
    "explanation": "Bakre dimljus är starkt och kan blända. Använd det bara vid kraftigt nedsatt sikt.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Bakre dimljus används inte bara för att det är mörkt.",
      null,
      "Vanligt regn räcker inte – sikten ska vara kraftigt nedsatt."
    ]
  },
  {
    "id": 467,
    "category": "Trafikregler",
    "question": "Vem ansvarar för att en passagerare under 15 år använder bälte eller annan skyddsanordning?",
    "options": [
      "Barnet själv",
      "Barnets förälder, även om föräldern inte är med",
      "Föraren"
    ],
    "answer": 2,
    "explanation": "Föraren ansvarar för att passagerare under 15 år är rätt fastspända.",
    "licenses": [
      "B"
    ],
    "why": [
      "Barnet har inte ansvaret.",
      "Det är föraren i bilen som ansvarar.",
      null
    ]
  },
  {
    "id": 468,
    "category": "Trafikregler",
    "question": "Vad gäller för ett barn som är kortare än 135 cm i bil?",
    "options": [
      "Barnet ska använda bilbarnstol, bälteskudde eller liknande",
      "Vanligt bilbälte räcker om barnet sitter bak",
      "Barnet får åka utan bälte på korta resor i stan"
    ],
    "answer": 0,
    "explanation": "Barn under 135 cm ska använda särskild skyddsanordning anpassad efter barnets storlek.",
    "licenses": [
      "B"
    ],
    "why": [
      null,
      "Vanligt bälte räcker inte för barn under 135 cm.",
      "Barn måste alltid använda skyddsutrustning."
    ]
  },
  {
    "id": 469,
    "category": "Trafikregler",
    "question": "När ska du använda körriktningsvisare?",
    "options": [
      "Bara när du ser andra trafikanter i närheten",
      "I god tid innan du svänger, byter körfält eller kör ut från kanten",
      "Först när du har påbörjat svängen eller bytet"
    ],
    "answer": 1,
    "explanation": "Tecken ska ges i god tid. Tecknet ger dig inte företräde.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Tecken ska ges även när du inte ser andra trafikanter.",
      null,
      "Tecknet ska ges i god tid, innan du svänger eller byter körfält."
    ]
  },
  {
    "id": 470,
    "category": "Trafikregler",
    "question": "Vad gäller vid en cykelpassage (inte cykelöverfart)?",
    "options": [
      "Bilisten har alltid väjningsplikt mot cyklisten",
      "Cyklisten får inte korsa vägen på en cykelpassage",
      "Cyklisten har väjningsplikt, men du ska anpassa farten"
    ],
    "answer": 2,
    "explanation": "Vid cykelpassage väjer cyklisten, men du ska ha beredskap och anpassa hastigheten.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Vid cykelpassage är det cyklisten som har väjningsplikt.",
      "Cyklister får korsa vägen på en cykelpassage.",
      null
    ]
  },
  {
    "id": 471,
    "category": "Trafikregler",
    "question": "Får du köra bil på en gågata?",
    "options": [
      "Bara om det behövs, t.ex. för varuleverans, och då i gångfart",
      "Ja, i högst 20 km/h om du kör försiktigt",
      "Nej, aldrig – inte ens för att leverera varor"
    ],
    "answer": 0,
    "explanation": "Fordon får köras på gågata bara när det behövs, i gångfart och med väjningsplikt mot gående.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Gränsen är gångfart, inte 20 km/h.",
      "Det finns undantag, t.ex. för varuleverans."
    ]
  },
  {
    "id": 472,
    "category": "Trafikregler",
    "question": "Vem har företräde i ett gångfartsområde?",
    "options": [
      "Bilisterna",
      "De gående",
      "Den som kommer från höger"
    ],
    "answer": 1,
    "explanation": "I gångfartsområde har förare väjningsplikt mot gående och får köra högst i gångfart.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Bilister ska väja för gående i gångfartsområde.",
      null,
      "Högerregeln gäller inte mellan fordon och gående där."
    ]
  },
  {
    "id": 473,
    "category": "Trafikregler",
    "question": "Du byter från inre till yttre körfält i en cirkulationsplats. Vad gäller?",
    "options": [
      "Bilen i yttre fältet ska släppa in dig",
      "Ingen har företräde",
      "Du ska släppa fram fordon i det yttre fältet"
    ],
    "answer": 2,
    "explanation": "Den som byter körfält ska lämna företräde åt fordon i det körfält man byter till.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Den som byter körfält ska väja.",
      "Någon måste lämna företräde – den som byter körfält.",
      null
    ]
  },
  {
    "id": 474,
    "category": "Trafikregler",
    "question": "När får du använda varningsblinkers?",
    "options": [
      "När fordonet står still och kan utgöra fara för andra",
      "När du parkerar tillfälligt på en gata för att lasta",
      "När du kör om på landsväg och vill varna"
    ],
    "answer": 0,
    "explanation": "Varningsblinkers används när ditt fordon kan utgöra fara, t.ex. vid stopp eller köbildning efter kurva.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Tillfällig parkering för lastning är inte en nödsituation.",
      "Varningsblinkers används inte vid omkörning."
    ]
  },
  {
    "id": 475,
    "category": "Trafikregler",
    "question": "Får du parkera på en skyltad mötesplats på landsväg?",
    "options": [
      "Ja, en kort stund",
      "Nej, parkering är förbjuden på mötesplats",
      "Ja, om du sätter ut varningstriangel"
    ],
    "answer": 1,
    "explanation": "Mötesplatser är till för möten och omkörningar. Det är förbjudet att parkera på en mötesplats.",
    "licenses": [
      "A",
      "B"
    ],
    "sources": [
      {
        "title": "Transportstyrelsen: Stanna och parkera",
        "url": "https://www.transportstyrelsen.se/sv/vagtrafik/trafikregler-och-vagmarken/trafikregler/generella-trafikregler/stanna-och-parkera/"
      }
    ],
    "checkedAt": "2026-12-11",
    "why": [
      "Det är förbjudet att parkera på en mötesplats.",
      null,
      "En varningstriangel gör inte parkeringen tillåten."
    ]
  },
  {
    "id": 476,
    "category": "Trafiksäkerhet",
    "question": "Vilket avstånd till framförvarande rekommenderas vid normala förhållanden?",
    "options": [
      "Minst cirka 3 sekunder",
      "Cirka 1 sekund",
      "10 meter oavsett hastighet"
    ],
    "answer": 0,
    "explanation": "Tresekundersregeln ger tid att reagera. Öka avståndet vid halka, mörker eller dålig sikt.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "1 sekund är för kort tid att reagera.",
      "Avståndet måste anpassas efter hastigheten."
    ]
  },
  {
    "id": 477,
    "category": "Trafiksäkerhet",
    "question": "Vad gör du med avståndet till framförvarande vid halt väglag?",
    "options": [
      "Behåller samma som vid torrt väglag",
      "Ökar det betydligt",
      "Minskar det för att se bättre"
    ],
    "answer": 1,
    "explanation": "På halt underlag kan bromssträckan bli flera gånger längre.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Halka förlänger bromssträckan.",
      null,
      "Kortare avstånd ökar risken för krock."
    ]
  },
  {
    "id": 478,
    "category": "Trafiksäkerhet",
    "question": "När är risken för viltolyckor störst?",
    "options": [
      "Mitt på dagen",
      "Vid lunchtid på vintern",
      "I gryning och skymning"
    ],
    "answer": 2,
    "explanation": "Djuren rör sig mest i gryning och skymning, särskilt höst och vår.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Risken är störst i gryning och skymning.",
      "Risken är störst i gryning och skymning.",
      null
    ]
  },
  {
    "id": 479,
    "category": "Trafiksäkerhet",
    "question": "Du kolliderar med en älg. Vad är du skyldig att göra?",
    "options": [
      "Märka ut olycksplatsen och ringa 112",
      "Inget om djuret sprang iväg",
      "Bara kontakta försäkringsbolaget"
    ],
    "answer": 0,
    "explanation": "Vid sammanstötning med bl.a. älg, rådjur, hjort och vildsvin ska du märka ut platsen och underrätta polisen via 112.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Du är skyldig att rapportera även om djuret sprang iväg.",
      "Försäkringsbolaget ersätter inte skyldigheten att larma."
    ]
  },
  {
    "id": 480,
    "category": "Trafiksäkerhet",
    "question": "Kollision med vilket djur måste anmälas till polisen?",
    "options": [
      "Hare",
      "Rådjur",
      "Räv"
    ],
    "answer": 1,
    "explanation": "Skyldigheten gäller bl.a. björn, varg, järv, lo, älg, hjort, rådjur, utter, vildsvin, mufflonfår och örn.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Hare finns inte med i listan över djur som måste rapporteras.",
      null,
      "Räv finns inte med i listan över djur som måste rapporteras."
    ]
  },
  {
    "id": 481,
    "category": "Trafiksäkerhet",
    "question": "Var markerar du platsen efter en viltolycka?",
    "options": [
      "Mitt i körbanan där olyckan inträffade",
      "Där bilen stannade efter kollisionen",
      "Där djuret försvann eller ligger"
    ],
    "answer": 2,
    "explanation": "Markeringen hjälper eftersöksjägaren att hitta djuret. Använd viltolycksremsa eller något väl synligt.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Det är farligt att lägga markeringen i körbanan.",
      "Markeringen ska visa var djuret finns, inte var bilen står.",
      null
    ]
  },
  {
    "id": 482,
    "category": "Trafiksäkerhet",
    "question": "Vad står L för i L-ABC vid en olycksplats?",
    "options": [
      "Livsfarligt läge – flytta ur fara",
      "Larma först, allt annat sen",
      "Lägg i stabilt sidoläge"
    ],
    "answer": 0,
    "explanation": "L-ABC: Livsfarligt läge, Andning (fria luftvägar), Blödning och Cirkulation (chock).",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "L står för livsfarligt läge, inte larma.",
      "Stabilt sidoläge hör till senare steg."
    ]
  },
  {
    "id": 483,
    "category": "Trafiksäkerhet",
    "question": "En skadad person är medvetslös men andas. Vad gör du?",
    "options": [
      "Sätter personen upp",
      "Lägger personen i stabilt sidoläge",
      "Ger personen något att dricka"
    ],
    "answer": 1,
    "explanation": "Stabilt sidoläge håller luftvägarna fria. Larma 112 och håll uppsikt.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "En medvetslös person kan inte hålla sig upprätt.",
      null,
      "Ge aldrig något att dricka till en medvetslös person."
    ]
  },
  {
    "id": 484,
    "category": "Trafiksäkerhet",
    "question": "Var placerar du varningstriangeln vid stopp på landsväg?",
    "options": [
      "Precis bakom bilen så att den syns tydligt",
      "Framför bilen så att mötande trafik ser den",
      "Väl synligt en bra bit bakom bilen, ofta 50–100 meter"
    ],
    "answer": 2,
    "explanation": "Andra förare behöver tid att upptäcka faran. Anpassa avståndet efter fart och sikt.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Triangeln måste stå långt bakom bilen för att ge förvarning.",
      "Triangeln ska varna trafiken bakifrån.",
      null
    ]
  },
  {
    "id": 485,
    "category": "Trafiksäkerhet",
    "question": "Varför ska du använda reflex som gående i mörker?",
    "options": [
      "Du syns på betydligt längre avstånd i halvljus",
      "Det är bara ett krav för barn",
      "Reflex gör att bilar bländar av automatiskt"
    ],
    "answer": 0,
    "explanation": "En gående utan reflex syns först på kort avstånd i halvljus. Med reflex syns man flera gånger längre bort.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Reflex rekommenderas för alla i mörker.",
      "Reflex påverkar inte bilarnas ljus."
    ]
  },
  {
    "id": 486,
    "category": "Trafiksäkerhet",
    "question": "Vad är viktigast vid körning i mörker med halvljus?",
    "options": [
      "Att köra nära mittlinjen för att se vägkanten",
      "Att kunna stanna inom den sträcka du ser",
      "Att ha innerbelysningen tänd för bättre överblick"
    ],
    "answer": 1,
    "explanation": "Anpassa farten så att stoppsträckan ryms inom det belysta området.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Att köra nära mittlinjen ökar risken vid möte.",
      null,
      "Innerbelysningen gör det svårare att se ut."
    ]
  },
  {
    "id": 487,
    "category": "Trafiksäkerhet",
    "question": "När är risken för svart is (blank is) stor?",
    "options": [
      "Vid +15 °C och sol efter en regnskur",
      "Efter lång torka på sommaren när asfalten är varm",
      "Vid temperaturer kring 0 °C, särskilt klara nätter"
    ],
    "answer": 2,
    "explanation": "Blank is är svår att se och bildas ofta när temperaturen ligger runt noll.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Vid +15 °C bildas ingen is.",
      "Varm asfalt ger ingen is.",
      null
    ]
  },
  {
    "id": 488,
    "category": "Trafiksäkerhet",
    "question": "Bilen får sladd med bakvagnen. Vad gör du?",
    "options": [
      "Tittar och styr dit du vill att bilen ska åka",
      "Drar i handbromsen",
      "Gasar kraftigt och styr åt motsatt håll"
    ],
    "answer": 0,
    "explanation": "Titta och styr mot den riktning du vill åka. Undvik häftiga rörelser.",
    "licenses": [
      "B"
    ],
    "why": [
      null,
      "Handbromsen kan förvärra sladden.",
      "Kraftig gas kan förvärra sladden."
    ]
  },
  {
    "id": 489,
    "category": "Trafiksäkerhet",
    "question": "Hur nödbromsar du i en bil med ABS?",
    "options": [
      "Pumpar försiktigt med pedalen för att inte låsa hjulen",
      "Trampar hårt och håller kvar – du kan styra samtidigt",
      "Bromsar med handbromsen och håller ratten rakt"
    ],
    "answer": 1,
    "explanation": "ABS förhindrar hjullåsning. Bromsa med full kraft och styr runt hindret.",
    "licenses": [
      "B"
    ],
    "why": [
      "Med ABS ska du inte pumpa.",
      null,
      "Handbromsen ger sämre bromsverkan och kan ge sladd."
    ]
  },
  {
    "id": 490,
    "category": "Trafiksäkerhet",
    "question": "Du möter en bil på en smal väg. Ett hinder står på din sida. Vad gäller normalt?",
    "options": [
      "Den mötande ska alltid stanna och släppa fram dig",
      "Ingen behöver anpassa sig om båda håller kanten",
      "Du som har hindret på din sida släpper fram den mötande"
    ],
    "answer": 2,
    "explanation": "Den som har hindret på sin sida ska normalt vänta.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Det är den som har hindret på sin sida som normalt ska vänta.",
      "Någon måste anpassa sig när vägen är smal.",
      null
    ]
  },
  {
    "id": 491,
    "category": "Trafiksäkerhet",
    "question": "Hur påverkar halka stoppsträckan?",
    "options": [
      "Den kan bli flera gånger längre",
      "Den blir ungefär lika lång",
      "Den blir kortare med ABS"
    ],
    "answer": 0,
    "explanation": "På is kan bromssträckan bli många gånger längre än på torr asfalt.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Halka förlänger stoppsträckan.",
      "ABS gör inte stoppsträckan kortare på halka."
    ]
  },
  {
    "id": 492,
    "category": "Trafiksäkerhet",
    "question": "Vad ökar risken för vattenplaning?",
    "options": [
      "Låg hastighet och nya vinterdäck",
      "Hög hastighet och slitna däck",
      "Nya sommardäck med högt lufttryck"
    ],
    "answer": 1,
    "explanation": "Ju högre fart och ju mindre mönsterdjup, desto lättare tappar däcken kontakten med vägen.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Låg fart minskar risken.",
      null,
      "Nya däck med rätt tryck minskar risken."
    ]
  },
  {
    "id": 493,
    "category": "Trafiksäkerhet",
    "question": "Vad gör du om ett djur plötsligt springer ut och en krock inte går att undvika?",
    "options": [
      "Gör en kraftig gir ut i diket",
      "Släpper ratten",
      "Bromsar hårt och håller kursen"
    ],
    "answer": 2,
    "explanation": "En häftig gir kan leda till avåkning eller krock med mötande. Bromsa hårt rakt fram.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "En kraftig gir kan leda till avåkning.",
      "Du måste behålla kontrollen över bilen.",
      null
    ]
  },
  {
    "id": 494,
    "category": "Personliga förutsättningar",
    "question": "Vid vilken alkoholhalt i blodet räknas det som rattfylleri?",
    "options": [
      "0,2 promille",
      "0,5 promille",
      "0,8 promille"
    ],
    "answer": 0,
    "explanation": "Gränsen för rattfylleri är 0,2 promille i blodet.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "0,5 promille är en gräns i vissa andra länder, inte i Sverige.",
      "0,8 promille är långt över gränsen."
    ]
  },
  {
    "id": 495,
    "category": "Personliga förutsättningar",
    "question": "Vid vilken alkoholhalt i blodet räknas det som grovt rattfylleri?",
    "options": [
      "0,5 promille",
      "1,0 promille",
      "2,0 promille"
    ],
    "answer": 1,
    "explanation": "Grovt rattfylleri gäller från 1,0 promille, eller om körningen varit särskilt farlig.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "0,5 promille är över gränsen för rattfylleri men inte för grovt.",
      null,
      "Gränsen för grovt rattfylleri är 1,0 promille."
    ]
  },
  {
    "id": 496,
    "category": "Personliga förutsättningar",
    "question": "Vad gäller för narkotika och bilkörning?",
    "options": [
      "Små mängder är tillåtna om du inte märker något",
      "Det är tillåtet om det gått ett dygn sedan intaget",
      "Nolltolerans – narkotika i blodet räknas som drograttfylleri"
    ],
    "answer": 2,
    "explanation": "Nolltolerans gäller. Undantag finns för läkemedel enligt recept, men du får ändå inte vara påverkad.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Det finns ingen tillåten mängd narkotika.",
      "Narkotika kan finnas kvar i kroppen länge.",
      null
    ]
  },
  {
    "id": 497,
    "category": "Personliga förutsättningar",
    "question": "Vad påskyndar förbränningen av alkohol i kroppen?",
    "options": [
      "Ingenting – det tar den tid det tar",
      "Starkt kaffe och mat",
      "En kall dusch och frisk luft"
    ],
    "answer": 0,
    "explanation": "Levern förbränner alkohol i ungefär samma takt oavsett vad du gör.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Kaffe och mat påskyndar inte förbränningen.",
      "En kall dusch påskyndar inte förbränningen."
    ]
  },
  {
    "id": 498,
    "category": "Personliga förutsättningar",
    "question": "Kan du vara påverkad av alkohol morgonen efter en fest?",
    "options": [
      "Nej, sömnen tar bort alkoholen",
      "Ja",
      "Bara om du druckit sprit"
    ],
    "answer": 1,
    "explanation": "Alkohol kan finnas kvar i kroppen länge. Vänta tills du är säker.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Sömnen tar inte bort alkoholen.",
      null,
      "Även vin och öl kan ge kvarvarande alkohol."
    ]
  },
  {
    "id": 499,
    "category": "Personliga förutsättningar",
    "question": "Hur lång är prövotiden för ett nytt körkort?",
    "options": [
      "Minst ett år utan återkallelse",
      "Tio år i följd utan uppehåll",
      "Två år"
    ],
    "answer": 2,
    "explanation": "Prövotiden är två år från att körkortet utfärdas första gången.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Prövotiden är två år, inte ett år.",
      "Prövotiden är två år, inte tio år.",
      null
    ]
  },
  {
    "id": 500,
    "category": "Personliga förutsättningar",
    "question": "Från vilken ålder får du övningsköra för B-körkort?",
    "options": [
      "16 år",
      "17 år",
      "15 år"
    ],
    "answer": 0,
    "explanation": "Du får övningsköra från 16 år om du har körkortstillstånd och godkänd handledare eller kör på trafikskola.",
    "licenses": [
      "B"
    ],
    "why": [
      null,
      "Du får börja övningsköra innan du fyller 17.",
      "15 år är för ungt för B."
    ]
  },
  {
    "id": 501,
    "category": "Personliga förutsättningar",
    "question": "Hur gammal måste en handledare vara för privat övningskörning med bil?",
    "options": [
      "21 år",
      "Minst 24 år",
      "Minst 30 år"
    ],
    "answer": 1,
    "explanation": "Handledaren ska ha fyllt 24 år.",
    "licenses": [
      "B"
    ],
    "why": [
      "21 år är för ungt.",
      null,
      "Kravet är 24 år, inte 30."
    ]
  },
  {
    "id": 502,
    "category": "Personliga förutsättningar",
    "question": "Hur länge måste handledaren ha haft B-körkort?",
    "options": [
      "Minst ett år utan återkallelse",
      "Tio år i följd utan uppehåll",
      "Sammanlagt minst fem av de senaste tio åren"
    ],
    "answer": 2,
    "explanation": "Handledaren ska ha haft behörigheten sammanlagt minst fem av de senaste tio åren.",
    "licenses": [
      "B"
    ],
    "why": [
      "Ett år räcker inte.",
      "Det behöver inte vara tio år i följd.",
      null
    ]
  },
  {
    "id": 503,
    "category": "Personliga förutsättningar",
    "question": "Vem räknas som förare vid privat övningskörning?",
    "options": [
      "Handledaren",
      "Eleven",
      "Båda lika mycket"
    ],
    "answer": 0,
    "explanation": "Vid övningskörning anses handledaren vara förare och ansvarar för körningen.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Eleven räknas inte som förare.",
      "Ansvaret ligger på handledaren."
    ]
  },
  {
    "id": 504,
    "category": "Personliga förutsättningar",
    "question": "Vad behöver du innan du får börja övningsköra?",
    "options": [
      "Ett godkänt teoriprov",
      "Ett giltigt körkortstillstånd",
      "Ett genomfört riskettan"
    ],
    "answer": 1,
    "explanation": "Körkortstillstånd krävs för att få övningsköra.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Du får övningsköra innan du har gjort teoriprovet.",
      null,
      "Riskettan krävs inte innan du får övningsköra."
    ]
  },
  {
    "id": 505,
    "category": "Personliga förutsättningar",
    "question": "Vilken grupp förare är överrepresenterad i trafikolyckor?",
    "options": [
      "Medelålders förare",
      "Erfarna yrkesförare",
      "Unga och oerfarna förare"
    ],
    "answer": 2,
    "explanation": "Unga och nya förare har högre olycksrisk, bland annat på grund av ovana och riskbenägenhet.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Medelålders förare har lägre olycksrisk.",
      "Erfarna förare har lägre olycksrisk.",
      null
    ]
  },
  {
    "id": 506,
    "category": "Personliga förutsättningar",
    "question": "Vad är ett alkolås?",
    "options": [
      "En spärr som hindrar start om föraren har alkohol i utandningsluften",
      "Ett lås som hindrar barn från att öppna dörrarna",
      "En app som räknar ut din promillehalt"
    ],
    "answer": 0,
    "explanation": "Alkolåset kräver ett utandningsprov innan bilen kan startas.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Barnspärr är en annan funktion.",
      "Ett alkolås är en fysisk spärr, inte en app."
    ]
  },
  {
    "id": 507,
    "category": "Personliga förutsättningar",
    "question": "Hur länge gäller ett svenskt körkort innan det måste förnyas?",
    "options": [
      "Fem år",
      "Tio år",
      "Hela livet"
    ],
    "answer": 1,
    "explanation": "Körkortet (kortet) ska förnyas vart tionde år.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Kortet gäller i tio år.",
      null,
      "Kortet måste förnyas."
    ]
  },
  {
    "id": 508,
    "category": "Personliga förutsättningar",
    "question": "Du har tagit ett läkemedel och är osäker på om det påverkar dig. Vad gör du?",
    "options": [
      "Kör försiktigt och långsamt",
      "Kör bara kortare sträckor",
      "Avstår från att köra tills du vet"
    ],
    "answer": 2,
    "explanation": "Läs bipacksedeln och fråga läkare eller apotek. Kör inte om du kan vara påverkad.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Försiktig körning hjälper inte om du är påverkad.",
      "Även korta sträckor är farliga om du är påverkad.",
      null
    ]
  },
  {
    "id": 509,
    "category": "Personliga förutsättningar",
    "question": "Varför är det farligt att skriva sms under körning?",
    "options": [
      "Blicken och tankarna lämnar trafiken under flera sekunder",
      "Det drar mycket ström från bilens batteri",
      "Det stör bilens radio och navigationssystem"
    ],
    "answer": 0,
    "explanation": "Några sekunders distraktion i 70 km/h innebär många meter körning i blindo.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Problemet är distraktionen, inte strömmen.",
      "Problemet är distraktionen, inte radion."
    ]
  },
  {
    "id": 510,
    "category": "Miljö",
    "question": "Hur kör du sparsamt när du växlar med manuell växellåda?",
    "options": [
      "Varvar högt på varje växel",
      "Växlar upp tidigt",
      "Kör i låg växel så länge som möjligt"
    ],
    "answer": 1,
    "explanation": "Låga varvtal på hög växel sparar bränsle.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Högt varvtal ökar förbrukningen.",
      null,
      "Låg växel ger högt varvtal och mer förbrukning."
    ]
  },
  {
    "id": 511,
    "category": "Miljö",
    "question": "Hur länge räcker det oftast att använda motorvärmaren före start?",
    "options": [
      "Hela natten",
      "Fem minuter",
      "Ungefär en timme"
    ],
    "answer": 2,
    "explanation": "Ofta räcker cirka en timme. Längre tid ger liten extra nytta men drar el.",
    "licenses": [
      "B"
    ],
    "why": [
      "Hela natten slösar el.",
      "Fem minuter hinner inte värma motorn.",
      null
    ]
  },
  {
    "id": 512,
    "category": "Miljö",
    "question": "Hur lång tomgångskörning tillåter många kommuner?",
    "options": [
      "Ungefär en minut",
      "Tio minuter",
      "Obegränsat"
    ],
    "answer": 0,
    "explanation": "Många kommuner har lokala regler om högst cirka en minuts tomgång.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Tio minuter är mer än de flesta kommuner tillåter.",
      "Många kommuner begränsar tomgången."
    ]
  },
  {
    "id": 513,
    "category": "Miljö",
    "question": "Var bör du tvätta bilen?",
    "options": [
      "På gatan utanför huset med miljövänligt medel",
      "I en tvätthall med rening av avloppsvattnet",
      "Vid en sjö så att vattnet späds ut"
    ],
    "answer": 1,
    "explanation": "Tvättvatten innehåller olja och kemikalier som inte ska ut i naturen.",
    "licenses": [
      "B"
    ],
    "why": [
      "Tvättvattnet rinner till dagvattnet.",
      null,
      "Tvättvatten förorenar sjön."
    ]
  },
  {
    "id": 514,
    "category": "Miljö",
    "question": "Hur påverkar onödig last i bilen förbrukningen?",
    "options": [
      "Den minskar förbrukningen",
      "Ingen påverkan",
      "Den ökar förbrukningen"
    ],
    "answer": 2,
    "explanation": "Mer vikt kräver mer energi, särskilt vid acceleration.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Mer vikt kräver mer energi.",
      "Vikten påverkar förbrukningen.",
      null
    ]
  },
  {
    "id": 515,
    "category": "Miljö",
    "question": "Vad händer ofta med en elbils räckvidd i kyla?",
    "options": [
      "Den minskar",
      "Den ökar",
      "Den påverkas inte"
    ],
    "answer": 0,
    "explanation": "Batteriet och uppvärmningen gör att räckvidden minskar i kyla.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Kyla ökar inte räckvidden.",
      "Kyla påverkar batteriet."
    ]
  },
  {
    "id": 516,
    "category": "Miljö",
    "question": "Vad avgör främst hur mycket koldioxid en bensinbil släpper ut?",
    "options": [
      "Färgen på bilen",
      "Mängden bränsle som förbränns",
      "Däcktrycket i reservhjulet"
    ],
    "answer": 1,
    "explanation": "Koldioxidutsläppet följer bränsleförbrukningen.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Färgen påverkar inte utsläppen.",
      null,
      "Reservhjulets tryck påverkar inte utsläppen."
    ]
  },
  {
    "id": 517,
    "category": "Miljö",
    "question": "Vad är en nackdel med dubbdäck ur miljösynpunkt?",
    "options": [
      "De ökar alltid koldioxidutsläppen kraftigt",
      "De förbjuds alltid i städer",
      "De sliter på vägbanan och ger partiklar i luften"
    ],
    "answer": 2,
    "explanation": "Dubbdäck river upp partiklar som försämrar luftkvaliteten, särskilt i tätorter.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Dubbdäck påverkar inte koldioxidutsläppen nämnvärt.",
      "Dubbdäck är inte förbjudna i alla städer.",
      null
    ]
  },
  {
    "id": 518,
    "category": "Miljö",
    "question": "Hur påverkar luftkonditioneringen förbrukningen?",
    "options": [
      "Den kan öka förbrukningen",
      "Den minskar alltid förbrukningen",
      "Ingen påverkan"
    ],
    "answer": 0,
    "explanation": "AC-kompressorn drar energi. Använd den med eftertanke.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "AC förbrukar energi.",
      "AC drar energi från motorn eller batteriet."
    ]
  },
  {
    "id": 519,
    "category": "Miljö",
    "question": "Vad är ett exempel på förnybart drivmedel?",
    "options": [
      "Diesel av råolja",
      "Biogas",
      "Bensin 95"
    ],
    "answer": 1,
    "explanation": "Biogas och HVO tillverkas av förnybara råvaror.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Diesel av råolja är fossilt.",
      null,
      "Bensin 95 är fossilt."
    ]
  },
  {
    "id": 520,
    "category": "Fordonskännedom",
    "question": "Vilken högsta totalvikt får en bil ha som du kör med B-körkort?",
    "options": [
      "3 500 kg",
      "4 250 kg",
      "7 500 kg"
    ],
    "answer": 0,
    "explanation": "B-behörighet gäller personbil och lätt lastbil med totalvikt högst 3 500 kg.",
    "licenses": [
      "B"
    ],
    "why": [
      null,
      "4 250 kg gäller med B96.",
      "7 500 kg kräver C1."
    ]
  },
  {
    "id": 521,
    "category": "Fordonskännedom",
    "question": "Vilket släp får du dra med B-körkort?",
    "options": [
      "Vilket släp som helst om bilen har dragkrok",
      "Släp med totalvikt högst 750 kg, eller tyngre om bil + släp väger högst 3 500 kg totalt",
      "Bara släp utan egna bromsar, oavsett vikt"
    ],
    "answer": 1,
    "explanation": "Med B får släpet väga högst 750 kg, eller mer om summan av totalvikterna är högst 3 500 kg.",
    "licenses": [
      "B"
    ],
    "why": [
      "Det finns viktgränser för släp.",
      null,
      "Bromsade släp får du också dra, inom viktgränserna."
    ]
  },
  {
    "id": 522,
    "category": "Fordonskännedom",
    "question": "Vad innebär utökad B-behörighet (B96)?",
    "options": [
      "Du får köra buss med högst 16 passagerare",
      "Du får köra i 130 km/h på motorväg med släp",
      "Bil och släp får ha en sammanlagd totalvikt på högst 4 250 kg"
    ],
    "answer": 2,
    "explanation": "B96 ger rätt att köra kombinationer upp till 4 250 kg i sammanlagd totalvikt.",
    "licenses": [
      "B"
    ],
    "why": [
      "Buss kräver D-behörighet.",
      "Hastighetsgränsen med släp ändras inte.",
      null
    ]
  },
  {
    "id": 523,
    "category": "Fordonskännedom",
    "question": "När ska en ny personbil kontrollbesiktas första gången?",
    "options": [
      "Senast 36 månader efter att den togs i trafik",
      "Senast 12 månader efter att den togs i trafik",
      "Senast 60 månader efter att den togs i trafik"
    ],
    "answer": 0,
    "explanation": "Därefter senast 24 månader senare och sedan senast var 14:e månad.",
    "licenses": [
      "B"
    ],
    "why": [
      null,
      "12 månader är för tidigt.",
      "60 månader är för sent."
    ]
  },
  {
    "id": 524,
    "category": "Fordonskännedom",
    "question": "Vad händer om bilen inte besiktas i tid?",
    "options": [
      "Inget, det är bara en rekommendation",
      "Körförbud inträder",
      "Du får vänta till nästa år"
    ],
    "answer": 1,
    "explanation": "Missar du besiktningen får fordonet körförbud.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Det är ett krav, inte en rekommendation.",
      null,
      "Fordonet får körförbud."
    ]
  },
  {
    "id": 525,
    "category": "Fordonskännedom",
    "question": "Vad gäller för trafikförsäkring?",
    "options": [
      "Den är frivillig men rekommenderas starkt",
      "Den behövs bara för bilar som är yngre än 3 år",
      "Den är obligatorisk för fordon som används i trafik"
    ],
    "answer": 2,
    "explanation": "Trafikförsäkringen är obligatorisk och ersätter bland annat personskador.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Trafikförsäkring är obligatorisk.",
      "Försäkringen krävs oavsett ålder.",
      null
    ]
  },
  {
    "id": 526,
    "category": "Fordonskännedom",
    "question": "Under vilken period får du normalt använda dubbdäck?",
    "options": [
      "1 oktober–15 april",
      "1 november–31 mars",
      "Hela året"
    ],
    "answer": 0,
    "explanation": "Dubbdäck får användas 1 oktober–15 april, och även annars om det är eller kan bli vinterväglag.",
    "licenses": [
      "B"
    ],
    "why": [
      null,
      "1 november–31 mars är för snävt.",
      "Dubbdäck får inte användas hela året."
    ]
  },
  {
    "id": 527,
    "category": "Fordonskännedom",
    "question": "Varför behöver bromsvätskan bytas regelbundet?",
    "options": [
      "Den blir för tjock och trög i kyla",
      "Den tar upp vatten och kokpunkten sjunker",
      "Den färgas mörk och luktar illa efter ett tag"
    ],
    "answer": 1,
    "explanation": "Vatten i bromsvätskan kan ge ångblåsor och sämre bromsverkan vid hård bromsning.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Problemet är vatten i vätskan.",
      null,
      "Färgen avgör inte."
    ]
  },
  {
    "id": 528,
    "category": "Fordonskännedom",
    "question": "Varför ska kylarvätskan innehålla glykol?",
    "options": [
      "För att höja motoreffekten",
      "För att rengöra motorn",
      "För att den inte ska frysa"
    ],
    "answer": 2,
    "explanation": "Glykol skyddar mot frysning och korrosion.",
    "licenses": [
      "B"
    ],
    "why": [
      "Glykol påverkar inte effekten.",
      "Glykol är inte ett rengöringsmedel.",
      null
    ]
  },
  {
    "id": 529,
    "category": "Fordonskännedom",
    "question": "Den gula ABS-lampan lyser under körning. Vad innebär det?",
    "options": [
      "Bromsarna fungerar men ABS kan vara ur funktion",
      "Bromsarna har slutat fungera helt och hållet",
      "Bilen behöver tankas inom några mil"
    ],
    "answer": 0,
    "explanation": "Du kan bromsa, men hjulen kan låsa sig. Låt verkstad kontrollera.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      null,
      "Bromsarna fungerar fortfarande.",
      "ABS-lampan har inget med bränslet att göra."
    ]
  },
  {
    "id": 530,
    "category": "Fordonskännedom",
    "question": "Batterisymbolen lyser under körning. Vad tyder det på?",
    "options": [
      "Att batteriet är fulladdat och laddningen stängs av",
      "Fel i laddningen – batteriet laddas inte",
      "Att det är dags för service inom en månad"
    ],
    "answer": 1,
    "explanation": "Bilen går på batteriet tills det tar slut. Uppsök verkstad.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Lampan betyder att laddningen inte fungerar.",
      null,
      "Lampan är en felvarning, inte en servicepåminnelse."
    ]
  },
  {
    "id": 531,
    "category": "Fordonskännedom",
    "question": "Hur kan du själv kontrollera bromsljusen?",
    "options": [
      "Det går bara att kontrollera på en verkstad",
      "Genom att titta efter en lampa på instrumentpanelen",
      "Genom att backa mot en vägg eller ett fönster och bromsa"
    ],
    "answer": 2,
    "explanation": "Reflexen i en vägg eller ett skyltfönster visar om ljusen tänds. Du kan också be någon titta.",
    "licenses": [
      "B"
    ],
    "why": [
      "Du kan kontrollera själv.",
      "Instrumentpanelen visar inte säkert om bromsljusen lyser.",
      null
    ]
  },
  {
    "id": 532,
    "category": "Fordonskännedom",
    "question": "Hur långt barn får inte sitta framför en aktiv krockkudde?",
    "options": [
      "Kortare än 140 cm",
      "Kortare än 120 cm",
      "Kortare än 160 cm"
    ],
    "answer": 0,
    "explanation": "Barn som är kortare än 140 cm får inte sitta framför en aktiverad krockkudde.",
    "licenses": [
      "B"
    ],
    "why": [
      null,
      "Gränsen är 140 cm.",
      "Gränsen är 140 cm."
    ]
  },
  {
    "id": 533,
    "category": "Fordonskännedom",
    "question": "Hur ska nackskyddet vara inställt?",
    "options": [
      "Så lågt som möjligt för bästa sikt bakåt",
      "Överkanten i höjd med huvudets topp och nära huvudet",
      "Ungefär i höjd med axlarna och långt bak"
    ],
    "answer": 1,
    "explanation": "Rätt höjd och litet avstånd minskar risken för whiplash.",
    "licenses": [
      "B"
    ],
    "why": [
      "För lågt nackskydd skyddar inte nacken.",
      null,
      "Nackskyddet ska sitta nära huvudet."
    ]
  },
  {
    "id": 534,
    "category": "Fordonskännedom",
    "question": "Var ska höftbältet ligga?",
    "options": [
      "Över magen",
      "Löst över låren",
      "Lågt över bäckenet"
    ],
    "answer": 2,
    "explanation": "Höftbältet ska ligga lågt över höftbenen så att kraften tas upp av bäckenet.",
    "licenses": [
      "B"
    ],
    "why": [
      "Bältet över magen kan skada inre organ.",
      "Ett löst bälte skyddar inte.",
      null
    ]
  },
  {
    "id": 535,
    "category": "Fordonskännedom",
    "question": "Lasten skjuter ut mer än en meter bakom bilen. Vad krävs?",
    "options": [
      "Att den märks ut tydligt",
      "Inget särskilt",
      "Att du kör med varningsblinkers"
    ],
    "answer": 0,
    "explanation": "Utskjutande last ska märkas så att andra ser den, t.ex. med flagga eller skylt.",
    "licenses": [
      "B"
    ],
    "why": [
      null,
      "Utskjutande last måste märkas ut.",
      "Varningsblinkers är inte rätt sätt att märka last."
    ]
  },
  {
    "id": 536,
    "category": "Fordonskännedom",
    "question": "Var hittar du hur mycket du får lasta på taket?",
    "options": [
      "På däcksidan",
      "I bilens instruktionsbok",
      "I registreringsbeviset"
    ],
    "answer": 1,
    "explanation": "Instruktionsboken anger tillåten taklast. Takboxens vikt räknas in.",
    "licenses": [
      "B"
    ],
    "why": [
      "Däcksidan visar däckets data.",
      null,
      "Registreringsbeviset visar inte taklast."
    ]
  },
  {
    "id": 537,
    "category": "Fordonskännedom",
    "question": "Vad händer med styrning och bromsar om motorn stannar under körning?",
    "options": [
      "Inget förändras så länge bilen rullar",
      "De blir lättare eftersom motorn inte bromsar",
      "De blir tyngre eftersom servon slutar hjälpa"
    ],
    "answer": 2,
    "explanation": "Utan servo krävs mycket mer kraft på ratt och bromspedal.",
    "licenses": [
      "B"
    ],
    "why": [
      "Utan motor slutar servon att hjälpa.",
      "Det blir tyngre, inte lättare.",
      null
    ]
  },
  {
    "id": 538,
    "category": "Fordonskännedom",
    "question": "Vad visar slitagevarnarna i däckens mönster?",
    "options": [
      "När mönsterdjupet är nere i 1,6 mm",
      "Däckens tillverkningsvecka och år",
      "Rekommenderat lufttryck för fullastad bil"
    ],
    "answer": 0,
    "explanation": "Klackar i mönsterbotten visar när däcket når lagkravet 1,6 mm.",
    "licenses": [
      "B"
    ],
    "why": [
      null,
      "Tillverkningsdatum står i en annan kod på däcksidan.",
      "Lufttrycket står i instruktionsboken eller på en dekal."
    ]
  },
  {
    "id": 539,
    "category": "Fordonskännedom",
    "question": "Däcken slits ojämnt. Vad kan det bero på?",
    "options": [
      "För mycket spolarvätska och smuts i hjulhusen",
      "Fel lufttryck eller felaktig hjulinställning",
      "För många korta resor med kall motor"
    ],
    "answer": 1,
    "explanation": "Kontrollera lufttrycket och låt verkstad kontrollera hjulinställningen.",
    "licenses": [
      "B"
    ],
    "why": [
      "Spolarvätska påverkar inte slitaget.",
      null,
      "Korta resor påverkar inte däckslitaget."
    ]
  },
  {
    "id": 600,
    "category": "Trafiksituationer",
    "question": "Du kör motorcykel (A) rakt fram. Mötande bil B blinkar för att svänga vänster. Vad är klokast?",
    "options": [
      "Håller farten – du har ju företräde enligt reglerna",
      "Sänker farten och är beredd på att B svänger framför dig",
      "Blinkar med helljuset och accelererar förbi bilen"
    ],
    "answer": 1,
    "explanation": "En av de vanligaste MC-olyckorna: mötande bil svänger vänster framför motorcykeln. B ska väja, men räkna med att du inte har blivit sedd.",
    "licenses": [
      "A"
    ],
    "image": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-8 -8 256 216\" role=\"img\" aria-label=\"Du kör motorcykel A rakt fram. Mötande bil B blinkar och kan svänga vänster framför dig\" font-family=\"Arial, sans-serif\"><rect width=\"256\" height=\"216\" fill=\"#dce9dc\" x=\"-8\" y=\"-8\" /><path d=\"M0 65H240V135H0Z M85 0H155V200H85Z\" fill=\"#53616c\" stroke=\"#c2ccc7\" stroke-width=\"4\" stroke-linejoin=\"round\" /><path d=\"M0 65H240V135H0Z M85 0H155V200H85Z\" fill=\"#53616c\" /><path d=\"M120 0V60 M120 140V200 M0 100H80 M160 100H240\" stroke=\"white\" stroke-dasharray=\"8 7\" stroke-width=\"2\" /><g transform=\"translate(137 172) rotate(0)\"><rect x=\"-3\" y=\"-19\" width=\"6\" height=\"38\" rx=\"3\" fill=\"#172b35\" stroke=\"white\" /><rect x=\"-5\" y=\"-13\" width=\"10\" height=\"27\" rx=\"4\" fill=\"#155ab0\" stroke=\"white\" /><path d=\"M-10 -8H10\" stroke=\"#172b35\" stroke-width=\"3\" stroke-linecap=\"round\" /><ellipse cx=\"0\" cy=\"3\" rx=\"6\" ry=\"8\" fill=\"#263c48\" /><circle cx=\"0\" cy=\"-4\" r=\"5\" fill=\"#fff\" stroke=\"#263c48\" /><path d=\"M-3 -5H3\" stroke=\"#79afbe\" stroke-width=\"2\" /></g><text x=\"151\" y=\"177\" font-size=\"13\" font-weight=\"700\" font-family=\"Arial, sans-serif\" fill=\"white\" paint-order=\"stroke\" stroke=\"#263c48\" stroke-width=\"1.2\" stroke-linejoin=\"round\">A</text><g transform=\"translate(103 28) rotate(180)\"><rect x=\"-14\" y=\"-12\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-14\" y=\"10\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-11\" y=\"-21\" width=\"22\" height=\"42\" rx=\"6\" fill=\"#c62828\" stroke=\"#fff\" stroke-width=\"1.2\" /><path d=\"M-8 -9 L-6 -15 H6 L8 -9Z\" fill=\"#c4e7ef\" /><path d=\"M-8 12H8L6 17H-6Z\" fill=\"#102f43\" /><path d=\"M-7 -19H-4 M4 -19H7\" stroke=\"#fff7c0\" stroke-width=\"2\" /><path d=\"M-7 19H-4 M4 19H7\" stroke=\"#ffb5a7\" stroke-width=\"2\" /><path d=\"M0 -19L-3 -16H3Z\" fill=\"#fff\" /></g><text x=\"103\" y=\"33\" font-size=\"13\" font-weight=\"700\" font-family=\"Arial, sans-serif\" fill=\"white\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"#263c48\" stroke-width=\"1.2\" stroke-linejoin=\"round\">B</text><circle cx=\"111\" cy=\"12\" r=\"3\" fill=\"#ff9800\" /><path d=\"M103 52 V90 Q103 117 130 117 H200\" stroke=\"#7fd0ff\" stroke-width=\"4\" fill=\"none\" stroke-linecap=\"round\" /><polygon points=\"214.0,117.0 202.0,125.4 202.0,108.6\" fill=\"#7fd0ff\" /></svg>",
    "why": [
      "Att ha företräde hjälper inte om föraren inte har sett dig.",
      null,
      "Att accelerera ökar risken och gör det svårare för B att bedöma dig."
    ]
  },
  {
    "id": 601,
    "category": "Trafiksituationer",
    "question": "Du kör på huvudled. Bilen B har väjningsplikt men har rullat fram ända till korsningen. Vad gör du?",
    "options": [
      "Kör på som vanligt – B måste vänta enligt märket",
      "Tutar länge och kör förbi i oförändrad fart",
      "Sänker farten, söker ögonkontakt och är beredd att stanna"
    ],
    "answer": 2,
    "explanation": "Motorcyklar är smala och svåra att bedöma. Räkna med att föraren kan ha missat dig.",
    "licenses": [
      "A"
    ],
    "image": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-8 -8 256 216\" role=\"img\" aria-label=\"Du kör motorcykel A på huvudled. Bil B från höger har väjningsplikt och har rullat fram till korsningen\" font-family=\"Arial, sans-serif\"><rect width=\"256\" height=\"216\" fill=\"#dce9dc\" x=\"-8\" y=\"-8\" /><path d=\"M0 65H240V135H0Z M85 0H155V200H85Z\" fill=\"#53616c\" stroke=\"#c2ccc7\" stroke-width=\"4\" stroke-linejoin=\"round\" /><path d=\"M0 65H240V135H0Z M85 0H155V200H85Z\" fill=\"#53616c\" /><path d=\"M120 0V60 M120 140V200 M0 100H80 M160 100H240\" stroke=\"white\" stroke-dasharray=\"8 7\" stroke-width=\"2\" /><image href=\"assets/road-signs/b4-1.png\" x=\"157\" y=\"145\" width=\"30\" height=\"30\" /><image href=\"assets/road-signs/b1-1.png\" x=\"190.0\" y=\"38.0\" width=\"30.0\" height=\"27.0\" /><g transform=\"translate(137 172) rotate(0)\"><rect x=\"-3\" y=\"-19\" width=\"6\" height=\"38\" rx=\"3\" fill=\"#172b35\" stroke=\"white\" /><rect x=\"-5\" y=\"-13\" width=\"10\" height=\"27\" rx=\"4\" fill=\"#155ab0\" stroke=\"white\" /><path d=\"M-10 -8H10\" stroke=\"#172b35\" stroke-width=\"3\" stroke-linecap=\"round\" /><ellipse cx=\"0\" cy=\"3\" rx=\"6\" ry=\"8\" fill=\"#263c48\" /><circle cx=\"0\" cy=\"-4\" r=\"5\" fill=\"#fff\" stroke=\"#263c48\" /><path d=\"M-3 -5H3\" stroke=\"#79afbe\" stroke-width=\"2\" /></g><text x=\"151\" y=\"177\" font-size=\"13\" font-weight=\"700\" font-family=\"Arial, sans-serif\" fill=\"white\" paint-order=\"stroke\" stroke=\"#263c48\" stroke-width=\"1.2\" stroke-linejoin=\"round\">A</text><g transform=\"translate(198 83) rotate(-90)\"><rect x=\"-14\" y=\"-12\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-14\" y=\"10\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-11\" y=\"-21\" width=\"22\" height=\"42\" rx=\"6\" fill=\"#c62828\" stroke=\"#fff\" stroke-width=\"1.2\" /><path d=\"M-8 -9 L-6 -15 H6 L8 -9Z\" fill=\"#c4e7ef\" /><path d=\"M-8 12H8L6 17H-6Z\" fill=\"#102f43\" /><path d=\"M-7 -19H-4 M4 -19H7\" stroke=\"#fff7c0\" stroke-width=\"2\" /><path d=\"M-7 19H-4 M4 19H7\" stroke=\"#ffb5a7\" stroke-width=\"2\" /><path d=\"M0 -19L-3 -16H3Z\" fill=\"#fff\" /></g><text x=\"198\" y=\"88\" font-size=\"13\" font-weight=\"700\" font-family=\"Arial, sans-serif\" fill=\"white\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"#263c48\" stroke-width=\"1.2\" stroke-linejoin=\"round\">B</text></svg>",
    "why": [
      "Räkna inte med att B har sett dig.",
      "Att tuta och hålla farten löser inte faran.",
      null
    ]
  },
  {
    "id": 602,
    "category": "Trafiksituationer",
    "question": "Lastbilen blinkar höger. Du ligger bredvid den på motorcykel. Vad gör du?",
    "options": [
      "Kör förbi på höger sida innan den svänger",
      "Stannar kvar bredvid hytten så att föraren ser dig",
      "Stannar bakom lastbilen, utanför döda vinkeln"
    ],
    "answer": 2,
    "explanation": "Lastbilens döda vinkel är stor på höger sida. Ligg aldrig bredvid ett tungt fordon som ska svänga.",
    "licenses": [
      "A"
    ],
    "image": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-8 -8 256 216\" role=\"img\" aria-label=\"Du kör motorcykel A bredvid en lastbil som blinkar höger\" font-family=\"Arial, sans-serif\"><rect width=\"256\" height=\"216\" fill=\"#dce9dc\" x=\"-8\" y=\"-8\" /><path d=\"M0 65H240V135H0Z M85 0H155V200H85Z\" fill=\"#53616c\" stroke=\"#c2ccc7\" stroke-width=\"4\" stroke-linejoin=\"round\" /><path d=\"M0 65H240V135H0Z M85 0H155V200H85Z\" fill=\"#53616c\" /><path d=\"M120 0V60 M120 140V200 M0 100H80 M160 100H240\" stroke=\"white\" stroke-dasharray=\"8 7\" stroke-width=\"2\" /><g transform=\"translate(127 160) rotate(0)\"><rect x=\"-14\" y=\"-40\" width=\"28\" height=\"80\" rx=\"3\" fill=\"#6d4c41\" stroke=\"white\" /><rect x=\"-14\" y=\"-40\" width=\"28\" height=\"18\" rx=\"3\" fill=\"#8d6e63\" /><path d=\"M-10 -35H10V-28H-10Z\" fill=\"#c4e7ef\" /><path d=\"M-11 -16H11 M-11 0H11 M-11 16H11 M-11 32H11\" stroke=\"#9b8173\" stroke-width=\"1.5\" /><path d=\"M-16 -32V-24 M16 -32V-24 M-16 24V34 M16 24V34\" stroke=\"#172b35\" stroke-width=\"3\" /><path d=\"M-10 -39H-6 M6 -39H10\" stroke=\"#fff7c0\" stroke-width=\"2\" /></g><g transform=\"translate(148 172) rotate(0)\"><rect x=\"-3\" y=\"-19\" width=\"6\" height=\"38\" rx=\"3\" fill=\"#172b35\" stroke=\"white\" /><rect x=\"-5\" y=\"-13\" width=\"10\" height=\"27\" rx=\"4\" fill=\"#155ab0\" stroke=\"white\" /><path d=\"M-10 -8H10\" stroke=\"#172b35\" stroke-width=\"3\" stroke-linecap=\"round\" /><ellipse cx=\"0\" cy=\"3\" rx=\"6\" ry=\"8\" fill=\"#263c48\" /><circle cx=\"0\" cy=\"-4\" r=\"5\" fill=\"#fff\" stroke=\"#263c48\" /><path d=\"M-3 -5H3\" stroke=\"#79afbe\" stroke-width=\"2\" /></g><text x=\"162\" y=\"177\" font-size=\"13\" font-weight=\"700\" font-family=\"Arial, sans-serif\" fill=\"white\" paint-order=\"stroke\" stroke=\"#263c48\" stroke-width=\"1.2\" stroke-linejoin=\"round\">A</text><circle cx=\"139\" cy=\"122\" r=\"3.5\" fill=\"#ff9800\" /><path d=\"M127 118 Q127 112 140 110 H205\" stroke=\"#7fd0ff\" stroke-width=\"4\" fill=\"none\" stroke-linecap=\"round\" /><polygon points=\"218.0,110.0 206.0,118.4 206.0,101.6\" fill=\"#7fd0ff\" /></svg>",
    "why": [
      "Att köra om till höger om en lastbil som svänger höger är mycket farligt.",
      "Bredvid hytten är du ofta i den döda vinkeln.",
      null
    ]
  },
  {
    "id": 603,
    "category": "Trafiksituationer",
    "question": "Korsning utan skyltar. En motorcykel (B) kommer från höger. Vem ska lämna företräde?",
    "options": [
      "A",
      "B, eftersom motorcykeln är mindre",
      "Den som har störst fart"
    ],
    "answer": 0,
    "explanation": "Högerregeln gäller alla fordon, även motorcyklar. A ska väja.",
    "licenses": [
      "A",
      "B"
    ],
    "image": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-8 -8 256 216\" role=\"img\" aria-label=\"Korsning utan skyltar där bil A kör rakt fram och motorcykel B kommer från höger\" font-family=\"Arial, sans-serif\"><rect width=\"256\" height=\"216\" fill=\"#dce9dc\" x=\"-8\" y=\"-8\" /><path d=\"M0 65H240V135H0Z M85 0H155V200H85Z\" fill=\"#53616c\" stroke=\"#c2ccc7\" stroke-width=\"4\" stroke-linejoin=\"round\" /><path d=\"M0 65H240V135H0Z M85 0H155V200H85Z\" fill=\"#53616c\" /><path d=\"M120 0V60 M120 140V200 M0 100H80 M160 100H240\" stroke=\"white\" stroke-dasharray=\"8 7\" stroke-width=\"2\" /><g transform=\"translate(137 172) rotate(0)\"><rect x=\"-14\" y=\"-12\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-14\" y=\"10\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-11\" y=\"-21\" width=\"22\" height=\"42\" rx=\"6\" fill=\"#155ab0\" stroke=\"#fff\" stroke-width=\"1.2\" /><path d=\"M-8 -9 L-6 -15 H6 L8 -9Z\" fill=\"#c4e7ef\" /><path d=\"M-8 12H8L6 17H-6Z\" fill=\"#102f43\" /><path d=\"M-7 -19H-4 M4 -19H7\" stroke=\"#fff7c0\" stroke-width=\"2\" /><path d=\"M-7 19H-4 M4 19H7\" stroke=\"#ffb5a7\" stroke-width=\"2\" /><path d=\"M0 -19L-3 -16H3Z\" fill=\"#fff\" /></g><text x=\"137\" y=\"177\" font-size=\"13\" font-weight=\"700\" font-family=\"Arial, sans-serif\" fill=\"white\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"#263c48\" stroke-width=\"1.2\" stroke-linejoin=\"round\">A</text><g transform=\"translate(205 83) rotate(-90)\"><rect x=\"-3\" y=\"-19\" width=\"6\" height=\"38\" rx=\"3\" fill=\"#172b35\" stroke=\"white\" /><rect x=\"-5\" y=\"-13\" width=\"10\" height=\"27\" rx=\"4\" fill=\"#c62828\" stroke=\"white\" /><path d=\"M-10 -8H10\" stroke=\"#172b35\" stroke-width=\"3\" stroke-linecap=\"round\" /><ellipse cx=\"0\" cy=\"3\" rx=\"6\" ry=\"8\" fill=\"#263c48\" /><circle cx=\"0\" cy=\"-4\" r=\"5\" fill=\"#fff\" stroke=\"#263c48\" /><path d=\"M-3 -5H3\" stroke=\"#79afbe\" stroke-width=\"2\" /></g><text x=\"219\" y=\"88\" font-size=\"13\" font-weight=\"700\" font-family=\"Arial, sans-serif\" fill=\"white\" paint-order=\"stroke\" stroke=\"#263c48\" stroke-width=\"1.2\" stroke-linejoin=\"round\">B</text></svg>",
    "why": [
      null,
      "Fordonets storlek påverkar inte högerregeln.",
      "Farten avgör inte företrädet."
    ]
  },
  {
    "id": 604,
    "category": "Trafikregler",
    "question": "Vem på en motorcykel måste använda hjälm?",
    "options": [
      "Bara föraren",
      "Både föraren och passageraren",
      "Bara den som kör fortare än 50 km/h"
    ],
    "answer": 1,
    "explanation": "Hjälm är obligatoriskt för både förare och passagerare på motorcykel.",
    "licenses": [
      "A"
    ],
    "why": [
      "Även passageraren måste ha hjälm.",
      null,
      "Hjälmkravet gäller oavsett hastighet."
    ]
  },
  {
    "id": 605,
    "category": "Trafikregler",
    "question": "Vad krävs för att du ska få ta med en passagerare på motorcykeln?",
    "options": [
      "Att passageraren har körkort för motorcykel",
      "Att passageraren är minst 18 år och har skyddskläder",
      "Att motorcykeln har plats och fotstöd för passagerare"
    ],
    "answer": 2,
    "explanation": "Motorcykeln ska vara byggd och utrustad för passagerare, med sadelplats och fotstöd.",
    "licenses": [
      "A"
    ],
    "why": [
      "Passageraren behöver inget körkort.",
      "Det är föraren som måste vara minst 18 år. Skyddskläder är inget lagkrav.",
      null
    ]
  },
  {
    "id": 606,
    "category": "Trafikregler",
    "question": "Vilken belysning ska motorcykeln ha tänd i dagsljus?",
    "options": [
      "Halvljus eller varselljus",
      "Ingen belysning när det är ljust",
      "Bara positionsljus och bakljus"
    ],
    "answer": 0,
    "explanation": "Motorcyklar ska, liksom bilar, ha halvljus eller varselljus tänt dygnet runt.",
    "licenses": [
      "A"
    ],
    "why": [
      null,
      "Belysning krävs även när det är ljust.",
      "Positionsljus räcker inte."
    ]
  },
  {
    "id": 607,
    "category": "Trafikregler",
    "question": "Vilka motorcyklar får du köra med behörighet A1?",
    "options": [
      "Högst 35 kW och 0,2 kW/kg",
      "Högst 125 cm³, 11 kW och 0,1 kW/kg",
      "Alla tvåhjuliga motorcyklar under 500 cm³"
    ],
    "answer": 1,
    "explanation": "A1 gäller lätt motorcykel: högst 125 cm³, högst 11 kW och högst 0,1 kW/kg.",
    "licenses": [
      "A"
    ],
    "why": [
      "Högst 35 kW och 0,2 kW/kg gäller A2.",
      null,
      "A1 begränsas av 125 cm³, inte av 500 cm³."
    ]
  },
  {
    "id": 608,
    "category": "Trafikregler",
    "question": "Vilka motorcyklar får du köra med behörighet A2?",
    "options": [
      "Högst 125 cm³",
      "Alla motorcyklar oavsett effekt",
      "Högst 35 kW och högst 0,2 kW/kg"
    ],
    "answer": 2,
    "explanation": "A2 gäller mellanstor motorcykel med högst 35 kW och 0,2 kW/kg. Den får inte vara nedtrimmad från över 70 kW.",
    "licenses": [
      "A"
    ],
    "why": [
      "Högst 125 cm³ gäller A1.",
      "Alla motorcyklar oavsett effekt gäller A.",
      null
    ]
  },
  {
    "id": 609,
    "category": "Trafikregler",
    "question": "Vad får du köra med behörighet A?",
    "options": [
      "Tvåhjulig motorcykel oavsett effekt",
      "Bara motorcyklar under 35 kW",
      "Motorcykel och lätt lastbil"
    ],
    "answer": 0,
    "explanation": "A ger rätt att köra tvåhjulig motorcykel oavsett slagvolym och effekt.",
    "licenses": [
      "A"
    ],
    "why": [
      null,
      "Begränsningen till 35 kW gäller A2.",
      "Lätt lastbil kräver B."
    ]
  },
  {
    "id": 610,
    "category": "Trafikregler",
    "question": "Hur gammal måste du vara för A1-körkort?",
    "options": [
      "15 år",
      "16 år",
      "18 år"
    ],
    "answer": 1,
    "explanation": "Åldersgränsen för A1 är 16 år. Övningskörning får börja vid 15 år och 9 månader.",
    "licenses": [
      "A"
    ],
    "sources": [
      {
        "title": "Transportstyrelsen: Övningsköra",
        "url": "https://www.transportstyrelsen.se/sv/vagtrafik/korkort/ta-korkort/handledarskap-och-ovningskorning/ovningskora/"
      }
    ],
    "checkedAt": "2026-12-11",
    "why": [
      "15 år är för ungt för A1.",
      null,
      "18 år gäller A2."
    ]
  },
  {
    "id": 611,
    "category": "Trafikregler",
    "question": "Hur gammal måste du vara för A2-körkort?",
    "options": [
      "16 år",
      "20 år",
      "18 år"
    ],
    "answer": 2,
    "explanation": "Åldersgränsen för A2 är 18 år. Övningskörning får börja vid 17 år och 6 månader.",
    "licenses": [
      "A"
    ],
    "sources": [
      {
        "title": "Transportstyrelsen: Övningsköra",
        "url": "https://www.transportstyrelsen.se/sv/vagtrafik/korkort/ta-korkort/handledarskap-och-ovningskorning/ovningskora/"
      }
    ],
    "checkedAt": "2026-12-11",
    "why": [
      "16 år gäller A1.",
      "20 år gäller A efter två år med A2.",
      null
    ]
  },
  {
    "id": 612,
    "category": "Trafikregler",
    "question": "Hur gammal måste du vara för A-körkort om du inte har haft A2?",
    "options": [
      "24 år",
      "20 år",
      "21 år"
    ],
    "answer": 0,
    "explanation": "Utan A2 är åldersgränsen 24 år. Har du haft A2 i minst två år räcker 20 år.",
    "licenses": [
      "A"
    ],
    "why": [
      null,
      "20 år gäller bara om du har haft A2 i minst två år.",
      "21 år är inte åldersgränsen för A."
    ]
  },
  {
    "id": 613,
    "category": "Trafikregler",
    "question": "Du har haft A2 i minst två år. Från vilken ålder kan du då ta A-körkort?",
    "options": [
      "18 år",
      "20 år",
      "24 år"
    ],
    "answer": 1,
    "explanation": "Med minst två års A2-innehav är åldersgränsen för A 20 år, och du behöver bara göra körprov.",
    "licenses": [
      "A"
    ],
    "why": [
      "18 år gäller A2.",
      null,
      "24 år gäller utan A2."
    ]
  },
  {
    "id": 614,
    "category": "Trafikregler",
    "question": "Från vilken ålder får du övningsköra för A1?",
    "options": [
      "16 år och 6 månader",
      "15 år och 6 månader",
      "15 år och 9 månader"
    ],
    "answer": 2,
    "explanation": "Övningskörning för A1 får ske från 15 år och 9 månader.",
    "licenses": [
      "A"
    ],
    "sources": [
      {
        "title": "Transportstyrelsen: Övningsköra",
        "url": "https://www.transportstyrelsen.se/sv/vagtrafik/korkort/ta-korkort/handledarskap-och-ovningskorning/ovningskora/"
      }
    ],
    "checkedAt": "2026-12-11",
    "why": [
      "16 år och 6 månader är för sent.",
      "15 år och 6 månader är för tidigt.",
      null
    ]
  },
  {
    "id": 615,
    "category": "Trafikregler",
    "question": "Hur övervakar handledaren vid privat övningskörning med motorcykel?",
    "options": [
      "Som passagerare eller på en egen motorcykel",
      "Från en bil som kör bakom eleven",
      "Det behövs ingen handledare för motorcykel"
    ],
    "answer": 0,
    "explanation": "Handledaren följer med som passagerare eller kör en egen motorcykel.",
    "licenses": [
      "A"
    ],
    "why": [
      null,
      "Handledaren kan inte övervaka från en bil.",
      "Handledare krävs vid privat övningskörning."
    ]
  },
  {
    "id": 616,
    "category": "Trafikregler",
    "question": "Du har A1 och vill ta A2. Vilket prov behöver du göra?",
    "options": [
      "Både kunskapsprov och körprov",
      "Bara körprov",
      "Bara kunskapsprov"
    ],
    "answer": 1,
    "explanation": "Har du redan A1 eller A2 behöver du bara göra körprov för en högre MC-behörighet.",
    "licenses": [
      "A"
    ],
    "why": [
      "Du behöver inte göra kunskapsprovet igen.",
      null,
      "Du behöver göra körprov."
    ]
  },
  {
    "id": 617,
    "category": "Trafikregler",
    "question": "Vad gäller för trehjulig motorcykel över 15 kW med B-körkort?",
    "options": [
      "Det är aldrig tillåtet med B-körkort",
      "Det är tillåtet från 18 år i hela EU",
      "Det är tillåtet i Sverige om du har fyllt 21 år"
    ],
    "answer": 2,
    "explanation": "B ger rätt att köra trehjulig MC över 15 kW från 21 år, men bara i Sverige.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "Det är tillåtet i Sverige med B från 21 år.",
      "Det gäller bara i Sverige, inte i hela EU.",
      null
    ]
  },
  {
    "id": 618,
    "category": "Trafikregler",
    "question": "Hur länge gäller ett godkänt kunskapsprov för behörighet A?",
    "options": [
      "Ett år",
      "Två år",
      "Fem år"
    ],
    "answer": 0,
    "explanation": "Ett godkänt kunskapsprov gäller i ett år. Inom den tiden behöver du klara körprovet.",
    "licenses": [
      "A"
    ],
    "sources": [
      {
        "title": "Transportstyrelsen: Körkortsprovet giltigt i ett år",
        "url": "https://www.transportstyrelsen.se/sv/om-oss/pressrum/nyhetsarkiv/2026/korkortsprovet-giltigt-i-ett-ar/"
      }
    ],
    "checkedAt": "2026-12-11",
    "why": [
      null,
      "Två år är för lång tid – provet gäller ett år.",
      "Fem år är för lång tid – provet gäller ett år."
    ]
  },
  {
    "id": 619,
    "category": "Trafiksäkerhet",
    "question": "Varför är motorcyklister särskilt utsatta i trafiken?",
    "options": [
      "De kör i genomsnitt fortare än bilar gör",
      "De är svåra att upptäcka och saknar skyddande kaross",
      "De har sämre bromsar och däck än bilar"
    ],
    "answer": 1,
    "explanation": "Motorcykeln är smal och syns dåligt, och vid en krock skyddas föraren bara av sin utrustning.",
    "licenses": [
      "A"
    ],
    "why": [
      "Det handlar om synlighet och skydd, inte om fart.",
      null,
      "Moderna motorcyklar har inte sämre bromsar än bilar."
    ]
  },
  {
    "id": 620,
    "category": "Trafiksäkerhet",
    "question": "Vilken olyckstyp är en av de vanligaste för motorcyklister?",
    "options": [
      "Att en bil svänger vänster eller kör ut framför motorcykeln",
      "Krock med en parkerad bil vid vägkanten",
      "Påkörning bakifrån av en cyklist i stadstrafik"
    ],
    "answer": 0,
    "explanation": "Andra förare missar eller felbedömer ofta motorcykelns avstånd och fart.",
    "licenses": [
      "A"
    ],
    "why": [
      null,
      "Krock med parkerade bilar är inte en av de vanligaste MC-olyckorna.",
      "Påkörning bakifrån av en cyklist är ovanligt."
    ]
  },
  {
    "id": 621,
    "category": "Trafiksäkerhet",
    "question": "Var ska du titta när du kör genom en kurva?",
    "options": [
      "På vägen precis framför framhjulet",
      "På hastighetsmätaren",
      "Långt fram, mot kurvans utgång"
    ],
    "answer": 2,
    "explanation": "Blicken styr. Titta dit du vill åka – långt fram genom kurvan.",
    "licenses": [
      "A"
    ],
    "why": [
      "Om du tittar precis framför hjulet ser du inte vägen framåt.",
      "Mätaren ger ingen information om kurvan.",
      null
    ]
  },
  {
    "id": 622,
    "category": "Trafiksäkerhet",
    "question": "När ska du helst bromsa inför en kurva?",
    "options": [
      "Mitt i kurvan, när du ser utgången",
      "Före kurvan, medan motorcykeln står rak",
      "Efter kurvan, när vägen blir rak igen"
    ],
    "answer": 1,
    "explanation": "Anpassa farten före kurvan. Hård inbromsning med lutad motorcykel minskar greppet.",
    "licenses": [
      "A"
    ],
    "why": [
      "Bromsning i kurvan minskar greppet.",
      null,
      "Det är för sent att bromsa efter kurvan."
    ]
  },
  {
    "id": 623,
    "category": "Trafiksäkerhet",
    "question": "Hur får du motorcykeln att luta in i en högerkurva i normal fart?",
    "options": [
      "Genom ett lätt tryck framåt på höger styrhandtag",
      "Genom att vrida styret kraftigt åt vänster",
      "Genom att flytta fötterna längre bak på fotpinnarna"
    ],
    "answer": 0,
    "explanation": "Motstyrning: ett lätt tryck på höger handtag får motorcykeln att luta åt höger.",
    "licenses": [
      "A"
    ],
    "why": [
      null,
      "Vänster styrning ger lutning åt vänster.",
      "Fötterna styr inte lutningen."
    ]
  },
  {
    "id": 624,
    "category": "Trafiksäkerhet",
    "question": "Vilken broms ger störst bromsverkan på en motorcykel?",
    "options": [
      "Bakbromsen",
      "Motorbromsen",
      "Frambromsen"
    ],
    "answer": 2,
    "explanation": "Vid inbromsning flyttas vikten framåt, så frambromsen står för den största delen. Använd båda bromsarna.",
    "licenses": [
      "A"
    ],
    "why": [
      "Bakbromsen ger mindre bromsverkan.",
      "Motorbromsen är svagare än frambromsen.",
      null
    ]
  },
  {
    "id": 625,
    "category": "Trafiksäkerhet",
    "question": "Hur bromsar du kraftigt på en motorcykel?",
    "options": [
      "Bara med bakbromsen för att inte välta",
      "Med båda bromsarna och blicken framåt",
      "Bara med motorbroms och nedväxling"
    ],
    "answer": 1,
    "explanation": "Använd både fram- och bakbroms. Håll blicken framåt och styret rakt.",
    "licenses": [
      "A"
    ],
    "why": [
      "Bakbromsen ensam ger för lite bromsverkan.",
      null,
      "Motorbroms räcker inte vid hård bromsning."
    ]
  },
  {
    "id": 626,
    "category": "Trafiksäkerhet",
    "question": "Du måste bromsa hårt i en kurva. Vad är bäst om det går?",
    "options": [
      "Res upp motorcykeln och bromsa sedan",
      "Luta mer och bromsa hårt med frambromsen",
      "Släpp styret med ena handen och bromsa bak"
    ],
    "answer": 0,
    "explanation": "En upprest motorcykel har mer grepp för bromsning än en lutad.",
    "licenses": [
      "A"
    ],
    "why": [
      null,
      "Mer lutning och hård broms minskar greppet.",
      "Du behöver båda händerna på styret."
    ]
  },
  {
    "id": 627,
    "category": "Trafiksäkerhet",
    "question": "Vilka delar av vägbanan kan vara extra hala för en motorcykel?",
    "options": [
      "Ny, torr asfalt i solsken",
      "Rak och grusfri vägbana på landsväg",
      "Vägmarkeringar, brunnslock och grus"
    ],
    "answer": 2,
    "explanation": "Målade linjer, metall och löst grus ger dåligt grepp, särskilt när det är vått.",
    "licenses": [
      "A"
    ],
    "why": [
      "Ny torr asfalt ger bra grepp.",
      "En grusfri vägbana ger bra grepp.",
      null
    ]
  },
  {
    "id": 628,
    "category": "Trafiksäkerhet",
    "question": "Hur bör du korsa längsgående spår, t.ex. spårvagnsräls?",
    "options": [
      "Parallellt med spåret så nära som möjligt",
      "Med så stor vinkel som möjligt",
      "Med kraftig inbromsning precis före spåret"
    ],
    "answer": 1,
    "explanation": "Korsa i så rak vinkel som möjligt så att hjulet inte fastnar i spåret.",
    "licenses": [
      "A"
    ],
    "why": [
      "Hjulet kan fastna i spåret om du kör parallellt med det.",
      null,
      "Bromsning precis före spåret kan ge sladd."
    ]
  },
  {
    "id": 629,
    "category": "Trafiksäkerhet",
    "question": "Varför ska du vara försiktig de första kilometrarna en kall dag?",
    "options": [
      "Däcken har sämre grepp innan de blivit varma",
      "Motorn kan vägra starta om den är kall",
      "Bromsarna blir för starka i kyla"
    ],
    "answer": 0,
    "explanation": "Kalla däck och kall vägbana ger mindre grepp.",
    "licenses": [
      "A"
    ],
    "why": [
      null,
      "Problemet är greppet, inte starten.",
      "Kyla gör inte bromsarna starkare."
    ]
  },
  {
    "id": 630,
    "category": "Trafiksäkerhet",
    "question": "Var bör du placera motorcykeln i körfältet?",
    "options": [
      "Alltid längst till höger i körfältet",
      "Mitt på mittlinjen så att mötande ser dig",
      "Där du syns bra och har säkerhetsmarginal"
    ],
    "answer": 2,
    "explanation": "Placeringen anpassas efter sikt, väglag och andra trafikanter – synas och ha utrymme att väja.",
    "licenses": [
      "A"
    ],
    "why": [
      "Placeringen ska anpassas efter situationen.",
      "Mittlinjen ger för liten marginal mot mötande.",
      null
    ]
  },
  {
    "id": 631,
    "category": "Trafiksäkerhet",
    "question": "Var bör du inte ligga i förhållande till en bil framför?",
    "options": [
      "Långt bakom",
      "I bilens döda vinkel",
      "Där du syns i dess backspegel"
    ],
    "answer": 1,
    "explanation": "Ligg så att föraren kan se dig i sina speglar.",
    "licenses": [
      "A"
    ],
    "why": [
      "Långt bakom är en säker placering.",
      null,
      "Det är bra om föraren ser dig i backspegeln."
    ]
  },
  {
    "id": 632,
    "category": "Trafiksäkerhet",
    "question": "Hur kör ni lämpligen när flera motorcyklar kör tillsammans?",
    "options": [
      "Förskjutet i körfältet med säkert avstånd",
      "Bredvid varandra tätt ihop i samma körfält",
      "I en tät rad med cirka en meters avstånd"
    ],
    "answer": 0,
    "explanation": "Förskjuten formation ger bättre sikt och utrymme att väja och bromsa.",
    "licenses": [
      "A"
    ],
    "why": [
      null,
      "Tätt bredvid varandra ger ingen säkerhetsmarginal.",
      "En meters avstånd är alldeles för kort."
    ]
  },
  {
    "id": 633,
    "category": "Trafiksäkerhet",
    "question": "Hur påverkas motorcykeln av en passagerare?",
    "options": [
      "Inte alls om passageraren är lätt",
      "Den blir lättare att svänga och stabilare",
      "Bromssträckan blir längre och balansen ändras"
    ],
    "answer": 2,
    "explanation": "Mer vikt ger längre bromssträcka och påverkar balansen. Justera däcktryck och fjädring enligt instruktionsboken.",
    "licenses": [
      "A"
    ],
    "why": [
      "Även en lätt passagerare påverkar.",
      "Det blir tyngre, inte lättare.",
      null
    ]
  },
  {
    "id": 634,
    "category": "Trafiksäkerhet",
    "question": "Hur bör passageraren göra i kurvor?",
    "options": [
      "Luta åt motsatt håll mot föraren",
      "Följa med i förarens lutning",
      "Sätta ner foten mot marken i kurvan"
    ],
    "answer": 1,
    "explanation": "Passageraren ska sitta still och följa motorcykelns lutning.",
    "licenses": [
      "A"
    ],
    "why": [
      "Att luta åt motsatt håll försämrar balansen.",
      null,
      "Foten får inte sättas ner i kurvan."
    ]
  },
  {
    "id": 635,
    "category": "Trafiksäkerhet",
    "question": "Styret börjar skaka kraftigt (wobbling). Vad gör du?",
    "options": [
      "Håller ett lätt grepp, släpper gasen mjukt och undviker hård bromsning",
      "Bromsar så hårt du kan med båda bromsarna",
      "Gasar på kraftigt för att komma ur skakningarna"
    ],
    "answer": 0,
    "explanation": "Ett lätt grepp och mjuk fartminskning hjälper motorcykeln att stabilisera sig.",
    "licenses": [
      "A"
    ],
    "why": [
      null,
      "Hård bromsning kan förvärra skakningarna.",
      "Kraftig gas kan förvärra skakningarna."
    ]
  },
  {
    "id": 636,
    "category": "Trafiksäkerhet",
    "question": "Hur bör last packas på en motorcykel?",
    "options": [
      "Högt upp på pakethållaren så att den syns",
      "På ena sidan så att den är lätt att nå",
      "Lågt, nära mitten och jämnt fördelat"
    ],
    "answer": 2,
    "explanation": "Tung last högt eller ojämnt fördelad försämrar balansen och köregenskaperna.",
    "licenses": [
      "A"
    ],
    "why": [
      "Högt placerad last försämrar balansen.",
      "Ojämnt fördelad last drar motorcykeln åt sidan.",
      null
    ]
  },
  {
    "id": 637,
    "category": "Trafiksäkerhet",
    "question": "Hur påverkas en motorcyklist av stark sidvind?",
    "options": [
      "Inte alls, motorcykeln är för tung",
      "Motorcykeln kan förskjutas i sidled",
      "Bromssträckan blir kortare i motvind"
    ],
    "answer": 1,
    "explanation": "Var beredd vid broar, skogsgläntor och när du passerar tunga fordon.",
    "licenses": [
      "A"
    ],
    "why": [
      "Motorcykeln påverkas av vinden.",
      null,
      "Det gäller sidvind, inte motvind."
    ]
  },
  {
    "id": 638,
    "category": "Trafiksäkerhet",
    "question": "Vad är viktigt om visiret är repigt?",
    "options": [
      "Byt eller åtgärda det – repor ger bländning i mörker",
      "Inget, repor påverkar inte sikten nämnvärt",
      "Kör med uppfällt visir på motorväg i stället"
    ],
    "answer": 0,
    "explanation": "Repor sprider ljus från mötande trafik och försämrar sikten.",
    "licenses": [
      "A"
    ],
    "why": [
      null,
      "Repor påverkar sikten.",
      "Uppfällt visir ger inget skydd i hög fart."
    ]
  },
  {
    "id": 639,
    "category": "Trafiksäkerhet",
    "question": "Hur kan du som motorcyklist öka chansen att bli sedd?",
    "options": [
      "Köra nära mittlinjen hela tiden",
      "Ha mörka kläder som inte smutsas",
      "Ha ljusa eller reflekterande kläder och tänt ljus"
    ],
    "answer": 2,
    "explanation": "Synlig klädsel och ljus gör det lättare för andra att upptäcka dig.",
    "licenses": [
      "A"
    ],
    "why": [
      "Nära mittlinjen ökar risken vid möte.",
      "Mörka kläder syns sämre.",
      null
    ]
  },
  {
    "id": 640,
    "category": "Trafiksäkerhet",
    "question": "Varför är kyla farlig för en motorcyklist?",
    "options": [
      "Den gör däcken klibbigare och greppet bättre",
      "Nedkylning försämrar koncentration och reaktionsförmåga",
      "Den påverkar bara motorn, inte föraren"
    ],
    "answer": 1,
    "explanation": "Klä dig varmt och vindtätt. Frusna händer gör det svårt att manövrera.",
    "licenses": [
      "A"
    ],
    "why": [
      "Kyla ger sämre grepp, inte bättre.",
      null,
      "Kyla påverkar föraren."
    ]
  },
  {
    "id": 641,
    "category": "Trafiksäkerhet",
    "question": "Hur kontrollerar du döda vinkeln före körfältsbyte på motorcykel?",
    "options": [
      "Med en snabb blick över axeln",
      "Det räcker med att titta i speglarna",
      "Genom att blinka länge innan du byter"
    ],
    "answer": 0,
    "explanation": "Speglarna täcker inte allt. Vrid på huvudet innan du byter körfält.",
    "licenses": [
      "A"
    ],
    "why": [
      null,
      "Speglarna täcker inte döda vinkeln.",
      "Lång blinkning ersätter inte kontrollen."
    ]
  },
  {
    "id": 642,
    "category": "Trafiksäkerhet",
    "question": "Vilken skyddsutrustning är lagkrav för föraren?",
    "options": [
      "Ryggskydd",
      "Skinnställ och stövlar",
      "Hjälm"
    ],
    "answer": 2,
    "explanation": "Bara hjälm är lagkrav, men skyddskläder, handskar, stövlar och ryggskydd rekommenderas starkt.",
    "licenses": [
      "A"
    ],
    "why": [
      "Ryggskydd rekommenderas men är inget lagkrav.",
      "Skyddskläder rekommenderas men är inget lagkrav.",
      null
    ]
  },
  {
    "id": 643,
    "category": "Trafiksäkerhet",
    "question": "När bör en hjälm bytas ut?",
    "options": [
      "Efter tio års användning oavsett skick",
      "Efter ett kraftigt slag, även utan synliga skador",
      "Aldrig, en hjälm håller livet ut om den är hel"
    ],
    "answer": 1,
    "explanation": "Stötdämpningen kan vara förstörd inuti även om skalet ser helt ut.",
    "licenses": [
      "A"
    ],
    "why": [
      "Tid ensam avgör inte – skicket gör det.",
      null,
      "Hjälmen åldras och kan skadas."
    ]
  },
  {
    "id": 644,
    "category": "Trafiksäkerhet",
    "question": "Hur ska en motorcykelhjälm sitta?",
    "options": [
      "Stadigt med spänd hakrem",
      "Löst så att den är bekväm",
      "Med öppen hakrem för ventilation"
    ],
    "answer": 0,
    "explanation": "En löst sittande hjälm kan glida av vid en olycka. Den ska vara godkänd, t.ex. ECE-märkt.",
    "licenses": [
      "A"
    ],
    "why": [
      null,
      "En lös hjälm kan glida av.",
      "Hakremmen måste vara spänd."
    ]
  },
  {
    "id": 645,
    "category": "Trafiksäkerhet",
    "question": "Vad är extra farligt vid en viltolycka på motorcykel?",
    "options": [
      "Inget särskilt jämfört med en bil",
      "Att motorcykeln kan börja brinna direkt",
      "Att föraren saknar skydd och kan kastas av"
    ],
    "answer": 2,
    "explanation": "Sänk farten i viltområden och var extra uppmärksam i gryning och skymning.",
    "licenses": [
      "A"
    ],
    "why": [
      "MC-föraren är mer utsatt än en bilförare.",
      "Brand är inte den största risken.",
      null
    ]
  },
  {
    "id": 646,
    "category": "Personliga förutsättningar",
    "question": "Vad krävs innan du får göra körprov för motorcykel?",
    "options": [
      "Ett års dokumenterad övningskörning",
      "Godkänd riskutbildning för motorcykel",
      "Att du redan har B-körkort"
    ],
    "answer": 1,
    "explanation": "Riskutbildning del 1 och 2 för motorcykel ska vara genomförd före körprovet.",
    "licenses": [
      "A"
    ],
    "why": [
      "Det finns inget krav på ett års övningskörning.",
      null,
      "B-körkort krävs inte för motorcykel."
    ]
  },
  {
    "id": 647,
    "category": "Personliga förutsättningar",
    "question": "Gäller bilens riskutbildning även för motorcykel?",
    "options": [
      "Nej, motorcykel har en egen riskutbildning",
      "Ja, den gäller för alla fordonsslag",
      "Ja, om den är genomförd det senaste året"
    ],
    "answer": 0,
    "explanation": "Riskutbildningen för personbil gäller inte för motorcykel.",
    "licenses": [
      "A"
    ],
    "why": [
      null,
      "Bilens riskutbildning gäller inte för MC.",
      "Tiden avgör inte – MC har en egen utbildning."
    ]
  },
  {
    "id": 648,
    "category": "Personliga förutsättningar",
    "question": "Hur länge gäller riskutbildningen för motorcykel?",
    "options": [
      "Ett år från utbildningsdagen",
      "Tills den förbrukas vid ett körprov",
      "Tills du tar körkort, dock högst fem år"
    ],
    "answer": 2,
    "explanation": "Riskutbildningen gäller till den dag du tar körkort eller i högst fem år.",
    "licenses": [
      "A"
    ],
    "why": [
      "Riskutbildningen gäller längre än ett år – högst fem år.",
      "Den förbrukas inte vid ett körprov.",
      null
    ]
  },
  {
    "id": 649,
    "category": "Personliga förutsättningar",
    "question": "Vad tränar du på i del 2 av riskutbildningen för motorcykel?",
    "options": [
      "Att byta däck och laga punktering",
      "Körning på bana – t.ex. bromsning, kurvtagning och väglag",
      "Första hjälpen och L-ABC vid en olycksplats"
    ],
    "answer": 1,
    "explanation": "Del 2 genomförs på en övningsbana med fokus på fordonets och förarens begränsningar.",
    "licenses": [
      "A"
    ],
    "why": [
      "Del 2 handlar inte om däckbyte.",
      null,
      "Första hjälpen ingår inte i del 2."
    ]
  },
  {
    "id": 650,
    "category": "Personliga förutsättningar",
    "question": "Varför kan grupptryck vara extra farligt vid gruppkörning med motorcykel?",
    "options": [
      "Det gör att alla kör jämnare och säkrare",
      "Det påverkar inte körningen om gruppen är stor",
      "Du kan frestas att köra fortare än du klarar"
    ],
    "answer": 2,
    "explanation": "Kör i din egen takt. En bra grupp väntar in alla.",
    "licenses": [
      "A"
    ],
    "why": [
      "Grupptryck gör inte körningen säkrare.",
      "Grupptryck påverkar körningen oavsett gruppens storlek.",
      null
    ]
  },
  {
    "id": 651,
    "category": "Personliga förutsättningar",
    "question": "Hur kan trötthet påverka en motorcyklist?",
    "options": [
      "Den märks snabbt eftersom MC-körning är fysiskt krävande",
      "Den påverkar inte på korta turer",
      "Den gör att du reagerar snabbare eftersom du är spänd"
    ],
    "answer": 0,
    "explanation": "Vind, buller och kyla tröttar. Planera pauser och vila när du blir trött.",
    "licenses": [
      "A"
    ],
    "why": [
      null,
      "Trötthet påverkar även på korta turer.",
      "Trötthet ger sämre reaktioner."
    ]
  },
  {
    "id": 652,
    "category": "Personliga förutsättningar",
    "question": "Varför kan hörselskydd vara bra vid längre MC-körning?",
    "options": [
      "De ersätter hjälmen på korta sträckor",
      "Vindbrus tröttar och kan skada hörseln",
      "De är ett lagkrav på motorväg"
    ],
    "answer": 1,
    "explanation": "Kraftigt vindbrus under lång tid tröttar och kan skada hörseln.",
    "licenses": [
      "A"
    ],
    "why": [
      "Hörselskydd ersätter aldrig hjälmen.",
      null,
      "Hörselskydd är inget lagkrav."
    ]
  },
  {
    "id": 653,
    "category": "Personliga förutsättningar",
    "question": "Vad krävs av en handledare för privat övningskörning med motorcykel?",
    "options": [
      "Att handledaren har B-körkort sedan minst två år",
      "Att handledaren är minst 18 år och har A2",
      "Minst 24 år och behörighet för motorcykel i minst fem av de senaste tio åren"
    ],
    "answer": 2,
    "explanation": "Handledaren ska ha fyllt 24 år och ha haft behörighet för fordonsslaget i minst fem av de senaste tio åren.",
    "licenses": [
      "A"
    ],
    "why": [
      "B-körkort räcker inte – handledaren måste ha MC-behörighet.",
      "Handledaren måste vara minst 24 år.",
      null
    ]
  },
  {
    "id": 654,
    "category": "Fordonskännedom",
    "question": "Vad händer om drivkedjan är för slak?",
    "options": [
      "Motorcykeln blir snabbare och tystare",
      "Kedjan kan hoppa av eller slitas onormalt",
      "Ingenting, kedjan spänns automatiskt"
    ],
    "answer": 1,
    "explanation": "Kontrollera kedjans spänning och smörjning regelbundet enligt instruktionsboken.",
    "licenses": [
      "A"
    ],
    "why": [
      "En slak kedja gör inte motorcykeln snabbare.",
      null,
      "Kedjan måste spännas manuellt."
    ]
  },
  {
    "id": 655,
    "category": "Fordonskännedom",
    "question": "Var hittar du rätt kedjespänning för din motorcykel?",
    "options": [
      "I instruktionsboken",
      "På däcksidan",
      "I registreringsbeviset"
    ],
    "answer": 0,
    "explanation": "Kedjeslacket varierar mellan modeller. Följ instruktionsboken.",
    "licenses": [
      "A"
    ],
    "why": [
      null,
      "Däcksidan visar däckets data.",
      "Registreringsbeviset visar inte kedjespänningen."
    ]
  },
  {
    "id": 656,
    "category": "Fordonskännedom",
    "question": "Vad är en fördel med kardandrift jämfört med kedja?",
    "options": [
      "Högre toppfart",
      "Lägre vikt",
      "Mindre underhåll"
    ],
    "answer": 2,
    "explanation": "Kardan behöver inte smörjas och spännas som en kedja.",
    "licenses": [
      "A"
    ],
    "why": [
      "Kardan ger ingen högre toppfart.",
      "Kardan väger ofta mer än kedja.",
      null
    ]
  },
  {
    "id": 657,
    "category": "Fordonskännedom",
    "question": "Vilket växlingsmönster är vanligast på motorcykel?",
    "options": [
      "Alla växlar uppåt från neutral",
      "Ettan nedåt, övriga uppåt",
      "H-mönster som i en bil"
    ],
    "answer": 1,
    "explanation": "Vanligast är ettan nedåt, neutral mellan ettan och tvåan och övriga växlar uppåt.",
    "licenses": [
      "A"
    ],
    "why": [
      "Ettan ligger nedåt.",
      null,
      "Motorcyklar har inte H-mönster."
    ]
  },
  {
    "id": 658,
    "category": "Fordonskännedom",
    "question": "Vad gör den röda strömbrytaren på höger styrhandtag?",
    "options": [
      "Stänger av motorn – nödstopp",
      "Tänder helljuset",
      "Startar varningsblinkers"
    ],
    "answer": 0,
    "explanation": "Nödstoppet stänger snabbt av motorn, t.ex. vid en vurpa.",
    "licenses": [
      "A"
    ],
    "why": [
      null,
      "Helljuset har ett eget reglage.",
      "Varningsblinkers har ett eget reglage."
    ]
  },
  {
    "id": 659,
    "category": "Fordonskännedom",
    "question": "Vad händer på många motorcyklar om du lägger i en växel med sidostödet nere?",
    "options": [
      "Ingenting",
      "Bromsarna låser sig",
      "Motorn stängs av"
    ],
    "answer": 2,
    "explanation": "En säkerhetsbrytare hindrar dig från att köra iväg med fällt sidostöd.",
    "licenses": [
      "A"
    ],
    "why": [
      "Säkerhetsbrytaren stänger av motorn.",
      "Bromsarna påverkas inte.",
      null
    ]
  },
  {
    "id": 660,
    "category": "Fordonskännedom",
    "question": "Vad bör du kontrollera på motorcykeln före körning?",
    "options": [
      "Bara att tanken är full",
      "Däck, bromsar, belysning, kedja och oljenivå",
      "Bara att speglarna är rena och rätt inställda"
    ],
    "answer": 1,
    "explanation": "En snabb kontroll före varje tur kan förhindra olyckor.",
    "licenses": [
      "A"
    ],
    "why": [
      "Mer än tanken behöver kontrolleras.",
      null,
      "Mer än speglarna behöver kontrolleras."
    ]
  },
  {
    "id": 661,
    "category": "Fordonskännedom",
    "question": "Hur påverkar en passagerare rätt däcktryck?",
    "options": [
      "Trycket kan behöva höjas enligt instruktionsboken",
      "Trycket ska alltid sänkas med passagerare",
      "Det påverkar inte rätt tryck"
    ],
    "answer": 0,
    "explanation": "Mer last kräver ofta högre tryck. Kontrollera när däcken är kalla.",
    "licenses": [
      "A"
    ],
    "why": [
      null,
      "Trycket ska oftast höjas, inte sänkas.",
      "Passageraren påverkar trycket."
    ]
  },
  {
    "id": 662,
    "category": "Fordonskännedom",
    "question": "Vad gör kopplingen på en motorcykel?",
    "options": [
      "Bromsar bakhjulet vid inbromsning",
      "Styr bränsletillförseln till motorn",
      "Kopplar ihop och isär motorn och växellådan"
    ],
    "answer": 2,
    "explanation": "Frikoppla när du växlar och när du stannar.",
    "licenses": [
      "A"
    ],
    "why": [
      "Kopplingen bromsar inte.",
      "Kopplingen styr inte bränslet.",
      null
    ]
  },
  {
    "id": 663,
    "category": "Fordonskännedom",
    "question": "Vad är en fördel med ABS på motorcykel?",
    "options": [
      "Bromssträckan blir alltid kortare än utan ABS",
      "Hjulen låser sig inte lika lätt vid hård inbromsning",
      "Du behöver bara använda en av bromsarna"
    ],
    "answer": 1,
    "explanation": "ABS minskar risken att hjulen låser sig och att du faller. Använd ändå båda bromsarna.",
    "licenses": [
      "A"
    ],
    "why": [
      "ABS ger inte alltid kortare bromssträcka.",
      null,
      "Du ska använda båda bromsarna."
    ]
  },
  {
    "id": 664,
    "category": "Fordonskännedom",
    "question": "Varför ska du använda båda speglarna och justera dem före körning?",
    "options": [
      "De ger bra sikt bakåt men täcker inte döda vinkeln",
      "De ersätter blick över axeln helt",
      "De behövs egentligen bara på motorväg"
    ],
    "answer": 0,
    "explanation": "Speglarna ska vara inställda, men kompletteras med blick över axeln.",
    "licenses": [
      "A"
    ],
    "why": [
      null,
      "Speglarna ersätter inte blick över axeln.",
      "Speglarna behövs överallt."
    ]
  },
  {
    "id": 665,
    "category": "Miljö",
    "question": "Får du byta till ett avgassystem som inte är godkänt för motorcykeln?",
    "options": [
      "Ja, om det låter bättre",
      "Ja, utanför tättbebyggt område",
      "Nej"
    ],
    "answer": 2,
    "explanation": "Motorcykeln ska uppfylla krav på buller och avgaser. Ej godkända system är inte tillåtna.",
    "licenses": [
      "A"
    ],
    "why": [
      "Ljudet gör inte systemet godkänt.",
      "Kravet gäller överallt.",
      null
    ]
  },
  {
    "id": 666,
    "category": "Miljö",
    "question": "Varför bör du undvika onödigt varvande med motorcykeln?",
    "options": [
      "Det skadar däcken och kedjan",
      "Det ger buller och onödiga utsläpp",
      "Det är bara förbjudet nattetid"
    ],
    "answer": 1,
    "explanation": "Buller stör omgivningen och ökar förbrukningen.",
    "licenses": [
      "A"
    ],
    "why": [
      "Problemet är buller och utsläpp, inte däck och kedja.",
      null,
      "Onödigt varvande är olämpligt hela dygnet, inte bara på natten."
    ]
  },
  {
    "id": 667,
    "category": "Miljö",
    "question": "Vad bör du tänka på med en tyst elmotorcykel?",
    "options": [
      "Gående och cyklister kanske inte hör dig",
      "Den behöver inte ha belysning tänd",
      "Den får köras på gång- och cykelbanor"
    ],
    "answer": 0,
    "explanation": "Var extra uppmärksam på oskyddade trafikanter som inte hör att du kommer.",
    "licenses": [
      "A"
    ],
    "why": [
      null,
      "Belysning krävs.",
      "Elmotorcyklar får inte köras på gång- och cykelbanor."
    ]
  },
  {
    "id": 668,
    "category": "Miljö",
    "question": "Hur kör du motorcykeln mer bränslesnålt?",
    "options": [
      "Med hög fart och sena inbromsningar",
      "Med choken på",
      "Med jämn fart och tidig uppväxling"
    ],
    "answer": 2,
    "explanation": "Samma principer som för bil: planera, håll jämn fart och undvik onödiga accelerationer.",
    "licenses": [
      "A"
    ],
    "why": [
      "Hög fart ökar förbrukningen.",
      "Choken ökar förbrukningen.",
      null
    ]
  },
  {
    "id": 669,
    "category": "Trafiksituationer",
    "question": "Du kör förbi en rad parkerade bilar. Hur placerar du dig?",
    "options": [
      "Så nära bilarna som möjligt för att ge plats åt mötande",
      "Med god marginal, så att en dörr som öppnas inte träffar dig",
      "Mitt på mittlinjen så att du syns bra för alla"
    ],
    "answer": 1,
    "explanation": "En dörr kan öppnas plötsligt. Håll avstånd och var extra uppmärksam på personer i bilarna.",
    "licenses": [
      "A"
    ],
    "image": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-8 -8 256 216\" role=\"img\" aria-label=\"Du kör motorcykel A längs parkerade bilar, en bildörr öppnas\" font-family=\"Arial, sans-serif\"><rect width=\"256\" height=\"216\" fill=\"#dce9dc\" x=\"-8\" y=\"-8\" /><path d=\"M85 0H155V200H85Z\" fill=\"#53616c\" stroke=\"#c2ccc7\" stroke-width=\"4\" stroke-linejoin=\"round\" /><path d=\"M85 0H155V200H85Z\" fill=\"#53616c\" /><path d=\"M120 0V200\" stroke=\"white\" stroke-dasharray=\"8 7\" stroke-width=\"2\" /><rect x=\"132\" y=\"10\" width=\"22\" height=\"38\" rx=\"5\" fill=\"#90a4ae\" stroke=\"white\" /><rect x=\"132\" y=\"56\" width=\"22\" height=\"38\" rx=\"5\" fill=\"#90a4ae\" stroke=\"white\" /><path d=\"M132 70 L118 80\" stroke=\"#cfd8dc\" stroke-width=\"4\" stroke-linecap=\"round\" /><g transform=\"translate(137 168) rotate(0)\"><rect x=\"-3\" y=\"-19\" width=\"6\" height=\"38\" rx=\"3\" fill=\"#172b35\" stroke=\"white\" /><rect x=\"-5\" y=\"-13\" width=\"10\" height=\"27\" rx=\"4\" fill=\"#155ab0\" stroke=\"white\" /><path d=\"M-10 -8H10\" stroke=\"#172b35\" stroke-width=\"3\" stroke-linecap=\"round\" /><ellipse cx=\"0\" cy=\"3\" rx=\"6\" ry=\"8\" fill=\"#263c48\" /><circle cx=\"0\" cy=\"-4\" r=\"5\" fill=\"#fff\" stroke=\"#263c48\" /><path d=\"M-3 -5H3\" stroke=\"#79afbe\" stroke-width=\"2\" /></g><text x=\"151\" y=\"173\" font-size=\"13\" font-weight=\"700\" font-family=\"Arial, sans-serif\" fill=\"white\" paint-order=\"stroke\" stroke=\"#263c48\" stroke-width=\"1.2\" stroke-linejoin=\"round\">A</text><path d=\"M135 17H151V23H135Z M135 37H151V42H135Z\" fill=\"#284757\" /><path d=\"M135 63H151V69H135Z M135 83H151V88H135Z\" fill=\"#284757\" /></svg>",
    "why": [
      "Nära bilarna kan en dörr träffa dig.",
      null,
      "Mittlinjen ger för liten marginal mot mötande."
    ]
  },
  {
    "id": 670,
    "category": "Trafiksituationer",
    "question": "Du kör bakom en lastbil. Vilken placering ger bäst sikt och säkerhet?",
    "options": [
      "A – tätt bakom, i lastbilens läskydd mot vinden",
      "Båda är lika bra eftersom du ändå ser lastbilen",
      "B – längre bak och något åt vänster i körfältet"
    ],
    "answer": 2,
    "explanation": "Med större avstånd ser du förbi lastbilen och föraren kan se dig i backspegeln.",
    "licenses": [
      "A"
    ],
    "image": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-8 -8 256 216\" role=\"img\" aria-label=\"Två placeringar bakom en lastbil: A tätt bakom, B längre bak och något till vänster\" font-family=\"Arial, sans-serif\"><rect width=\"256\" height=\"216\" fill=\"#dce9dc\" x=\"-8\" y=\"-8\" /><path d=\"M85 0H155V200H85Z\" fill=\"#53616c\" stroke=\"#c2ccc7\" stroke-width=\"4\" stroke-linejoin=\"round\" /><path d=\"M85 0H155V200H85Z\" fill=\"#53616c\" /><path d=\"M120 0V200\" stroke=\"white\" stroke-dasharray=\"8 7\" stroke-width=\"2\" /><g transform=\"translate(137 70) rotate(0)\"><rect x=\"-14\" y=\"-40\" width=\"28\" height=\"80\" rx=\"3\" fill=\"#6d4c41\" stroke=\"white\" /><rect x=\"-14\" y=\"-40\" width=\"28\" height=\"18\" rx=\"3\" fill=\"#8d6e63\" /><path d=\"M-10 -35H10V-28H-10Z\" fill=\"#c4e7ef\" /><path d=\"M-11 -16H11 M-11 0H11 M-11 16H11 M-11 32H11\" stroke=\"#9b8173\" stroke-width=\"1.5\" /><path d=\"M-16 -32V-24 M16 -32V-24 M-16 24V34 M16 24V34\" stroke=\"#172b35\" stroke-width=\"3\" /><path d=\"M-10 -39H-6 M6 -39H10\" stroke=\"#fff7c0\" stroke-width=\"2\" /></g><g transform=\"translate(137 128) rotate(0)\"><rect x=\"-3\" y=\"-19\" width=\"6\" height=\"38\" rx=\"3\" fill=\"#172b35\" stroke=\"white\" /><rect x=\"-5\" y=\"-13\" width=\"10\" height=\"27\" rx=\"4\" fill=\"#155ab0\" stroke=\"white\" /><path d=\"M-10 -8H10\" stroke=\"#172b35\" stroke-width=\"3\" stroke-linecap=\"round\" /><ellipse cx=\"0\" cy=\"3\" rx=\"6\" ry=\"8\" fill=\"#263c48\" /><circle cx=\"0\" cy=\"-4\" r=\"5\" fill=\"#fff\" stroke=\"#263c48\" /><path d=\"M-3 -5H3\" stroke=\"#79afbe\" stroke-width=\"2\" /></g><text x=\"151\" y=\"133\" font-size=\"13\" font-weight=\"700\" font-family=\"Arial, sans-serif\" fill=\"white\" paint-order=\"stroke\" stroke=\"#263c48\" stroke-width=\"1.2\" stroke-linejoin=\"round\">A</text><g transform=\"translate(124 178) rotate(0)\"><rect x=\"-3\" y=\"-19\" width=\"6\" height=\"38\" rx=\"3\" fill=\"#172b35\" stroke=\"white\" /><rect x=\"-5\" y=\"-13\" width=\"10\" height=\"27\" rx=\"4\" fill=\"#2e7d32\" stroke=\"white\" /><path d=\"M-10 -8H10\" stroke=\"#172b35\" stroke-width=\"3\" stroke-linecap=\"round\" /><ellipse cx=\"0\" cy=\"3\" rx=\"6\" ry=\"8\" fill=\"#263c48\" /><circle cx=\"0\" cy=\"-4\" r=\"5\" fill=\"#fff\" stroke=\"#263c48\" /><path d=\"M-3 -5H3\" stroke=\"#79afbe\" stroke-width=\"2\" /></g><text x=\"138\" y=\"183\" font-size=\"13\" font-weight=\"700\" font-family=\"Arial, sans-serif\" fill=\"white\" paint-order=\"stroke\" stroke=\"#263c48\" stroke-width=\"1.2\" stroke-linejoin=\"round\">B</text></svg>",
    "why": [
      "Tätt bakom ser du inte vägen framför.",
      "Placeringarna är inte lika bra.",
      null
    ]
  },
  {
    "id": 671,
    "category": "Trafiksituationer",
    "question": "Du ska svänga vänster med motorcykeln. Mötande bil B ska rakt fram. Vem ska vänta?",
    "options": [
      "Du",
      "B, eftersom motorcykeln redan är i korsningen",
      "Den som kommer från höger"
    ],
    "answer": 0,
    "explanation": "Den som svänger vänster ska släppa fram mötande trafik – oavsett fordonsslag.",
    "licenses": [
      "A"
    ],
    "image": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-8 -8 256 216\" role=\"img\" aria-label=\"Du ska svänga vänster med motorcykel A, mötande bil B kör rakt fram\" font-family=\"Arial, sans-serif\"><rect width=\"256\" height=\"216\" fill=\"#dce9dc\" x=\"-8\" y=\"-8\" /><path d=\"M0 65H240V135H0Z M85 0H155V200H85Z\" fill=\"#53616c\" stroke=\"#c2ccc7\" stroke-width=\"4\" stroke-linejoin=\"round\" /><path d=\"M0 65H240V135H0Z M85 0H155V200H85Z\" fill=\"#53616c\" /><path d=\"M120 0V60 M120 140V200 M0 100H80 M160 100H240\" stroke=\"white\" stroke-dasharray=\"8 7\" stroke-width=\"2\" /><g transform=\"translate(137 172) rotate(0)\"><rect x=\"-3\" y=\"-19\" width=\"6\" height=\"38\" rx=\"3\" fill=\"#172b35\" stroke=\"white\" /><rect x=\"-5\" y=\"-13\" width=\"10\" height=\"27\" rx=\"4\" fill=\"#155ab0\" stroke=\"white\" /><path d=\"M-10 -8H10\" stroke=\"#172b35\" stroke-width=\"3\" stroke-linecap=\"round\" /><ellipse cx=\"0\" cy=\"3\" rx=\"6\" ry=\"8\" fill=\"#263c48\" /><circle cx=\"0\" cy=\"-4\" r=\"5\" fill=\"#fff\" stroke=\"#263c48\" /><path d=\"M-3 -5H3\" stroke=\"#79afbe\" stroke-width=\"2\" /></g><text x=\"151\" y=\"177\" font-size=\"13\" font-weight=\"700\" font-family=\"Arial, sans-serif\" fill=\"white\" paint-order=\"stroke\" stroke=\"#263c48\" stroke-width=\"1.2\" stroke-linejoin=\"round\">A</text><g transform=\"translate(103 28) rotate(180)\"><rect x=\"-14\" y=\"-12\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-14\" y=\"10\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-11\" y=\"-21\" width=\"22\" height=\"42\" rx=\"6\" fill=\"#c62828\" stroke=\"#fff\" stroke-width=\"1.2\" /><path d=\"M-8 -9 L-6 -15 H6 L8 -9Z\" fill=\"#c4e7ef\" /><path d=\"M-8 12H8L6 17H-6Z\" fill=\"#102f43\" /><path d=\"M-7 -19H-4 M4 -19H7\" stroke=\"#fff7c0\" stroke-width=\"2\" /><path d=\"M-7 19H-4 M4 19H7\" stroke=\"#ffb5a7\" stroke-width=\"2\" /><path d=\"M0 -19L-3 -16H3Z\" fill=\"#fff\" /></g><text x=\"103\" y=\"33\" font-size=\"13\" font-weight=\"700\" font-family=\"Arial, sans-serif\" fill=\"white\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"#263c48\" stroke-width=\"1.2\" stroke-linejoin=\"round\">B</text><path d=\"M137 150 V115 Q137 83 108 83 H72\" stroke=\"#7fd0ff\" stroke-width=\"4\" fill=\"none\" stroke-linecap=\"round\" /><polygon points=\"60.0,83.0 72.0,74.6 72.0,91.4\" fill=\"#7fd0ff\" /><path d=\"M103 52 V170\" stroke=\"#7fd0ff\" stroke-width=\"4\" fill=\"none\" stroke-linecap=\"round\" /><polygon points=\"103.0,184.0 94.6,172.0 111.4,172.0\" fill=\"#7fd0ff\" /></svg>",
    "why": [
      null,
      "Att du är i korsningen ger inget företräde.",
      "Högerregeln gäller inte mellan mötande."
    ]
  },
  {
    "id": 672,
    "category": "Trafiksituationer",
    "question": "Du kör i cirkulationsplatsen. Bil B står vid infarten med väjningsplikt. Vad är klokast?",
    "options": [
      "Accelerera förbi så att B ser dig och stannar kvar",
      "Vara beredd på att B kör ut, eftersom motorcykeln är lätt att missa",
      "Stanna i cirkulationen och vinka fram bilen B"
    ],
    "answer": 1,
    "explanation": "B ska väja, men motorcyklar förbises ofta. Ha beredskap och bra placering.",
    "licenses": [
      "A"
    ],
    "image": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-8 -8 256 216\" role=\"img\" aria-label=\"Du kör motorcykel A i cirkulationsplatsen, bil B väntar vid infarten\" font-family=\"Arial, sans-serif\"><rect width=\"256\" height=\"216\" fill=\"#dce9dc\" x=\"-8\" y=\"-8\" /><path d=\"M0 72H240V128H0Z M92 0H148V200H92Z\" fill=\"#53616c\" stroke=\"#c2ccc7\" stroke-width=\"4\" stroke-linejoin=\"round\" /><path d=\"M0 72H240V128H0Z M92 0H148V200H92Z\" fill=\"#53616c\" /><circle cx=\"120\" cy=\"100\" r=\"58\" fill=\"#53616c\" /><circle cx=\"120\" cy=\"100\" r=\"24\" fill=\"#dce9dc\" stroke=\"white\" stroke-width=\"2\" /><g transform=\"translate(134 182) rotate(0)\"><rect x=\"-14\" y=\"-12\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-14\" y=\"10\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#172b35\" /><rect x=\"-11\" y=\"-21\" width=\"22\" height=\"42\" rx=\"6\" fill=\"#c62828\" stroke=\"#fff\" stroke-width=\"1.2\" /><path d=\"M-8 -9 L-6 -15 H6 L8 -9Z\" fill=\"#c4e7ef\" /><path d=\"M-8 12H8L6 17H-6Z\" fill=\"#102f43\" /><path d=\"M-7 -19H-4 M4 -19H7\" stroke=\"#fff7c0\" stroke-width=\"2\" /><path d=\"M-7 19H-4 M4 19H7\" stroke=\"#ffb5a7\" stroke-width=\"2\" /><path d=\"M0 -19L-3 -16H3Z\" fill=\"#fff\" /></g><text x=\"134\" y=\"187\" font-size=\"13\" font-weight=\"700\" font-family=\"Arial, sans-serif\" fill=\"white\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"#263c48\" stroke-width=\"1.2\" stroke-linejoin=\"round\">B</text><image href=\"assets/road-signs/b1-1.png\" x=\"145.0\" y=\"156.0\" width=\"30.0\" height=\"27.0\" /><g transform=\"translate(98 136) rotate(120)\"><rect x=\"-3\" y=\"-19\" width=\"6\" height=\"38\" rx=\"3\" fill=\"#172b35\" stroke=\"white\" /><rect x=\"-5\" y=\"-13\" width=\"10\" height=\"27\" rx=\"4\" fill=\"#155ab0\" stroke=\"white\" /><path d=\"M-10 -8H10\" stroke=\"#172b35\" stroke-width=\"3\" stroke-linecap=\"round\" /><ellipse cx=\"0\" cy=\"3\" rx=\"6\" ry=\"8\" fill=\"#263c48\" /><circle cx=\"0\" cy=\"-4\" r=\"5\" fill=\"#fff\" stroke=\"#263c48\" /><path d=\"M-3 -5H3\" stroke=\"#79afbe\" stroke-width=\"2\" /></g><text x=\"112\" y=\"141\" font-size=\"13\" font-weight=\"700\" font-family=\"Arial, sans-serif\" fill=\"white\" paint-order=\"stroke\" stroke=\"#263c48\" stroke-width=\"1.2\" stroke-linejoin=\"round\">A</text></svg>",
    "why": [
      "Acceleration ökar risken.",
      null,
      "Att stanna i cirkulationen skapar fara."
    ]
  },
  {
    "id": 673,
    "category": "Trafikregler",
    "question": "Hur många passagerare får du ha på en motorcykel?",
    "options": [
      "En",
      "Två om motorcykeln är tung",
      "Så många som får plats på sadeln"
    ],
    "answer": 0,
    "explanation": "På motorcykeln får högst en passagerare tas med, och den ska sitta på en plats som är avsedd för passagerare.",
    "licenses": [
      "A"
    ],
    "why": [
      null,
      "Motorcykelns vikt spelar ingen roll – högst en passagerare.",
      "Sadelns storlek spelar ingen roll – högst en passagerare."
    ]
  },
  {
    "id": 674,
    "category": "Trafikregler",
    "question": "Får ett litet barn sitta framför dig på motorcykeln?",
    "options": [
      "Ja, om barnet har en godkänd hjälm",
      "Ja, på korta sträckor i låg fart",
      "Nej, passageraren ska sitta på avsedd plats"
    ],
    "answer": 2,
    "explanation": "Passageraren ska sitta på passagerarplatsen. Små barn får alltså inte sitta framför föraren.",
    "licenses": [
      "A"
    ],
    "why": [
      "Hjälm gör inte placeringen tillåten.",
      "Låg fart gör inte placeringen tillåten.",
      null
    ]
  },
  {
    "id": 675,
    "category": "Trafikregler",
    "question": "Hur gammal måste föraren vara för att få ta med en passagerare på motorcykeln?",
    "options": [
      "16 år",
      "18 år",
      "20 år"
    ],
    "answer": 1,
    "explanation": "Passagerare får tas med på motorcykel endast om föraren har fyllt 18 år.",
    "licenses": [
      "A"
    ],
    "why": [
      "16 år är för ungt.",
      null,
      "Gränsen är 18 år."
    ]
  },
  {
    "id": 676,
    "category": "Trafikregler",
    "question": "Vilket huvudskydd får en passagerare under sju år använda på motorcykel?",
    "options": [
      "Endast en godkänd MC-hjälm av vuxenstorlek",
      "Inget huvudskydd behövs för så små barn",
      "Annat lämpligt huvudskydd, t.ex. cykel- eller skidhjälm"
    ],
    "answer": 2,
    "explanation": "Passagerare som inte fyllt sju år får använda annat lämpligt huvudskydd.",
    "licenses": [
      "A"
    ],
    "why": [
      "Barnet får använda annat lämpligt huvudskydd.",
      "Huvudskydd krävs.",
      null
    ]
  },
  {
    "id": 677,
    "category": "Trafikregler",
    "question": "Vad gäller i en tre- eller fyrhjulig motorcykel med karosseri?",
    "options": [
      "Du använder bilbälte i stället för hjälm",
      "Hjälm krävs ändå alltid för föraren",
      "Varken hjälm eller bälte behövs i karosseri"
    ],
    "answer": 0,
    "explanation": "Med karosseri behövs inte hjälm – då ska du i stället använda bilbälte.",
    "licenses": [
      "A"
    ],
    "why": [
      null,
      "Med karosseri krävs inte hjälm.",
      "Bälte krävs i stället för hjälm."
    ]
  },
  {
    "id": 678,
    "category": "Trafikregler",
    "question": "Vilken behörighet krävs för fyrhjulig motorcykel om A-körkortet är utfärdat efter 19 januari 2013?",
    "options": [
      "A2",
      "B",
      "Ingen särskild"
    ],
    "answer": 1,
    "explanation": "A1, A2 och A utfärdade från 19 januari 2013 gäller inte fyrhjulig motorcykel. Då krävs B.",
    "licenses": [
      "A",
      "B"
    ],
    "why": [
      "A2 gäller inte fyrhjulig motorcykel.",
      null,
      "Behörighet krävs."
    ]
  },
  {
    "id": 679,
    "category": "Trafikregler",
    "question": "Vad gäller för en A2-motorcykel som har strypts ner?",
    "options": [
      "Den får komma från vilken motorcykel som helst",
      "Den får bara ha strypts ned med högst 10 kW totalt",
      "Den får inte vara ombyggd från en motorcykel på över 70 kW"
    ],
    "answer": 2,
    "explanation": "En nedstrypt A2-motorcykel får inte ha sitt ursprung i ett fordon med mer än 70 kW.",
    "licenses": [
      "A"
    ],
    "why": [
      "Ursprunget är begränsat – motorcykeln får inte komma från över 70 kW.",
      "Det finns ingen sådan 10 kW-gräns – det som avgör är ursprungseffekten.",
      null
    ]
  },
  {
    "id": 680,
    "category": "Trafikregler",
    "question": "Vad mer får du köra med behörighet A?",
    "options": [
      "Moped klass I och II",
      "Lätt lastbil",
      "Buss med högst åtta passagerare"
    ],
    "answer": 0,
    "explanation": "Behörighet A ger även rätt att köra moped klass I och klass II.",
    "licenses": [
      "A"
    ],
    "why": [
      null,
      "Lätt lastbil kräver B.",
      "Buss kräver D."
    ]
  },
  {
    "id": 681,
    "category": "Trafikregler",
    "question": "Vad gäller för att skjutsa personer på en släpvagn efter motorcykeln?",
    "options": [
      "Det är tillåtet i låg fart",
      "Det är inte tillåtet",
      "Det är tillåtet om personen har hjälm"
    ],
    "answer": 1,
    "explanation": "Det är inte tillåtet att skjutsa personer på en släpvagn till motorcykel.",
    "licenses": [
      "A"
    ],
    "why": [
      "Det är aldrig tillåtet.",
      null,
      "Hjälm gör det inte tillåtet."
    ]
  },
  {
    "id": 682,
    "category": "Fordonskännedom",
    "question": "Vilket minsta mönsterdjup gäller för motorcykeldäck?",
    "options": [
      "1,6 mm",
      "3 mm",
      "1 mm"
    ],
    "answer": 2,
    "explanation": "Minsta mönsterdjup för motorcykeldäck är 1 mm.",
    "licenses": [
      "A"
    ],
    "why": [
      "1,6 mm gäller personbil.",
      "3 mm gäller personbil vid vinterväglag.",
      null
    ]
  },
  {
    "id": 683,
    "category": "Fordonskännedom",
    "question": "Måste motorcykeln ha vinterdäck vid vinterväglag?",
    "options": [
      "Nej, det finns inget krav på särskilda vinterdäck",
      "Ja, dubbade eller dubbfria 1 december–31 mars",
      "Ja, dubbdäck krävs året runt i norra Sverige"
    ],
    "answer": 0,
    "explanation": "Motorcyklar behöver inte ha speciella vinterdäck, men tänk på att greppet blir mycket sämre.",
    "licenses": [
      "A"
    ],
    "why": [
      null,
      "Det kravet gäller personbil, inte motorcykel.",
      "Det finns inget krav på dubbdäck för motorcykel."
    ]
  },
  {
    "id": 684,
    "category": "Fordonskännedom",
    "question": "När ska en ny motorcykel kontrollbesiktas första gången?",
    "options": [
      "Senast 36 månader efter att den togs i trafik",
      "Senast 48 månader efter att den togs i trafik",
      "Senast 12 månader efter att den togs i trafik"
    ],
    "answer": 1,
    "explanation": "Därefter ska den besiktas senast 24 månader efter föregående besiktning.",
    "licenses": [
      "A"
    ],
    "why": [
      "36 månader gäller personbil.",
      null,
      "12 månader är för tidigt."
    ]
  },
  {
    "id": 685,
    "category": "Fordonskännedom",
    "question": "Hur ofta ska motorcykeln besiktas efter den första besiktningen?",
    "options": [
      "Senast var 14:e månad",
      "Varje år",
      "Senast var 24:e månad"
    ],
    "answer": 2,
    "explanation": "Efter första besiktningen gäller senast 24 månader mellan kontrollbesiktningarna.",
    "licenses": [
      "A"
    ],
    "why": [
      "14 månader gäller personbil.",
      "Det är inte varje år.",
      null
    ]
  },
  {
    "id": 686,
    "category": "Fordonskännedom",
    "question": "Hur bred får en släpvagn efter en tvåhjulig motorcykel högst vara?",
    "options": [
      "125 cm",
      "150 cm",
      "200 cm"
    ],
    "answer": 0,
    "explanation": "Till en tvåhjulig motorcykel får du koppla en släpvagn som är högst 125 cm bred.",
    "licenses": [
      "A"
    ],
    "why": [
      null,
      "150 cm är för brett – gränsen är 125 cm.",
      "200 cm är för brett – gränsen är 125 cm."
    ]
  },
  {
    "id": 687,
    "category": "Fordonskännedom",
    "question": "Vad krävs för att motorcykeln ska få användas på väg?",
    "options": [
      "Bara att föraren har giltigt körkort för fordonet",
      "Att den är registrerad, skattad, trafikförsäkrad och besiktad",
      "Att den har vinterdäck, ABS och stöldskydd"
    ],
    "answer": 1,
    "explanation": "Motorcykeln ska vara registrerad med skylt baktill, skattad, trafikförsäkrad och ha godkänd besiktning.",
    "licenses": [
      "A"
    ],
    "why": [
      "Körkortet räcker inte – fordonet måste också vara registrerat, skattat, försäkrat och besiktat.",
      null,
      "Vinterdäck, ABS och stöldskydd är inga krav för att få köra på väg."
    ]
  },
  {
    "id": 688,
    "category": "Fordonskännedom",
    "question": "Bromsarna låter skrapigt och bromsverkan försämras. Vad kan det bero på?",
    "options": [
      "För högt däcktryck",
      "För mycket olja i motorn",
      "Slitna bromsbelägg"
    ],
    "answer": 2,
    "explanation": "Kontrollera beläggens tjocklek regelbundet och byt i tid.",
    "licenses": [
      "A"
    ],
    "why": [
      "Däcktrycket påverkar inte bromsljudet.",
      "Oljan påverkar inte bromsarna.",
      null
    ]
  },
  {
    "id": 689,
    "category": "Fordonskännedom",
    "question": "Du ska köra med passagerare och packning. Vad kan behöva justeras?",
    "options": [
      "Fjädringens förspänning och däcktrycket",
      "Bara backspeglarna och lyktorna",
      "Tomgångsvarvtalet och choken"
    ],
    "answer": 0,
    "explanation": "Följ instruktionsboken – mer vikt kräver ofta mer förspänning och högre däcktryck.",
    "licenses": [
      "A"
    ],
    "why": [
      null,
      "Speglarna påverkas inte av vikten.",
      "Tomgången påverkas inte av vikten."
    ]
  },
  {
    "id": 690,
    "category": "Fordonskännedom",
    "question": "Vad kan slitna stötdämpare leda till på motorcykel?",
    "options": [
      "Bättre komfort på ojämna vägar",
      "Sämre väghållning och en gungig motorcykel",
      "Lägre bränsleförbrukning och tystare gång"
    ],
    "answer": 1,
    "explanation": "Dämparna håller däcken mot vägen. Slitna dämpare ger sämre grepp, särskilt i kurvor.",
    "licenses": [
      "A"
    ],
    "why": [
      "Slitna dämpare ger en gungigare och obekvämare motorcykel.",
      null,
      "Dämparna påverkar inte förbrukningen eller ljudet."
    ]
  },
  {
    "id": 691,
    "category": "Fordonskännedom",
    "question": "Hur kontrollerar du oftast motoroljenivån på en motorcykel?",
    "options": [
      "Medan motorn går på tomgång och är varm",
      "Med motorcykeln lutad på sidostödet",
      "Med motorcykeln upprätt på plan mark, enligt instruktionsboken"
    ],
    "answer": 2,
    "explanation": "Står motorcykeln lutad visar mätstickan eller kontrollglaset fel nivå.",
    "licenses": [
      "A"
    ],
    "why": [
      "Oljenivån kontrolleras inte medan motorn går.",
      "Sidostödet ger fel nivå.",
      null
    ]
  },
  {
    "id": 692,
    "category": "Fordonskännedom",
    "question": "Vad bör du tänka på med helt nya motorcykeldäck?",
    "options": [
      "Greppet kan vara sämre de första milen",
      "De ger maximalt grepp direkt från början",
      "De behöver mycket lägre tryck än vanligt"
    ],
    "answer": 0,
    "explanation": "Nya däck kan ha en hal yta från tillverkningen. Kör försiktigt tills de är inkörda.",
    "licenses": [
      "A"
    ],
    "why": [
      null,
      "Nya däck kan vara hala.",
      "Trycket ska följa instruktionsboken."
    ]
  },
  {
    "id": 693,
    "category": "Fordonskännedom",
    "question": "Varför är gamla däck en risk även om mönsterdjupet räcker?",
    "options": [
      "De blir för mjuka och slits snabbt",
      "Gummit hårdnar med åren och greppet blir sämre",
      "De blir tyngre och påverkar balansen"
    ],
    "answer": 1,
    "explanation": "Kontrollera tillverkningsdatumet på däcksidan och däckens skick.",
    "licenses": [
      "A"
    ],
    "why": [
      "Gamla däck blir hårdare, inte mjukare.",
      null,
      "Det handlar inte om vikt."
    ]
  },
  {
    "id": 694,
    "category": "Fordonskännedom",
    "question": "Hur märker du en slirande koppling?",
    "options": [
      "Motorcykeln drar åt ena sidan vid inbromsning",
      "Bromsarna tar sämre när du växlar ned",
      "Varvtalet stiger men farten ökar inte i motsvarande grad"
    ],
    "answer": 2,
    "explanation": "En slirande koppling behöver justeras eller bytas.",
    "licenses": [
      "A"
    ],
    "why": [
      "Att dra åt sidan vid inbromsning tyder på fel i bromsar eller däck, inte på kopplingen.",
      "Sämre bromsverkan vid nedväxling är inte tecknet på slirande koppling.",
      null
    ]
  },
  {
    "id": 695,
    "category": "Fordonskännedom",
    "question": "När behöver kedjan extra smörjning?",
    "options": [
      "Efter regnkörning eller tvätt",
      "Bara vid besiktning",
      "Aldrig, moderna kedjor är underhållsfria"
    ],
    "answer": 0,
    "explanation": "Vatten tvättar bort smörjmedlet. Smörj enligt instruktionsboken.",
    "licenses": [
      "A"
    ],
    "why": [
      null,
      "Kedjan behöver smörjas oftare.",
      "Kedjor behöver underhåll."
    ]
  },
  {
    "id": 696,
    "category": "Fordonskännedom",
    "question": "Vad är viktigt med körriktningsvisarna på många motorcyklar?",
    "options": [
      "De lyser bara när halvljuset är tänt",
      "De återställs inte automatiskt – stäng av dem själv",
      "De får inte användas i cirkulationsplatser"
    ],
    "answer": 1,
    "explanation": "En blinker som glömts på kan lura andra att du ska svänga.",
    "licenses": [
      "A"
    ],
    "why": [
      "Blinkersen fungerar oberoende av halvljuset.",
      null,
      "Blinkers ska användas i cirkulationsplatser."
    ]
  },
  {
    "id": 697,
    "category": "Fordonskännedom",
    "question": "Hur sköter du motorcykelns batteri under vinteruppehållet?",
    "options": [
      "Låter det sitta utan åtgärd",
      "Fyller på med vatten varje vecka",
      "Använder en underhållsladdare"
    ],
    "answer": 2,
    "explanation": "Ett urladdat batteri kan skadas av kyla och djupurladdning.",
    "licenses": [
      "A"
    ],
    "why": [
      "Batteriet kan laddas ur.",
      "De flesta batterier behöver inte vatten.",
      null
    ]
  },
  {
    "id": 698,
    "category": "Fordonskännedom",
    "question": "Varför ska du släppa kopplingen mjukt när du växlar ned i hög fart?",
    "options": [
      "Så att bakhjulet inte låser sig av motorbromsen",
      "Så att växellådan inte överhettas",
      "Så att blinkersen och lyktorna fungerar"
    ],
    "answer": 0,
    "explanation": "En för hård nedväxling kan få bakhjulet att tappa greppet.",
    "licenses": [
      "A"
    ],
    "why": [
      null,
      "Problemet är bakhjulet, inte växellådan.",
      "Kopplingen påverkar inte blinkers och lyktor."
    ]
  },
  {
    "id": 699,
    "category": "Trafiksäkerhet",
    "question": "Hur startar du i en uppförsbacke på motorcykel?",
    "options": [
      "Släpper bromsen först och sedan kopplingen snabbt",
      "Håller bromsen, hittar kopplingens friktionspunkt och släpper bromsen när motorcykeln drar",
      "Startar på tvåan med hög gas för att inte rulla bakåt"
    ],
    "answer": 1,
    "explanation": "Bromsen håller motorcykeln stilla tills kopplingen tar.",
    "licenses": [
      "A"
    ],
    "why": [
      "Motorcykeln rullar bakåt.",
      null,
      "Tvåan och hög gas ger sämre kontroll."
    ]
  },
  {
    "id": 700,
    "category": "Trafiksäkerhet",
    "question": "Hur kör du lättast i mycket låg fart, t.ex. vid en U-sväng?",
    "options": [
      "Med full gas och helt släppt koppling",
      "Med blicken ner mot framhjulet hela tiden",
      "Med kopplingens friktionspunkt, lite bakbroms och blicken dit du ska"
    ],
    "answer": 2,
    "explanation": "Jämn dragkraft och blicken uppåt ger balans i låg fart.",
    "licenses": [
      "A"
    ],
    "why": [
      "Full gas ger ingen kontroll i låg fart.",
      "Blicken ska vara uppåt.",
      null
    ]
  },
  {
    "id": 701,
    "category": "Trafiksäkerhet",
    "question": "Hur kör du på våt vägbana med motorcykel?",
    "options": [
      "Med mjuka rörelser och längre avstånd",
      "Som vanligt, däcken leder bort vattnet",
      "Med extra hårda inbromsningar"
    ],
    "answer": 0,
    "explanation": "Greppet är sämre. Undvik häftig gas, broms och styrning.",
    "licenses": [
      "A"
    ],
    "why": [
      null,
      "Däckens mönster leder bort vatten, men greppet blir ändå sämre.",
      "Hårda inbromsningar kan låsa hjulen och ge fall."
    ]
  },
  {
    "id": 702,
    "category": "Trafiksäkerhet",
    "question": "Du ser grus i en kurva. Vad gör du?",
    "options": [
      "Bromsar hårt med frambromsen mitt i gruset",
      "Minskar farten före och undviker kraftig lutning och broms i gruset",
      "Lutar mer i kurvan för att komma runt gruset fortare"
    ],
    "answer": 1,
    "explanation": "Grus ger dåligt grepp. Sakta in i tid och kör mjukt över.",
    "licenses": [
      "A"
    ],
    "why": [
      "Hård bromsning i grus kan ge fall.",
      null,
      "Mer lutning i grus kan ge fall."
    ]
  },
  {
    "id": 703,
    "category": "Trafiksäkerhet",
    "question": "Varför är blöta löv på vägen farliga för motorcyklister?",
    "options": [
      "De skymmer vägmärken och vägmarkeringar",
      "De gör att motorn går varm",
      "De kan vara mycket hala"
    ],
    "answer": 2,
    "explanation": "Löv på hösten kan vara lika hala som is.",
    "licenses": [
      "A"
    ],
    "why": [
      "Problemet är halkan.",
      "Löv påverkar inte motorn.",
      null
    ]
  },
  {
    "id": 704,
    "category": "Trafiksäkerhet",
    "question": "Varför väljer man ofta en placering i ytterkanten av körfältet före en kurva?",
    "options": [
      "För att få bättre sikt genom kurvan",
      "För att kunna hålla högre fart genom kurvan",
      "För att det är ett krav enligt trafikreglerna"
    ],
    "answer": 0,
    "explanation": "Bättre sikt ger mer tid att upptäcka hinder och mötande. Håll alltid marginal till vägkant och mittlinje.",
    "licenses": [
      "A"
    ],
    "why": [
      null,
      "Syftet är bättre sikt, inte högre fart.",
      "Det är ingen trafikregel – det är en säkerhetsteknik."
    ]
  },
  {
    "id": 705,
    "category": "Trafiksäkerhet",
    "question": "Varför felbedömer andra trafikanter ofta en motorcykels avstånd och fart?",
    "options": [
      "Motorcykeln låter så högt att den stör",
      "Den smala fronten gör den svår att bedöma",
      "Motorcyklar saknar ofta backspeglar"
    ],
    "answer": 1,
    "explanation": "En smal siluett och en ensam lykta gör det svårt att uppskatta avstånd och hastighet.",
    "licenses": [
      "A"
    ],
    "why": [
      "Ljudet är inte problemet.",
      null,
      "Motorcyklar har backspeglar."
    ]
  },
  {
    "id": 706,
    "category": "Trafiksäkerhet",
    "question": "Du står i kö. Varför bör du ha en växel i och bromsljuset tänt?",
    "options": [
      "Det sparar bränsle jämfört med att stå i friläge",
      "Det är ett krav enligt reglerna vid rödljus",
      "Du syns bättre bakåt och kan snabbt köra undan vid fara"
    ],
    "answer": 2,
    "explanation": "Håll koll i speglarna och ha en flyktväg.",
    "licenses": [
      "A"
    ],
    "why": [
      "Det handlar om säkerhet, inte om bränsle.",
      "Det finns inget sådant krav – det är ett säkerhetsråd.",
      null
    ]
  },
  {
    "id": 707,
    "category": "Trafiksäkerhet",
    "question": "Vad bör du tänka på när du kör om en lastbil på motorväg?",
    "options": [
      "Luftvirvlar kan rubba motorcykeln",
      "Lastbilen ser dig alltid i sina speglar",
      "Omkörningen ska ske så långsamt som möjligt"
    ],
    "answer": 0,
    "explanation": "Var beredd på tryck- och sugeffekter när du passerar och lämnar lastbilen.",
    "licenses": [
      "A"
    ],
    "why": [
      null,
      "Lastbilen ser dig inte alltid.",
      "Omkörningen ska ske snabbt och säkert."
    ]
  },
  {
    "id": 708,
    "category": "Trafiksäkerhet",
    "question": "Vad kan vara extra farligt för motorcyklister vid vägarbeten?",
    "options": [
      "Lägre hastighetsgräns än vanligt",
      "Grus, nivåskillnader och hala plåtar",
      "Fler vägmärken och tillfälliga skyltar"
    ],
    "answer": 1,
    "explanation": "Sänk farten och var beredd på ojämnheter och dåligt grepp.",
    "licenses": [
      "A"
    ],
    "why": [
      "En lägre hastighetsgräns är en skyddsåtgärd, inte faran.",
      null,
      "Tillfälliga skyltar är inte farliga i sig – de varnar dig."
    ]
  },
  {
    "id": 709,
    "category": "Trafiksäkerhet",
    "question": "Vad gäller för omkörning med motorcykel?",
    "options": [
      "Den kan göras utan att kontrollera bakåt eftersom MC är snabb",
      "Den får göras i alla korsningar eftersom MC är smal",
      "Den kräver samma noggranna kontroll av sikt och avstånd som med bil"
    ],
    "answer": 2,
    "explanation": "Motorcykeln accelererar snabbt men syns dåligt. Kontrollera framåt, bakåt och döda vinkeln.",
    "licenses": [
      "A"
    ],
    "why": [
      "Du måste alltid kontrollera bakåt.",
      "Omkörning i korsning är normalt förbjuden.",
      null
    ]
  },
  {
    "id": 710,
    "category": "Trafiksäkerhet",
    "question": "Vilket avstånd till framförvarande bör du hålla på motorcykel?",
    "options": [
      "Minst cirka 3 sekunder, mer vid dåligt väglag",
      "Cirka 1 sekund eftersom motorcykeln bromsar bättre",
      "Så nära att du ligger i läskydd bakom"
    ],
    "answer": 0,
    "explanation": "Motorcykeln behöver ofta lika lång eller längre bromssträcka än en bil.",
    "licenses": [
      "A"
    ],
    "why": [
      null,
      "1 sekund är för kort.",
      "Läskydd ger för kort avstånd."
    ]
  },
  {
    "id": 711,
    "category": "Personliga förutsättningar",
    "question": "Varför bör du köra extra försiktigt de första turerna på våren?",
    "options": [
      "Motorcykeln går sämre i varmt väder",
      "Körvanan har minskat under vinteruppehållet",
      "Det är fler poliskontroller under våren"
    ],
    "answer": 1,
    "explanation": "Ta det lugnt tills känslan för bromsar och kurvor har kommit tillbaka.",
    "licenses": [
      "A"
    ],
    "why": [
      "Varmt väder gör inte motorcykeln sämre.",
      null,
      "Poliskontroller är inte skälet – din körvana är det."
    ]
  },
  {
    "id": 712,
    "category": "Personliga förutsättningar",
    "question": "Du har köpt en ny, starkare motorcykel. Hur gör du?",
    "options": [
      "Kör som vanligt, skillnaden är liten",
      "Testar toppfarten direkt",
      "Lär känna den gradvis i lugn miljö"
    ],
    "answer": 2,
    "explanation": "Effekt, vikt och bromsar kan skilja mycket mellan modeller.",
    "licenses": [
      "A"
    ],
    "why": [
      "Skillnaden mellan modeller kan vara stor.",
      "Att testa toppfarten på en okänd motorcykel är mycket riskabelt.",
      null
    ]
  },
  {
    "id": 713,
    "category": "Personliga förutsättningar",
    "question": "Varför är det farligt att köra på bakhjulet (wheelie) i trafik?",
    "options": [
      "Du kan tappa kontrollen och styrförmågan helt",
      "Det sliter bara mer på däcken",
      "Det är bara farligt för passageraren"
    ],
    "answer": 0,
    "explanation": "Det är mycket riskabelt och kan räknas som vårdslöshet i trafik.",
    "licenses": [
      "A"
    ],
    "why": [
      null,
      "Det är farligt, inte bara slitage.",
      "Det är farligt för föraren också."
    ]
  },
  {
    "id": 714,
    "category": "Personliga förutsättningar",
    "question": "Hur påverkar alkohol en motorcyklist särskilt?",
    "options": [
      "Inte alls vid små mängder",
      "Balans och koordination försämras, vilket är avgörande på motorcykel",
      "Det gör föraren mer uppmärksam och fokuserad på vägen"
    ],
    "answer": 1,
    "explanation": "Samma promillegränser gäller, men MC-körning kräver extra god balans.",
    "licenses": [
      "A"
    ],
    "why": [
      "Även små mängder påverkar.",
      null,
      "Alkohol gör dig inte mer uppmärksam."
    ]
  },
  {
    "id": 715,
    "category": "Personliga förutsättningar",
    "question": "Vad menas med att fartglädje kan vara en risk?",
    "options": [
      "Att du kör för långsamt och irriterar andra",
      "Att motorn slits fortare av höga varv",
      "Att känslan kan locka dig att ta större risker"
    ],
    "answer": 2,
    "explanation": "Var medveten om dina motiv och välj marginaler före spänning.",
    "licenses": [
      "A"
    ],
    "why": [
      "Fartglädje lockar till högre fart, inte lägre.",
      "Det handlar om förarens beteende, inte om motorns slitage.",
      null
    ]
  },
  {
    "id": 800,
    "category": "Vägmärken",
    "topic": "Parkering",
    "question": "Vilken verksamhet är en lastplats avsedd för?",
    "options": [
      "Lastning eller lossning av tungt eller skrymmande gods",
      "Väntan på en person som handlar",
      "Parkering av alla fordon som är lastbilsregistrerade"
    ],
    "answer": 0,
    "explanation": "Det är verksamheten som avgör: tungt eller skrymmande gods ska lastas eller lossas. Lastplats är ingen allmän vänt- eller parkeringsplats.",
    "licenses": [
      "A",
      "B"
    ],
    "sources": [
      {
        "title": "Transportstyrelsen: C40. Ändamålsplats",
        "url": "https://www.transportstyrelsen.se/sv/vagtrafik/trafikregler-och-vagmarken/vagmarken/forbudsmarken/andamalsplats/"
      }
    ],
    "checkedAt": "2026-12-11",
    "image": "<div class=\"sign-stack\"><img class=\"main-sign\" src=\"assets/road-signs/c40-1.png\" alt=\"Gult märke med texten Lastplats och symbol för förbud att stanna och parkera\" decoding=\"async\"></div>",
    "why": [
      null,
      "Att vänta på någon som handlar är inte lastning eller lossning.",
      "Lastbilsregistrering ger ingen allmän rätt att parkera där."
    ]
  },
  {
    "id": 801,
    "category": "Trafikregler",
    "topic": "Parkering",
    "question": "Du väntar på att en butik ska göra din beställning klar. Får du stå på lastplatsen under väntan om ingen lastning pågår?",
    "options": [
      "Ja, om du sitter kvar bakom ratten",
      "Nej, väntan på en beställning uppfyller inte ändamålet",
      "Ja, om du väntar högst fem minuter"
    ],
    "answer": 1,
    "explanation": "Att sitta kvar gör inte väntan till lastning. Här pågår varken lastning, lossning eller omedelbar på- eller avstigning.",
    "licenses": [
      "A",
      "B"
    ],
    "sources": [
      {
        "title": "Transportstyrelsen: C40. Ändamålsplats",
        "url": "https://www.transportstyrelsen.se/sv/vagtrafik/trafikregler-och-vagmarken/vagmarken/forbudsmarken/andamalsplats/"
      },
      {
        "title": "Trafikförordningen, 3 kap. 54 §",
        "url": "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/trafikforordning-19981276_sfs-1998-1276/"
      }
    ],
    "checkedAt": "2026-12-11",
    "image": "<div class=\"sign-stack\"><img class=\"main-sign\" src=\"assets/road-signs/c40-1.png\" alt=\"Gult märke med texten Lastplats och symbol för förbud att stanna och parkera\" decoding=\"async\"></div>",
    "why": [
      "Att sitta kvar gör inte väntan till lastning.",
      null,
      "Det finns ingen femminutersregel för lastplats."
    ]
  },
  {
    "id": 802,
    "category": "Trafikregler",
    "topic": "Parkering",
    "question": "Du vill släppa av en passagerare på en lastplats. Avstigningen kan ske direkt utan att hindra lastning eller lossning. Är det tillåtet?",
    "options": [
      "Nej, bara lastbilar får någonsin stanna där",
      "Ja, och därefter får du vänta på platsen",
      "Ja, för omedelbar avstigning utan hinder för ändamålet"
    ],
    "answer": 2,
    "explanation": "På- och avstigning är ett uttryckligt undantag på en ändamålsplats om det inte hindrar det angivna ändamålet. Undantaget ger inte rätt att vänta.",
    "licenses": [
      "A",
      "B"
    ],
    "sources": [
      {
        "title": "Trafikförordningen, 3 kap. 54 §",
        "url": "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/trafikforordning-19981276_sfs-1998-1276/"
      }
    ],
    "checkedAt": "2026-12-11",
    "image": "<div class=\"sign-stack\"><img class=\"main-sign\" src=\"assets/road-signs/c40-1.png\" alt=\"Gult märke med texten Lastplats och symbol för förbud att stanna och parkera\" decoding=\"async\"></div>",
    "why": [
      "Även andra fordon får stanna för omedelbar på- och avstigning.",
      "Undantaget ger inte rätt att vänta efteråt.",
      null
    ]
  },
  {
    "id": 803,
    "category": "Trafikregler",
    "topic": "Parkering",
    "question": "Din tänkta avstigning på lastplatsen skulle hindra ett fordon som behöver lossa gods. Vad ska du göra?",
    "options": [
      "Välja en annan tillåten plats för avstigningen",
      "Stanna eftersom passagerare alltid går före gods",
      "Stanna med varningsblinkers tills passageraren är klar"
    ],
    "answer": 0,
    "explanation": "Undantaget för på- och avstigning gäller bara när ändamålet inte hindras. Varningsblinkers ändrar inte den regeln.",
    "licenses": [
      "A",
      "B"
    ],
    "sources": [
      {
        "title": "Trafikförordningen, 3 kap. 54 §",
        "url": "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/trafikforordning-19981276_sfs-1998-1276/"
      }
    ],
    "checkedAt": "2026-12-11",
    "image": "<div class=\"sign-stack\"><img class=\"main-sign\" src=\"assets/road-signs/c40-1.png\" alt=\"Gult märke med texten Lastplats och symbol för förbud att stanna och parkera\" decoding=\"async\"></div>",
    "why": [
      null,
      "Undantaget gäller bara om ändamålet inte hindras.",
      "Varningsblinkers ger inget undantag."
    ]
  },
  {
    "id": 804,
    "category": "Trafikregler",
    "topic": "Parkering",
    "question": "Du kör privatbil och vill vänta på en vän på denna taxiplats. Får du göra det när platsen är tom?",
    "options": [
      "Ja, så länge du flyttar dig om en taxi kommer",
      "Nej, platsen är avsedd för taxitrafik",
      "Ja, om du låter motorn vara igång"
    ],
    "answer": 1,
    "explanation": "En tom taxiplats blir inte en allmän väntplats. Privat väntan uppfyller inte ändamålet och är inte omedelbar påstigning.",
    "licenses": [
      "B"
    ],
    "sources": [
      {
        "title": "Trafikförordningen, 3 kap. 54 §",
        "url": "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/trafikforordning-19981276_sfs-1998-1276/"
      },
      {
        "title": "Transportstyrelsen: C40. Ändamålsplats",
        "url": "https://www.transportstyrelsen.se/sv/vagtrafik/trafikregler-och-vagmarken/vagmarken/forbudsmarken/andamalsplats/"
      }
    ],
    "checkedAt": "2026-12-11",
    "image": "<div class=\"sign-stack\"><img class=\"main-sign\" src=\"assets/road-signs/c40-2.png\" alt=\"Gult märke med texten Taxiplats och symbol för förbud att stanna och parkera\" decoding=\"async\"></div>",
    "why": [
      "Att vara beredd att flytta gör inte väntan tillåten.",
      null,
      "Motorn påverkar inte reglerna."
    ]
  },
  {
    "id": 805,
    "category": "Trafikregler",
    "topic": "Parkering",
    "question": "Du kör privatbil. En passagerare står redan vid taxiplatsen och kan stiga in direkt utan att hindra taxitrafiken. Får du stanna för det?",
    "options": [
      "Nej, påstigning är alltid förbjuden för privatbilar där",
      "Ja, och du får sedan parkera i tio minuter",
      "Ja, för påstigningen om taxiplatsens ändamål inte hindras"
    ],
    "answer": 2,
    "explanation": "Även på en taxiplats utmärkt med C40 får på- och avstigning ske utan hinder för ändamålet. Att vänta eller parkera är något annat.",
    "licenses": [
      "B"
    ],
    "sources": [
      {
        "title": "Trafikförordningen, 3 kap. 54 §",
        "url": "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/trafikforordning-19981276_sfs-1998-1276/"
      }
    ],
    "checkedAt": "2026-12-11",
    "image": "<div class=\"sign-stack\"><img class=\"main-sign\" src=\"assets/road-signs/c40-2.png\" alt=\"Gult märke med texten Taxiplats och symbol för förbud att stanna och parkera\" decoding=\"async\"></div>",
    "why": [
      "Omedelbar påstigning är tillåten om ändamålet inte hindras.",
      "Undantaget ger inte rätt att parkera.",
      null
    ]
  },
  {
    "id": 806,
    "category": "Vägmärken",
    "topic": "Parkering",
    "question": "Vilken gräns för taxiplatsen anger det blå TAXI-märket?",
    "options": [
      "Den bortre gränsen i färdriktningen",
      "Den främre gränsen i färdriktningen",
      "Mittpunkten på taxiplatsen"
    ],
    "answer": 0,
    "explanation": "E23 anger taxiplatsens bortre gräns sett i färdriktningen. Det ska inte förväxlas med det gula märket för ändamålsplats.",
    "licenses": [
      "A",
      "B"
    ],
    "sources": [
      {
        "title": "Transportstyrelsen: E23. Taxi",
        "url": "https://www.transportstyrelsen.se/sv/vagtrafik/trafikregler-och-vagmarken/vagmarken/anvisningsmarken/taxi2/"
      }
    ],
    "checkedAt": "2026-12-11",
    "image": "<div class=\"sign-stack\"><img class=\"main-sign\" src=\"assets/road-signs/e23-1.png\" alt=\"Blått märke med texten TAXI\" decoding=\"async\"></div>",
    "why": [
      null,
      "Märket anger den bortre gränsen, inte den främre.",
      "Märket anger platsens bortre gräns, inte mitten."
    ]
  },
  {
    "id": 807,
    "category": "Vägmärken",
    "topic": "Parkering",
    "question": "Vad innebär detta överstrukna märke?",
    "options": [
      "Parkering är därefter tillåten utan några begränsningar",
      "Lastplatsen upphör här",
      "Lastplatsen gäller bara på natten"
    ],
    "answer": 1,
    "explanation": "C41 avslutar ändamålsplatsen. Andra skyltar och generella regler kan fortfarande begränsa stopp eller parkering efter märket.",
    "licenses": [
      "A",
      "B"
    ],
    "sources": [
      {
        "title": "Transportstyrelsen: C41. Slut på ändamålsplats",
        "url": "https://www.transportstyrelsen.se/sv/vagtrafik/trafikregler-och-vagmarken/vagmarken/forbudsmarken/slut-pa-andamalsplats/"
      },
      {
        "title": "Trafikförordningen, 3 kap. 47 §",
        "url": "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/trafikforordning-19981276_sfs-1998-1276/"
      }
    ],
    "checkedAt": "2026-12-11",
    "image": "<div class=\"sign-stack\"><img class=\"main-sign\" src=\"assets/road-signs/c41-1.png\" alt=\"Märke med överstruken Lastplats\" decoding=\"async\"></div>",
    "why": [
      "Andra regler kan fortfarande begränsa parkering.",
      null,
      "Märket säger inget om tider."
    ]
  },
  {
    "id": 808,
    "category": "Trafikregler",
    "topic": "Parkering",
    "question": "Du vill parkera och gå in i en butik vid märket På och avstigningsplats. Är det tillåtet?",
    "options": [
      "Ja, om ärendet tar mindre än fem minuter",
      "Ja, om ingen passagerare väntar där just nu",
      "Nej, platsen är avsedd för på- och avstigning"
    ],
    "answer": 2,
    "explanation": "En ändamålsplats får användas för det angivna ändamålet. Ett butiksbesök är inte på- eller avstigning.",
    "licenses": [
      "A",
      "B"
    ],
    "sources": [
      {
        "title": "Transportstyrelsen: C40. Ändamålsplats",
        "url": "https://www.transportstyrelsen.se/sv/vagtrafik/trafikregler-och-vagmarken/vagmarken/forbudsmarken/andamalsplats/"
      },
      {
        "title": "Trafikförordningen, 3 kap. 54 §",
        "url": "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/trafikforordning-19981276_sfs-1998-1276/"
      }
    ],
    "checkedAt": "2026-12-11",
    "image": "<div class=\"sign-stack\"><img class=\"main-sign\" src=\"assets/road-signs/c40-6.png\" alt=\"Gult märke med texten På och avstigningsplats\" decoding=\"async\"></div>",
    "why": [
      "Det finns ingen femminutersregel.",
      "Platsen är bara för på- och avstigning.",
      null
    ]
  },
  {
    "id": 809,
    "category": "Trafikregler",
    "topic": "Parkering",
    "question": "Vad behöver du kontrollera när parkeringen har tilläggstavlan Avgift?",
    "options": [
      "Taxan, betalningssättet och övriga villkor som anges på platsen",
      "Bara om det finns en ledig parkeringsruta",
      "Bara vilken avgift som gällde på din förra parkering"
    ],
    "answer": 0,
    "explanation": "Avgift betyder att betalning och övriga villkor följer informationen för den aktuella platsen. Själva tavlan anger inte ett visst belopp.",
    "licenses": [
      "A",
      "B"
    ],
    "sources": [
      {
        "title": "Transportstyrelsen: T16. Avgift",
        "url": "https://www.transportstyrelsen.se/sv/vagtrafik/trafikregler-och-vagmarken/vagmarken/tillaggstavlor/avgift/"
      }
    ],
    "checkedAt": "2026-12-11",
    "image": "<div class=\"sign-stack\"><img class=\"main-sign\" src=\"assets/road-signs/e19-1.png\" alt=\"Blått märke med vitt P\" decoding=\"async\"><img class=\"plate\" src=\"assets/road-signs/t16.png\" alt=\"Blå tilläggstavla med texten Avgift\" decoding=\"async\"></div>",
    "why": [
      null,
      "Avgiften måste också betalas.",
      "Taxan kan skilja sig mellan platser."
    ]
  },
  {
    "id": 810,
    "category": "Trafikregler",
    "topic": "Parkering",
    "question": "Parkeringen är skyltad med Avgift och högst 2 tim. Kan du stå i fyra timmar om du betalar för fyra?",
    "options": [
      "Ja, betalning upphäver alltid tidsgränsen",
      "Nej, betalning förlänger inte den tillåtna parkeringstiden",
      "Ja, om bilen inte hindrar någon"
    ],
    "answer": 1,
    "explanation": "Avgiftskravet och tidsgränsen ska båda följas. Högst två timmar gäller även om betalningssystemet skulle ta emot ett större belopp.",
    "licenses": [
      "A",
      "B"
    ],
    "sources": [
      {
        "title": "Transportstyrelsen: T16. Avgift",
        "url": "https://www.transportstyrelsen.se/sv/vagtrafik/trafikregler-och-vagmarken/vagmarken/tillaggstavlor/avgift/"
      },
      {
        "title": "Transportstyrelsen: T18. Tillåten tid för parkering",
        "url": "https://www.transportstyrelsen.se/sv/vagtrafik/trafikregler-och-vagmarken/vagmarken/tillaggstavlor/tillaten-tid-for-parkering/"
      }
    ],
    "checkedAt": "2026-12-11",
    "image": "<div class=\"sign-stack\"><img class=\"main-sign\" src=\"assets/road-signs/e19-1.png\" alt=\"Blått märke med vitt P\" decoding=\"async\"><img class=\"plate\" src=\"assets/road-signs/t16.png\" alt=\"Blå tilläggstavla med texten Avgift\" decoding=\"async\"><img class=\"plate\" src=\"assets/road-signs/t18.png\" alt=\"Blå tilläggstavla med texten 2 tim\" decoding=\"async\"></div>",
    "why": [
      "Betalning förlänger inte tidsgränsen.",
      null,
      "Tidsgränsen gäller ändå."
    ]
  },
  {
    "id": 811,
    "category": "Trafikregler",
    "topic": "Parkering",
    "question": "Ger din bostadsadress ensam rätt till de särskilda villkoren vid tavlan Boende?",
    "options": [
      "Ja, om du bor på samma gata",
      "Ja, om ditt namn står på dörren i närheten",
      "Nej, det krävs också ett särskilt tillstånd"
    ],
    "answer": 2,
    "explanation": "Boende syftar på boende med särskilt tillstånd. Områdestillhörighet och de villkor som gäller för tillståndet behöver också stämma.",
    "licenses": [
      "A",
      "B"
    ],
    "sources": [
      {
        "title": "Transportstyrelsen: T19. Boende",
        "url": "https://www.transportstyrelsen.se/sv/vagtrafik/trafikregler-och-vagmarken/vagmarken/tillaggstavlor/boende/"
      }
    ],
    "checkedAt": "2026-12-11",
    "image": "<div class=\"sign-stack\"><img class=\"main-sign\" src=\"assets/road-signs/e19-1.png\" alt=\"Blått märke med vitt P\" decoding=\"async\"><img class=\"plate\" src=\"assets/road-signs/t19.png\" alt=\"Blå tilläggstavla med texten Boende\" decoding=\"async\"></div>",
    "why": [
      "Att bo på gatan räcker inte – det krävs ett särskilt tillstånd.",
      "Namnet på dörren räcker inte – det krävs ett särskilt tillstånd.",
      null
    ]
  },
  {
    "id": 812,
    "category": "Trafikregler",
    "topic": "Parkering",
    "question": "Får en bil som bara drivs med bensin parkeras här medan föraren handlar?",
    "options": [
      "Nej, platsen är för fordon som kan laddas externt för framdrivning",
      "Ja, om ingen behöver laddaren just då",
      "Ja, om föraren betalar vanlig parkeringsavgift"
    ],
    "answer": 0,
    "explanation": "T24 under P reserverar parkeringen för externt laddbara fordon. Betalning ger inte ett annat fordon rätt att parkera där.",
    "licenses": [
      "B"
    ],
    "sources": [
      {
        "title": "Transportstyrelsen: T24. Laddplats",
        "url": "https://www.transportstyrelsen.se/sv/vagtrafik/trafikregler-och-vagmarken/vagmarken/tillaggstavlor/laddplats/"
      },
      {
        "title": "Trafikförordningen, 3 kap. 54 §",
        "url": "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/trafikforordning-19981276_sfs-1998-1276/"
      }
    ],
    "checkedAt": "2026-12-11",
    "image": "<div class=\"sign-stack\"><img class=\"main-sign\" src=\"assets/road-signs/e19-1.png\" alt=\"Blått märke med vitt P\" decoding=\"async\"><img class=\"plate\" src=\"assets/road-signs/t24-1.png\" alt=\"Tilläggstavla med bil och laddkontakt\" decoding=\"async\"></div>",
    "why": [
      null,
      "Platsen är för laddbara fordon även när laddaren är ledig.",
      "Betalning ger inte rätt att parkera där."
    ]
  },
  {
    "id": 813,
    "category": "Trafikregler",
    "topic": "Parkering",
    "question": "Du parkerar en laddbar bil vid P och Laddplats. Där anges också högst 2 tim. Vad gäller?",
    "options": [
      "Laddbara bilar får alltid stå kvar tills batteriet är fullt",
      "Bilen ska uppfylla fordonskravet och även följa tvåtimmarsgränsen",
      "Tidsgränsen gäller bara bilar som inte kan laddas"
    ],
    "answer": 1,
    "explanation": "Att bilen får använda laddplatsen innebär inte att övriga parkeringsvillkor försvinner. Läs även eventuella krav på laddning och betalning på platsen.",
    "licenses": [
      "A",
      "B"
    ],
    "sources": [
      {
        "title": "Transportstyrelsen: T24. Laddplats",
        "url": "https://www.transportstyrelsen.se/sv/vagtrafik/trafikregler-och-vagmarken/vagmarken/tillaggstavlor/laddplats/"
      },
      {
        "title": "Transportstyrelsen: T18. Tillåten tid för parkering",
        "url": "https://www.transportstyrelsen.se/sv/vagtrafik/trafikregler-och-vagmarken/vagmarken/tillaggstavlor/tillaten-tid-for-parkering/"
      }
    ],
    "checkedAt": "2026-12-11",
    "image": "<div class=\"sign-stack\"><img class=\"main-sign\" src=\"assets/road-signs/e19-1.png\" alt=\"Blått märke med vitt P\" decoding=\"async\"><img class=\"plate\" src=\"assets/road-signs/t24-1.png\" alt=\"Tilläggstavla med bil och laddkontakt\" decoding=\"async\"><img class=\"plate\" src=\"assets/road-signs/t18.png\" alt=\"Blå tilläggstavla med texten 2 tim\" decoding=\"async\"></div>",
    "why": [
      "Tidsgränsen gäller även laddbara bilar.",
      null,
      "Tidsgränsen gäller alla fordon."
    ]
  },
  {
    "id": 814,
    "category": "Trafikregler",
    "topic": "Parkering",
    "question": "Du parkerar på en kommunal parkering kl. 10.10 en vanlig tisdag. Tavlan kräver P-skiva. Vilken tid ska du ställa in?",
    "options": [
      "10.00",
      "10.10",
      "10.30"
    ],
    "answer": 2,
    "explanation": "P-skivan ställs på närmast följande halvtimme. För ankomst 10.10 blir det 10.30.",
    "licenses": [
      "A",
      "B"
    ],
    "sources": [
      {
        "title": "Trafikförordningen, 3 kap. 49 a §",
        "url": "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/trafikforordning-19981276_sfs-1998-1276/"
      },
      {
        "title": "Transportstyrelsen: T17. Parkeringsskiva",
        "url": "https://www.transportstyrelsen.se/sv/vagtrafik/trafikregler-och-vagmarken/vagmarken/tillaggstavlor/parkeringsskiva/"
      }
    ],
    "checkedAt": "2026-12-11",
    "image": "<div class=\"sign-stack\"><img class=\"main-sign\" src=\"assets/road-signs/e19-1.png\" alt=\"Blått märke med vitt P\" decoding=\"async\"><img class=\"plate\" src=\"assets/road-signs/t17-1.png\" alt=\"Tilläggstavla med parkeringsskiva, 2 tim och 8–17 utan parentes\" decoding=\"async\"></div>",
    "why": [
      "Skivan ställs på närmast följande halvtimme, inte föregående.",
      "Skivan ställs på närmast följande halvtimme.",
      null
    ]
  },
  {
    "id": 815,
    "category": "Trafikregler",
    "topic": "Parkering",
    "question": "Du parkerar kl. 07.20 en vanlig tisdag på en kommunal parkering och ska stå kvar efter kl. 08.00. P-skiva och två timmar gäller 8–17. Vad ställer du skivan på?",
    "options": [
      "08.00",
      "07.30",
      "09.00"
    ],
    "answer": 0,
    "explanation": "Om du parkerar före begränsningens början och ska stå kvar när den börjar, ställer du skivan på starttiden för begränsningen: 08.00.",
    "licenses": [
      "A",
      "B"
    ],
    "sources": [
      {
        "title": "Trafikförordningen, 3 kap. 49 a §",
        "url": "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/trafikforordning-19981276_sfs-1998-1276/"
      },
      {
        "title": "Transportstyrelsen: T17. Parkeringsskiva",
        "url": "https://www.transportstyrelsen.se/sv/vagtrafik/trafikregler-och-vagmarken/vagmarken/tillaggstavlor/parkeringsskiva/"
      }
    ],
    "checkedAt": "2026-12-11",
    "image": "<div class=\"sign-stack\"><img class=\"main-sign\" src=\"assets/road-signs/e19-1.png\" alt=\"Blått märke med vitt P\" decoding=\"async\"><img class=\"plate\" src=\"assets/road-signs/t17-1.png\" alt=\"Tilläggstavla med parkeringsskiva, 2 tim och 8–17 utan parentes\" decoding=\"async\"></div>",
    "why": [
      null,
      "Skivan ställs på starttiden 08.00.",
      "09.00 ger en timme för mycket."
    ]
  },
  {
    "id": 816,
    "category": "Trafikregler",
    "topic": "Parkering",
    "question": "Du anländer kl. 10.10 en vanlig tisdag på denna kommunala parkering och ställer P-skivan rätt. När löper de två timmarna ut?",
    "options": [
      "12.10",
      "12.30",
      "13.00"
    ],
    "answer": 1,
    "explanation": "Skivan ska visa 10.30, närmast följande halvtimme. Två timmar från den angivna tiden blir 12.30, inom tavlans regleringstid 8–17.",
    "licenses": [
      "A",
      "B"
    ],
    "sources": [
      {
        "title": "Trafikförordningen, 3 kap. 49 a §",
        "url": "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/trafikforordning-19981276_sfs-1998-1276/"
      },
      {
        "title": "Transportstyrelsen: T17. Parkeringsskiva",
        "url": "https://www.transportstyrelsen.se/sv/vagtrafik/trafikregler-och-vagmarken/vagmarken/tillaggstavlor/parkeringsskiva/"
      },
      {
        "title": "Transportstyrelsen: T18. Tillåten tid för parkering",
        "url": "https://www.transportstyrelsen.se/sv/vagtrafik/trafikregler-och-vagmarken/vagmarken/tillaggstavlor/tillaten-tid-for-parkering/"
      }
    ],
    "checkedAt": "2026-12-11",
    "image": "<div class=\"sign-stack\"><img class=\"main-sign\" src=\"assets/road-signs/e19-1.png\" alt=\"Blått märke med vitt P\" decoding=\"async\"><img class=\"plate\" src=\"assets/road-signs/t17-1.png\" alt=\"Tilläggstavla med parkeringsskiva, 2 tim och 8–17 utan parentes\" decoding=\"async\"></div>",
    "why": [
      "Skivan visar 10.30, inte 10.10.",
      null,
      "Två timmar från 10.30 är 12.30."
    ]
  },
  {
    "id": 817,
    "category": "Trafikregler",
    "topic": "Parkering",
    "question": "Du står bara mellan kl. 18.00 och 19.00 en vanlig tisdag på denna kommunala parkering. Inga andra villkor är skyltade. Behöver du använda P-skiva enligt tavlan?",
    "options": [
      "Ja, P-skiva krävs alltid dygnet runt",
      "Ja, men skivan ska då visa nästa morgon",
      "Nej, hela parkeringen sker utanför tiden 8–17"
    ],
    "answer": 2,
    "explanation": "P-skiva behöver inte användas när parkeringen helt ligger utanför den tid då tidsbegränsningen gäller. Det förutsätter att inga andra villkor kräver något annat.",
    "licenses": [
      "A",
      "B"
    ],
    "sources": [
      {
        "title": "Trafikförordningen, 3 kap. 49 a §",
        "url": "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/trafikforordning-19981276_sfs-1998-1276/"
      },
      {
        "title": "Transportstyrelsen: T17. Parkeringsskiva",
        "url": "https://www.transportstyrelsen.se/sv/vagtrafik/trafikregler-och-vagmarken/vagmarken/tillaggstavlor/parkeringsskiva/"
      }
    ],
    "checkedAt": "2026-12-11",
    "image": "<div class=\"sign-stack\"><img class=\"main-sign\" src=\"assets/road-signs/e19-1.png\" alt=\"Blått märke med vitt P\" decoding=\"async\"><img class=\"plate\" src=\"assets/road-signs/t17-1.png\" alt=\"Tilläggstavla med parkeringsskiva, 2 tim och 8–17 utan parentes\" decoding=\"async\"></div>",
    "why": [
      "P-skiva krävs bara 8–17.",
      "Skivan behövs inte utanför tiden.",
      null
    ]
  },
  {
    "id": 818,
    "category": "Trafikregler",
    "topic": "Parkering",
    "question": "Gäller just denna tavlas krav på P-skiva kl. 10.00 en lördag som inte är helgdag?",
    "options": [
      "Nej, tiden utan parentes gäller inte vardag före söndag",
      "Ja, tiden utan parentes gäller alla veckodagar",
      "Ja, lördag räknas alltid som en vanlig måndag"
    ],
    "answer": 0,
    "explanation": "Tiden 8–17 är skriven utan parentes. Den gäller vardagar utom vardag före sön- och helgdag; en vanlig lördag hör därför inte till den raden.",
    "licenses": [
      "A",
      "B"
    ],
    "sources": [
      {
        "title": "Transportstyrelsen: T6. Tidsangivelse",
        "url": "https://www.transportstyrelsen.se/sv/vagtrafik/trafikregler-och-vagmarken/vagmarken/tillaggstavlor/tidsangivelse/"
      },
      {
        "title": "Transportstyrelsen: T17. Parkeringsskiva",
        "url": "https://www.transportstyrelsen.se/sv/vagtrafik/trafikregler-och-vagmarken/vagmarken/tillaggstavlor/parkeringsskiva/"
      }
    ],
    "checkedAt": "2026-12-11",
    "image": "<div class=\"sign-stack\"><img class=\"main-sign\" src=\"assets/road-signs/e19-1.png\" alt=\"Blått märke med vitt P\" decoding=\"async\"><img class=\"plate\" src=\"assets/road-signs/t17-1.png\" alt=\"Tilläggstavla med parkeringsskiva, 2 tim och 8–17 utan parentes\" decoding=\"async\"></div>",
    "why": [
      null,
      "Tid utan parentes gäller inte lördag.",
      "Lördag räknas inte som måndag."
    ]
  },
  {
    "id": 819,
    "category": "Vägmärken",
    "topic": "Parkering",
    "question": "Vilken tidsrad på tavlan gäller en vanlig måndag som inte är helgdag eller dag före helgdag?",
    "options": [
      "(8–14) inom parentes",
      "8–17 utan parentes",
      "Den röda raden 8–13"
    ],
    "answer": 1,
    "explanation": "Siffror utan parentes avser vardagar som inte är vardag före sön- eller helgdag.",
    "licenses": [
      "A",
      "B"
    ],
    "sources": [
      {
        "title": "Transportstyrelsen: T6. Tidsangivelse",
        "url": "https://www.transportstyrelsen.se/sv/vagtrafik/trafikregler-och-vagmarken/vagmarken/tillaggstavlor/tidsangivelse/"
      }
    ],
    "checkedAt": "2026-12-11",
    "image": "<div class=\"sign-stack\"><img class=\"main-sign\" src=\"assets/road-signs/e19-1.png\" alt=\"Blått märke med vitt P\" decoding=\"async\"><div class=\"parking-plate\"><span>8–17</span><span>(8–14)</span><span class=\"holiday\">8–13</span></div></div>",
    "why": [
      "Parentesraden gäller vardag före sön- och helgdag.",
      null,
      "Röd rad gäller sön- och helgdag."
    ]
  },
  {
    "id": 820,
    "category": "Vägmärken",
    "topic": "Parkering",
    "question": "Vilken tidsrad gäller en vanlig lördag som inte är helgdag?",
    "options": [
      "8–17 utan parentes",
      "Den röda raden 8–13",
      "(8–14) inom parentes"
    ],
    "answer": 2,
    "explanation": "Parenteserna avser vardag före sön- eller helgdag. En vanlig lördag är vardag före söndag.",
    "licenses": [
      "A",
      "B"
    ],
    "sources": [
      {
        "title": "Transportstyrelsen: T6. Tidsangivelse",
        "url": "https://www.transportstyrelsen.se/sv/vagtrafik/trafikregler-och-vagmarken/vagmarken/tillaggstavlor/tidsangivelse/"
      }
    ],
    "checkedAt": "2026-12-11",
    "image": "<div class=\"sign-stack\"><img class=\"main-sign\" src=\"assets/road-signs/e19-1.png\" alt=\"Blått märke med vitt P\" decoding=\"async\"><div class=\"parking-plate\"><span>8–17</span><span>(8–14)</span><span class=\"holiday\">8–13</span></div></div>",
    "why": [
      "Utan parentes gäller vanlig vardag.",
      "Röd rad gäller sön- och helgdag.",
      null
    ]
  },
  {
    "id": 821,
    "category": "Vägmärken",
    "topic": "Parkering",
    "question": "En fredag är helgdag. Vilken tidsrad gäller då?",
    "options": [
      "Den röda raden 8–13",
      "8–17 eftersom det är en fredag",
      "(8–14) eftersom helgen börjar"
    ],
    "answer": 0,
    "explanation": "Det är dagens egenskap som helgdag som avgör: röda siffror gäller sön- och helgdag, även om helgdagen infaller på en fredag.",
    "licenses": [
      "A",
      "B"
    ],
    "sources": [
      {
        "title": "Transportstyrelsen: T6. Tidsangivelse",
        "url": "https://www.transportstyrelsen.se/sv/vagtrafik/trafikregler-och-vagmarken/vagmarken/tillaggstavlor/tidsangivelse/"
      }
    ],
    "checkedAt": "2026-12-11",
    "image": "<div class=\"sign-stack\"><img class=\"main-sign\" src=\"assets/road-signs/e19-1.png\" alt=\"Blått märke med vitt P\" decoding=\"async\"><div class=\"parking-plate\"><span>8–17</span><span>(8–14)</span><span class=\"holiday\">8–13</span></div></div>",
    "why": [
      null,
      "En helgdag följer röd rad även på fredag.",
      "Parentesraden gäller vardag före helgdag."
    ]
  },
  {
    "id": 822,
    "category": "Vägmärken",
    "topic": "Parkering",
    "question": "En torsdag är vanlig vardag, men fredagen är helgdag. Vilken tidsrad gäller på torsdagen?",
    "options": [
      "8–17 utan parentes",
      "(8–14) inom parentes",
      "Den röda raden 8–13"
    ],
    "answer": 1,
    "explanation": "En vardag före en helgdag följer parentesraden. Parenteser betyder därför inte enbart lördagar.",
    "licenses": [
      "A",
      "B"
    ],
    "sources": [
      {
        "title": "Transportstyrelsen: T6. Tidsangivelse",
        "url": "https://www.transportstyrelsen.se/sv/vagtrafik/trafikregler-och-vagmarken/vagmarken/tillaggstavlor/tidsangivelse/"
      }
    ],
    "checkedAt": "2026-12-11",
    "image": "<div class=\"sign-stack\"><img class=\"main-sign\" src=\"assets/road-signs/e19-1.png\" alt=\"Blått märke med vitt P\" decoding=\"async\"><div class=\"parking-plate\"><span>8–17</span><span>(8–14)</span><span class=\"holiday\">8–13</span></div></div>",
    "why": [
      "Torsdagen är vardag före helgdag.",
      null,
      "Röd rad gäller sön- och helgdag."
    ]
  },
  {
    "id": 823,
    "category": "Trafikregler",
    "topic": "Parkering",
    "question": "Du parkerar kl. 10.15 en vanlig lördag. Ingen P-skiva eller annan reglering gäller. När måste du senast lämna platsen enligt skyltningen?",
    "options": [
      "12.30",
      "14.00",
      "12.15"
    ],
    "answer": 2,
    "explanation": "På lördagen gäller tvåtimmarsgränsen 8–14. Två timmar från 10.15 är 12.15. Utan krav på P-skiva ska ankomsttiden inte avrundas till nästa halvtimme.",
    "licenses": [
      "A",
      "B"
    ],
    "sources": [
      {
        "title": "Transportstyrelsen: T6. Tidsangivelse",
        "url": "https://www.transportstyrelsen.se/sv/vagtrafik/trafikregler-och-vagmarken/vagmarken/tillaggstavlor/tidsangivelse/"
      },
      {
        "title": "Transportstyrelsen: T18. Tillåten tid för parkering",
        "url": "https://www.transportstyrelsen.se/sv/vagtrafik/trafikregler-och-vagmarken/vagmarken/tillaggstavlor/tillaten-tid-for-parkering/"
      }
    ],
    "checkedAt": "2026-12-11",
    "image": "<div class=\"sign-stack\"><img class=\"main-sign\" src=\"assets/road-signs/e19-1.png\" alt=\"Blått märke med vitt P\" decoding=\"async\"><div class=\"parking-plate\"><span>2 tim</span><span>8–17</span><span>(8–14)</span><span class=\"holiday\">8–13</span></div></div>",
    "why": [
      "Utan P-skiva avrundas inte tiden.",
      "14.00 är slutet på tidsperioden, inte gränsen för din parkering.",
      null
    ]
  },
  {
    "id": 824,
    "category": "Trafikregler",
    "topic": "Parkering",
    "question": "Är tvåtimmarsbegränsningen i denna skyltkombination aktiv på söndag kl. 14.00?",
    "options": [
      "Nej, söndagens angivna tidsperiod slutade kl. 13.00",
      "Ja, den gäller alltid till kl. 17.00",
      "Ja, parentesraden gäller till kl. 14.00 på söndagar"
    ],
    "answer": 0,
    "explanation": "Den röda raden gäller söndag och anger 8–13. Kl. 14 är just den skyltade tvåtimmarsbegränsningen inte aktiv. Generella regler och andra eventuella villkor gäller fortfarande.",
    "licenses": [
      "A",
      "B"
    ],
    "sources": [
      {
        "title": "Transportstyrelsen: T6. Tidsangivelse",
        "url": "https://www.transportstyrelsen.se/sv/vagtrafik/trafikregler-och-vagmarken/vagmarken/tillaggstavlor/tidsangivelse/"
      },
      {
        "title": "Transportstyrelsen: T18. Tillåten tid för parkering",
        "url": "https://www.transportstyrelsen.se/sv/vagtrafik/trafikregler-och-vagmarken/vagmarken/tillaggstavlor/tillaten-tid-for-parkering/"
      }
    ],
    "checkedAt": "2026-12-11",
    "image": "<div class=\"sign-stack\"><img class=\"main-sign\" src=\"assets/road-signs/e19-1.png\" alt=\"Blått märke med vitt P\" decoding=\"async\"><div class=\"parking-plate\"><span>2 tim</span><span>8–17</span><span>(8–14)</span><span class=\"holiday\">8–13</span></div></div>",
    "why": [
      null,
      "Söndag följer röd rad.",
      "Parentesraden gäller vardag före helgdag."
    ]
  },
  {
    "id": 825,
    "category": "Trafikregler",
    "topic": "Parkering",
    "question": "Parkeringsförbudet har tilläggstiden 22–6 utan parentes. En vanlig fredag följs av en lördag. Gäller fredagens förbud även kl. 01.00 på lördagen?",
    "options": [
      "Nej, förbudet slutar alltid vid midnatt",
      "Ja, fredagens tidsperiod fortsätter till kl. 06.00",
      "Nej, en tid utan parentes kan aldrig gälla efter midnatt mot lördag"
    ],
    "answer": 1,
    "explanation": "När en tidsperiod går över midnatt fortsätter den påföljande dag. Fredagens period 22–6 omfattar därför lördag kl. 01.00.",
    "licenses": [
      "A",
      "B"
    ],
    "sources": [
      {
        "title": "Transportstyrelsen: T6. Tidsangivelse",
        "url": "https://www.transportstyrelsen.se/sv/vagtrafik/trafikregler-och-vagmarken/vagmarken/tillaggstavlor/tidsangivelse/"
      }
    ],
    "checkedAt": "2026-12-11",
    "image": "<div class=\"sign-stack\"><img class=\"main-sign\" src=\"assets/road-signs/c35-1.png\" alt=\"Blått runt märke med röd kant och ett rött snedstreck\" decoding=\"async\"><div class=\"parking-plate\"><span>22–6</span></div></div>",
    "why": [
      "Tidsperioden fortsätter efter midnatt.",
      null,
      "En tid utan parentes kan fortsätta efter midnatt."
    ]
  },
  {
    "id": 826,
    "category": "Vägmärken",
    "topic": "Parkering",
    "question": "Det är den 15:e. Vad innebär märket på denna sida av vägen?",
    "options": [
      "Parkering är förbjuden endast vid udda husnummer",
      "Parkering är tillåten eftersom datumet är udda",
      "Parkering är förbjuden eftersom datumet är udda"
    ],
    "answer": 2,
    "explanation": "C36 förbjuder parkering på dagar med udda datum på den sida där märket gäller. Det är inte samma märke som datumparkering C38.",
    "licenses": [
      "A",
      "B"
    ],
    "sources": [
      {
        "title": "Transportstyrelsen: C36. Förbud mot att parkera fordon på dag med udda datum",
        "url": "https://www.transportstyrelsen.se/sv/vagtrafik/trafikregler-och-vagmarken/vagmarken/forbudsmarken/forbud-mot-att-parkera-fordon-pa-dag-med-udda-datum/"
      }
    ],
    "checkedAt": "2026-12-11",
    "image": "<div class=\"sign-stack\"><img class=\"main-sign\" src=\"assets/road-signs/c36-1.png\" alt=\"Blått runt märke med röd kant, rött snedstreck och ett vitt lodrätt streck\" decoding=\"async\"></div>",
    "why": [
      "Märket gäller datum, inte husnummer.",
      "Udda datum ger förbud.",
      null
    ]
  },
  {
    "id": 827,
    "category": "Vägmärken",
    "topic": "Parkering",
    "question": "Det är den 16:e. Vad innebär märket på denna sida av vägen?",
    "options": [
      "Parkering är förbjuden eftersom datumet är jämnt",
      "Parkering är förbjuden endast vid jämna husnummer",
      "Parkering är tillåten eftersom datumet är jämnt"
    ],
    "answer": 0,
    "explanation": "C37 förbjuder parkering på dagar med jämnt datum på den sida där märket gäller. Husnumren avgör inte förbudet för just C37.",
    "licenses": [
      "A",
      "B"
    ],
    "sources": [
      {
        "title": "Transportstyrelsen: C37. Förbud mot att parkera fordon på dag med jämnt datum",
        "url": "https://www.transportstyrelsen.se/sv/vagtrafik/trafikregler-och-vagmarken/vagmarken/forbudsmarken/forbud-mot-att-parkera-fordon-pa-dag-med-jamnt-datum/"
      }
    ],
    "checkedAt": "2026-12-11",
    "image": "<div class=\"sign-stack\"><img class=\"main-sign\" src=\"assets/road-signs/c37-1.png\" alt=\"Blått runt märke med röd kant, rött snedstreck och två vita lodräta streck\" decoding=\"async\"></div>",
    "why": [
      null,
      "Märket gäller datum, inte husnummer.",
      "Jämnt datum ger förbud."
    ]
  },
  {
    "id": 828,
    "category": "Trafikregler",
    "topic": "Parkering",
    "question": "Datumparkering gäller utan tidsbegränsning. Det är den 16:e. På vilken sida är parkering förbjuden enligt märket?",
    "options": [
      "Sidan med udda adressnummer",
      "Sidan med jämna adressnummer",
      "Båda sidor oavsett adressnummer"
    ],
    "answer": 1,
    "explanation": "Vid datumparkering är det förbjudet att parkera på den jämna sidan under jämna datum och på den udda sidan under udda datum.",
    "licenses": [
      "A",
      "B"
    ],
    "sources": [
      {
        "title": "Transportstyrelsen: C38. Datumparkering",
        "url": "https://www.transportstyrelsen.se/sv/vagtrafik/trafikregler-och-vagmarken/vagmarken/forbudsmarken/datumparkering/"
      }
    ],
    "checkedAt": "2026-12-11",
    "image": "<div class=\"sign-stack\"><img class=\"main-sign\" src=\"assets/road-signs/c38-1.png\" alt=\"Blått runt märke med röd kant, rött snedstreck och vita tecken I och II\" decoding=\"async\"></div>",
    "why": [
      "Den 16:e är jämnt datum.",
      null,
      "Datumparkering gäller bara en sida."
    ]
  },
  {
    "id": 829,
    "category": "Trafikregler",
    "topic": "Parkering",
    "question": "Datumparkering gäller dygnet runt. Du står vid ett jämnt adressnummer kl. 23.00 den 15:e och tänker stå kvar över natten. Vad behöver du göra?",
    "options": [
      "Stå kvar eftersom datumet vid ankomsten alltid gäller",
      "Flytta först kl. 08.00 oavsett skyltningen",
      "Flytta till en tillåten plats före midnatt"
    ],
    "answer": 2,
    "explanation": "Vid midnatt börjar den 16:e, ett jämnt datum. Då förbjuder datumparkeringen parkering på sidan med jämna adressnummer. Inga begränsade klockslag är angivna i frågan.",
    "licenses": [
      "A",
      "B"
    ],
    "sources": [
      {
        "title": "Transportstyrelsen: C38. Datumparkering",
        "url": "https://www.transportstyrelsen.se/sv/vagtrafik/trafikregler-och-vagmarken/vagmarken/forbudsmarken/datumparkering/"
      }
    ],
    "checkedAt": "2026-12-11",
    "image": "<div class=\"sign-stack\"><img class=\"main-sign\" src=\"assets/road-signs/c38-1.png\" alt=\"Blått runt märke med röd kant, rött snedstreck och vita tecken I och II\" decoding=\"async\"></div>",
    "why": [
      "Datumet ändras vid midnatt.",
      "Det finns ingen 08.00-regel här.",
      null
    ]
  },
  {
    "id": 830,
    "category": "Vägmärken",
    "topic": "Parkering",
    "question": "Vad betyder den nedåtriktade pilen under parkeringsförbudet?",
    "options": [
      "Det skyltade förbudets sträcka slutar här",
      "Förbudet börjar här och fortsätter framåt",
      "Förbudet gäller bara under vägmärket"
    ],
    "answer": 0,
    "explanation": "T11 med pil nedåt anger slutet på den sträcka där angivelsen gäller. Det säger inte att alla andra parkeringsregler upphör.",
    "licenses": [
      "A",
      "B"
    ],
    "sources": [
      {
        "title": "Transportstyrelsen: T11. Utsträckning",
        "url": "https://www.transportstyrelsen.se/sv/vagtrafik/trafikregler-och-vagmarken/vagmarken/tillaggstavlor/utstrackning/"
      }
    ],
    "checkedAt": "2026-12-11",
    "image": "<div class=\"sign-stack\"><img class=\"main-sign\" src=\"assets/road-signs/c35-1.png\" alt=\"Blått runt märke med röd kant och ett rött snedstreck\" decoding=\"async\"><img class=\"plate\" src=\"assets/road-signs/t11-8.png\" alt=\"Gul tilläggstavla med röd kant och svart pil nedåt\" decoding=\"async\"></div>",
    "why": [
      null,
      "Förbudet börjar inte här – pilen nedåt visar var det slutar.",
      "Pilen visar en sträcka, inte bara platsen under märket."
    ]
  },
  {
    "id": 831,
    "category": "Vägmärken",
    "topic": "Parkering",
    "question": "Vad visar pilarna uppåt och nedåt under parkeringsförbudet?",
    "options": [
      "Förbudet gäller på båda sidor av hela vägen",
      "Förbudet gäller både före och efter märket längs vägen",
      "Förbudet gäller endast där stolpen står"
    ],
    "answer": 1,
    "explanation": "Den dubbelriktade pilen visar utsträckning åt båda håll från märket. Parkeringsförbudet gäller fortfarande på den sida av vägen där märket är uppsatt.",
    "licenses": [
      "A",
      "B"
    ],
    "sources": [
      {
        "title": "Transportstyrelsen: T11. Utsträckning",
        "url": "https://www.transportstyrelsen.se/sv/vagtrafik/trafikregler-och-vagmarken/vagmarken/tillaggstavlor/utstrackning/"
      },
      {
        "title": "Transportstyrelsen: C35. Förbud mot att parkera fordon",
        "url": "https://www.transportstyrelsen.se/sv/vagtrafik/trafikregler-och-vagmarken/vagmarken/forbudsmarken/forbud-mot-att-parkera-fordon/"
      }
    ],
    "checkedAt": "2026-12-11",
    "image": "<div class=\"sign-stack\"><img class=\"main-sign\" src=\"assets/road-signs/c35-1.png\" alt=\"Blått runt märke med röd kant och ett rött snedstreck\" decoding=\"async\"><img class=\"plate\" src=\"assets/road-signs/t11-7.png\" alt=\"Gul tilläggstavla med röd kant och svarta pilar uppåt och nedåt\" decoding=\"async\"></div>",
    "why": [
      "Märket gäller bara den sida där det är uppsatt.",
      null,
      "Pilarna visar utsträckning."
    ]
  },
  {
    "id": 832,
    "category": "Vägmärken",
    "topic": "Parkering",
    "question": "Vad visar den vågräta pilen under P-märket?",
    "options": [
      "Du måste alltid svänga höger i nästa korsning",
      "Bara bilar som pekar åt höger får parkera",
      "Parkeringstillåtelsen gäller åt höger från märket"
    ],
    "answer": 2,
    "explanation": "T11 under P anger åt vilket håll parkeringstillåtelsen sträcker sig. Den är inte ett påbud om färdriktning.",
    "licenses": [
      "A",
      "B"
    ],
    "sources": [
      {
        "title": "Transportstyrelsen: T11. Utsträckning",
        "url": "https://www.transportstyrelsen.se/sv/vagtrafik/trafikregler-och-vagmarken/vagmarken/tillaggstavlor/utstrackning/"
      }
    ],
    "checkedAt": "2026-12-11",
    "image": "<div class=\"sign-stack\"><img class=\"main-sign\" src=\"assets/road-signs/e19-1.png\" alt=\"Blått märke med vitt P\" decoding=\"async\"><img class=\"plate\" src=\"assets/road-signs/t11-5.png\" alt=\"Vit tilläggstavla med svart pil åt höger\" decoding=\"async\"></div>",
    "why": [
      "Pilen är inte ett påbud om färdriktning.",
      "Pilen gäller inte bilens riktning.",
      null
    ]
  },
  {
    "id": 833,
    "category": "Trafikregler",
    "topic": "Parkering",
    "question": "Du kör in i ett område med detta märke och passerar sedan en vanlig korsning. Inget slutmärke eller annat tydligt slut finns. Gäller områdets parkeringsförbud fortfarande?",
    "options": [
      "Ja, en vanlig korsning avslutar inte områdesmärket",
      "Nej, alla parkeringsförbud upphör vid första korsningen",
      "Nej, förbudet måste upprepas på varje gata"
    ],
    "answer": 0,
    "explanation": "E20 gäller inom området tills det avslutas eller tydligt upphör. Lokala avvikelser kan skyltas inne i området, men en vanlig korsning avslutar inte i sig området.",
    "licenses": [
      "A",
      "B"
    ],
    "sources": [
      {
        "title": "Transportstyrelsen: E20. Områdesmärke",
        "url": "https://www.transportstyrelsen.se/sv/vagtrafik/trafikregler-och-vagmarken/vagmarken/anvisningsmarken/omradesmarke/"
      }
    ],
    "checkedAt": "2026-12-11",
    "image": "<div class=\"sign-stack\"><img class=\"main-sign\" src=\"assets/road-signs/e20-1.png\" alt=\"Gult områdesmärke med infogat parkeringsförbud\" decoding=\"async\"></div>",
    "why": [
      null,
      "En korsning avslutar inte området.",
      "Förbudet behöver inte upprepas."
    ]
  },
  {
    "id": 834,
    "category": "Trafikregler",
    "topic": "Parkering",
    "question": "Du står stilla och väntar på en vän som ännu inte kommit ut. Du sitter kvar i bilen. Är detta parkering?",
    "options": [
      "Nej, parkering kräver att föraren lämnar bilen",
      "Ja, väntan räknas som parkering även med föraren kvar",
      "Nej, all väntan kortare än fem minuter är stannande"
    ],
    "answer": 1,
    "explanation": "Parkering kan ske med eller utan förare i fordonet. Att vänta på någon som ännu inte är redo att stiga in är inte samma sak som pågående påstigning.",
    "licenses": [
      "B"
    ],
    "sources": [
      {
        "title": "Transportstyrelsen: Stanna och parkera",
        "url": "https://www.transportstyrelsen.se/sv/vagtrafik/trafikregler-och-vagmarken/trafikregler/Generella-trafikregler/Stanna-och-parkera/"
      }
    ],
    "checkedAt": "2026-12-11",
    "why": [
      "Parkering kan ske med föraren kvar.",
      null,
      "Det finns ingen femminutersregel."
    ]
  },
  {
    "id": 835,
    "category": "Trafikregler",
    "topic": "Parkering",
    "question": "Du stannar på en i övrigt tillåten plats och låter en passagerare genast stiga ur. Är själva avstigningen parkering?",
    "options": [
      "Ja, varje stillastående är parkering",
      "Ja, om motorn är avstängd",
      "Nej, pågående avstigning räknas inte som parkering"
    ],
    "answer": 2,
    "explanation": "På- och avstigning undantas från begreppet parkering. Det gör däremot inte ett stopp tillåtet där det finns stoppförbud eller där fara uppstår.",
    "licenses": [
      "A",
      "B"
    ],
    "sources": [
      {
        "title": "Transportstyrelsen: Stanna och parkera",
        "url": "https://www.transportstyrelsen.se/sv/vagtrafik/trafikregler-och-vagmarken/trafikregler/Generella-trafikregler/Stanna-och-parkera/"
      },
      {
        "title": "Trafikförordningen, 3 kap. 47 §",
        "url": "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/trafikforordning-19981276_sfs-1998-1276/"
      }
    ],
    "checkedAt": "2026-12-11",
    "why": [
      "På- och avstigning är inte parkering.",
      "Motorn avgör inte.",
      null
    ]
  },
  {
    "id": 836,
    "category": "Trafikregler",
    "topic": "Parkering",
    "question": "Du ska hämta ett paket och vill stanna vid stoppförbudet med varningsblinkers. Gör varningsblinkers stoppet tillåtet?",
    "options": [
      "Nej, varningsblinkers ger inget undantag för paketärendet",
      "Ja, om du håller dig nära fordonet",
      "Ja, om ärendet går på mindre än en minut"
    ],
    "answer": 0,
    "explanation": "C39 förbjuder både att stanna och parkera. Varningsblinkers ändrar inte skyltningen, och ett vanligt paketärende är inte ett nödstopp.",
    "licenses": [
      "A",
      "B"
    ],
    "sources": [
      {
        "title": "Transportstyrelsen: C39. Förbud mot att stanna och parkera fordon",
        "url": "https://www.transportstyrelsen.se/sv/vagtrafik/trafikregler-och-vagmarken/vagmarken/forbudsmarken/forbud-mot-att-stanna-och-parkera-fordon/"
      }
    ],
    "checkedAt": "2026-12-11",
    "image": "<div class=\"sign-stack\"><img class=\"main-sign\" src=\"assets/road-signs/c39-1.png\" alt=\"Blått runt märke med röd kant och rött kryss\" decoding=\"async\"></div>",
    "why": [
      null,
      "Närhet till fordonet ger inget undantag.",
      "Kort tid ger inget undantag."
    ]
  },
  {
    "id": 837,
    "category": "Trafikregler",
    "topic": "Parkering",
    "question": "Du har betalat parkeringsavgiften, men ett hjul står utanför den markerade parkeringsrutan. Är parkeringen korrekt?",
    "options": [
      "Ja, om mer än halva bilen står i rutan",
      "Nej, inget hjul får stå utanför den markerade platsen",
      "Ja, betalningen gör placeringen tillåten"
    ],
    "answer": 1,
    "explanation": "Ett fordon får inte parkeras med något hjul utanför den markering som anger uppställningsplatsen. Betalning ändrar inte placeringskravet.",
    "licenses": [
      "B"
    ],
    "sources": [
      {
        "title": "Trafikförordningen, 3 kap. 49 §",
        "url": "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/trafikforordning-19981276_sfs-1998-1276/"
      }
    ],
    "checkedAt": "2026-12-11",
    "why": [
      "Inget hjul får stå utanför.",
      null,
      "Betalning ändrar inte placeringskravet."
    ]
  },
  {
    "id": 838,
    "category": "Trafikregler",
    "topic": "Parkering",
    "question": "Du har betalat för en parkeringsplats men din bil hindrar en annan parkerad bil från att köras ut. Vad gäller?",
    "options": [
      "Du får stå kvar så länge betalningen gäller",
      "Du får stå kvar om du lämnar ditt telefonnummer",
      "Du måste flytta bilen så att utfarten inte hindras"
    ],
    "answer": 2,
    "explanation": "Parkering får inte hindra tillträde till andra fordon eller göra att de inte kan lämna platsen. Ett telefonnummer eller betald avgift ersätter inte det kravet.",
    "licenses": [
      "B"
    ],
    "sources": [
      {
        "title": "Trafikförordningen, 3 kap. 49 §",
        "url": "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/trafikforordning-19981276_sfs-1998-1276/"
      }
    ],
    "checkedAt": "2026-12-11",
    "why": [
      "Betalning ger inte rätt att hindra andra.",
      "Telefonnummer ger inte rätt att hindra andra.",
      null
    ]
  },
  {
    "id": 839,
    "category": "Trafikregler",
    "topic": "Parkering",
    "question": "Du använder en personbil för att omedelbart lossa en tung, skrymmande möbel på en lastplats. Kräver just Lastplats-märket att fordonet är en lastbil?",
    "options": [
      "Nej, det är lastningen eller lossningen av godset som är avgörande",
      "Ja, endast lastbilsregistrerade fordon får lossa där",
      "Ja, endast yrkesförare får lossa där"
    ],
    "answer": 0,
    "explanation": "Lastplats anger ändamålet, inte i sig en viss registreringskategori. Även en personbil kan användas för att lasta eller lossa tungt eller skrymmande gods, med övriga regler iakttagna.",
    "licenses": [
      "B"
    ],
    "sources": [
      {
        "title": "Transportstyrelsen: C40. Ändamålsplats",
        "url": "https://www.transportstyrelsen.se/sv/vagtrafik/trafikregler-och-vagmarken/vagmarken/forbudsmarken/andamalsplats/"
      }
    ],
    "checkedAt": "2026-12-11",
    "image": "<div class=\"sign-stack\"><img class=\"main-sign\" src=\"assets/road-signs/c40-1.png\" alt=\"Gult märke med texten Lastplats och symbol för förbud att stanna och parkera\" decoding=\"async\"></div>",
    "why": [
      null,
      "Lastplats kräver inte lastbil.",
      "Lastplats kräver inte yrkesförare."
    ]
  }
];
