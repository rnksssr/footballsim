/* ---------- ชุดเหย้าของสโมสร ----------
   ชื่อ|สีเสื้อ|สีรอง|ลาย|กางเกง|ถุงเท้า|ผู้ผลิต   (สีเป็นรหัสฐานสิบหกแบบย่อได้ ลาย - คือเสื้อสีพื้น)
   ลาย: s ริ้วตั้ง  h ริ้วนอน  v ครึ่งซ้ายขวา  w ครึ่งซ้ายขวาแขนสลับสี  l แขนคนละสี  c แถบกลาง  C แถบกลางกว้าง  b แถบคาดอก  x แถบเฉียง  d ตัดเฉียง  k กากบาท  q ตาราง
   ผู้ผลิตของ 5 ลีกใหญ่เทียบกับรายชื่อฤดูกาล 2026/27 แล้ว ช่องว่างคือยังไม่มีข้อมูล */
const KITT=`Manchester City|6cabdd|fff|-|fff|6cabdd|P
Liverpool|c8102e|fff|-|c8102e|c8102e|A
Arsenal|ef0107|fff|l|fff|ef0107|A
Chelsea|034694|fff|-|034694|fff|N
Manchester United|da291c|fff|-|fff|1a1a1a|A
Tottenham Hotspur|fff|132257|-|132257|fff|N
Newcastle United|241f20|fff|s|1a1a1a|1a1a1a|A
Aston Villa|670e36|95bfe5|l|fff|95bfe5|A
Brighton & Hove Albion|0057b8|fff|s|0057b8|fff|N
West Ham United|7a263a|1bb1e7|l|fff|7a263a|B
Everton|003399|fff|-|fff|fff|C
Crystal Palace|1b458f|c4122e|s|1b458f|1b458f|M
Fulham|fff|1a1a1a|-|1a1a1a|fff|A
Brentford|e30613|fff|s|1a1a1a|1a1a1a|J
Leeds United|fff|1d428a|-|fff|fff|A
Sunderland|eb172b|fff|s|1a1a1a|1a1a1a|H
Burnley|6c1d45|99d6ea|l|fff|6c1d45|
Bournemouth|da291c|1a1a1a|s|1a1a1a|1a1a1a|H
Nottingham Forest|dd0000|fff|-|fff|dd0000|A
Wolverhampton Wanderers|fdb913|231f20|-|231f20|fdb913|
Leicester City|003090|fdbe11|-|003090|003090|
Southampton|d71920|fff|s|1a1a1a|fff|
Ipswich Town|3a64a3|fff|-|fff|3a64a3|U
Coventry City|59cbe8|fff|-|59cbe8|59cbe8|H
Hull City|f5971d|1a1a1a|s|1a1a1a|f5971d|O
Norwich City|fff200|00a650|-|00a650|fff200|
Stoke City|e03a3e|fff|s|fff|fff|
Sheffield United|ee2737|fff|s|1a1a1a|1a1a1a|
Sheffield Wednesday|0066b3|fff|s|1a1a1a|0066b3|
Middlesbrough|e11b22|fff|b|e11b22|e11b22|
West Bromwich Albion|122f67|fff|s|fff|122f67|
Watford|fbee23|1a1a1a|-|1a1a1a|1a1a1a|
Bristol City|e21c38|fff|-|fff|e21c38|
Blackburn Rovers|009ee0|fff|v|fff|009ee0|
Millwall|001d5e|fff|-|fff|001d5e|
Preston North End|fff|002654|-|002654|fff|
Swansea City|fff|1a1a1a|-|fff|fff|
Queens Park Rangers|1d5ba4|fff|h|fff|fff|
Portsmouth|001489|fff|-|fff|d71920|
Derby County|fff|1a1a1a|-|1a1a1a|fff|
Oxford United|ffd700|002147|-|002147|ffd700|
Wrexham|d71920|fff|-|fff|d71920|
Charlton Athletic|d4021d|fff|-|fff|d4021d|
Birmingham City|0000ff|fff|-|fff|0000ff|
Real Madrid|fff|c9a227|-|fff|fff|A
Barcelona|a50044|004d98|s|004d98|004d98|N
Atlético Madrid|cb3524|fff|s|1c2c5b|cb3524|N
Sevilla|fff|d4021d|-|fff|1a1a1a|A
Real Sociedad|0067b1|fff|s|fff|0067b1|J
Villarreal|ffe667|005187|-|ffe667|ffe667|J
Athletic Club|ee2523|fff|s|1a1a1a|1a1a1a|C
Real Betis|00954c|fff|s|fff|00954c|H
Valencia|fff|1a1a1a|-|1a1a1a|fff|P
Getafe|005999|fff|-|005999|005999|J
Rayo Vallecano|fff|e53027|x|fff|fff|U
Osasuna|d91a21|0a346f|-|0a346f|0a346f|M
Celta Vigo|8ac3ee|fff|-|fff|8ac3ee|H
Alavés|0761af|fff|s|0761af|fff|M
Elche|fff|05642c|b|fff|fff|N
Espanyol|007fc8|fff|s|007fc8|007fc8|E
Girona|cd2534|fff|s|cd2534|cd2534|P
Levante|005ca5|b4053f|s|005ca5|005ca5|M
Mallorca|e20613|1a1a1a|-|1a1a1a|1a1a1a|N
Real Oviedo|0c4da2|fff|-|fff|0c4da2|A
Las Palmas|ffe400|1b4f9c|-|1b4f9c|1b4f9c|H
Leganés|fff|1b4f9c|s|fff|fff|P
Real Valladolid|921b88|fff|s|921b88|921b88|R
Real Zaragoza|fff|00519e|-|00519e|fff|
Sporting Gijón|d3122e|fff|s|1b4f9c|d3122e|
Racing Santander|fff|1a1a1a|-|1a1a1a|fff|T
Deportivo La Coruña|0f5aa8|fff|s|0f5aa8|0f5aa8|N
Málaga|2b9fd9|fff|s|2b9fd9|fff|H
Almería|ee1119|fff|s|fff|ee1119|M
Cádiz|ffe500|0045a7|-|0045a7|ffe500|K
Granada|c0272d|fff|h|1b4f9c|c0272d|A
Huesca|0b3b8c|a50044|s|0b3b8c|0b3b8c|
Eibar|1b4f9c|c8102e|s|1b4f9c|1b4f9c|H
Inter|0068a8|1a1a1a|s|1a1a1a|1a1a1a|N
Juventus|fff|1a1a1a|s|fff|fff|A
AC Milan|fb090b|1a1a1a|s|fff|1a1a1a|P
Napoli|12a0d7|fff|-|fff|12a0d7|7
Roma|8e1f2f|f0bc42|-|8e1f2f|8e1f2f|A
Lazio|87d8f7|fff|-|fff|fff|Z
Atalanta|1e71b8|1a1a1a|s|1a1a1a|1a1a1a|B
Fiorentina|482e92|fff|-|482e92|482e92|J
Bologna|a21c26|1a2f48|s|fff|1a2f48|M
Torino|881f19|fff|-|fff|881f19|J
Genoa|ad1919|011e41|w|011e41|011e41|K
Udinese|fff|1a1a1a|s|1a1a1a|fff|M
Parma|fff|1a1a1a|k|1a1a1a|fff|P
Cagliari|b01028|002350|w|002350|002350|Y
Como|1b4f9c|fff|-|1b4f9c|1b4f9c|A
Cremonese|d2001c|9a9da0|s|9a9da0|9a9da0|
Hellas Verona|002f6c|ffe74a|-|002f6c|002f6c|
Lecce|fedd00|da291c|s|005eb8|005eb8|A
Pisa|0b3b8c|1a1a1a|s|1a1a1a|1a1a1a|
Sassuolo|00a752|1a1a1a|s|1a1a1a|1a1a1a|P
Empoli|00579c|fff|-|00579c|00579c|
Venezia|1a1a1a|f27a21|-|1a1a1a|1a1a1a|D
Sampdoria|1b5497|fff|b|fff|1b5497|
Palermo|f0a6c0|1a1a1a|-|1a1a1a|1a1a1a|
Monza|e4002b|fff|-|e4002b|e4002b|N
Frosinone|ffd900|0b4ea2|-|0b4ea2|ffd900|W
Spezia|fff|1a1a1a|-|1a1a1a|fff|
Bari|fff|d2001c|-|d2001c|fff|
Bayern München|dc052d|fff|-|dc052d|dc052d|A
Borussia Dortmund|fde100|1a1a1a|-|1a1a1a|fde100|P
Bayer Leverkusen|e32221|1a1a1a|-|1a1a1a|e32221|B
RB Leipzig|fff|dd0741|-|dd0741|fff|P
Eintracht Frankfurt|1a1a1a|e1000f|s|1a1a1a|1a1a1a|A
VfB Stuttgart|fff|e32219|b|fff|fff|G
VfL Wolfsburg|65b32e|fff|-|fff|65b32e|
Union Berlin|eb1923|fff|-|fff|eb1923|A
Mainz 05|c3141e|fff|-|fff|c3141e|G
SC Freiburg|e2001a|1a1a1a|-|1a1a1a|e2001a|N
Hamburger SV|fff|0a3f86|-|e2001a|0a3f86|A
FC Augsburg|fff|ba3733|-|fff|fff|Z
Werder Bremen|1d9053|fff|-|fff|1d9053|H
1. FC Heidenheim|e2001a|003b79|-|003b79|e2001a|P
TSG Hoffenheim|1961b5|fff|-|1961b5|1961b5|M
1. FC Köln|fff|ed1c24|-|fff|fff|A
Borussia Mönchengladbach|fff|1a1a1a|-|fff|fff|P
FC St. Pauli|624839|fff|-|624839|624839|
Schalke 04|004d9d|fff|-|fff|004d9d|A
Hertha BSC|005ca9|fff|s|005ca9|005ca9|
Holstein Kiel|1b5faa|fff|-|fff|d2001c|
VfL Bochum|005ca9|fff|-|005ca9|005ca9|
Hannover 96|d2001c|1a1a1a|-|1a1a1a|1a1a1a|
1. FC Kaiserslautern|e2001a|fff|-|e2001a|e2001a|
Fortuna Düsseldorf|da291c|fff|-|fff|da291c|
1. FC Nürnberg|aa1124|fff|-|1a1a1a|aa1124|
Karlsruher SC|0b5cab|fff|-|0b5cab|0b5cab|
SC Paderborn|005ca9|1a1a1a|-|1a1a1a|005ca9|H
SV Elversberg|1a1a1a|fff|-|1a1a1a|1a1a1a|N
Dynamo Dresden|ffd700|1a1a1a|-|1a1a1a|ffd700|
Paris Saint-Germain|004170|da291c|c|004170|004170|N
Marseille|fff|2faee0|-|fff|2faee0|P
Lyon|fff|14387f|-|fff|fff|A
Monaco|e7182b|fff|d|fff|fff|Z
Lille|e01e13|20325f|-|20325f|e01e13|B
Nice|c4122e|1a1a1a|s|1a1a1a|1a1a1a|K
Lens|ec1c24|fff200|s|1a1a1a|ec1c24|A
Rennes|e13327|1a1a1a|-|1a1a1a|e13327|P
Brest|ed1c24|fff|-|fff|ed1c24|A
Nantes|fcd405|00793f|-|fcd405|fcd405|
Angers|1a1a1a|fff|s|1a1a1a|1a1a1a|N
Auxerre|fff|00529f|-|fff|fff|M
Le Havre|79bfe8|0f2d52|-|0f2d52|79bfe8|H
Lorient|f58113|1a1a1a|-|1a1a1a|f58113|J
Metz|6e0f12|fff|-|fff|6e0f12|
Paris FC|0a2240|64b4e6|-|0a2240|0a2240|A
Strasbourg|009fe3|fff|-|fff|009fe3|A
Toulouse|3e2c56|fff|-|3e2c56|3e2c56|N
Saint-Étienne|009a4e|fff|-|fff|009a4e|
Reims|da291c|fff|l|fff|da291c|
Montpellier|14387f|f26a21|-|14387f|14387f|
Troyes|0b5cab|fff|-|fff|0b5cab|P
Le Mans|d2001c|ffd700|s|d2001c|d2001c|A
Benfica|e83030|fff|-|fff|e83030|A
Porto|00428c|fff|s|00428c|fff|B
Sporting CP|008057|fff|h|1a1a1a|008057|N
Braga|dc0b15|fff|l|fff|dc0b15|P
Vitória de Guimarães|fff|1a1a1a|-|fff|fff|H
Rio Ave|00843d|fff|s|fff|fff|A
Boavista|fff|1a1a1a|q|1a1a1a|fff|
Famalicão|1b4f9c|fff|-|fff|1b4f9c|P
Gil Vicente|d2001c|1b4f9c|-|1b4f9c|d2001c|J
Estoril|ffe000|1b4f9c|-|1b4f9c|ffe000|R
Marítimo|d2001c|007a3d|s|d2001c|007a3d|H
Nacional|fff|1a1a1a|s|1a1a1a|fff|K
Ajax|fff|d2122e|C|fff|fff|A
PSV|ed1c24|fff|s|1a1a1a|fff|P
Feyenoord|e30613|fff|v|1a1a1a|1a1a1a|C
AZ|e4002b|fff|-|fff|fff|
Twente|e4002b|fff|-|e4002b|e4002b|
Utrecht|e4002b|fff|-|fff|e4002b|
Heerenveen|1d4f9c|fff|s|fff|1d4f9c|
Vitesse|ffd200|1a1a1a|s|1a1a1a|1a1a1a|
Groningen|007a3d|fff|C|fff|fff|
Club Brugge|0067ce|1a1a1a|s|1a1a1a|1a1a1a|C
Anderlecht|4b2582|fff|-|fff|4b2582|A
Standard Liège|d2001c|fff|-|d2001c|d2001c|
Celtic|018749|fff|h|fff|fff|A
Rangers|1b458f|fff|-|fff|1a1a1a|U
Aberdeen|e2001a|fff|-|e2001a|e2001a|
Hearts|7a0f2b|fff|-|fff|7a0f2b|
Hibernian|00743b|fff|l|fff|00743b|
Dundee United|f58220|1a1a1a|-|1a1a1a|f58220|
Galatasaray|a90432|fdb912|v|a90432|a90432|P
Fenerbahçe|163962|ffed00|s|163962|163962|A
Beşiktaş|fff|1a1a1a|s|1a1a1a|fff|N
Trabzonspor|7a1431|6cb4ee|s|7a1431|7a1431|
Al-Hilal|0057b8|fff|-|0057b8|0057b8|P
Al-Nassr|fcd116|1d3f8f|-|1d3f8f|fcd116|A
Al-Ittihad|ffd100|1a1a1a|s|1a1a1a|1a1a1a|
Al-Ahli|fff|00713d|-|fff|fff|
Al Ahly|c8102e|fff|-|fff|c8102e|A
Zamalek|fff|e4002b|b|fff|fff|
Pyramids FC|0f2f5f|8fb8e8|-|0f2f5f|0f2f5f|
Ismaily|ffd100|1d4f9c|-|1d4f9c|ffd100|
Flamengo|c52613|1a1a1a|h|fff|c52613|A
Palmeiras|006437|fff|-|fff|006437|P
Santos|fff|1a1a1a|-|fff|fff|
Corinthians|fff|1a1a1a|-|1a1a1a|fff|N
São Paulo|fff|e4002b|b|fff|fff|
Fluminense|870a28|00613c|s|fff|fff|
Grêmio|0d80bf|1a1a1a|s|1a1a1a|fff|
Internacional|e5050f|fff|-|fff|fff|
Atlético Mineiro|1a1a1a|fff|s|1a1a1a|fff|
Cruzeiro|1a4f9c|fff|-|fff|fff|
Botafogo|1a1a1a|fff|s|1a1a1a|1a1a1a|
Vasco da Gama|1a1a1a|fff|x|1a1a1a|1a1a1a|
Bahia|fff|1b4f9c|-|1b4f9c|fff|
Fortaleza|1b4f9c|e4002b|h|1b4f9c|1b4f9c|
Boca Juniors|103f79|f9b200|b|103f79|103f79|A
River Plate|fff|e4002b|x|1a1a1a|fff|A
Independiente|e4002b|fff|-|1b2a5c|e4002b|
Racing Club|75aadb|fff|s|1a1a1a|75aadb|
Rosario Central|003da5|ffd100|s|003da5|003da5|
Newell's Old Boys|d2001c|1a1a1a|v|1a1a1a|1a1a1a|
Vélez Sarsfield|fff|0a4da2|-|fff|fff|
San Lorenzo|0b2a5b|c8102e|s|fff|0b2a5b|
Estudiantes|e4002b|fff|s|1a1a1a|fff|
Inter Miami|f7b5cd|231f20|-|f7b5cd|f7b5cd|A
LA Galaxy|fff|00245d|x|fff|fff|A
Seattle Sounders|5d9741|005595|-|5d9741|5d9741|A
LAFC|1a1a1a|c39e6d|-|1a1a1a|1a1a1a|A
New York City FC|6cace4|041e42|-|6cace4|6cace4|A
Atlanta United|a2122a|1a1a1a|s|1a1a1a|a2122a|A
Austin FC|1a1a1a|00b140|s|1a1a1a|1a1a1a|A
Orlando City|633492|fff|-|633492|633492|A
Buriram United|14224b|9fb4d8|-|14224b|14224b|
Bangkok United|c8102e|1a1a1a|-|1a1a1a|c8102e|
BG Pathum United|0b4ea2|fdb913|-|0b4ea2|0b4ea2|
Port FC|f26a21|17265f|s|17265f|17265f|Z
Muangthong United|c8102e|1a1a1a|-|1a1a1a|c8102e|
Chiangrai United|f26a21|1a1a1a|-|1a1a1a|f26a21|2
Ratchaburi|f26a21|0b4ea2|-|f26a21|f26a21|Z
Chonburi|0b4ea2|fff|-|0b4ea2|0b4ea2|
PT Prachuap|f58220|1a1a1a|-|f58220|f58220|I
Sukhothai|e4571b|ffd100|-|e4571b|e4571b|X
Nakhon Ratchasima|f58220|1a1a1a|-|1a1a1a|f58220|
Police Tero|c8102e|fff|-|fff|c8102e|
Kashima Antlers|a5002a|0f2350|-|0f2350|a5002a|
Urawa Red Diamonds|e60012|1a1a1a|-|fff|1a1a1a|
Kawasaki Frontale|23b7e5|1a1a1a|-|1a1a1a|23b7e5|
Yokohama F. Marinos|0a3f8f|fff|-|fff|d2001c|
Vissel Kobe|8b0d32|fff|-|1a1a1a|8b0d32|
Gamba Osaka|0a3f8f|1a1a1a|s|1a1a1a|0a3f8f|
Cerezo Osaka|e4007f|0f2350|-|0f2350|e4007f|
Sanfrecce Hiroshima|503291|fff|-|503291|503291|
Nagoya Grampus|d7000f|f5a200|-|d7000f|d7000f|
FC Tokyo|0a3f8f|d2001c|v|0a3f8f|0a3f8f|
Kashiwa Reysol|ffe100|1a1a1a|-|ffe100|ffe100|
Shimizu S-Pulse|f39800|0a2f6c|-|f39800|f39800|
Hokkaido Consadole Sapporo|d2001c|1a1a1a|s|1a1a1a|d2001c|
Jeonbuk Hyundai Motors|00743b|fdd000|-|00743b|00743b|
Ulsan HD|0b4ea2|fdb913|s|0b4ea2|0b4ea2|
FC Seoul|c8102e|1a1a1a|s|1a1a1a|1a1a1a|
Pohang Steelers|d2001c|1a1a1a|h|1a1a1a|d2001c|
Club América|fff3a6|0a2f6c|-|0a2f6c|fff3a6|
Guadalajara|d2001c|fff|s|0a2f6c|0a2f6c|N
Cruz Azul|0b4ea2|fff|-|0b4ea2|0b4ea2|
Monterrey|0a2f6c|fff|s|0a2f6c|0a2f6c|
Tigres UANL|fdb913|0b4ea2|-|fdb913|fdb913|
Pumas UNAM|0a2240|c9a227|-|0a2240|0a2240|
Atlético Nacional|00843d|fff|s|fff|00843d|
Millonarios|0b4ea2|fff|-|fff|0b4ea2|
América de Cali|d2001c|fff|-|d2001c|d2001c|
Persib Bandung|0b4ea2|fff|-|0b4ea2|0b4ea2|
Persija Jakarta|e4002b|fff|-|e4002b|e4002b|
Persebaya Surabaya|00843d|fff|-|00843d|00843d|
Arema|0a3f8f|d2001c|-|0a3f8f|0a3f8f|
Mohun Bagan Super Giant|006b45|8a1538|v|fff|006b45|
East Bengal|c8102e|fdb913|v|1a1a1a|c8102e|
Kerala Blasters|ffdd00|0b4ea2|-|0b4ea2|ffdd00|
Bengaluru FC|0b4ea2|fff|-|0b4ea2|0b4ea2|
Mumbai City|8fd0f0|0a2f6c|-|8fd0f0|8fd0f0|
Enyimba|0057b8|fff|-|fff|0057b8|
Rangers International|e4002b|fff|-|fff|e4002b|
Kano Pillars|ffd100|007a3d|-|007a3d|ffd100|
Remo Stars|49a3e0|fff|-|49a3e0|49a3e0|
Génération Foot|8b1538|fff|-|fff|8b1538|
ASC Jaraaf|0b7a3e|fff|-|fff|0b7a3e|
Teungueth FC|f2c200|0b4ea2|-|0b4ea2|f2c200|
Asante Kotoko|d50032|fff|-|d50032|d50032|
Hearts of Oak|d50032|ffd100|s|0057b8|d50032|
Medeama|ffd100|6a1b9a|-|6a1b9a|ffd100|
Djoliba AC|d50032|fff|-|fff|d50032|
Stade Malien|fff|d50032|-|fff|fff|
Real Bamako|1a1a1a|fff|s|1a1a1a|fff|
Wydad Casablanca|d50032|fff|-|d50032|d50032|
Raja Casablanca|009639|fff|-|009639|009639|
AS FAR|1a1a1a|c8102e|s|1a1a1a|1a1a1a|`;
const MKN={A:'Adidas',N:'Nike',P:'Puma',H:'Hummel',U:'Umbro',J:'Joma',M:'Macron',C:'Castore',K:'Kappa',B:'New Balance',Z:'Mizuno',E:'Kelme',O:'Oxen',T:'Austral',7:'EA7',Y:'Eye Sport',W:'Zeus',D:'Nocta',G:'Jako',R:'Reebok',X:'Warrix',I:'Ari',2:'2S'};
const HX=x=>'#'+(x.length===3?x.replace(/./g,'$&$&'):x),KIT={};
KITT.split('\n').forEach(l=>{const [n,c1,c2,pt,sh,so,mk]=l.split('|');KIT[n]={c1:HX(c1),c2:HX(c2),pt:pt==='-'?0:pt,sh:HX(sh),so:HX(so),mk:MKN[mk]||''};if(CLM[n])CLM[n].c1=HX(c1),CLM[n].c2=HX(c2)});
/* ชุดเหย้าทีมชาติ ประเทศที่ไม่มีในนี้ใช้สีจากธงชาติ */
const NKIT={};`Thailand|1d3f9c|d9b45b|-|1d3f9c|1d3f9c
Brazil|ffdc02|009739|-|1c4fa0|fff
Argentina|75aadb|fff|s|1a1a1a|fff
France|1b2a5c|fff|-|fff|d2001c
Germany|fff|1a1a1a|-|1a1a1a|fff
Italy|0066b3|fff|-|fff|0066b3
Spain|c60b1e|ffc400|-|0b1f5c|0b1f5c
England|fff|1b2a5c|-|1b2a5c|fff
Portugal|c8102e|046a38|-|046a38|c8102e
Netherlands|f36c21|fff|-|fff|f36c21
Belgium|c8102e|1a1a1a|-|c8102e|c8102e
Croatia|fff|e4002b|q|fff|0b4ea2
Japan|1b2f8f|fff|-|1b2f8f|1b2f8f
South Korea|e4002b|1a1a1a|-|1a1a1a|e4002b
Australia|ffcd00|00843d|-|00843d|fff
Saudi Arabia|006c35|fff|-|006c35|006c35
Mexico|006341|fff|-|fff|c8102e
United States|fff|1b2a5c|-|1b2a5c|fff
Uruguay|5cbfeb|fff|-|1a1a1a|1a1a1a
Colombia|fcd116|1b2f8f|-|1b2f8f|c8102e
Chile|d52b1e|fff|-|1b2f8f|fff
Nigeria|008751|fff|-|008751|008751
Ghana|fff|1a1a1a|-|fff|fff
Senegal|fff|00853f|-|fff|fff
Morocco|c1272d|006233|-|006233|c1272d
Egypt|c8102e|fff|-|fff|1a1a1a
Cameroon|007a5e|ce1126|-|ce1126|fcd116
Ivory Coast|f77f00|fff|-|fff|f77f00
Algeria|fff|006233|-|fff|fff
Mali|ffd100|009639|-|009639|ce1126
Sweden|fecc00|006aa7|-|006aa7|fecc00
Denmark|c8102e|fff|-|fff|c8102e
Norway|ba0c2f|00205b|-|fff|00205b
Poland|fff|dc143c|-|dc143c|fff
Switzerland|d52b1e|fff|-|fff|d52b1e
Scotland|0b1f4b|fff|-|0b1f4b|0b1f4b
Wales|c8102e|fff|-|c8102e|c8102e
Türkiye|e30a17|fff|-|e30a17|e30a17
Turkey|e30a17|fff|-|e30a17|e30a17
Ukraine|ffd700|005bbb|-|ffd700|ffd700
India|1b6fc2|ff9933|-|1b6fc2|1b6fc2
Indonesia|ce1126|fff|-|fff|ce1126
Vietnam|da251d|ffff00|-|da251d|da251d
Malaysia|ffcc00|1a1a1a|s|1a1a1a|ffcc00
Qatar|8a1538|fff|-|8a1538|8a1538`.split('\n').forEach(l=>{const [n,c1,c2,pt,sh,so]=l.split('|');NKIT[n]={c1:HX(c1),c2:HX(c2),pt:pt==='-'?0:pt,sh:HX(sh),so:HX(so)}});
/* เบอร์เสื้อจริงฤดูกาล 2025/26 ของทีมดัง เรียงตามลำดับชื่อใน RSQ (0 = ให้เกมจัดเบอร์ให้) */
const SQNO={};`Manchester City:25,1,3,24,5,6,82,27,45,21,16,4,20,47,10,8,14,11,26,7,9,52
Liverpool:1,25,4,5,6,30,12,26,2,15,10,8,38,17,7,3,11,9,22,18,14
Arsenal:1,13,2,6,12,4,33,5,3,49,8,41,36,23,10,22,7,14,11,19,20,29,9
Chelsea:1,12,24,6,29,23,3,27,4,21,25,8,10,45,17,41,20,9,7,11,49
Manchester United:31,1,6,4,15,5,23,2,3,13,26,8,18,37,25,7,16,19,10,30,11
Tottenham Hotspur:1,31,17,37,23,13,24,4,3,10,30,29,6,15,14,7,21,20,19,9,22,11
Newcastle United:1,32,4,5,33,12,2,21,3,39,8,7,41,28,67,10,11,27,9,20,23
Aston Villa:23,40,4,14,5,2,12,22,3,8,44,24,7,27,10,26,11,19,29,9
Real Madrid:1,13,22,3,24,17,2,12,18,23,4,20,5,8,14,6,15,19,30,10,7,11,21,16,9
Barcelona:13,1,25,5,4,23,3,24,15,18,8,21,6,20,16,17,22,10,11,9,7,14
Atlético Madrid:13,1,2,24,17,15,14,16,3,18,6,8,4,10,5,11,20,23,19,7,9
Bayern München:1,40,26,2,4,3,19,44,27,21,23,22,6,45,8,10,42,17,7,14,9,11
Borussia Dortmund:1,33,4,3,25,5,26,24,2,28,23,20,8,13,7,10,17,27,9,14,21
Paris Saint-Germain:30,39,5,51,2,25,4,6,21,17,87,8,33,19,24,10,7,14,29,9
Inter:1,13,95,15,6,31,25,2,32,30,36,23,20,22,16,8,7,17,10,9,14,94
Juventus:16,1,3,15,4,6,27,32,25,5,19,8,22,21,10,7,11,9,30,20,14
AC Milan:16,1,23,46,31,5,2,56,33,24,14,19,12,8,4,30,11,10,7,18
Napoli:1,32,13,4,31,22,17,37,5,3,68,8,99,11,6,21,7,70,19,9,27
Al-Hilal:37,0,3,87,0,20,19,0,8,22,16,28,29,10,0,7,9,0
Al-Nassr:24,0,26,3,5,12,2,11,0,17,0,23,10,21,0,7,79,0
Inter Miami:34,19,18,37,32,2,17,57,5,7,55,8,0,21,10,9`.split('\n').forEach(l=>{const i=l.lastIndexOf(':'),c=l.slice(0,i),q=RSQ[c];if(q)l.slice(i+1).split(',').forEach((v,j)=>{if(q[j]&&+v)SQNO[q[j].n]=+v})});
/* เบอร์ของเพื่อนร่วมทีม: จำไว้ในเซฟตลอดเวลาที่อยู่สโมสรนั้น คนใหม่ได้เบอร์ที่ว่าง */
function sqNums(c,sq,mine){let N=S.nos;if(!N||N.c!==c.n)N=S.nos={c:c.n,m:{}};const k=p=>Array.isArray(p.n)?p.n[1]:p.n,live=new Set(sq.map(k)),used=new Set(mine?[mine]:[]);
 for(const x in N.m)if(!live.has(x)||used.has(N.m[x]))delete N.m[x];else used.add(N.m[x]);
 const l=sq.filter(p=>!N.m[k(p)]).sort((a,b)=>b.o-a.o||(k(a)<k(b)?-1:1)),put=(p,v)=>{N.m[k(p)]=v;used.add(v)},left=[];
 for(const p of l){const v=SQNO[k(p)];if(v&&!used.has(v))put(p,v);else left.push(p)}
 const W={G:[1,13,12,31,40],D:[4,5,2,3,15,22,24,25,33,34,35],M:[8,6,14,16,18,20,10,23,26,28,42],F:[9,7,11,17,19,21,10,27,29,30]};
 for(const p of left){let v=(W[p.p]||[]).find(x=>!used.has(x));if(!v)for(v=32;used.has(v);)v++;put(p,v)}
 return p=>N.m[k(p)]}
