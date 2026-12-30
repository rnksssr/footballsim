/* ---------- สนามเหย้า ----------
   สโมสร|สนาม|เมือง|ความจุ  ชื่อไทยต่อท้ายด้วย ~  บรรทัดเดียวมีหลายทีมคั่นด้วย / คือใช้สนามเดียวกัน
   ทีมที่ไม่อยู่ในรายการใช้ชื่อกลาง ๆ และความจุตามระดับทีม */
const STAD={};`Manchester City|Etihad Stadium|Manchester|53400
Liverpool|Anfield|Liverpool|61276
Arsenal|Emirates Stadium|London|60704
Chelsea|Stamford Bridge|London|40343
Manchester United|Old Trafford|Manchester|74310
Newcastle United|St James' Park|Newcastle|52305
Aston Villa|Villa Park|Birmingham|42640
Brighton & Hove Albion|Amex Stadium|Brighton|31876
West Ham United|London Stadium|London|62500
Crystal Palace|Selhurst Park|London|25486
Fulham|Craven Cottage|London|29589
Leeds United|Elland Road|Leeds|37645
Bournemouth|Vitality Stadium|Bournemouth|11307
Nottingham Forest|City Ground|Nottingham|30404
Wolverhampton Wanderers|Molineux Stadium|Wolverhampton|31750
Middlesbrough|Riverside Stadium|Middlesbrough|34742
Blackburn Rovers|Ewood Park|Blackburn|31367
Hull City|MKM Stadium|Hull|25586
Queens Park Rangers|Loftus Road|London|18439
Birmingham City|St Andrew's|Birmingham|29409
Tottenham Hotspur|Tottenham Hotspur Stadium|London|62850
Everton|Hill Dickinson Stadium|Liverpool|52769
Brentford|Gtech Community Stadium|London|17250
Sunderland|Stadium of Light|Sunderland|49000
Burnley|Turf Moor|Burnley|21944
Norwich City|Carrow Road|Norwich|27359
Stoke City|bet365 Stadium|Stoke-on-Trent|30089
Sheffield United|Bramall Lane|Sheffield|32050
Coventry City|Coventry Building Society Arena|Coventry|32609
West Bromwich Albion|The Hawthorns|West Bromwich|26850
Watford|Vicarage Road|Watford|22220
Bristol City|Ashton Gate|Bristol|27000
Millwall|The Den|London|20146
Preston North End|Deepdale|Preston|23404
Swansea City|Swansea.com Stadium|Swansea|21088
Portsmouth|Fratton Park|Portsmouth|20899
Derby County|Pride Park|Derby|33597
Oxford United|Kassam Stadium|Oxford|12500
Sheffield Wednesday|Hillsborough|Sheffield|39732
Wrexham|Racecourse Ground|Wrexham|12600
Charlton Athletic|The Valley|London|27111
Leicester City|King Power Stadium|Leicester|32259
Ipswich Town|Portman Road|Ipswich|30014
Southampton|St Mary's Stadium|Southampton|32384
Real Madrid|Santiago Bernabéu|Madrid|83186
Barcelona|Camp Nou|Barcelona|105000
Atlético Madrid|Metropolitano|Madrid|70692
Sevilla|Ramón Sánchez-Pizjuán|Seville|43883
Real Sociedad|Reale Arena|San Sebastián|40000
Villarreal|Estadio de la Cerámica|Villarreal|23008
Athletic Club|San Mamés|Bilbao|53289
Real Betis|Benito Villamarín|Seville|60721
Valencia|Mestalla|Valencia|49430
Rayo Vallecano|Estadio de Vallecas|Madrid|14708
Celta Vigo|Balaídos|Vigo|24870
Girona|Montilivi|Girona|14624
Levante|Ciutat de València|Valencia|26354
Real Oviedo|Carlos Tartiere|Oviedo|30500
Málaga|La Rosaleda|Málaga|30044
Almería|Estadio de los Juegos Mediterráneos|Almería|21350
Córdoba|Nuevo Arcángel|Córdoba|20989
Las Palmas|Estadio Gran Canaria|Las Palmas|32400
Real Valladolid|José Zorrilla|Valladolid|27618
Ceuta|Alfonso Murube|Ceuta|6500
Getafe|Coliseum|Getafe|16500
Osasuna|El Sadar|Pamplona|23576
Espanyol|RCDE Stadium|Barcelona|40000
Alavés|Mendizorrotza|Vitoria-Gasteiz|19840
Elche|Martínez Valero|Elche|31388
Mallorca|Son Moix|Palma|26020
Real Zaragoza|La Romareda|Zaragoza|33608
Sporting Gijón|El Molinón|Gijón|29029
Racing Santander|El Sardinero|Santander|22222
Deportivo La Coruña|Riazor|A Coruña|32490
Cádiz|Nuevo Mirandilla|Cádiz|20724
Granada|Nuevo Los Cármenes|Granada|19336
Huesca|El Alcoraz|Huesca|9100
Eibar|Ipurua|Eibar|8164
Albacete|Carlos Belmonte|Albacete|17524
Burgos|El Plantío|Burgos|12194
Castellón|Castalia|Castellón|15500
Mirandés|Anduva|Miranda de Ebro|5759
Leganés|Butarque|Leganés|12454
Andorra|Estadi Nacional|Andorra la Vella|3306
Cultural Leonesa|Reino de León|León|13346
Inter/AC Milan|San Siro|Milan|75817
Juventus|Allianz Stadium|Turin|41507
Napoli|Diego Armando Maradona|Naples|54726
Roma/Lazio|Stadio Olimpico|Rome|70634
Atalanta|Stadio di Bergamo|Bergamo|24950
Fiorentina|Artemio Franchi|Florence|43147
Bologna|Renato Dall'Ara|Bologna|36532
Torino|Olimpico Grande Torino|Turin|27958
Parma|Ennio Tardini|Parma|22352
Cagliari|Unipol Domus|Cagliari|16416
Como|Giuseppe Sinigaglia|Como|12039
Empoli|Carlo Castellani|Empoli|16284
Spezia|Alberto Picco|La Spezia|11968
Cesena|Dino Manuzzi|Cesena|20194
Catanzaro|Nicola Ceravolo|Catanzaro|14650
Carrarese|Stadio dei Marmi|Carrara|5500
Pescara|Stadio Adriatico|Pescara|20515
Avellino|Partenio-Lombardi|Avellino|10215
Genoa/Sampdoria|Luigi Ferraris|Genoa|33205
Udinese|Stadio Friuli|Udine|25144
Cremonese|Giovanni Zini|Cremona|14834
Hellas Verona|Marcantonio Bentegodi|Verona|31713
Lecce|Via del Mare|Lecce|31533
Pisa|Arena Garibaldi|Pisa|12508
Sassuolo/Reggiana|Mapei Stadium|Reggio Emilia|21525
Palermo|Renzo Barbera|Palermo|36365
Monza|U-Power Stadium|Monza|17102
Venezia|Pier Luigi Penzo|Venice|11150
Bari|San Nicola|Bari|58270
Modena|Alberto Braglia|Modena|21151
Frosinone|Benito Stirpe|Frosinone|16227
Südtirol|Stadio Druso|Bolzano|5500
Juve Stabia|Romeo Menti|Castellammare di Stabia|7642
Padova|Stadio Euganeo|Padua|32420
Virtus Entella|Stadio Comunale|Chiavari|5535
Mantova|Danilo Martelli|Mantua|14884
Bayern München|Allianz Arena|Munich|75024
Borussia Dortmund|Signal Iduna Park|Dortmund|81365
Bayer Leverkusen|BayArena|Leverkusen|30210
RB Leipzig|Red Bull Arena|Leipzig|47800
Eintracht Frankfurt|Deutsche Bank Park|Frankfurt|58000
VfB Stuttgart|MHPArena|Stuttgart|60058
VfL Wolfsburg|Volkswagen Arena|Wolfsburg|28917
Union Berlin|An der Alten Försterei|Berlin|22012
Mainz 05|Mewa Arena|Mainz|33305
SC Freiburg|Europa-Park Stadion|Freiburg|34700
FC Augsburg|WWK Arena|Augsburg|30660
1. FC Köln|RheinEnergieStadion|Cologne|50000
Hertha BSC|Olympiastadion|Berlin|74475
Darmstadt 98|Böllenfalltor|Darmstadt|17810
Holstein Kiel|Holstein-Stadion|Kiel|15034
1. FC Magdeburg|Avnet Arena|Magdeburg|30098
Preußen Münster|Preußenstadion|Münster|12794
Arminia Bielefeld|SchücoArena|Bielefeld|26515
Hamburger SV|Volksparkstadion|Hamburg|57000
Werder Bremen|Weserstadion|Bremen|42100
1. FC Heidenheim|Voith-Arena|Heidenheim|15000
TSG Hoffenheim|PreZero Arena|Sinsheim|30150
Borussia Mönchengladbach|Borussia-Park|Mönchengladbach|54042
FC St. Pauli|Millerntor-Stadion|Hamburg|29546
Schalke 04|Veltins-Arena|Gelsenkirchen|62271
Hannover 96|Heinz von Heiden Arena|Hannover|49000
1. FC Kaiserslautern|Fritz-Walter-Stadion|Kaiserslautern|49327
Fortuna Düsseldorf|Merkur Spiel-Arena|Düsseldorf|54600
1. FC Nürnberg|Max-Morlock-Stadion|Nuremberg|49923
Karlsruher SC|Wildparkstadion|Karlsruhe|34302
SC Paderborn|Home Deluxe Arena|Paderborn|15000
Greuther Fürth|Sportpark Ronhof|Fürth|16626
VfL Bochum|Ruhrstadion|Bochum|26000
Eintracht Braunschweig|Eintracht-Stadion|Braunschweig|23325
Dynamo Dresden|Rudolf-Harbig-Stadion|Dresden|32249
SV Elversberg|Ursapharm-Arena|Spiesen-Elversberg|10000
Paris Saint-Germain|Parc des Princes|Paris|47929
Marseille|Stade Vélodrome|Marseille|67394
Lyon|Groupama Stadium|Lyon|59186
Monaco|Stade Louis II|Monaco|16360
Lille|Stade Pierre-Mauroy|Lille|50186
Nice|Allianz Riviera|Nice|36178
Lens|Stade Bollaert-Delelis|Lens|38223
Brest|Stade Francis-Le Blé|Brest|15220
Angers|Stade Raymond-Kopa|Angers|19350
Strasbourg|Stade de la Meinau|Strasbourg|32000
Saint-Étienne|Stade Geoffroy-Guichard|Saint-Étienne|41965
Reims|Stade Auguste-Delaune|Reims|21029
Montpellier|Stade de la Mosson|Montpellier|22000
Troyes|Stade de l'Aube|Troyes|21684
Amiens|Stade de la Licorne|Amiens|12097
Pau|Nouste Camp|Pau|4031
Annecy|Parc des Sports|Annecy|15660
Clermont|Stade Gabriel-Montpied|Clermont-Ferrand|13500
Rennes|Roazhon Park|Rennes|29778
Nantes|Stade de la Beaujoire|Nantes|35322
Auxerre|Stade de l'Abbé-Deschamps|Auxerre|18541
Le Havre|Stade Océane|Le Havre|25178
Lorient|Stade du Moustoir|Lorient|18110
Metz|Stade Saint-Symphorien|Metz|28786
Paris FC|Stade Jean-Bouin|Paris|19904
Toulouse|Stadium de Toulouse|Toulouse|33150
Guingamp|Stade de Roudourou|Guingamp|19060
Bastia|Stade Armand-Cesari|Furiani|16078
Laval|Stade Francis-Le-Basser|Laval|11107
Grenoble|Stade des Alpes|Grenoble|20068
Rodez|Stade Paul-Lignon|Rodez|5955
Red Star|Stade Bauer|Saint-Ouen|10000
Dunkerque|Stade Marcel-Tribut|Dunkirk|4933
Nancy|Stade Marcel-Picot|Tomblaine|20087
Boulogne|Stade de la Libération|Boulogne-sur-Mer|15204
Le Mans|Stade Marie-Marvingt|Le Mans|25000
Benfica|Estádio da Luz|Lisbon|68100
Porto|Estádio do Dragão|Porto|50033
Sporting CP|Estádio José Alvalade|Lisbon|52095
Braga|Estádio Municipal de Braga|Braga|30286
Rio Ave|Estádio dos Arcos|Vila do Conde|5300
Santa Clara|Estádio de São Miguel|Ponta Delgada|12500
Estrela da Amadora|Estádio José Gomes|Amadora|9288
Nacional|Estádio da Madeira|Funchal|5200
Boavista|Estádio do Bessa|Porto|28263
Marítimo|Estádio do Marítimo|Funchal|10932
Tondela|Estádio João Cardoso|Tondela|5000
Vitória de Guimarães|Estádio D. Afonso Henriques|Guimarães|30029
Famalicão|Estádio Municipal|Vila Nova de Famalicão|5300
Gil Vicente|Estádio Cidade de Barcelos|Barcelos|12504
Moreirense|Parque Moreira de Cónegos|Moreira de Cónegos|6150
Estoril|Estádio António Coimbra da Mota|Estoril|5100
Casa Pia|Estádio Pina Manique|Lisbon|2574
Arouca|Estádio Municipal de Arouca|Arouca|5600
Farense|Estádio de São Luís|Faro|7000
Portimonense|Estádio Municipal de Portimão|Portimão|9544
Paços de Ferreira|Estádio Capital do Móvel|Paços de Ferreira|9077
Ajax|Johan Cruijff ArenA|Amsterdam|55885
PSV|Philips Stadion|Eindhoven|35000
Feyenoord|De Kuip|Rotterdam|47500
AZ|AFAS Stadion|Alkmaar|19478
Twente|De Grolsch Veste|Enschede|30205
Heerenveen|Abe Lenstra Stadion|Heerenveen|27224
NEC|Goffertstadion|Nijmegen|12500
Fortuna Sittard|Fortuna Sittard Stadion|Sittard|10300
PEC Zwolle|MAC³PARK Stadion|Zwolle|14000
NAC Breda|Rat Verlegh Stadion|Breda|19000
Excelsior|Van Donge & De Roo Stadion|Rotterdam|4400
FC Volendam|Kras Stadion|Volendam|7384
Cambuur|Kooi Stadion|Leeuwarden|15000
Roda JC|Parkstad Limburg Stadion|Kerkrade|19979
ADO Den Haag|ADO Den Haag Stadion|The Hague|15000
FC Emmen|De Oude Meerdijk|Emmen|8600
MVV Maastricht|De Geusselt|Maastricht|10000
FC Eindhoven|Jan Louwers Stadion|Eindhoven|4600
Utrecht|Stadion Galgenwaard|Utrecht|23750
Go Ahead Eagles|De Adelaarshorst|Deventer|10400
Sparta Rotterdam|Het Kasteel|Rotterdam|11026
Groningen|Euroborg|Groningen|22550
Heracles Almelo|Asito Stadion|Almelo|12080
Vitesse|GelreDome|Arnhem|21248
Willem II|Koning Willem II Stadion|Tilburg|14700
De Graafschap|De Vijverberg|Doetinchem|12600
VVV-Venlo|De Koel|Venlo|8000
RKC Waalwijk|Mandemakers Stadion|Waalwijk|7508
Almere City|Yanmar Stadion|Almere|4501
Celtic|Celtic Park|Glasgow|60411
Rangers|Ibrox Stadium|Glasgow|51700
Aberdeen|Pittodrie Stadium|Aberdeen|20866
Hibernian|Easter Road|Edinburgh|20421
Dundee United|Tannadice Park|Dundee|14223
Motherwell|Fir Park|Motherwell|13677
St Mirren|St Mirren Park|Paisley|7937
Hearts|Tynecastle Park|Edinburgh|19852
Dundee|Dens Park|Dundee|11775
Kilmarnock|Rugby Park|Kilmarnock|17889
Livingston|Almondvale Stadium|Livingston|9512
Falkirk|Falkirk Stadium|Falkirk|7937
St Johnstone|McDiarmid Park|Perth|10696
Ross County|Victoria Park|Dingwall|6541
Partick Thistle|Firhill Stadium|Glasgow|10102
Arbroath|Gayfield Park|Arbroath|6600
Greenock Morton|Cappielow Park|Greenock|11589
Dunfermline Athletic|East End Park|Dunfermline|11480
Ayr United|Somerset Park|Ayr|10185
Raith Rovers|Stark's Park|Kirkcaldy|8867
Airdrieonians|Excelsior Stadium|Airdrie|10101
Galatasaray|Rams Park|Istanbul|53978
Fenerbahçe|Şükrü Saracoğlu Stadium|Istanbul|47430
Beşiktaş|Beşiktaş Park|Istanbul|42445
Trabzonspor|Şenol Güneş Stadium|Trabzon|40782
Başakşehir|Fatih Terim Stadium|Istanbul|17156
Samsunspor|19 Mayıs Stadium|Samsun|33919
Göztepe|Gürsel Aksel Stadium|İzmir|20040
Kasımpaşa|Recep Tayyip Erdoğan Stadium|Istanbul|14234
Konyaspor|Konya Metropolitan Stadium|Konya|42000
Çaykur Rizespor|Çaykur Didi Stadium|Rize|15332
Kocaelispor|Kocaeli Stadium|İzmit|34829
Antalyaspor|Antalya Stadium|Antalya|32537
Alanyaspor|Alanya Oba Stadium|Alanya|10130
Kayserispor|Kadir Has Stadium|Kayseri|32864
Gaziantep FK|Gaziantep Stadium|Gaziantep|33502
Gençlerbirliği|Eryaman Stadium|Ankara|20560
Fatih Karagümrük|Atatürk Olympic Stadium|Istanbul|74753
Adana Demirspor|New Adana Stadium|Adana|33543
Sivasspor|New 4 Eylül Stadium|Sivas|27532
Sakaryaspor|New Sakarya Stadium|Adapazarı|28154
Al-Hilal|Kingdom Arena|Riyadh|26000
Al-Nassr|Al-Awwal Park|Riyadh|25000
Al-Ittihad/Al-Ahli|King Abdullah Sports City|Jeddah|62345
Al-Shabab|Al-Shabab Club Stadium|Riyadh|13000
Al-Ettifaq|Abdullah Al-Dabal Stadium|Dammam|15000
Al-Taawoun/Al-Raed|King Abdullah Sport City|Buraidah|25000
Al-Fateh|Al-Fateh Stadium|Al-Ahsa|11851
Abha/Damac|Prince Sultan Stadium|Abha|20000
Club Brugge/Cercle Brugge|Jan Breydelstadion|Bruges|29062
Anderlecht|Lotto Park|Brussels|21500
Union Saint-Gilloise|Stade Joseph Marien|Brussels|9400
Genk|Cegeka Arena|Genk|23718
Standard Liège|Stade Maurice Dufrasne|Liège|27670
Gent|Planet Group Arena|Ghent|20175
Antwerp|Bosuilstadion|Antwerp|21000
OH Leuven|Den Dreef|Leuven|10020
Mechelen|Achter de Kazerne|Mechelen|16672
Westerlo|Het Kuipje|Westerlo|8035
Charleroi|Stade du Pays de Charleroi|Charleroi|15000
Sint-Truiden|Stayen|Sint-Truiden|14600
Beerschot|Olympisch Stadion|Antwerp|12771
Kortrijk|Guldensporenstadion|Kortrijk|9399
Zulte Waregem|Regenboogstadion|Waregem|12500
Eupen|Kehrwegstadion|Eupen|8363
RWDM Brussels|Edmond Machtens Stadium|Brussels|12266
Lommel|Soevereinstadion|Lommel|8000
Flamengo/Fluminense|Maracanã|Rio de Janeiro|78838
Palmeiras|Allianz Parque|São Paulo|43713
Santos|Vila Belmiro|Santos|16068
Corinthians|Neo Química Arena|São Paulo|49205
São Paulo|Morumbi|São Paulo|66795
Grêmio|Arena do Grêmio|Porto Alegre|55662
Internacional|Beira-Rio|Porto Alegre|50842
Vasco da Gama|São Januário|Rio de Janeiro|21880
Botafogo|Estádio Nilton Santos|Rio de Janeiro|44661
Vitória|Barradão|Salvador|30618
Bahia|Arena Fonte Nova|Salvador|47902
Juventude|Alfredo Jaconi|Caxias do Sul|19924
Sport Recife|Ilha do Retiro|Recife|26418
Mirassol|Estádio Maião|Mirassol|15000
Atlético Mineiro|Arena MRV|Belo Horizonte|44892
Cruzeiro|Mineirão|Belo Horizonte|61846
América Mineiro|Independência|Belo Horizonte|23018
Fortaleza/Ceará|Arena Castelão|Fortaleza|63903
Red Bull Bragantino|Nabi Abi Chedid|Bragança Paulista|17128
Athletico Paranaense|Arena da Baixada|Curitiba|42372
Coritiba|Couto Pereira|Curitiba|40502
Avaí|Ressacada|Florianópolis|17800
Criciúma|Heriberto Hülse|Criciúma|19300
Goiás|Serrinha|Goiânia|14450
Atlético Goianiense|Antônio Accioly|Goiânia|12500
Cuiabá|Arena Pantanal|Cuiabá|44000
Chapecoense|Arena Condá|Chapecó|20089
Paysandu/Remo|Mangueirão|Belém|53645
Boca Juniors|La Bombonera|Buenos Aires|57200
River Plate|Monumental|Buenos Aires|85018
Independiente|Libertadores de América|Avellaneda|42069
Racing Club|El Cilindro|Avellaneda|51389
San Lorenzo|Nuevo Gasómetro|Buenos Aires|47964
Estudiantes|Jorge Luis Hirschi|La Plata|30018
Gimnasia La Plata|Juan Carmelo Zerillo|La Plata|21500
Rosario Central|Gigante de Arroyito|Rosario|46955
Newell's Old Boys|Marcelo Bielsa|Rosario|42000
Vélez Sarsfield|José Amalfitani|Buenos Aires|45540
Lanús|La Fortaleza|Lanús|47027
Talleres|Mario Alberto Kempes|Córdoba|57000
Belgrano|Gigante de Alberdi|Córdoba|28000
Huracán|Tomás Adolfo Ducó|Buenos Aires|48314
Argentinos Juniors|Diego Armando Maradona|Buenos Aires|26000
Banfield|Florencio Sola|Banfield|34901
Colón|Brigadier López|Santa Fe|40000
Unión|15 de Abril|Santa Fe|28000
Godoy Cruz|Malvinas Argentinas|Mendoza|42000
Atlético Tucumán|José Fierro|Tucumán|35200
Tigre|José Dellagiovanna|Victoria|26282
Platense|Ciudad de Vicente López|Vicente López|31000
Central Córdoba|Madre de Ciudades|Santiago del Estero|30000
Inter Miami|Miami Freedom Park|Miami|25000
LA Galaxy|Dignity Health Sports Park|Carson|27000
Seattle Sounders|Lumen Field|Seattle|37722
Columbus Crew|Columbus Crew Stadium|Columbus|20371
New York City FC|Yankee Stadium|New York|28743
LAFC|BMO Stadium|Los Angeles|22000
Atlanta United|Mercedes-Benz Stadium|Atlanta|42500
Austin FC|Q2 Stadium|Austin|20738
Charlotte FC|Bank of America Stadium|Charlotte|38000
Chicago Fire|Soldier Field|Chicago|24955
FC Cincinnati|TQL Stadium|Cincinnati|26000
Colorado Rapids|Dick's Sporting Goods Park|Commerce City|18061
FC Dallas|Toyota Stadium|Frisco|19096
D.C. United|Audi Field|Washington, D.C.|20000
Houston Dynamo|Shell Energy Stadium|Houston|20656
Sporting Kansas City|Children's Mercy Park|Kansas City|18467
Minnesota United|Allianz Field|Saint Paul|19400
CF Montréal|Stade Saputo|Montreal|19619
Nashville SC|Geodis Park|Nashville|30000
New England Revolution|Gillette Stadium|Foxborough|20000
New York Red Bulls|Red Bull Arena|Harrison|25000
Orlando City|Inter&Co Stadium|Orlando|25500
Philadelphia Union|Subaru Park|Chester|18500
Portland Timbers|Providence Park|Portland|25218
Real Salt Lake|America First Field|Sandy|20213
San Diego FC|Snapdragon Stadium|San Diego|35000
San Jose Earthquakes|PayPal Park|San Jose|18000
St. Louis City SC|Energizer Park|St. Louis|22423
Toronto FC|BMO Field|Toronto|28180
Vancouver Whitecaps|BC Place|Vancouver|22120
Buriram United|Chang Arena~ช้าง อารีนา|Buriram~บุรีรัมย์|32600
Bangkok United|Thammasat Stadium~ธรรมศาสตร์ สเตเดียม|Pathum Thani~ปทุมธานี|25000
BG Pathum United|BG Stadium~บีจี สเตเดียม|Pathum Thani~ปทุมธานี|15114
Port FC|PAT Stadium~แพต สเตเดียม|Bangkok~กรุงเทพมหานคร|8000
Muangthong United|Thunderdome Stadium~ธันเดอร์โดม สเตเดียม|Nonthaburi~นนทบุรี|15000
Chiangrai United|Chiangrai Stadium~เชียงราย สเตเดียม|Chiang Rai~เชียงราย|11354
Ratchaburi|Dragon Solar Park~ดราก้อน โซลาร์ พาร์ค|Ratchaburi~ราชบุรี|10000
PT Prachuap|Sam Ao Stadium~สามอ่าว สเตเดียม|Prachuap Khiri Khan~ประจวบคีรีขันธ์|5000
Sukhothai|Thalay Luang Stadium~ทะเลหลวง สเตเดียม|Sukhothai~สุโขทัย|8000
Uthai Thani|Uthai Thani Province Stadium~สนามกีฬาจังหวัดอุทัยธานี|Uthai Thani~อุทัยธานี|5500
Lamphun Warriors|Lamphun Warriors Stadium~ลำพูน วอริเออร์ สเตเดียม|Lamphun~ลำพูน|6000
Songkhla|Tinsulanon Stadium~สนามติณสูลานนท์|Songkhla~สงขลา|35000
Police Tero|Boonyachinda Stadium~บุณยะจินดา สเตเดียม|Bangkok~กรุงเทพมหานคร|3550
Chonburi|Chonburi Stadium~ชลบุรี สเตเดียม|Chonburi~ชลบุรี|8680
Nakhon Ratchasima|80th Birthday Stadium~สนามกีฬาเฉลิมพระเกียรติ 80 พรรษา|Nakhon Ratchasima~นครราชสีมา|24641
Khon Kaen United|Khon Kaen Stadium~สนามกีฬา อบจ. ขอนแก่น|Khon Kaen~ขอนแก่น|7000
Chiangmai United|700th Anniversary Stadium~สนามสมโภช 700 ปี|Chiang Mai~เชียงใหม่|25000
Rayong|Rayong Provincial Stadium~สนามกีฬากลางจังหวัดระยอง|Rayong~ระยอง|7500
Trat|Trat Provincial Stadium~สนามกีฬากลางจังหวัดตราด|Trat~ตราด|5000
Kashima Antlers|Kashima Soccer Stadium|Kashima|40728
Urawa Red Diamonds|Saitama Stadium 2002|Saitama|62010
Kawasaki Frontale|Todoroki Stadium|Kawasaki|26827
Yokohama F. Marinos|Nissan Stadium|Yokohama|72327
Vissel Kobe|Noevir Stadium|Kobe|30132
Sanfrecce Hiroshima|Edion Peace Wing|Hiroshima|28520
Gamba Osaka|Panasonic Stadium|Suita|39694
Cerezo Osaka|Yodoko Sakura Stadium|Osaka|24481
FC Tokyo/Tokyo Verdy|Ajinomoto Stadium|Tokyo|47851
Kashiwa Reysol|Hitachidai Stadium|Kashiwa|15109
Machida Zelvia|Machida GION Stadium|Machida|15489
Nagoya Grampus|Toyota Stadium|Toyota|43739
Avispa Fukuoka|Best Denki Stadium|Fukuoka|21562
Albirex Niigata|Big Swan Stadium|Niigata|42300
Shonan Bellmare|Hiratsuka Stadium|Hiratsuka|15380
Kyoto Sanga|Sanga Stadium|Kameoka|21623
Shimizu S-Pulse|Nihondaira Stadium|Shizuoka|19594
Fagiano Okayama|City Light Stadium|Okayama|15479
Yokohama FC|Mitsuzawa Stadium|Yokohama|15454
Hokkaido Consadole Sapporo|Sapporo Dome|Sapporo|41484
Júbilo Iwata|Yamaha Stadium|Iwata|15165
Vegalta Sendai|Yurtec Stadium|Sendai|19694
JEF United Chiba|Fukuda Denshi Arena|Chiba|19781
RB Omiya Ardija|NACK5 Stadium|Saitama|15500
V-Varen Nagasaki|Peace Stadium|Nagasaki|20000
Sagan Tosu|Ekimae Stadium|Tosu|24130
Ulsan HD|Ulsan Munsu Stadium|Ulsan|37897
Jeonbuk Hyundai Motors|Jeonju World Cup Stadium|Jeonju|36781
FC Seoul|Seoul World Cup Stadium|Seoul|66704
Pohang Steelers|Pohang Steel Yard|Pohang|17443
Daejeon Hana Citizen|Daejeon World Cup Stadium|Daejeon|40535
Daegu FC|Daegu Forest Arena|Daegu|12419
Gangwon FC|Gangneung Stadium|Gangneung|22333
Gwangju FC|Gwangju World Cup Stadium|Gwangju|40245
Jeju SK|Jeju World Cup Stadium|Seogwipo|29791
Suwon FC|Suwon Stadium|Suwon|11808
Suwon Samsung Bluewings|Suwon World Cup Stadium|Suwon|44031
Incheon United|Incheon Football Stadium|Incheon|20891
FC Anyang|Anyang Stadium|Anyang|17143
Club América/Cruz Azul|Estadio Azteca|Mexico City|83000
Monterrey|Estadio BBVA|Guadalupe|53500
Tigres UANL|Estadio Universitario|San Nicolás de los Garza|41886
Guadalajara|Estadio Akron|Zapopan|49813
Toluca|Estadio Nemesio Díez|Toluca|31000
Pumas UNAM|Estadio Olímpico Universitario|Mexico City|72000
Santos Laguna|Estadio Corona|Torreón|30000
Pachuca|Estadio Hidalgo|Pachuca|30000
León|Estadio León|León|31297
Atlas|Estadio Jalisco|Guadalajara|55020
Necaxa|Estadio Victoria|Aguascalientes|25500
Puebla|Estadio Cuauhtémoc|Puebla|51726
Querétaro|Estadio Corregidora|Querétaro|34130
Mazatlán|Estadio Mazatlán|Mazatlán|25000
FC Juárez|Estadio Olímpico Benito Juárez|Ciudad Juárez|19703
Tijuana|Estadio Caliente|Tijuana|27333
Atlético San Luis|Estadio Alfonso Lastras|San Luis Potosí|25111
Al Ahly/Zamalek|Cairo International Stadium|Cairo|75000
Pyramids FC|30 June Stadium|Cairo|30000
Wydad Casablanca/Raja Casablanca|Stade Mohammed V|Casablanca|45891
AS FAR|Prince Moulay Abdellah Stadium|Rabat|68700
Ittihad Tanger|Grand Stade de Tanger|Tangier|75600
Hassania Agadir|Adrar Stadium|Agadir|45480
Persija Jakarta|Jakarta International Stadium|Jakarta|82000
Persib Bandung|Gelora Bandung Lautan Api|Bandung|38000
Persebaya Surabaya|Gelora Bung Tomo|Surabaya|45134
Bali United|Kapten I Wayan Dipta|Gianyar|18000
Arema|Kanjuruhan Stadium|Malang|21603
Persis Solo|Manahan Stadium|Surakarta|20000
Hà Nội FC/Công An Hà Nội/Thể Công Viettel|Hàng Đẫy Stadium|Hanoi|22500
Thép Xanh Nam Định|Thiên Trường Stadium|Nam Định|30000
Hải Phòng|Lạch Tray Stadium|Hai Phong|30000
SHB Đà Nẵng|Hòa Xuân Stadium|Da Nang|20500
Sông Lam Nghệ An|Vinh Stadium|Vinh|18000
Mohun Bagan Super Giant/East Bengal|Salt Lake Stadium|Kolkata|68000
Bengaluru FC|Sree Kanteerava Stadium|Bengaluru|25810
Mumbai City|Mumbai Football Arena|Mumbai|6600
Kerala Blasters|Jawaharlal Nehru Stadium|Kochi|41000
FC Goa|Fatorda Stadium|Margao|19000
Jamshedpur FC|JRD Tata Sports Complex|Jamshedpur|24424
Atlético Nacional/Independiente Medellín|Atanasio Girardot|Medellín|44863
Millonarios/Independiente Santa Fe|El Campín|Bogotá|39512
América de Cali|Pascual Guerrero|Cali|38588
Junior|Metropolitano Roberto Meléndez|Barranquilla|46692
Once Caldas|Palogrande|Manizales|31611
Deportes Tolima|Manuel Murillo Toro|Ibagué|28100
Atlético Bucaramanga|Américo Montanini|Bucaramanga|28000
Asante Kotoko|Baba Yara Stadium|Kumasi|40528
Hearts of Oak|Accra Sports Stadium|Accra|40000
Enyimba|Enyimba International Stadium|Aba|16000`.split('\n').forEach(l=>{const [n,s,c,k]=l.split('|'),q=x=>{const[a,b]=x.split('~');return[b||a,a]};n.split('/').forEach(t=>STAD[t]={s:q(s),c:q(c),k:+k})});
/* เมืองที่อยู่คนละประเทศกับลีก */
const STX={Swansea:'เวลส์',Wrexham:'เวลส์',Montreal:'แคนาดา',Toronto:'แคนาดา',Vancouver:'แคนาดา',Monaco:'','Andorra la Vella':'อันดอร์รา'};
/* ประเทศของลีก: ลีกที่ไม่มีในตารางหลักดูจากสโมสรในลีกนั้น */
const LGHX={};function lgHome(l){return LGC[l]||LGH2[l]||LGHX[l]||(LGHX[l]=(CLUBS.find(c=>(c.lg0||c.lg)===l&&c.home)||{}).home||'')}
function stadOf(c,lg){const h=c.home||lgHome(lg),q=STAD[c.n];if(q)return{s:q.s,k:q.k,c:q.c,h:q.c[1] in STX?STX[q.c[1]]:h};
 const t=c.t||2,x=aHash(c.n+'st')%1000/1000;return{s:[`สนามเหย้า ${c.n}`,`${c.n} home ground`],c:null,h,k:Math.round((4200+t*t*1500+x*t*4600)/50)*50+aHash(c.n)%47}}
