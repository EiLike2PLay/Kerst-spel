// ⚠️ SPOILERS: alle vragen van het spel. Speel je zelf mee? Niet lezen!
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
// One big pool for both evenings. The game draws at random and prefers items not yet shown on this device.
// QUESTIONS: a = [right, wrong, wrong, wrong] (shuffled on screen) | tf = true/false | n = whole number, closest wins.
// Source behind each line, checked 2026-12-22. Photos: Wikimedia Commons.
export const GENRES = {
  kerst: "🎄 Kerst", muziek: "🎵 Muziek", film: "🎬 Film & series", sport: "⚽ Sport", games: "🎮 Games & internet",
  wereld: "🌍 Aardrijkskunde", wetenschap: "🔬 Wetenschap", geschiedenis: "🏛️ Geschiedenis", eten: "🍕 Eten",
};

export const QUESTIONS = [
  {"g":"kerst","q":"In welk land ligt Rovaniemi, de 'officiële woonplaats' van de Kerstman?","a":["Finland","Zweden","Noorwegen","IJsland"]},   // visitrovaniemi.fi
  {"g":"kerst","q":"Onder welke plant geef je elkaar met kerst traditioneel een kus?","a":["Maretak","Hulst","Klimop","Kerstster"]},   // kew.org
  {"g":"kerst","q":"Wie schreef het beroemde kerstverhaal 'A Christmas Carol'?","a":["Charles Dickens","Roald Dahl","Mark Twain","Jules Verne"]},   // dickensmuseum.com
  {"g":"kerst","q":"Welk duo bracht in 1984 'Last Christmas' uit?","a":["Wham!","Pet Shop Boys","Eurythmics","Modern Talking"]},   // officialcharts.com
  {"g":"kerst","q":"In welk seizoen vieren ze kerst in Australië?","a":["Zomer","Winter","Herfst","Lente"]},   // australia.com
  {"g":"kerst","q":"In welk ballet krijgt een meisje met kerst een houten soldaat, die 's nachts tot leven komt?","a":["De Notenkraker","Het Zwanenmeer","Doornroosje","Assepoester"]},   // nycballet.com
  {"g":"kerst","q":"Hoe noemen Britten tweede kerstdag?","a":["Boxing Day","Second Christmas","Gift Day","Pudding Day"]},   // gov.uk
  {"g":"kerst","q":"Welke kerstplant met vaak rode bladeren komt oorspronkelijk uit Mexico?","a":["Kerstster","Kerstroos","Hulst","Amaryllis"]},   // rhs.org.uk
  {"g":"kerst","q":"Hoeveel armen heeft een klassieke stervormige sneeuwvlok?","a":["6","5","8","4"]},   // noaa.gov
  {"g":"kerst","q":"Rond 21 december is de dag in Nederland het kortst.","tf":true},   // knmi.nl
  {"g":"kerst","q":"Het liedje 'Jingle Bells' had eerst een andere titel.","tf":true},   // loc.gov
  {"g":"kerst","q":"IJsberen en pinguïns leven in het wild samen op de Zuidpool.","tf":false},   // wwf.nl
  {"g":"kerst","q":"Bij rendieren hebben alleen de mannetjes een gewei.","tf":false},   // nationalzoo.si.edu
  {"g":"kerst","q":"Met kerst 1968 vlogen er drie astronauten rondjes om de maan.","tf":true},   // nasa.gov
  {"g":"kerst","q":"De Kerstman is bedacht door Coca-Cola.","tf":false},   // coca-cola.com
  {"g":"muziek","q":"Met wie zong Lady Gaga in 2018 de hit 'Shallow'?","a":["Bradley Cooper","Bruno Mars","Tony Bennett","Ryan Gosling"]},   // oscars.org
  {"g":"muziek","q":"Uit welke stad kwamen The Beatles?","a":["Liverpool","Londen","Manchester","Birmingham"]},   // visitliverpool.com
  {"g":"muziek","q":"Met welk nummer won ABBA in 1974 het Songfestival?","a":["Waterloo","Dancing Queen","Mamma Mia","Fernando"]},   // eurovision.tv
  {"g":"muziek","q":"Wie was de beroemde zanger van Queen, bekend van 'Bohemian Rhapsody'?","a":["Freddie Mercury","David Bowie","Mick Jagger","Elton John"]},   // rockhall.com
  {"g":"muziek","q":"Welke Nederlandse groep won in 1975 het Songfestival met 'Ding-a-dong'?","a":["Teach-In","Luv'","Pussycat","Mouth & MacNeal"]},   // eurovision.com
  {"g":"muziek","q":"Wie componeerde 'Für Elise'?","a":["Beethoven","Mozart","Bach","Chopin"]},   // beethoven.de
  {"g":"muziek","q":"Welke zanger wordt de 'King of Pop' genoemd?","a":["Michael Jackson","Elvis Presley","Prince","George Michael"]},   // rockhall.com
  {"g":"muziek","q":"Wie zong 'Waka Waka', het lied van het WK voetbal van 2010?","a":["Shakira","Rihanna","Beyoncé","Jennifer Lopez"]},   // fifa.com
  {"g":"muziek","q":"Hoe heet het liedje waarmee Joost Klein in 2024 meedeed aan het Songfestival?","a":["Europapa","Friesenjung","De Diepte","Birds"]},   // eurovision.com
  {"g":"muziek","q":"Wie componeerde 'De vier jaargetijden'?","a":["Vivaldi","Händel","Verdi","Bach"]},   // classicfm.com
  {"g":"muziek","q":"Beethoven was bijna helemaal doof toen hij zijn Negende symfonie afmaakte.","tf":true},   // laphil.com
  {"g":"muziek","q":"Op de hoes van het album 'Abbey Road' steken vier Beatles een zebrapad over.","tf":true},   // abbeyroad.com
  {"g":"muziek","q":"Een saxofoon hoort bij de koperblazers, omdat hij van metaal is.","tf":false},   // yamaha.com
  {"g":"muziek","q":"Anouk won in 2013 het Songfestival met 'Birds'.","tf":false},   // eurovision.com
  {"g":"muziek","q":"Een grote concertharp heeft pedalen.","tf":true},   // philharmonia.co.uk
  {"g":"film","q":"Hoe heet de ruimteheld uit 'Toy Story'?","a":["Buzz Lightyear","Woody","WALL-E","Captain Kirk"]},   // pixar.com
  {"g":"film","q":"Wie regisseerde 'Jurassic Park' uit 1993?","a":["Steven Spielberg","James Cameron","George Lucas","Peter Jackson"]},   // oscars.org
  {"g":"film","q":"Welke kleur heeft het lichtzwaard van Yoda?","a":["Groen","Blauw","Rood","Paars"]},   // starwars.com
  {"g":"film","q":"Wie speelt kapitein Jack Sparrow in 'Pirates of the Caribbean'?","a":["Johnny Depp","Orlando Bloom","Brad Pitt","Tom Cruise"]},   // movies.disney.com
  {"g":"film","q":"Hoe heet de vader van Simba in 'The Lion King'?","a":["Mufasa","Scar","Timon","Rafiki"]},   // movies.disney.com
  {"g":"film","q":"Hoe heet de toverschool van Harry Potter in het Nederlands?","a":["Zweinstein","Klammfels","Beauxbatons","Ilvermorny"]},   // nl.wikipedia.org
  {"g":"film","q":"In welk land zijn de 'The Lord of the Rings'-films opgenomen?","a":["Nieuw-Zeeland","Ierland","IJsland","Schotland"]},   // newzealand.com
  {"g":"film","q":"Hoe heet Dagobert Duck in het Engels?","a":["Scrooge McDuck","Donald Duck","Gladstone Gander","Daddy Duck"]},   // nl.wikipedia.org
  {"g":"film","q":"Wie speelde Erik Lanshof, de hoofdrol in de film 'Soldaat van Oranje' (1977)?","a":["Rutger Hauer","Jeroen Krabbé","Derek de Lint","Huub Stapel"]},   // filmfestival.nl
  {"g":"film","q":"In welke film uit 2001 wil een groene moerasreus zijn moeras terug?","a":["Shrek","Monsters, Inc.","Ice Age","Hulk"]},   // dreamworks.com
  {"g":"film","q":"Nemo uit 'Finding Nemo' is een clownvis.","tf":true},   // pixar.com
  {"g":"film","q":"Walt Disney sprak jarenlang zelf de stem van Mickey Mouse in.","tf":true},   // d23.com
  {"g":"film","q":"De serie 'Friends' speelt zich af in Los Angeles.","tf":false},   // warnerbros.com
  {"g":"film","q":"'Toy Story' was de eerste lange bioscoopfilm die helemaal met de computer is gemaakt.","tf":true},   // oscars.org
  {"g":"film","q":"Daniel Craig was de eerste acteur die James Bond speelde in de bioscoop.","tf":false},   // 007.com
  {"g":"sport","q":"Hoeveel spelers van één team staan er bij volleybal in het veld?","a":["6","5","7","8"]},   // nevobo.nl
  {"g":"sport","q":"Op welke ondergrond spelen ze het tennistoernooi Wimbledon?","a":["Gras","Gravel","Hardcourt","Tapijt"]},   // wimbledon.com
  {"g":"sport","q":"Welke Nederlandse voetballer is wereldberoemd met rugnummer 14?","a":["Johan Cruijff","Marco van Basten","Ruud Gullit","Dennis Bergkamp"]},   // ajax.nl
  {"g":"sport","q":"Wie maakte in de EK-finale van 1988 de beroemde volley voor Oranje?","a":["Marco van Basten","Ruud Gullit","Frank Rijkaard","Ronald Koeman"]},   // uefa.com
  {"g":"sport","q":"Op welk turntoestel won Epke Zonderland in 2012 olympisch goud?","a":["Rekstok","Ringen","Brug","Paard voltige"]},   // olympics.com
  {"g":"sport","q":"Bij welke sport sla je een shuttle over het net?","a":["Badminton","Tennis","Squash","Padel"]},   // bwfbadminton.com
  {"g":"sport","q":"Welke kleur zit níet in de olympische ringen?","a":["Paars","Geel","Zwart","Groen"]},   // olympics.com
  {"g":"sport","q":"In welke stad waren in 1896 de eerste moderne Olympische Spelen?","a":["Athene","Parijs","Londen","Rome"]},   // olympics.com
  {"g":"sport","q":"Wie won op vijf Winterspelen op rij olympisch goud bij het schaatsen?","a":["Ireen Wüst","Sven Kramer","Marianne Timmer","Jorien ter Mors"]},   // nocnsf.nl
  {"g":"sport","q":"Hoeveel holes heeft een volledige golfbaan?","a":["18","9","12","21"]},   // randa.org
  {"g":"sport","q":"In 1928 waren de Olympische Zomerspelen in Amsterdam.","tf":true},   // olympics.com
  {"g":"sport","q":"Bij snooker levert de zwarte bal de meeste punten op.","tf":true},   // wst.tv
  {"g":"sport","q":"Een voetbalkeeper mag de bal overal op het veld met de handen pakken.","tf":false},   // theifab.com
  {"g":"sport","q":"Bij judo begin je als beginner met een zwarte band.","tf":false},   // jbn.nl
  {"g":"sport","q":"Een game bij tafeltennis gaat tegenwoordig tot 21 punten.","tf":false},   // ittf.com
  {"g":"sport","q":"De Tour de France van 2015 begon in Utrecht.","tf":true},   // uu.nl
  {"g":"games","q":"Hoe heet de broer van Super Mario?","a":["Luigi","Wario","Toad","Yoshi"]},   // mario.nintendo.com
  {"g":"games","q":"Wat voor dier is gameheld Sonic?","a":["Een egel","Een vos","Een kat","Een muis"]},   // sega.com
  {"g":"games","q":"Welk type Pokémon is Pikachu?","a":["Elektrisch","Vuur","Water","Gras"]},   // pokemon.com
  {"g":"games","q":"Hoe heet de held die je bestuurt in de meeste Zelda-games?","a":["Link","Zelda","Ganon","Epona"]},   // museumofplay.org
  {"g":"games","q":"In welk land werd in de jaren 80 het spel Tetris bedacht?","a":["De Sovjet-Unie","Japan","Verenigde Staten","Finland"]},   // tetris.com
  {"g":"games","q":"Uit welk land komt het spel Angry Birds?","a":["Finland","Zweden","Japan","Zuid-Korea"]},   // rovio.com
  {"g":"games","q":"Welke kleur heeft Pac-Man?","a":["Geel","Rood","Blauw","Groen"]},   // museumofplay.org
  {"g":"games","q":"Waar staan de letters QR in 'QR-code' voor?","a":["Quick Response","Quality Reader","Quiz Result","Question Relay"]},   // qrcode.com
  {"g":"games","q":"Wie bedacht in 1989 het World Wide Web?","a":["Tim Berners-Lee","Bill Gates","Steve Jobs","Mark Zuckerberg"]},   // w3.org
  {"g":"games","q":"Welke Nederlandse studio maakte de game 'Horizon Zero Dawn'?","a":["Guerrilla","Ubisoft","Larian","Rockstar"]},   // guerrilla-games.com
  {"g":"games","q":"De allereerste YouTube-video is opgenomen in een dierentuin.","tf":true},   // guinnessworldrecords.com
  {"g":"games","q":"Zoekmachine Google heette in het begin 'BackRub'.","tf":true},   // about.google
  {"g":"games","q":"Bluetooth is genoemd naar een koning uit de Vikingtijd.","tf":true},   // bluetooth.com
  {"g":"games","q":"Minecraft is bedacht door een Japanner.","tf":false},   // minecraft.net
  {"g":"games","q":"De Game Boy was een spelcomputer van Sega.","tf":false},   // nintendo.com
  {"g":"games","q":"WhatsApp is bedacht door Mark Zuckerberg.","tf":false},   // whatsapp.com
  {"g":"wereld","q":"Wat is de hoofdstad van Brazilië?","a":["Brasília","Rio de Janeiro","São Paulo","Salvador"]},   // gov.br
  {"g":"wereld","q":"Wat is de langste rivier van Europa?","a":["De Wolga","De Donau","De Rijn","De Dnjepr"]},   // nasa.gov
  {"g":"wereld","q":"Wat is de hoofdstad van Turkije?","a":["Ankara","Istanbul","Izmir","Antalya"]},   // en.wikipedia.org
  {"g":"wereld","q":"Wat is de hoofdstad van Nieuw-Zeeland?","a":["Wellington","Auckland","Christchurch","Queenstown"]},   // wellington.govt.nz
  {"g":"wereld","q":"In welk land ligt de Kilimanjaro, de hoogste berg van Afrika?","a":["Tanzania","Kenia","Ethiopië","Zuid-Afrika"]},   // whc.unesco.org
  {"g":"wereld","q":"Wat is het grootste eiland ter wereld?","a":["Groenland","Madagaskar","Borneo","Groot-Brittannië"]},   // visitgreenland.com
  {"g":"wereld","q":"In welk land ligt het beroemde Geirangerfjord?","a":["Noorwegen","IJsland","Zweden","Denemarken"]},   // whc.unesco.org
  {"g":"wereld","q":"Wat is het grootste land ter wereld qua oppervlakte?","a":["Rusland","Canada","China","Verenigde Staten"]},   // nationalgeographic.com
  {"g":"wereld","q":"Van welke provincie is Maastricht de hoofdstad?","a":["Limburg","Noord-Brabant","Gelderland","Zeeland"]},   // limburg.nl
  {"g":"wereld","q":"Welk land heeft een rood esdoornblad op de vlag?","a":["Canada","Zwitserland","Oostenrijk","Denemarken"]},   // canada.ca
  {"g":"wereld","q":"Christmas Island (Kersteiland) hoort bij Australië.","tf":true},   // australia.com
  {"g":"wereld","q":"De stad Istanbul ligt in twee werelddelen.","tf":true},   // goturkiye.com
  {"g":"wereld","q":"IJsland is groter dan Groenland.","tf":false},   // visitgreenland.com
  {"g":"wereld","q":"Het hoogste punt van het hele Koninkrijk der Nederlanden ligt op Saba.","tf":true},   // sabatourism.com
  {"g":"wereld","q":"De evenaar loopt door Spanje.","tf":false},   // education.nationalgeographic.org
  {"g":"wereld","q":"In Engeland rijden auto's aan de rechterkant van de weg.","tf":false},   // gov.uk
  {"g":"wetenschap","q":"Hoeveel poten heeft een spin?","a":["8","6","10","12"]},   // australian.museum
  {"g":"wetenschap","q":"Wat is de grootste planeet van ons zonnestelsel?","a":["Jupiter","Saturnus","Neptunus","Aarde"]},   // science.nasa.gov
  {"g":"wetenschap","q":"Wat is het snelste landdier?","a":["Het jachtluipaard","De leeuw","De struisvogel","Het paard"]},   // nationalzoo.si.edu
  {"g":"wetenschap","q":"Wat is het scheikundige symbool van goud?","a":["Au","Go","Ag","Gd"]},   // rsc.org
  {"g":"wetenschap","q":"Welk zoogdier kan echt vliegen?","a":["De vleermuis","De vliegende eekhoorn","De pinguïn","De egel"]},   // doi.gov
  {"g":"wetenschap","q":"Wie ontdekte in 1928 penicilline?","a":["Alexander Fleming","Louis Pasteur","Isaac Newton","Charles Darwin"]},   // nobelprize.org
  {"g":"wetenschap","q":"Welke Nederlandse astronaut verbleef in 2004 én in 2012 in ruimtestation ISS?","a":["André Kuipers","Wubbo Ockels","Robbert Dijkgraaf","Govert Schilling"]},   // esa.int
  {"g":"wetenschap","q":"Wat is de grootste vogel ter wereld?","a":["De struisvogel","De emoe","De condor","De albatros"]},   // nationalzoo.si.edu
  {"g":"wetenschap","q":"Welke edelsteen is het hardst?","a":["Diamant","Robijn","Saffier","Smaragd"]},   // gia.edu
  {"g":"wetenschap","q":"Wat meet je met een seismograaf?","a":["Aardbevingen","Luchtdruk","Windkracht","Regenval"]},   // usgs.gov
  {"g":"wetenschap","q":"Zonlicht doet er ongeveer acht minuten over om de aarde te bereiken.","tf":true},   // science.nasa.gov
  {"g":"wetenschap","q":"Een dolfijn is een vis.","tf":false},   // fisheries.noaa.gov
  {"g":"wetenschap","q":"Geluid gaat sneller dan licht.","tf":false},   // weather.gov
  {"g":"wetenschap","q":"IJs drijft, omdat water uitzet als het bevriest.","tf":true},   // usgs.gov
  {"g":"wetenschap","q":"Een mens gebruikt maar 10 procent van zijn hersenen.","tf":false},   // brainfacts.org
  {"g":"geschiedenis","q":"Welke Romeinse stad werd in het jaar 79 bedolven door de vulkaan Vesuvius?","a":["Pompeï","Rome","Napels","Verona"]},   // whc.unesco.org
  {"g":"geschiedenis","q":"Wie kreeg in 1876 het patent op de telefoon?","a":["Alexander Graham Bell","Thomas Edison","Nikola Tesla","Samuel Morse"]},   // loc.gov
  {"g":"geschiedenis","q":"Wie was in 1961 de eerste mens in de ruimte?","a":["Joeri Gagarin","Neil Armstrong","John Glenn","Laika"]},   // esa.int
  {"g":"geschiedenis","q":"Van welke farao werd in 1922 het bijna ongeschonden graf ontdekt?","a":["Toetanchamon","Cleopatra","Ramses II","Cheops"]},   // metmuseum.org
  {"g":"geschiedenis","q":"Waar staat de V voor in VOC, de beroemde handelscompagnie?","a":["Verenigde","Vrije","Vlaamse","Vaderlandse"]},   // nationaalarchief.nl
  {"g":"geschiedenis","q":"Welke zeeheld leidde in 1667 de beroemde Tocht naar Chatham?","a":["Michiel de Ruyter","Piet Hein","Maarten Tromp","Willem Barentsz"]},   // hetscheepvaartmuseum.nl
  {"g":"geschiedenis","q":"Wie was de eerste president van de Verenigde Staten?","a":["George Washington","Abraham Lincoln","Thomas Jefferson","Benjamin Franklin"]},   // mountvernon.org
  {"g":"geschiedenis","q":"Op welk eiland overwinterde Willem Barentsz in 1596 in een houten huis?","a":["Nova Zembla","Spitsbergen","Groenland","IJsland"]},   // nationaalarchief.nl
  {"g":"geschiedenis","q":"Welke taal spraken de oude Romeinen?","a":["Latijn","Italiaans","Grieks","Spaans"]},   // canonvannederland.nl
  {"g":"geschiedenis","q":"Wie schilderde de beroemde 'Zonnebloemen' in een vaas?","a":["Vincent van Gogh","Claude Monet","Piet Mondriaan","Pablo Picasso"]},   // vangoghmuseum.nl
  {"g":"geschiedenis","q":"Vikingen droegen in het gevecht helmen met hoorns.","tf":false},   // en.natmus.dk
  {"g":"geschiedenis","q":"New York heette vroeger Nieuw-Amsterdam.","tf":true},   // canonvannederland.nl
  {"g":"geschiedenis","q":"De Eiffeltoren zou eigenlijk na 20 jaar weer worden afgebroken.","tf":true},   // toureiffel.paris
  {"g":"geschiedenis","q":"Albert Einstein vond de gloeilamp uit.","tf":false},   // en.wikipedia.org
  {"g":"geschiedenis","q":"De Romeinen zijn nooit in het gebied van Nederland geweest.","tf":false},   // canonvannederland.nl
  {"g":"eten","q":"Van welke peulvrucht maak je hummus?","a":["Kikkererwten","Linzen","Kidneybonen","Doperwten"]},   // voedingscentrum.nl
  {"g":"eten","q":"Van welk fruit worden rozijnen gemaakt?","a":["Druiven","Pruimen","Bosbessen","Vijgen"]},   // en.wikipedia.org
  {"g":"eten","q":"Uit welk land komt feta?","a":["Griekenland","Turkije","Italië","Bulgarije"]},   // eur-lex.europa.eu
  {"g":"eten","q":"Waar wordt tofu van gemaakt?","a":["Sojabonen","Rijst","Koemelk","Kikkererwten"]},   // voedingscentrum.nl
  {"g":"eten","q":"Van welke bloem komt de dure specerij saffraan?","a":["Krokus","Tulp","Roos","Zonnebloem"]},   // pmc.ncbi.nlm.nih.gov
  {"g":"eten","q":"Welke noot zit er in Nutella?","a":["Hazelnoot","Walnoot","Amandel","Cashewnoot"]},   // nutella.com
  {"g":"eten","q":"Welke Nederlandse stad is beroemd als bakermat van de stroopwafel?","a":["Gouda","Alkmaar","Deventer","Delft"]},   // welkomingouda.nl
  {"g":"eten","q":"Welk kruid is de basis van groene pesto?","a":["Basilicum","Peterselie","Munt","Koriander"]},   // italia.it
  {"g":"eten","q":"Van welke groente maak je zuurkool?","a":["Witte kool","Bloemkool","Prei","Andijvie"]},   // en.wikipedia.org
  {"g":"eten","q":"Uit welk land komt kimchi, pittige gefermenteerde kool?","a":["Korea","Vietnam","Thailand","India"]},   // ich.unesco.org
  {"g":"eten","q":"Uit welke Italiaanse stad komt het kerstbrood panettone?","a":["Milaan","Rome","Napels","Venetië"]},   // yesmilano.it
  {"g":"eten","q":"Een pinda is geen echte noot, maar een peulvrucht.","tf":true},   // voedingscentrum.nl
  {"g":"eten","q":"In witte chocolade zit cacaoboter.","tf":true},   // voedingscentrum.nl
  {"g":"eten","q":"Kaneel is de binnenbast van een boom.","tf":true},   // pmc.ncbi.nlm.nih.gov
  {"g":"eten","q":"Groene thee en zwarte thee komen van twee verschillende plantensoorten.","tf":false},   // voedingscentrum.nl
  {"g":"wereld","q":"Hoeveel meter lang is de Golden Gate Bridge, inclusief de opritten?","n":2737},   // goldengate.org
  {"g":"wereld","q":"Hoeveel meter hoog is het Vrijheidsbeeld, van de grond tot de punt van de fakkel?","n":93},   // nps.gov
  {"g":"wereld","q":"Hoeveel graden onder nul (Celsius, afgerond) was de koudste temperatuur ooit gemeten op een weerstation?","n":89},   // wmo.int
  {"g":"wereld","q":"Hoeveel meter diep is het diepste punt van de oceaan ongeveer?","n":10935},   // oceanservice.noaa.gov
  {"g":"wereld","q":"Hoeveel landen zijn er in 2026 lid van de Europese Unie?","n":27},   // european-union.europa.eu
  {"g":"wereld","q":"Hoeveel losse stukjes België liggen er helemaal binnen Nederland, bij Baarle?","n":22},   // en.wikipedia.org
  {"g":"wereld","q":"Hoeveel tijdzones heeft Rusland?","n":11},   // en.wikipedia.org
  {"g":"wereld","q":"Hoeveel meter hoog is de Erasmusbrug in Rotterdam?","n":139},   // nl.wikipedia.org
  {"g":"wereld","q":"Hoeveel meter hoog is de Vaalserberg in Limburg, afgerond?","n":322},   // anwb.nl
  {"g":"wereld","q":"Hoeveel traptreden zijn er tot de klokken van de Big Ben in Londen?","n":334},   // en.wikipedia.org
  {"g":"wetenschap","q":"Hoeveel graden Celsius is het ongeveer aan het oppervlak van de zon?","n":5500},   // science.nasa.gov
  {"g":"wetenschap","q":"Hoeveel nekwervels heeft een giraffe?","n":7},   // animals.sandiegozoo.org
  {"g":"wetenschap","q":"Hoeveel maanden is een Aziatische olifant ongeveer zwanger?","n":22},   // nationalzoo.si.edu
  {"g":"wetenschap","q":"Hoeveel ogen heeft een honingbij?","n":5},   // ucanr.edu
  {"g":"wetenschap","q":"Hoeveel chromosomen zitten er normaal in een menselijke lichaamscel?","n":46},   // genome.gov
  {"g":"wetenschap","q":"Hoeveel kilometer is een rondje om de aarde over de evenaar?","n":40075},   // en.wikipedia.org
  {"g":"wetenschap","q":"Hoeveel elementen staan er in het periodiek systeem?","n":118},   // iupac.org
  {"g":"wetenschap","q":"Hoeveel aardse dagen duurt een jaar op Mars?","n":687},   // science.nasa.gov
  {"g":"wetenschap","q":"Hoeveel keer per dag klopt het hart van een volwassene ongeveer?","n":100000},   // clevelandclinic.org
  {"g":"wetenschap","q":"Hoeveel kilo maanstenen en maanstof namen de Apollo-astronauten in totaal mee naar de aarde?","n":382},   // curator.jsc.nasa.gov
  {"g":"wetenschap","q":"Hoeveel dagen duurt het ongeveer voordat een kippenei uitkomt?","n":21},   // en.wikipedia.org
  {"g":"geschiedenis","q":"Hoeveel seconden duurde de eerste vlucht van de gebroeders Wright in 1903?","n":12},   // nasa.gov
  {"g":"geschiedenis","q":"Hoeveel kilometer lang zijn alle stukken van de Chinese Muur samen, volgens de meting uit 2012?","n":21196},   // chinadaily.com.cn
  {"g":"geschiedenis","q":"In welk jaar werd de VOC opgericht?","n":1602},   // nationaalarchief.nl
  {"g":"geschiedenis","q":"In welk jaar was de eerste officiële tv-uitzending in Nederland?","n":1951},   // nos.nl
  {"g":"geschiedenis","q":"In welk jaar werd Amsterdam voor het eerst genoemd in een officieel document?","n":1275},   // rijksoverheid.nl
  {"g":"geschiedenis","q":"In welk jaar tekende Dick Bruna voor het eerst Nijntje?","n":1955},   // nijntje.nl
  {"g":"sport","q":"Hoeveel centimeter breed is een voetbaldoel, tussen de palen?","n":732},   // theifab.com
  {"g":"sport","q":"Hoeveel centimeter boven de grond hangt de bullseye van een dartbord?","n":173},   // pdc.tv
  {"g":"sport","q":"Hoeveel punten scoor je bij bowlen als je alleen maar strikes gooit?","n":300},   // en.wikipedia.org
  {"g":"sport","q":"Hoeveel doelpunten maakte Johan Cruijff voor het Nederlands elftal?","n":33},   // knvb.nl
  {"g":"sport","q":"In welk jaar was de eerste Tour de France?","n":1903},   // letour.fr
  {"g":"sport","q":"Hoeveel veren zitten er in een officiële badmintonshuttle van veren?","n":16},   // bwfbadminton.com
  {"g":"sport","q":"Hoeveel centimeter dik moet het ijs minimaal zijn voor een Elfstedentocht?","n":15},   // elfstedentocht.frl
  {"g":"games","q":"Hoeveel seconden duurt de allereerste video op YouTube?","n":19},   // en.wikipedia.org
  {"g":"games","q":"Uit hoeveel steentjes bestaat de grote LEGO-set van de Titanic uit 2021?","n":9090},   // brickfanatics.com
  {"g":"games","q":"Hoeveel verschillende Pokémon waren er in de allereerste Pokémon-games?","n":151},   // en.wikipedia.org
  {"g":"games","q":"In welk jaar werd de eerste versie van Tetris gemaakt?","n":1984},   // tetris.com
  {"g":"games","q":"In welk jaar bedacht Ernő Rubik zijn beroemde draaikubus?","n":1974},   // guinnessworldrecords.com
  {"g":"film","q":"Hoeveel Oscars won de film Titanic?","n":11},   // oscars.org
  {"g":"film","q":"Hoeveel afleveringen telt de serie Friends?","n":236},   // en.wikipedia.org
  {"g":"film","q":"Hoeveel James Bond-films telt de officiële reeks van 'Dr. No' tot en met 'No Time to Die'?","n":25},   // en.wikipedia.org
  {"g":"muziek","q":"Hoe oud was Mozart toen zijn eerste muziekstukjes werden opgeschreven?","n":5},   // themorgan.org
  {"g":"muziek","q":"Hoeveel keer won Nederland het Eurovisie Songfestival tot en met 2025?","n":5},   // en.wikipedia.org
  {"g":"muziek","q":"Hoeveel seconden duurt 'Bohemian Rhapsody' van Queen op het album?","n":355},   // en.wikipedia.org
  {"g":"muziek","q":"Hoeveel coupletten heeft het hele Wilhelmus?","n":15},   // koninklijkhuis.nl
  {"g":"muziek","q":"In welk jaar was de allereerste Top 2000 op Radio 2?","n":1999},   // nos.nl
  {"g":"eten","q":"Hoeveel kruiden en specerijen zitten er volgens KFC in het geheime recept?","n":11},   // en.wikipedia.org
  {"g":"eten","q":"Hoeveel gram groente per dag moet je als volwassene minstens eten volgens het Voedingscentrum?","n":250},   // voedingscentrum.nl
  {"g":"eten","q":"Hoeveel kilocalorieën zitten er in één gram vet?","n":9},   // voedingscentrum.nl
  {"g":"eten","q":"In welk jaar werd Coca-Cola voor het eerst verkocht?","n":1886},   // coca-colacompany.com
  {"g":"kerst","q":"Hoeveel cadeaus krijg je in totaal in het liedje 'The Twelve Days of Christmas'?","n":364},   // berekend
  {"g":"kerst","q":"In welk jaar werd de eerste gedrukte kerstkaart gemaakt?","n":1843},   // vam.ac.uk
  {"g":"kerst","q":"In welk jaar werd de beroemde sms 'Merry Christmas' verstuurd, bekend als de eerste sms ooit?","n":1992},   // vodafone.co.uk
  {"g":"kerst","q":"In welk jaar kreeg Christmaseiland zijn naam, omdat een kapitein er op eerste kerstdag langs voer?","n":1643},   // christmasislandnationalpark.gov.au
  {"g":"wetenschap","q":"Op welke planeet ligt de grootste vulkaan van ons zonnestelsel?","a":["Mars","Venus","Aarde","Mercurius"]},
  {"g":"geschiedenis","q":"Wie won de Nobelprijs voor zowel natuurkunde als scheikunde?","a":["Marie Curie","Albert Einstein","Niels Bohr","Alfred Nobel"]},
  {"g":"sport","q":"In welke stad zijn de Olympische Zomerspelen van 2028?","a":["Los Angeles","Brisbane","Madrid","Istanbul"]},
  {"g":"muziek","q":"In welk land was in 1956 het allereerste Eurovisie Songfestival?","a":["Zwitserland","Nederland","Frankrijk","Italië"]},
  {"g":"wetenschap","q":"Een dag op Mars duurt ongeveer even lang als een dag op aarde.","tf":true},
  {"g":"geschiedenis","q":"In het jaar 1900 mochten vrouwen in Nederland al stemmen voor de Tweede Kamer.","tf":false},
  {"g":"games","q":"De naam LEGO komt van Deense woorden die 'speel goed' betekenen.","tf":true},
  {"g":"sport","q":"Een olympische gouden medaille van nu is van puur goud.","tf":false},
  {"g":"sport","q":"Hoeveel meter is een marathon precies?","n":42195},
  {"g":"wetenschap","q":"Hoeveel kilometer is de maan gemiddeld van de aarde?","n":384400},
  {"g":"wereld","q":"Hoeveel meter boven Rotterdam kun je komen op de Euromast?","n":185},
  {"g":"wetenschap","q":"De maan komt elk jaar een heel klein stukje dichter bij de aarde.","tf":false},
  {"g":"geschiedenis","q":"In welk museum hangt de Mona Lisa?","a":["Louvre","Uffizi","Prado","British Museum"]},
  {"g":"muziek","q":"Welk bedrijf bracht in 1963 het cassettebandje uit?","a":["Philips","Sony","Panasonic","Bosch"]},
  {"g":"wetenschap","q":"Hoeveel mensen hebben er tot nu toe op de maan gelopen?","n":12},
  {"g":"wereld","q":"Wat is het kleinste land ter wereld?","a":["Vaticaanstad","Monaco","San Marino","Liechtenstein"]},
  {"g":"wetenschap","q":"Wat is het grootste dier dat voor zover bekend ooit heeft geleefd?","a":["De blauwe vinvis","De T. rex","De Afrikaanse olifant","De potvis"]},
  {"g":"wetenschap","q":"Welke kleur heeft de 'zwarte doos' van een vliegtuig meestal?","a":["Oranje","Zwart","Blauw","Wit"]},
  {"g":"wetenschap","q":"Welk metaal is vloeibaar bij kamertemperatuur?","a":["Kwik","Lood","Tin","Zink"]},
  {"g":"muziek","q":"Hoeveel toetsen heeft een gewone piano?","n":88},
  {"g":"geschiedenis","q":"In welk jaar ging het Sprookjesbos van de Efteling open?","n":1952},
  {"g":"wereld","q":"Hoeveel kilometer lang is de Afsluitdijk?","n":32},
];

// "Waar ter wereld?": photo + coordinates
export const PLACES = [
  {"p":"Molens van Kinderdijk","lat":51.8836,"lon":4.6403,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/KinderdijkMolens02.jpg/1280px-KinderdijkMolens02.jpg"},   // Kinderdijk
  {"p":"Erasmusbrug, Rotterdam","lat":51.9092,"lon":4.4867,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Erasmusbrug%2C_September_2019.jpg/1280px-Erasmusbrug%2C_September_2019.jpg"},   // Erasmusbrug
  {"p":"Kasteel de Haar, Haarzuilens","lat":52.1214,"lon":4.9863,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/De_Haar_castlle.jpg/1280px-De_Haar_castlle.jpg"},   // De Haar Castle
  {"p":"Giethoorn, Overijssel","lat":52.7389,"lon":6.0781,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Giethoorn_Netherlands_flckr05.jpg/1280px-Giethoorn_Netherlands_flckr05.jpg"},   // Giethoorn
  {"p":"Oosterscheldekering, Zeeland","lat":51.604,"lon":3.683,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Deltawerke-Oosterschelde-Sturmflutwehr_Stra%C3%9Fe.jpg/1280px-Deltawerke-Oosterschelde-Sturmflutwehr_Stra%C3%9Fe.jpg"},   // Oosterscheldekering
  {"p":"Zaanse Schans, Zaandam","lat":52.4739,"lon":4.8164,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Zaanstad_Zaanse_Schans_22.jpg/1280px-Zaanstad_Zaanse_Schans_22.jpg"},   // Zaanse Schans
  {"p":"Toren van Pisa, Italië","lat":43.7231,"lon":10.3964,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Putti_Fountain%2C_Pisa_Cathedral_%28Duomo_di_Pisa%29_%28forefront%29%2C_The_Leaning_Tower_of_Pisa_%28background%29%2C_Piazza_dei_Miracoli_%28-Square_of_Miracles-%29._Pisa%2C_Tuscany%2C_Central_Italy-2.jpg/1280px-thumbnail.jpg"},   // Leaning Tower of Pisa
  {"p":"Karelsbrug, Praag","lat":50.0864,"lon":14.4119,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Prague_07-2016_view_from_Lesser_Town_Tower_of_Charles_Bridge_img3.jpg/1280px-Prague_07-2016_view_from_Lesser_Town_Tower_of_Charles_Bridge_img3.jpg"},   // Charles Bridge
  {"p":"Parlementsgebouw, Boedapest","lat":47.5069,"lon":19.0456,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Hungarian_Parliament_Building_from_across_the_Danube%2C_2025-01-11.jpg/1280px-Hungarian_Parliament_Building_from_across_the_Danube%2C_2025-01-11.jpg"},   // Hungarian Parliament Building
  {"p":"Giant's Causeway, Noord-Ierland","lat":55.2408,"lon":-6.5117,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Causeway-code_poet-4.jpg/1280px-Causeway-code_poet-4.jpg"},   // Giant's Causeway
  {"p":"Kliffen van Moher, Ierland","lat":52.9718,"lon":-9.4263,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Cliffs-Of-Moher-OBriens-From-South.JPG/1280px-Cliffs-Of-Moher-OBriens-From-South.JPG"},   // Cliffs of Moher
  {"p":"Meteora, Griekenland","lat":39.7142,"lon":21.6311,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Meteora%27s_monastery_2.jpg/1280px-Meteora%27s_monastery_2.jpg"},   // Meteora
  {"p":"Pont du Gard, Frankrijk","lat":43.9472,"lon":4.5356,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Pont_du_Gard_BLS.jpg/1280px-Pont_du_Gard_BLS.jpg"},   // Pont du Gard
  {"p":"Guggenheim Museum, Bilbao","lat":43.2686,"lon":-2.9339,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Museo_Guggenheim%2C_Bilbao_%2831273245344%29.jpg/1280px-Museo_Guggenheim%2C_Bilbao_%2831273245344%29.jpg"},   // Guggenheim Museum Bilbao
  {"p":"Preikestolen, Noorwegen","lat":58.9867,"lon":6.1875,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Lyse_Fjord_et_Preikestolen.jpg/1280px-Lyse_Fjord_et_Preikestolen.jpg"},   // Preikestolen
  {"p":"Pena-paleis, Sintra (Portugal)","lat":38.7878,"lon":-9.3906,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Sintra_-_Palacio_da_Pena_%2820332995770%29.jpg/1280px-Sintra_-_Palacio_da_Pena_%2820332995770%29.jpg"},   // Pena Palace
  {"p":"Oude Brug, Mostar (Bosnië en Herzegovina)","lat":43.3373,"lon":17.815,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Mostar_Old_Town_Panorama_2007.jpg/1280px-Mostar_Old_Town_Panorama_2007.jpg"},   // Stari Most
  {"p":"Hallstatt, Oostenrijk","lat":47.562,"lon":13.649,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Hallstatt_-_Zentrum_.JPG/1280px-Hallstatt_-_Zentrum_.JPG"},   // Hallstatt
  {"p":"Chinese Muur, China","lat":40.6769,"lon":117.2444,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/The_Great_Wall_of_China_at_Jinshanling-edit.jpg/1280px-The_Great_Wall_of_China_at_Jinshanling-edit.jpg"},   // Great Wall of China
  {"p":"Petronas Towers, Kuala Lumpur","lat":3.1578,"lon":101.7117,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Petronas_Twin_Towers_in_Kuala_Lumpur_%282%29_%2810498382174%29.jpg/1280px-Petronas_Twin_Towers_in_Kuala_Lumpur_%282%29_%2810498382174%29.jpg"},   // Petronas Towers
  {"p":"Ha Long-baai, Vietnam","lat":20.9,"lon":107.2,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Ha_Long_Bay_in_2019.jpg/1280px-Ha_Long_Bay_in_2019.jpg"},   // Hạ Long Bay
  {"p":"Gouden Tempel, Amritsar (India)","lat":31.62,"lon":74.8764,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/The_Golden_Temple_of_Amrithsar_7.jpg/1280px-The_Golden_Temple_of_Amrithsar_7.jpg"},   // Golden Temple
  {"p":"Borobudur, Java (Indonesië)","lat":-7.608,"lon":110.204,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Pradaksina.jpg/1280px-Pradaksina.jpg"},   // Borobudur
  {"p":"Pamukkale, Turkije","lat":37.9239,"lon":29.1233,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Pamukkale%2C_Denizli_2026_68.jpg/1280px-Pamukkale%2C_Denizli_2026_68.jpg"},   // Pamukkale
  {"p":"Tijgersnest-klooster, Bhutan","lat":27.4919,"lon":89.3635,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Paro_Taktsang%2C_Bhutan_%28edited%29.jpg/1280px-Paro_Taktsang%2C_Bhutan_%28edited%29.jpg"},   // Paro Taktsang
  {"p":"Registan, Samarkand (Oezbekistan)","lat":39.6547,"lon":66.9756,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/RegistanSquare_Samarkand.jpg/1280px-RegistanSquare_Samarkand.jpg"},   // Registan
  {"p":"Shirakawa-go, Japan","lat":36.2575,"lon":136.9067,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/ShirakawagoSnow.JPG/1280px-ShirakawagoSnow.JPG"},   // Shirakawa Village
  {"p":"Sigiriya, Sri Lanka","lat":7.9569,"lon":80.7597,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Sigiriya_%28141688197%29.jpeg/1280px-Sigiriya_%28141688197%29.jpeg"},   // Sigiriya
  {"p":"Mount Everest, Nepal/China","lat":27.9883,"lon":86.9253,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Mt._Everest_from_Gokyo_Ri_November_5%2C_2012.jpg/1280px-Mt._Everest_from_Gokyo_Ri_November_5%2C_2012.jpg"},   // Mount Everest
  {"p":"Hawa Mahal, Jaipur (India)","lat":26.9239,"lon":75.8267,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/East_facade_Hawa_Mahal_Jaipur_from_ground_level_%28July_2022%29_-_img_01.jpg/1280px-East_facade_Hawa_Mahal_Jaipur_from_ground_level_%28July_2022%29_-_img_01.jpg"},   // Hawa Mahal
  {"p":"Itsukushima-schrijn, Japan","lat":34.2973,"lon":132.3182,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Itsukushima_Shrine_Torii_Gate_%2813890465459%29.jpg/1280px-Itsukushima_Shrine_Torii_Gate_%2813890465459%29.jpg"},   // Itsukushima Shrine
  {"p":"Aboe Simbel, Egypte","lat":22.3369,"lon":31.6256,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Gro%C3%9Fer_Tempel_%28Abu_Simbel%29_03.jpg/1280px-Gro%C3%9Fer_Tempel_%28Abu_Simbel%29_03.jpg"},   // Abu Simbel
  {"p":"Kilimanjaro, Tanzania","lat":-3.0758,"lon":37.3533,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Kilimanjaro_from_Amboseli.jpg/1280px-Kilimanjaro_from_Amboseli.jpg"},   // Mount Kilimanjaro
  {"p":"Aït-Ben-Haddou, Marokko","lat":31.0472,"lon":-7.1289,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Ksar_A%C3%AFt_Benhaddou%2C_Marocco_%28%D8%A3%D9%8A%D8%AA_%D8%A8%D9%86_%D8%AD%D8%AF%D9%88%D8%8C_%D8%A7%D9%84%D9%85%D8%BA%D8%B1%D8%A8%2C_%E2%B4%B0%E2%B5%A2%E2%B5%9C_%E2%B5%83%E2%B4%B0%E2%B4%B7%E2%B4%B7%E2%B5%93%29.jpg/1280px-Ksar_A%C3%AFt_Benhaddou%2C_Marocco_%28%D8%A3%D9%8A%D8%AA_%D8%A8%D9%86_%D8%AD%D8%AF%D9%88%D8%8C_%D8%A7%D9%84%D9%85%D8%BA%D8%B1%D8%A8%2C_%E2%B4%B0%E2%B5%A2%E2%B5%9C_%E2%B5%83%E2%B4%B0%E2%B4%B7%E2%B4%B7%E2%B5%93%29.jpg"},   // Aït Benhaddou
  {"p":"Grote Moskee, Djenné (Mali)","lat":13.9053,"lon":-4.5556,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Djenne_great_mud_mosque.jpg/1280px-Djenne_great_mud_mosque.jpg"},   // Great Mosque of Djenné
  {"p":"Sint-Joriskerk, Lalibela (Ethiopië)","lat":12.0317,"lon":39.0411,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Lalibela%2C_san_giorgio%2C_esterno_24.jpg/1280px-Lalibela%2C_san_giorgio%2C_esterno_24.jpg"},   // Church of Saint George, Lalibela
  {"p":"Deadvlei, Namibië","lat":-24.7597,"lon":15.2919,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Dead_Vlei_4.jpg/1280px-Dead_Vlei_4.jpg"},   // Deadvlei
  {"p":"Baobablaan, Madagaskar","lat":-20.25,"lon":44.4194,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Adansonia_grandidieri_Pat_Hooper.jpg/1280px-Adansonia_grandidieri_Pat_Hooper.jpg"},   // Avenue of the Baobabs
  {"p":"Le Morne Brabant, Mauritius","lat":-20.4519,"lon":57.3283,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Le_Morne_Peninsula_in_Mauritius_%2853697779236%29.jpg/1280px-Le_Morne_Peninsula_in_Mauritius_%2853697779236%29.jpg"},   // Le Morne Brabant
  {"p":"Amfitheater van El Djem, Tunesië","lat":35.2964,"lon":10.7069,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/The_Amphitheatre_of_El_Jem%2C_built_around_AD_238_in_Thysdrus_in_Africa_Proconsularis%2C_the_estimated_capacity_is_35%2C000%2C_Tunisia_-_52717762494.jpg/1280px-The_Amphitheatre_of_El_Jem%2C_built_around_AD_238_in_Thysdrus_in_Africa_Proconsularis%2C_the_estimated_capacity_is_35%2C000%2C_Tunisia_-_52717762494.jpg"},   // Amphitheatre of El Jem
  {"p":"Monument Valley, VS","lat":36.9833,"lon":-110.1,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Monument_Valley%2C_Utah%2C_USA_%2823611451292%29.jpg/1280px-Monument_Valley%2C_Utah%2C_USA_%2823611451292%29.jpg"},   // Monument Valley
  {"p":"Grand Prismatic Spring, Yellowstone (VS)","lat":44.525,"lon":-110.8381,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Aerial_image_of_Grand_Prismatic_Spring_%28view_from_the_south%29.jpg/1280px-Aerial_image_of_Grand_Prismatic_Spring_%28view_from_the_south%29.jpg"},   // Grand Prismatic Spring
  {"p":"Moraine Lake, Canada","lat":51.3225,"lon":-116.1856,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Moraine_Lake_17092005.jpg/1280px-Moraine_Lake_17092005.jpg"},   // Moraine Lake
  {"p":"Witte Huis, Washington D.C.","lat":38.8977,"lon":-77.0365,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/The_White_House_June_2024.jpg/1280px-The_White_House_June_2024.jpg"},   // White House
  {"p":"Capitool, Havana (Cuba)","lat":23.1353,"lon":-82.3594,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/El_Capitolio_Havana_Cuba.jpg/1280px-El_Capitolio_Havana_Cuba.jpg"},   // National Capitol of Cuba
  {"p":"Teotihuacán, Mexico","lat":19.6925,"lon":-98.8439,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/ZA77_Teotihuac%C3%A1n_edo_de_mex_Herberto_de_la_rosa.jpg/1280px-ZA77_Teotihuac%C3%A1n_edo_de_mex_Herberto_de_la_rosa.jpg"},   // Teotihuacan
  {"p":"Tikal, Guatemala","lat":17.2219,"lon":-89.6236,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Tikal_3.jpg/1280px-Tikal_3.jpg"},   // Tikal
  {"p":"Château Frontenac, Québec (Canada)","lat":46.8119,"lon":-71.205,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Ch%C3%A2teau_Frontenac_02.jpg/1280px-Ch%C3%A2teau_Frontenac_02.jpg"},   // Château Frontenac
  {"p":"Watervallen van Iguaçu, Argentinië/Brazilië","lat":-25.6867,"lon":-54.4447,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Aerial_Foz_de_Igua%C3%A7u_26_Nov_2005.jpg/1280px-Aerial_Foz_de_Igua%C3%A7u_26_Nov_2005.jpg"},   // Iguazu Falls
  {"p":"Perito Moreno-gletsjer, Argentinië","lat":-50.4697,"lon":-73.0322,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Perito_Moreno_Glacier_2023.jpg/1280px-Perito_Moreno_Glacier_2023.jpg"},   // Perito Moreno Glacier
  {"p":"Zoutvlakte van Uyuni, Bolivia","lat":-20.283,"lon":-67.337,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/20170809_Bolivia_1521_Uyuni_sRGB_%2837926739616%29.jpg/1280px-20170809_Bolivia_1521_Uyuni_sRGB_%2837926739616%29.jpg"},   // Salar de Uyuni
  {"p":"Torres del Paine, Chili","lat":-50.98,"lon":-73,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Patagonia-62_%2826027075260%29.jpg/1280px-Patagonia-62_%2826027075260%29.jpg"},   // Torres del Paine National Park
  {"p":"Las Lajas-kerk, Ipiales (Colombia)","lat":0.8055,"lon":-77.586,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Santuario_de_Las_Lajas%2C_Ipiales%2C_Colombia%2C_2015-07-21%2C_DD_21-23_HDR.jpg/1280px-Santuario_de_Las_Lajas%2C_Ipiales%2C_Colombia%2C_2015-07-21%2C_DD_21-23_HDR.jpg"},   // Sanctuary of Las Lajas
  {"p":"Kathedraal van Brasilia, Brazilië","lat":-15.7983,"lon":-47.8756,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Catedral1_Rodrigo_Marfan.jpg/1280px-Catedral1_Rodrigo_Marfan.jpg"},   // Cathedral of Brasília
  {"p":"Rots van Guatapé, Colombia","lat":6.2195,"lon":-75.1792,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Piedra_y_Embalse_del_Pe%C3%B1ol_desde_dron_05.jpg/1280px-Piedra_y_Embalse_del_Pe%C3%B1ol_desde_dron_05.jpg"},   // El Peñón de Guatapé
  {"p":"Twaalf Apostelen, Australië","lat":-38.6658,"lon":143.1044,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/The_Twelve_Apostles_2011.jpg/1280px-The_Twelve_Apostles_2011.jpg"},   // The Twelve Apostles (Victoria)
  {"p":"Milford Sound, Nieuw-Zeeland","lat":-44.6481,"lon":167.9056,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Milford_Sound_%28New_Zealand%29.JPG/1280px-Milford_Sound_%28New_Zealand%29.JPG"},   // Milford Sound
  {"p":"Mount Cook, Nieuw-Zeeland","lat":-43.595,"lon":170.1419,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Hooker_Valley_towards_Aoraki_Mount_Cook_at_sunset.jpg/1280px-Hooker_Valley_towards_Aoraki_Mount_Cook_at_sunset.jpg"},   // Aoraki / Mount Cook
  {"p":"Harbour Bridge, Sydney","lat":-33.8522,"lon":151.2106,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Sydney_Harbour_Bridge-16_October_2025.jpg/1280px-Sydney_Harbour_Bridge-16_October_2025.jpg"},   // Sydney Harbour Bridge
  {"p":"Moeraki Boulders, Nieuw-Zeeland","lat":-45.3453,"lon":170.8261,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Moeraki_Boulders.jpg/1280px-Moeraki_Boulders.jpg"},   // Moeraki Boulders
  {"p":"Stonehenge, Engeland","lat":51.1789,"lon":-1.8261,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Stonehenge2007_07_30.jpg/1280px-Stonehenge2007_07_30.jpg"},
  {"p":"Victoriawatervallen, Zambia/Zimbabwe","lat":-17.9244,"lon":25.8567,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Cataratas_Victoria%2C_Zambia-Zimbabue%2C_2018-07-27%2C_DD_04.jpg/1280px-Cataratas_Victoria%2C_Zambia-Zimbabue%2C_2018-07-27%2C_DD_04.jpg"},
  {"p":"Moai op Paaseiland (Chili)","lat":-27.1258,"lon":-109.2769,"img":"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/AhuTongariki.JPG/1280px-AhuTongariki.JPG"},
];

// "De Bedrieger": the secret word
export const WORDS = ["Slee","Kachel","Zaklamp","Paraplu","Rugzak","Zwembad","Ladder","Trein","Vliegtuig","Tandarts","Kapper","Bibliotheek","Supermarkt","Camping","Tent","Fietsbel","Verkeerslicht","Rotonde","Koelkast","Magnetron","Stofzuiger","Wasmachine","Afwas","Kussen","Dekbed","Wekker","Spiegel","Tandenborstel","Sjaal","Handschoen","Regenlaars","Zonnebril","Pizza","Pindakaas","Hagelslag","Stroopwafel","Erwtensoep","Popcorn","Kauwgom","Watermeloen","Ananas","Champignon","Olifant","Giraffe","Egel","Eekhoorn","Uil","Vleermuis","Schildpad","Goudvis","Voetbal","Schaatsen","Bowlen","Achtbaan","Reuzenrad","Circus","Goochelaar","Piraat","Ridder","Kasteel","Robot","Raket","Vulkaan","Regenboog","Onweer","Woestijn","Eiland","Waterval","Gitaar","Piano","Trommel","Bioscoop","Verjaardag","Ballon","Vuurwerk","Kerstbal","Kerstboom","Schoorsteen","IJsbaan","Sneeuwbal"];

// "Kudde-denken": who = the players are the answers
export const HERD = [
  {"q":"Wat mag echt niet ontbreken op tafel met kerst?","a":["Kaarsen","Stokbrood","Een lekker toetje","Servetten"]},
  {"q":"Wat is het beste broodbeleg?","a":["Kaas","Hagelslag","Pindakaas","Vleeswaren"]},
  {"q":"Wat is het fijnste moment van de dag?","a":["Vroege ochtend","Middag","Avond","Midden in de nacht"]},
  {"q":"Welk huisdier is het leukst?","a":["Hond","Kat","Konijn","Vissen"]},
  {"q":"Wat is het beste frietsausje?","a":["Mayonaise","Ketchup","Curry","Pindasaus"]},
  {"q":"Welke smaak ijs is de beste?","a":["Vanille","Chocola","Aardbei","Citroen"]},
  {"q":"Welk klusje is het vervelendst?","a":["Wc schoonmaken","Afwassen","Stofzuigen","Ramen lappen"]},
  {"q":"Waar heb je het meest een hekel aan?","a":["Regen","Files","Een lege telefoon","Vroeg opstaan"]},
  {"q":"Wat is de lekkerste chips?","a":["Naturel","Paprika","Bolognese","Cheese onion"]},
  {"q":"Welk seizoen is het mooist?","a":["Lente","Zomer","Herfst","Winter"]},
  {"q":"Wat neem je mee naar een onbewoond eiland?","a":["Een mes","Een boot","Een vriend","Een groot boek"]},
  {"q":"Wat is het leukste in een pretpark?","a":["Achtbaan","Wildwaterbaan","Spookhuis","Het eten"]},
  {"q":"Welke pizza kies je?","a":["Margherita","Salami","Hawaï","Vier kazen"]},
  {"q":"Wat doe je als eerste als je wakker wordt?","a":["Telefoon pakken","Plassen","Koffie of thee","Nog even slapen"]},
  {"q":"Welk vervoermiddel is het fijnst?","a":["Auto","Trein","Fiets","Vliegtuig"]},
  {"q":"Wat is het beste bij een film?","a":["Popcorn","Chips","Snoep","Niks, stil zijn"]},
  {"q":"Wat doe je met oud en nieuw het liefst?","a":["Vuurwerk kijken","Oliebollen eten","Spelletjes doen","Vroeg naar bed"]},
  {"q":"Welk geluid is het irritantst?","a":["Smakken","Snurken","Een wekker","Een boor"]},
  {"q":"Wat is het lekkerste ontbijt?","a":["Brood","Yoghurt","Pannenkoeken","Een gekookt ei"]},
  {"q":"Wat zou je kopen met een miljoen?","a":["Een huis","Een wereldreis","Een snelle auto","Niks, sparen"]},
  {"q":"Welk vak was of is het leukst op school?","a":["Gym","Tekenen","Rekenen","Geschiedenis"]},
  {"q":"Welk dier zou je een dag willen zijn?","a":["Adelaar","Dolfijn","Kat","Leeuw"]},
  {"q":"Waar zou je het liefst wonen?","a":["In de stad","Aan zee","In het bos","In de bergen"]},
  {"q":"Wat is de lekkerste soep?","a":["Tomatensoep","Kippensoep","Groentesoep","Uiensoep"]},
  {"q":"Wat vergeet je het vaakst?","a":["Sleutels","Een verjaardag","Een wachtwoord","Een boodschap"]},
  {"q":"Wat is de beste plek op de bank?","a":["De hoek","Het midden","Liggend","Op de grond ervoor"]},
  {"q":"Wat is de engste griezel?","a":["Vampier","Heks","Spook","Zombie"]},
  {"q":"Welk fruit wint altijd?","a":["Aardbei","Banaan","Appel","Mango"]},
  {"q":"Wat is het fijnst als het koud is?","a":["Warme chocomel","Een deken","Een heet bad","De verwarming hoger"]},
  {"q":"Welke sport is het leukst om naar te kijken?","a":["Voetbal","Schaatsen","Tennis","Formule 1"]},
  {"q":"Wat hoort er in de top van de kerstboom?","a":["Een piek","Een ster","Een engel","Helemaal niks"]},
  {"q":"Welke kleur lichtjes is het mooist?","a":["Warm wit","Alle kleuren door elkaar","Blauw","Rood"]},
  {"q":"Wat is het beste aan een sneeuwdag?","a":["Sneeuwballen gooien","Sleeën","Een sneeuwpop maken","Binnen blijven"]},
  {"q":"Wanneer moet de kerstboom weg?","a":["Meteen na kerst","Op nieuwjaarsdag","Begin januari","Hij mag altijd blijven"]},
  {"q":"Wat eet je bij een spelletjesavond?","a":["Borrelnootjes","Kaasblokjes","Bitterballen","Chocola"]},
  {"q":"Wie van ons zou het langst zonder telefoon kunnen?","who":true},
  {"q":"Wie van ons verdwaalt het snelst?","who":true},
  {"q":"Wie van ons kan het slechtst tegen zijn verlies?","who":true},
  {"q":"Wie van ons zou een goede kerstman zijn?","who":true},
  {"q":"Wie van ons kookt het lekkerst?","who":true},
  {"q":"Wie van ons lacht het hardst?","who":true},
  {"q":"Wie van ons zou het eerst schrikken in een spookhuis?","who":true},
  {"q":"Wie van ons danst straks als eerste?","who":true},
  {"q":"Wie van ons overleeft een week in het bos?","who":true},
  {"q":"Wie van ons snoept het meest stiekem?","who":true},
  {"q":"Wie van ons is het vaakst iets kwijt?","who":true},
  {"q":"Wie van ons zou op tv kunnen komen?","who":true},
  {"q":"Wie van ons praat het meest?","who":true},
];

// "Leugenaar!": a true, strange fact with a gap; alt = also counts as the real answer
export const BLUFF = [
  {"q":"In Duitsland maakten ze in de 19e eeuw nepkerstbomen van ___.","a":"ganzenveren","alt":["veren","ganzenveer","vogelveren","groene veren","groene ganzenveren","veertjes","ganzeveren"]},   // atlasobscura.com
  {"q":"In Caracas (Venezuela) gaan mensen in de kersttijd traditioneel op ___ naar de kerk.","a":"rolschaatsen","alt":["rolschaats","skates","skeelers","rollerskates","inlineskates","rolschoenen"]},   // americamagazine.org
  {"q":"In 1965 speelden astronauten in de ruimte 'Jingle Bells' op belletjes en een ___.","a":"mondharmonica","alt":["harmonica","mondorgel","mondharmonicaatje","kleine mondharmonica","mondharmonika"]},   // airandspace.si.edu
  {"q":"In Oaxaca (Mexico) maken mensen elk jaar op 23 december kerststallen van ___.","a":"radijzen","alt":["radijs","radijsjes","uitgesneden radijzen","gesneden radijzen","rode radijzen"]},   // excelsior.com.mx
  {"q":"IJsland heeft dertien kerstmannetjes. Eentje verstopt zich in huis om ___ te stelen.","a":"worsten","alt":["worst","worstjes","worstje","rookworst","rookworsten","gerookte worst"]},   // thjodminjasafn.is
  {"q":"In Italië komt op 6 januari een ___ cadeautjes brengen.","a":"heks","alt":["oude heks","heksje","goede heks","lieve heks","befana","la befana"]},   // en.wikipedia.org
  {"q":"In Polen leggen families op kerstavond ___ onder het tafelkleed.","a":"hooi","alt":["stro","wat hooi","plukje hooi","een plukje hooi","beetje hooi","gras","gedroogd gras"]},   // culture.pl
  {"q":"In Zürich steken ze elk voorjaar een enorme ___ in brand om de winter weg te jagen.","a":"sneeuwpop","alt":["sneeuwman","sneeuw pop","nep sneeuwpop","nepsneeuwpop","sneeuwpop met vuurwerk","böögg"]},   // zuerich.com
  {"q":"Bij de Spaanse kerstloterij worden de winnende nummers gezongen door ___.","a":"schoolkinderen","alt":["kinderen","kids","scholieren","leerlingen","kinderkoor","een kinderkoor","schoolkids"]},   // en.wikipedia.org
  {"q":"In Spanje eten mensen op oudejaarsavond om middernacht precies twaalf ___.","a":"druiven","alt":["druif","druifjes","witte druiven","druivjes"]},   // spain.info
  {"q":"Op Schiphol staat in veel urinoirs een ___ getekend, zodat mannen beter mikken.","a":"vlieg","alt":["vliegje","vliegen","nepvlieg","zwarte vlieg"]},   // thedecisionlab.com
  {"q":"Speelklei van Play-Doh werd eerst verkocht om ___ mee schoon te maken.","a":"behang","alt":["behangpapier","vies behang","muren","de muur","muur","behangsel"]},   // en.wikipedia.org
  {"q":"Boeren laten koeien soms een ___ inslikken, zodat stukjes ijzer geen kwaad kunnen.","a":"magneet","alt":["magneetje","magneten","koemagneet","kooimagneet","pensmagneet"]},   // extension.missouri.edu
  {"q":"In Zwitserland is het verboden om maar één ___ te houden, want alleen is zielig.","a":"cavia","alt":["caviaatje","cavia's","guinees biggetje","huiscavia"]},   // kleintiere-schweiz.ch
  {"q":"Een ezelspinguïn versiert een vrouwtje door haar een ___ te geven.","a":"steentje","alt":["steen","kiezel","kiezelsteen","kiezelsteentje","kiezeltje","mooi steentje","stenen","steentjes"]},   // visitsealife.com
  {"q":"De Nederlandse politie trainde in 2016 ___ om drones uit de lucht te plukken.","a":"roofvogels","alt":["roofvogel","arenden","arend","adelaars","adelaar","zeearenden","zeearend","vogels","valken","haviken"]},   // nos.nl
  {"q":"In 1972 kreeg een astronaut een soort hooikoorts van ___.","a":"maanstof","alt":["stof van de maan","maan stof","maanzand","maanpoeder","maangruis","stof op de maan"]},   // esa.int
  {"q":"In ruimtestation ISS maken ze drinkwater van de ___ van de astronauten.","a":"urine","alt":["plas","pis","plasje","zweet","urine en zweet","zweet en urine"]},   // nasa.gov
  {"q":"In de Finse stad Oulu is elk jaar het WK ___.","a":"luchtgitaar spelen","alt":["luchtgitaar","luchtgitaren","air guitar","airguitar","luchtgitaarspelen"]},   // airguitarworldchampionships.com
  {"q":"In Engeland rennen mensen elk jaar een steile heuvel af achter een rollende ___ aan.","a":"kaas","alt":["kaaswiel","ronde kaas","hele kaas","grote kaas","kazen"]},   // en.wikipedia.org
  {"q":"In het Italiaanse stadje Ivrea bekogelen mensen elkaar elk jaar met ___.","a":"sinaasappels","alt":["sinaasappel","sinaasappelen","sinaasappeltjes","sinasappels"]},   // en.wikipedia.org
  {"q":"In de Thaise stad Lopburi is er elk jaar een groot buffet speciaal voor ___.","a":"apen","alt":["aap","aapjes","makaken","wilde apen"]},   // tatnews.org
  {"q":"In 1932 stuurde Australië soldaten met machinegeweren af op ___, maar dat mislukte.","a":"emoes","alt":["emoe","emu","emu's","emus","loopvogels","grote vogels"]},   // nationalgeographic.com
  {"q":"Het waterijsje op een stokje is in 1905 bedacht door ___.","a":"een kind","alt":["kind","jongen","een jongen","jongetje","een jongetje","kind van elf","jongen van 11","een jongen van elf"]},   // en.wikipedia.org
  {"q":"De magnetron is bedacht doordat er ___ smolt in de zak van een ingenieur.","a":"een chocoladereep","alt":["chocoladereep","chocola","chocolade","reep chocola","een reep chocola","snoepreep","een snoepreep","candybar"]},   // lemelson.mit.edu
  {"q":"Klittenband is bedacht dankzij plantenbolletjes in de vacht van een ___.","a":"hond","alt":["hondje","jachthond","honden"]},   // lemelson.mit.edu
  {"q":"Een Engelse koning had in 1252 een ___ die mocht vissen in de rivier de Theems.","a":"ijsbeer","alt":["witte beer","ijsbeertje","beer","ijsberen"]},   // hrp.org.uk
  {"q":"Volgens een legende valt het Britse koninkrijk als de ___ de Tower of London verlaten.","a":"raven","alt":["raaf","zwarte raven","kraaien","zwarte vogels"]},   // hrp.org.uk
  {"q":"Voordat Lamborghini begon met sportauto's, maakte de oprichter ___.","a":"tractoren","alt":["tractor","trekkers","trekker","tractors","landbouwmachines"]},   // en.wikipedia.org
  {"q":"Peugeot maakte al ___ voordat het merk auto's bouwde.","a":"pepermolens","alt":["pepermolen","pepermolentjes","peper molens","pepermalers","koffiemolens","koffiemolen","zagen","zaagbladen","fietsen"]},   // peugeot-saveurs.com
  {"q":"Aan de laagjes in zijn ___ kun je schatten hoe oud een walvis is.","a":"oorsmeer","alt":["oorwas","oor smeer","oorprop","oorproppen","smeer uit zijn oren"]},   // ocean.si.edu
  {"q":"Dolfijnen roepen elkaar met een eigen ___, een soort naam.","a":"fluitje","alt":["fluit","fluittoon","fluitsignaal","fluitgeluid","fluittoontje","deuntje"]},   // nationalgeographic.com
  {"q":"In Japan kweken boeren vierkante ___, die vooral voor de sier zijn.","a":"watermeloenen","alt":["watermeloen","meloenen","meloen","water meloenen"]},   // en.wikipedia.org
  {"q":"Het eilandland Vanuatu heeft een ___ onder water.","a":"postkantoor","alt":["post kantoor","postkantoortje","brievenbus","postbus","post"]},   // vanuatu.travel
  {"q":"Het eerste product dat ooit met een streepjescode werd gescand, was een pak ___.","a":"kauwgom","alt":["kauwgum","kauwgompjes","kauwgommetjes","juicy fruit","wrigley's"]},   // smithsonianmag.com
  {"q":"De allereerste webcam keek de hele dag naar een ___.","a":"koffiepot","alt":["koffiezetapparaat","koffiekan","koffieautomaat","koffiemachine","koffie pot","pot koffie","koffiezetter"]},   // cl.cam.ac.uk
  {"q":"Het eerste dat op eBay werd verkocht, was een kapotte ___.","a":"laserpointer","alt":["laser","laser pointer","laserpen","laserlampje","laserpennetje"]},   // ebayinc.com
  {"q":"In 1947 haalden technici een ___ uit een computer die het niet goed deed.","a":"mot","alt":["motje","nachtvlinder","dode mot","vlinder","insect"]},   // si.edu
  {"q":"In 1783 vlogen een eend, een haan en een ___ samen in een luchtballon.","a":"schaap","alt":["schaapje","schapen","ooi","ram","lam"]},   // chateauversailles.fr
  {"q":"De klok van de Big Ben wordt op tijd gehouden met ___ op de slinger.","a":"oude muntjes","alt":["munten","muntjes","oude munten","penny's","pennies","penny","oude penny's","geld","kleingeld","muntgeld"]},   // en.wikipedia.org
  {"q":"In 1971 sloeg een astronaut op de maan tegen een ___.","a":"golfbal","alt":["golfballetje","golfballen","golf bal","bal","balletje"]},
  {"q":"In een Schotse dierentuin woont een ___ met de rang van generaal-majoor in de Noorse koninklijke garde.","a":"pinguïn","alt":["koningspinguïn","keizerspinguïn"]},
  {"q":"In 1963 schoot Frankrijk een ___ de ruimte in.","a":"kat","alt":["poes","kater","katje","kitten"]},
];

// "Ken je mij?" ({X} = a player), "Kladkunst" (what to draw), "Verdeel de kamer" (___ = to fill in)
export const KNOW = [
  "Wat zou {X} als eerste kopen met een miljoen?",
  "Waar droomt {X} stiekem van?",
  "Wat doet {X} als niemand kijkt?",
  "Wat neemt {X} mee naar een onbewoond eiland?",
  "Welke superkracht past bij {X}?",
  "Waar kun je {X} ’s nachts voor wakker maken?",
  "Wat zegt {X} veel te vaak?",
  "Waar is {X} stiekem heel goed in?",
  "Waar kan {X} echt niet tegen?",
  "Wat staat er op het T-shirt van {X}?",
  "Welk wereldrecord zou {X} kunnen halen?",
  "Wat ligt er onder het bed van {X}?",
  "Welk dier lijkt op {X}?",
  "Hoe heet het boek over het leven van {X}?",
  "Wat vraagt {X} aan de Kerstman?",
  "Waarom staat {X} op de stoute lijst?",
  "Wat zou {X} doen als burgemeester?",
  "Welk vak zou {X} op school geven?",
  "Waar is {X} bang voor?",
  "Wat verkoopt {X} in een eigen winkel?",
  "Wat is het slechtste cadeau voor {X}?",
  "Wat zoekt {X} vaak op internet?",
  "Hoe zou de hond van {X} heten?",
  "Welke smaak ijs is vernoemd naar {X}?",
  "Waarmee komt {X} op het journaal?",
  "Wat doet {X} als de wifi uitvalt?",
  "Welk beroep past totaal niet bij {X}?",
  "Waarom komt {X} te laat?",
  "Wat eet {X} als er niemand thuis is?",
  "Welke regel zou {X} in huis invoeren?",
  "Wat zou {X} nooit durven?",
  "Waar kan {X} uren over praten?",
  "Wat is de geheime hobby van {X}?",
  "Wat zit er altijd in de tas van {X}?",
  "Hoe wordt {X} wereldberoemd?",
  "Wat zou {X} meenemen in een tijdmachine?",
  "Welk liedje past bij {X}?",
  "Wat zegt {X} tegen een buitenaards wezen?",
  "Wat is het beste excuus van {X}?",
  "Waar moet {X} altijd om lachen?",
  "Wat zou {X} doen als niemand het ooit zou weten?",
  "Welke rol krijgt {X} in een kerstfilm?",
  "Wat is de grootste blunder die {X} kan maken?",
  "Wat doet {X} op een vrije dag?",
  "Hoe ziet {X} eruit over vijftig jaar?",
  "Welke app kan {X} niet missen?",
  "Wat kookt {X} voor het kerstdiner?",
  "Met wie zou {X} een dag willen ruilen?",
];
export const DRAW = [
  "een rendier met rijbewijs",
  "een sneeuwpop op vakantie",
  "een kerstboom die danst",
  "een verliefde oliebol",
  "de Kerstman in de file",
  "een pinguïn bij de kapper",
  "een boze aardappel",
  "een kat die de kerstboom sloopt",
  "een ijsbeer met hoogtevrees",
  "een spook dat bang is",
  "een kip op de motor",
  "een banaan in bad",
  "oma op een skateboard",
  "een vis met een paraplu",
  "een koe op de maan",
  "een slak die haast heeft",
  "een dinosaurus met kiespijn",
  "een cadeau dat wegloopt",
  "een olifant in de lift",
  "een kerstbal met een kater",
  "een robot die verkouden is",
  "een giraf in een kleine auto",
  "een vampier bij de tandarts",
  "een hond die de baas uitlaat",
  "een pizza met beentjes",
  "een octopus die gitaar speelt",
  "een eenhoorn in de sportschool",
  "een zombie op dieet",
  "een varken met vleugels",
  "een krokodil met een beugel",
  "een elf die te laat komt",
  "een schaap zonder wol",
  "een tosti op het strand",
  "een uil met slaap",
  "een kaars die het warm heeft",
  "een piraat die zeeziek is",
  "een muis in een kasteel",
  "een sok die zijn maatje zoekt",
  "een draak die niet kan vuurspuwen",
  "een lama met een stropdas",
  "een wc-rol die ontsnapt",
  "een konijn dat goochelt",
  "een cactus die een knuffel wil",
  "een politieagent op een step",
  "een schildpad met een raket",
  "een kok die alles laat aanbranden",
  "een gans die voetbalt",
  "een beer in een te kleine trui",
  "een toverstaf die kapot is",
  "een aap achter de computer",
  "een stoel die moe is",
  "een astronaut met heimwee",
  "een worm met een hoed",
  "een spin op rolschaatsen",
  "een ober met tien borden",
  "een ridder op een hobbelpaard",
  "een zeemeermin in de bus",
  "een tomaat die huilt",
  "een kameel in de sneeuw",
  "een ballon die bang is voor een egel",
];
export const SPLIT = [
  "Je krijgt een miljoen euro, maar je moet elke dag ___.",
  "Je krijgt gratis boodschappen, maar je moet altijd ___.",
  "Je kunt vliegen, maar alleen als je ___.",
  "Je wordt nooit meer moe, maar je mag nooit meer ___.",
  "Je woont gratis in een kasteel, maar daar ___.",
  "Je wordt wereldberoemd, maar iedereen denkt dat je ___.",
  "Je hebt elk jaar zes maanden vakantie, maar je moet dan ___.",
  "Je kunt met dieren praten, maar ze willen alleen praten over ___.",
  "Je krijgt je droomauto, maar hij ruikt altijd naar ___.",
  "Je hoeft nooit meer te werken, maar je moet voortaan ___.",
  "Je kunt onzichtbaar worden, maar je moet dan ___.",
  "Je eet wat je wilt en blijft gezond, maar alles smaakt naar ___.",
  "Je mag overal gratis naartoe reizen, maar altijd samen met ___.",
  "Je kunt gedachten lezen, maar iedereen weet dan ook ___.",
  "Je wint elk spel, maar je moet na elke winst ___.",
  "Je krijgt een eigen kok, maar die kookt alleen ___.",
  "Je kunt een keer terug in de tijd, maar je neemt altijd ___ mee.",
  "Je krijgt een privévliegtuig, maar de piloot ___.",
  "Je leeft honderd jaar langer, maar zonder ___.",
  "Je hebt altijd het goede antwoord, maar je moet het ___.",
  "Je hoeft nooit meer schoon te maken, maar in je huis woont ook ___.",
  "Je krijgt elke dag een cadeau, maar het is altijd ___.",
  "Je spreekt alle talen, maar je klinkt als ___.",
  "Je mag een dag de baas van Nederland zijn, maar daarna moet je ___.",
  "Je hebt altijd mooi weer, maar je draagt voor altijd ___.",
  "Je krijgt de nieuwste telefoon, maar je achtergrond is altijd ___.",
  "Je kunt in een seconde overal zijn, maar je komt altijd aan zonder ___.",
  "Je slaapt elke nacht heerlijk, maar je droomt altijd over ___.",
  "Je krijgt een zwembad in je tuin, maar het zit vol met ___.",
  "Je bent de beste zanger van de wereld, maar je mag alleen zingen over ___.",
  "Je hebt nooit meer file, maar je rijdt voortaan op ___.",
  "Je krijgt gratis concertkaartjes, maar je zit altijd naast ___.",
  "Je vindt nooit meer een rekening op de mat, maar wel elke dag ___.",
  "Je kunt alles perfect onthouden, maar je vergeet altijd ___.",
  "Je krijgt elke maand een nieuwe garderobe, maar die is gekozen door ___.",
  "Je mag een week op de maan logeren, maar je kamergenoot is ___.",
  "Je hebt altijd een volle batterij, maar je beltoon is ___.",
  "Je krijgt een eigen eiland, maar er is alleen ___.",
  "Het is het hele jaar kerst, maar je moet elke dag ___.",
  "Je wordt de sterkste mens ter wereld, maar je bent bang voor ___.",
];

// "Op de schaal" (left|right), "Neurie-ronde" (titles), "Woordrace" (5 letters, no ij), "Op volgorde" (y = year)
export const SCALES = ["Koud|Heet", "Saai|Spannend", "Goedkoop|Duur", "Ongezond|Gezond", "Lelijk|Mooi", "Stil|Lawaaierig", "Nutteloos|Onmisbaar", "Vies|Lekker", "Zacht|Hard", "Langzaam|Snel", "Klein|Groot", "Makkelijk|Moeilijk", "Ouderwets|Hip", "Onbelangrijk|Belangrijk", "Niet eng|Doodeng", "Slecht cadeau|Topcadeau", "Zeldzaam|Heel gewoon", "Voor kinderen|Voor opa en oma", "Kort|Lang", "Licht|Zwaar", "Stinkt|Ruikt heerlijk", "Droevig|Vrolijk", "Onderschat|Overschat", "Braaf|Stout", "Beste baan|Slechtste baan", "Helemaal geen kerst|Super kerst", "Niet romantisch|Heel romantisch", "Doe je alleen|Doe je samen", "Ontspannend|Stressvol", "Slechte film|Geweldige film", "Kan ik niet zonder|Mag weg", "Niet grappig|Heel grappig", "Gênant|Stoer", "Veilig|Gevaarlijk", "Zomers|Winters", "Droog|Nat", "Slecht idee op de eerste date|Goed idee op de eerste date", "Elke dag|Eens in je leven", "Arm|Rijk", "Plat|Rond", "Slappe held|Superheld", "Smaakt naar niks|Veel smaak", "Dom|Slim", "Onhandig|Handig", "Laag|Hoog"];
export const SONGS = ["Jingle Bells", "Stille nacht", "O denneboom", "We Wish You a Merry Christmas", "Last Christmas", "All I Want for Christmas Is You", "Rudolph the Red-Nosed Reindeer", "Let It Snow", "Feliz Navidad", "White Christmas", "Santa Claus Is Comin’ to Town", "Frosty the Snowman", "Winter Wonderland", "Jingle Bell Rock", "Rockin’ Around the Christmas Tree", "Do They Know It’s Christmas?", "Driving Home for Christmas", "Deck the Halls", "Joy to the World", "The Little Drummer Boy", "Midden in de winternacht", "De herdertjes lagen bij nachte", "Er is een kindeke geboren op aard", "Ere zij God", "Komt allen tezamen", "Happy Xmas (War Is Over)", "Wonderful Christmastime", "It’s Beginning to Look a Lot Like Christmas", "Carol of the Bells", "Flappie", "Sinterklaas kapoentje", "Zie ginds komt de stoomboot", "Zie de maan schijnt", "Hoor de wind waait", "Lang zal ze leven", "Happy Birthday", "Let It Go", "Het Wilhelmus", "Bohemian Rhapsody", "Baby Shark", "We Will Rock You", "Vader Jacob", "Altijd is Kortjakje ziek", "YMCA", "Macarena", "Seven Nation Army", "Dancing Queen", "Dance Monkey"];
export const WORDS5 = ["kaars", "boter", "vuren", "winst", "appel", "brood", "water", "fiets", "stoel", "tafel", "lepel", "beker", "vogel", "paard", "slang", "nacht", "avond", "zomer", "lente", "regen", "storm", "vloer", "keuze", "groen", "zwart", "bruin", "sport", "feest", "kerst", "slaap", "droom", "beest", "wagen", "motor", "trein", "kraan", "plank", "hamer", "zagen", "koken", "taart", "snoep", "peper", "maand", "jaren", "adres", "brief", "kaart", "radio", "video", "piano", "tenor", "hotel", "kamer", "deken", "kleed", "broek", "laars", "sjaal", "knoop", "tante", "jarig", "vrede", "geluk", "prins", "draak", "spook", "toren", "molen", "plant", "bloem", "grond", "steen", "haven", "schip", "beurs", "markt", "ouder", "buurt", "plein", "poort"];
export const EVENTS = [
  ["De eerste mens loopt op de maan", 1969], ["De Berlijnse Muur valt", 1989], ["Het schip de Titanic zinkt", 1912], ["De Eiffeltoren gaat open voor publiek", 1889], ["De eerste iPhone ligt in Amerika in de winkel", 2007], ["De website YouTube wordt opgericht", 2005], ["Facebook gaat online", 2004], ["WhatsApp wordt opgericht", 2009], ["Wikipedia gaat online", 2001], ["Google wordt als bedrijf opgericht", 1998], ["Instagram gaat online", 2010],
  ["Toy Story komt uit in Amerika", 1995], ["Home Alone komt uit in Amerika", 1990], ["Jurassic Park komt uit in Amerika", 1993], ["Frozen komt uit in Amerika", 2013], ["Het eerste boek van Harry Potter komt uit in Engeland", 1997], ["De tekenfilm The Lion King komt uit in Amerika", 1994], ["De eerste Star Wars-film komt uit in Amerika", 1977], ["De eerste lange tekenfilm van Disney, Sneeuwwitje, gaat in première", 1937],
  ["Oranje (mannen) wordt Europees kampioen voetbal", 1988], ["De Oranje Leeuwinnen worden Europees kampioen voetbal", 2017], ["Max Verstappen wordt voor het eerst wereldkampioen Formule 1", 2021], ["Duncan Laurence wint het Songfestival", 2019], ["Teach-In wint het Songfestival voor Nederland", 1975], ["ABBA wint het Songfestival", 1974], ["De eerste moderne Olympische Spelen, in Athene", 1896], ["De Olympische Spelen zijn in Amsterdam", 1928],
  ["De Watersnoodramp in Zeeland", 1953], ["Het laatste gat in de Afsluitdijk wordt gesloten", 1932], ["De vijftiende Elfstedentocht wordt gereden", 1997], ["Beatrix wordt koningin", 1980], ["Willem-Alexander wordt koning", 2013], ["We betalen voor het eerst met euromunten en -biljetten", 2002], ["De VOC wordt opgericht", 1602], ["Rembrandt maakt De Nachtwacht af", 1642], ["Vincent van Gogh wordt geboren", 1853], ["De Efteling opent het Sprookjesbos", 1952], ["Het huidige gebouw van het Rijksmuseum gaat open", 1885],
  ["De Slag bij Waterloo", 1815], ["Columbus komt aan in Amerika", 1492], ["De bestorming van de Bastille in Parijs", 1789], ["De Eerste Wereldoorlog begint", 1914], ["President Kennedy wordt doodgeschoten", 1963], ["Nelson Mandela wordt president van Zuid-Afrika", 1994], ["De kernramp in Tsjernobyl", 1986], ["Het gekloonde schaap Dolly wordt geboren", 1996], ["Joeri Gagarin gaat als eerste mens de ruimte in", 1961],
  ["LEGO vraagt patent aan op het huidige blokje", 1958], ["De eerste Barbie wordt voorgesteld op een speelgoedbeurs in New York", 1959], ["Het spel Pac-Man komt uit", 1980], ["De eerste Game Boy komt uit in Japan", 1989], ["De eerste Pokémon-spellen komen uit in Japan", 1996], ["De volledige versie van Minecraft komt uit", 2011], ["De Nintendo Switch komt uit", 2017],
  ["Disneyland in Californië gaat open", 1955], ["Disneyland Parijs gaat open (toen nog Euro Disney)", 1992], ["De Burj Khalifa in Dubai gaat open", 2010], ["Het Sydney Opera House gaat open", 1973], ["De Golden Gate Bridge gaat open", 1937], ["Het Empire State Building gaat open", 1931], ["Het Vrijheidsbeeld in New York wordt onthuld", 1886], ["Coca-Cola wordt voor het eerst verkocht", 1886],
  ["Wham! brengt Last Christmas uit", 1984], ["Mariah Carey brengt All I Want for Christmas Is You uit", 1994], ["Queen brengt Bohemian Rhapsody uit", 1975], ["Michael Jackson brengt het album Thriller uit", 1982], ["De eerste uitzending van Sesamstraat in Nederland", 1976], ["De eerste aflevering van Goede Tijden, Slechte Tijden", 1990],
].map(([q, y]) => ({ q, y }));
