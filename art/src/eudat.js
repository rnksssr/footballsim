/* ---------- สโมสรยุโรปนอกสิบลีกที่เล่นได้ ----------
   ใช้เป็นคู่แข่งในถ้วยยุโรปเท่านั้น ย้ายไปเล่นไม่ได้  ความแข็งแกร่งเป็นค่าของเกม
   @ประเทศ|อังกฤษ|ทีมอื่นในลีก (ใช้แค่ชื่อในฟอร์มย้อนหลัง)
   ชื่อ|ชื่อไทย|ความแข็งแกร่ง|สีหลัก|สีรอง|สนาม|เมือง|ความจุ */
const EUX={},EUXL={};{let L='',H='';`@เช็กเกีย|Czechia|Bohemians 1905,Slovan Liberec,Mladá Boleslav,Teplice,Hradec Králové,Pardubice
Slavia Praha|สลาเวีย ปราก|67|#C8102E|#FFFFFF|Fortuna Arena|Praha|19370
Sparta Praha|สปาร์ต้า ปราก|66|#7A1E2E|#F2C230|epet ARENA|Praha|18944
Viktoria Plzeň|พัลเซน|63|#C8102E|#1D4F9C|Doosan Arena|Plzeň|11700
Baník Ostrava|บานิก ออสตราว่า|58|#1D4F9C|#FFFFFF|Městský stadion|Ostrava|15123
Sigma Olomouc|โอโลมูช|56|#1D4F9C|#FFFFFF|Andrův stadion|Olomouc|12483
Jablonec|ยาโบลเนตซ์|56|#1B7F3B|#FFFFFF|Stadion Střelnice|Jablonec|6108
@กรีซ|Greece|OFI,Asteras Tripolis,Atromitos,Volos,Levadiakos,Panetolikos
Olympiacos|โอลิมเปียกอส|69|#D2122E|#FFFFFF|Karaiskakis Stadium|Piraeus|32115
PAOK|พีเอโอเค|66|#1A1A1A|#FFFFFF|Toumba Stadium|Thessaloniki|28703
AEK Athens|เออีเค เอเธนส์|65|#F2C230|#1A1A1A|OPAP Arena|Athens|32500
Panathinaikos|พานาธิไนกอส|65|#007A3D|#FFFFFF|Leoforos Alexandras|Athens|16003
Aris|อาริส|57|#F2C230|#1A1A1A|Kleanthis Vikelidis|Thessaloniki|22800
@นอร์เวย์|Norway|Fredrikstad,Sarpsborg 08,Vålerenga,Sandefjord,Kristiansund,HamKam
Bodø/Glimt|โบโด/กลิมท์|67|#FFD100|#1A1A1A|Aspmyra Stadion|Bodø|8270
Viking|ไวกิ้ง|60|#14284B|#FFFFFF|Lyse Arena|Stavanger|15900
Brann|บรันน์|60|#C8102E|#FFFFFF|Brann Stadion|Bergen|16750
Rosenborg|โรเซนบอร์ก|57|#1A1A1A|#FFFFFF|Lerkendal Stadion|Trondheim|21423
Molde|โมลด์|57|#1D4F9C|#FFFFFF|Aker Stadion|Molde|11249
Tromsø|ทรอมโซ่|56|#C8102E|#FFFFFF|Romssa Arena|Tromsø|6687
@ยูเครน|Ukraine|Kryvbas,Zorya Luhansk,Karpaty Lviv,Vorskla Poltava,Rukh Lviv,Oleksandriya
Shakhtar Donetsk|ชัคตาร์ โดเน็ตส์ค|65|#F47A20|#1A1A1A|||
Dynamo Kyiv|ดินาโม เคียฟ|62|#1D4F9C|#FFFFFF|||
LNZ Cherkasy|แอลเอ็นแซด เชอร์คาซี่|54|#6A1B9A|#FFFFFF|||
Polissya Zhytomyr|โปลิสเซีย|54|#1B7F3B|#F2C230|||
@ออสเตรีย|Austria|TSV Hartberg,Austria Klagenfurt,Altach,WSG Tirol,Blau-Weiß Linz,Grazer AK
Red Bull Salzburg|ซัลซ์บวร์ก|64|#D2122E|#FFFFFF|Red Bull Arena|Salzburg|30188
Sturm Graz|สตวร์ม กราซ|62|#1A1A1A|#FFFFFF|Merkur Arena|Graz|16364
LASK|แอลเอเอสเค|60|#1A1A1A|#FFFFFF|Raiffeisen Arena|Linz|19080
Rapid Wien|ราปิด เวียนนา|59|#0B7A3E|#FFFFFF|Allianz Stadion|Wien|28345
Austria Wien|ออสเตรีย เวียนนา|57|#5B2A86|#FFFFFF|Generali Arena|Wien|17656
Wolfsberger AC|โวล์ฟสแบร์เกอร์|56|#1A1A1A|#FFFFFF|Lavanttal-Arena|Wolfsberg|7300
@เซอร์เบีย|Serbia|Čukarički,TSC,Radnički Niš,Novi Pazar,OFK Beograd,Mladost Lučani
Crvena zvezda|เรดสตาร์ เบลเกรด|65|#D2122E|#FFFFFF|Rajko Mitić Stadium|Beograd|51755
Partizan|ปาร์ติซาน|58|#1A1A1A|#FFFFFF|Partizan Stadium|Beograd|29775
Vojvodina|วอยโวดิน่า|54|#C8102E|#FFFFFF|Karađorđe Stadium|Novi Sad|14458
@โครเอเชีย|Croatia|Osijek,Lokomotiva,Varaždin,Gorica,Istra 1961,Slaven Belupo
Dinamo Zagreb|ดินาโม ซาเกร็บ|64|#1D4F9C|#FFFFFF|Stadion Maksimir|Zagreb|24851
Hajduk Split|ไฮจ์ดุค สปลิท|58|#FFFFFF|#1D4F9C|Stadion Poljud|Split|33987
Rijeka|ริเยก้า|58|#62B1E5|#FFFFFF|Stadion Rujevica|Rijeka|8279
@เดนมาร์ก|Denmark|Silkeborg,Randers,Viborg,Sønderjyske,OB,Fredericia
København|โคเปนเฮเก้น|66|#FFFFFF|#1D4F9C|Parken|København|38065
Midtjylland|มิดทิลแลนด์|65|#1A1A1A|#C8102E|MCH Arena|Herning|11432
Brøndby|บรอนด์บี้|60|#FFD100|#14439B|Brøndby Stadion|Brøndby|29000
AGF|เอจีเอฟ|58|#FFFFFF|#14284B|Ceres Park|Aarhus|12000
Nordsjælland|นอร์ดจาลลันด์|57|#C8102E|#F2C230|Right to Dream Park|Farum|10300
@สวิตเซอร์แลนด์|Switzerland|Zürich,Luzern,Sion,Grasshopper,Winterthur
Basel|บาเซิ่ล|63|#C8102E|#14439B|St. Jakob-Park|Basel|37994
Young Boys|ยัง บอยส์|62|#FFD100|#1A1A1A|Stadion Wankdorf|Bern|31783
Lugano|ลูกาโน่|58|#1A1A1A|#FFFFFF|||
Servette|เซอร์แว็ตต์|57|#7A1E2E|#FFFFFF|Stade de Genève|Genève|30084
St. Gallen|ซังต์ กัลเล่น|57|#0B7A3E|#FFFFFF|Kybunpark|St. Gallen|19694
Thun|ธูน|57|#C8102E|#FFFFFF|Stockhorn Arena|Thun|10014
Lausanne-Sport|โลซาน|56|#1D4F9C|#FFFFFF|Stade de la Tuilière|Lausanne|12544
@โปแลนด์|Poland|Pogoń Szczecin,Widzew Łódź,Cracovia,Zagłębie Lubin,Piast Gliwice,Radomiak
Lech Poznań|เลช พอซนัน|61|#1D4F9C|#FFFFFF|Enea Stadion|Poznań|42837
Raków Częstochowa|ราคูฟ|61|#C8102E|#1D4F9C|Stadion Raków|Częstochowa|5500
Legia Warszawa|ลีเกีย วอร์ซอว์|60|#0B7A3E|#FFFFFF|Stadion Wojska Polskiego|Warszawa|31103
Jagiellonia Białystok|ยากีลโลเนีย|60|#FFD100|#C8102E|Chorten Arena|Białystok|22432
Górnik Zabrze|กอร์นิก ซาบเซ่|56|#1D4F9C|#C8102E|Arena Zabrze|Zabrze|31871
@ฮังการี|Hungary|Debrecen,Újpest,MTK Budapest,Paks,Diósgyőr,Nyíregyháza
Ferencváros|เฟเรนซ์วารอส|64|#0B7A3E|#FFFFFF|Groupama Aréna|Budapest|23700
Puskás Akadémia|ปุสกัส อคาเดเมีย|54|#14439B|#F2C230|Pancho Aréna|Felcsút|3816
Győri ETO|เกียร์|54|#0B7A3E|#FFFFFF|ETO Park|Győr|15600
@โรมาเนีย|Romania|Rapid București,Dinamo București,Farul Constanța,Petrolul Ploiești,Sepsi,UTA Arad
FCSB|เอฟซีเอสบี|61|#D2122E|#14439B|Arena Națională|București|55634
CFR Cluj|ซีเอฟอาร์ คลูจ|58|#7A1E2E|#FFFFFF|Dr. Constantin Rădulescu|Cluj-Napoca|22198
Universitatea Craiova|ยูนิเวอร์ซิเตเตีย ไครโอว่า|58|#14439B|#FFFFFF|Stadionul Ion Oblemenco|Craiova|30983
@บัลแกเรีย|Bulgaria|Cherno More,Lokomotiv Plovdiv,Botev Plovdiv,Arda,CSKA 1948,Slavia Sofia
Ludogorets|ลูโดโกเรตส์|61|#0B7A3E|#FFFFFF|Huvepharma Arena|Razgrad|10422
Levski Sofia|เลฟสกี้ โซเฟีย|57|#14439B|#FFFFFF|Georgi Asparuhov|Sofia|25000
CSKA Sofia|ซีเอสเคเอ โซเฟีย|56|#C8102E|#FFFFFF|||
@ไซปรัส|Cyprus|Apollon Limassol,Aris Limassol,Anorthosis,AEL Limassol,Ethnikos Achna
Pafos|ปาฟอส|61|#1D4F9C|#FFFFFF|Stelios Kyriakides|Paphos|9394
Omonia|โอโมเนีย|58|#0B7A3E|#FFFFFF|GSP Stadium|Nicosia|22859
AEK Larnaca|เออีเค ลาร์นาก้า|58|#F2C230|#0B7A3E|AEK Arena|Larnaca|8058
APOEL|อาโปเอล|57|#F2C230|#14439B|GSP Stadium|Nicosia|22859
@อิสราเอล|Israel|Beitar Jerusalem,Hapoel Tel Aviv,Maccabi Netanya,Hapoel Haifa,Bnei Sakhnin
Maccabi Tel Aviv|มัคคาบี้ เทล อาวีฟ|59|#FFD100|#14439B|||
Hapoel Be'er Sheva|ฮาโปเอล เบียร์ เชว่า|57|#C8102E|#FFFFFF|||
Maccabi Haifa|มัคคาบี้ ไฮฟา|57|#0B7A3E|#FFFFFF|||
@สวีเดน|Sweden|AIK,IFK Göteborg,Elfsborg,Norrköping,Sirius,GAIS
Malmö FF|มัลโม่|61|#62B1E5|#FFFFFF|Eleda Stadion|Malmö|22500
Hammarby|ฮัมมาร์บี้|57|#0B7A3E|#FFFFFF|3Arena|Stockholm|30000
Djurgården|เยอร์การ์เด้น|57|#62B1E5|#14284B|3Arena|Stockholm|30000
Häcken|แฮ็คเก้น|57|#F2C230|#1A1A1A|Nordic Wellness Arena|Göteborg|6316
Mjällby|มยัลบี้|57|#F2C230|#1A1A1A|Strandvallen|Hällevik|6750
@อาเซอร์ไบจาน|Azerbaijan|Neftçi,Zira,Araz-Naxçıvan,Turan Tovuz,Sumqayıt
Qarabağ|คาราบัก|64|#1A1A1A|#FFFFFF|Tofiq Bahramov Stadium|Bakı|31200
Sabah|ซาบาห์ บากู|56|#1A1A1A|#E5739A|Bank Respublika Arena|Masazır|13000
@คาซัคสถาน|Kazakhstan|Tobol,Aktobe,Ordabasy,Elimai,Kyzylzhar
Kairat|ไครัต|57|#FFD100|#1A1A1A|Ortalyq stadion|Almaty|23804
Astana|อัสตาน่า|55|#62B1E5|#F2C230|Astana Arena|Astana|30244
@สโลวาเกีย|Slovakia|DAC Dunajská Streda,Ružomberok,Podbrezová,Košice,Trenčín
Slovan Bratislava|สโลวาน บราติสลาว่า|59|#62B1E5|#FFFFFF|Tehelné pole|Bratislava|22500
Spartak Trnava|สปาร์ตัก ตรนาว่า|54|#C8102E|#1A1A1A|Štadión Antona Malatinského|Trnava|18200
Žilina|ซิลิน่า|54|#F2C230|#0B7A3E|Štadión pod Dubňom|Žilina|10280
@สโลวีเนีย|Slovenia|Koper,Mura,Bravo,Domžale,Radomlje
Celje|เซลเย่|57|#14439B|#F2C230|Stadion Z'dežele|Celje|13059
Olimpija Ljubljana|โอลิมปิย่า|55|#0B7A3E|#FFFFFF|Stožice|Ljubljana|16038
Maribor|มาริบอร์|54|#5B2A86|#F2C230|Ljudski vrt|Maribor|11709
@ไอซ์แลนด์|Iceland|Valur,KR,Stjarnan,FH,KA
Breiðablik|ไบรด้าบลิค|50|#0B7A3E|#FFFFFF|Kópavogsvöllur|Kópavogur|5501
Víkingur Reykjavík|วิคิงเกอร์|50|#C8102E|#1A1A1A|Víkingsvöllur|Reykjavík|1450
@ไอร์แลนด์|Ireland|Bohemian,Derry City,St Patrick's Athletic,Sligo Rovers,Galway United
Shamrock Rovers|แชมร็อค โรเวอร์ส|50|#0B7A3E|#FFFFFF|Tallaght Stadium|Dublin|10500
Shelbourne|เชลเบิร์น|48|#C8102E|#FFFFFF|Tolka Park|Dublin|5700
@อาร์เมเนีย|Armenia|Pyunik,Urartu,Alashkert,Van,Shirak
Noah|โนอาห์|53|#1A1A1A|#FFFFFF|||
Ararat-Armenia|อารารัต อาร์เมเนีย|49|#C8102E|#14439B|||
@บอสเนีย|Bosnia|Sarajevo,Željezničar,Velež Mostar,Široki Brijeg,Posušje
Zrinjski Mostar|ซรินย์สกี้|53|#FFFFFF|#C8102E|Stadion pod Bijelim Brijegom|Mostar|9000
Borac Banja Luka|โบรัช|52|#C8102E|#14439B|Gradski stadion|Banja Luka|10030
@คอซอวอ|Kosovo|Prishtina,Llapi,Gjilani,Dukagjini,Malisheva
Drita|ดริต้า|52|#14439B|#FFFFFF|||
Ballkani|บัลล์คานี่|50|#F47A20|#FFFFFF|||
@มาซิโดเนียเหนือ|North Macedonia|Struga,Rabotnički,Sileks,Tikvesh,Akademija Pandev
Shkëndija|ชเคนดิย่า|51|#C8102E|#1A1A1A|||
Vardar|วาร์ดาร์|47|#C8102E|#1A1A1A|Toše Proeski Arena|Skopje|33011
@ฟินแลนด์|Finland|Ilves,Inter Turku,SJK,VPS,Haka
HJK|เอชเจเค|53|#14439B|#FFFFFF|Bolt Arena|Helsinki|10770
KuPS|กุปส์|52|#FFD100|#1A1A1A|Väre Areena|Kuopio|5000
@มอลโดวา|Moldova|Petrocub,Zimbru,Milsami,Bălți,Dacia Buiucani
Sheriff Tiraspol|เชริฟฟ์|52|#FFD100|#1A1A1A|Sheriff Stadium|Tiraspol|12746
@ลัตเวีย|Latvia|Liepāja,Valmiera,Auda,Daugavpils,Jelgava
RFS|อาร์เอฟเอส|51|#14439B|#FFFFFF|LNK Sporta Parks|Rīga|2300
Riga FC|ริก้า|51|#14284B|#62B1E5|Skonto Stadium|Rīga|8087
@ลิทัวเนีย|Lithuania|Kauno Žalgiris,Hegelmann,Panevėžys,Šiauliai,Sūduva
Žalgiris|ซัลกิริส|50|#0B7A3E|#FFFFFF|LFF stadionas|Vilnius|5067
@เอสโตเนีย|Estonia|Levadia,Paide,Nõmme Kalju,Tammeka,Trans
Flora Tallinn|ฟลอร่า ทาลลินน์|46|#0B7A3E|#FFFFFF|Lilleküla Stadium|Tallinn|14336
@ลักเซมเบิร์ก|Luxembourg|Dudelange,Swift Hesperange,Progrès Niederkorn,Racing Union,UNA Strassen
Differdange 03|ดิฟแฟร์ดองช์|47|#C8102E|#1A1A1A|||
@เวลส์|Wales|Connah's Quay,Penybont,Haverfordwest,Bala Town,Caernarfon
The New Saints|เดอะ นิว เซนต์ส|47|#0B7A3E|#FFFFFF|Park Hall|Oswestry|2034
@ไอร์แลนด์เหนือ|Northern Ireland|Glentoran,Cliftonville,Crusaders,Coleraine,Ballymena
Linfield|ลินฟิลด์|47|#14439B|#FFFFFF|Windsor Park|Belfast|18500
Larne|ลาร์น|46|#C8102E|#FFFFFF|Inver Park|Larne|3000
@แอลเบเนีย|Albania|Tirana,Vllaznia,Partizani,Dinamo City,Elbasani
Egnatia|เอ็กนาเทีย|49|#14439B|#FFFFFF|Arena Egnatia|Rrogozhinë|4000
@จอร์เจีย|Georgia|Dinamo Tbilisi,Torpedo Kutaisi,Dila Gori,Dinamo Batumi,Samgurali
Iberia 1999|ไอบีเรีย 1999|50|#1D4F9C|#FFFFFF|||
@มอลตา|Malta|Floriana,Birkirkara,Hibernians,Sliema Wanderers,Valletta
Ħamrun Spartans|ฮัมรุน สปาร์ตันส์|47|#C8102E|#1A1A1A|||
@ยิบรอลตาร์|Gibraltar|St Joseph's,Magpies,Europa FC,Lynx,Manchester 62
Lincoln Red Imps|ลินคอล์น เร้ดอิมป์ส|45|#C8102E|#1A1A1A|||`.split('\n').forEach(x=>{const q=x.replace('@','').split('|');if(x[0]==='@'){H=q[0];L='ลีกสูงสุด'+H;LGC[L]=H;LGE[L]=q[1]+' top flight';CEN[H]=q[1];LGMT[L]=.6;EUXL[L]={h:H,l:[],x:q[2].split(',')};return}
 const[n,th,st,c1,c2,sd,ct,cp]=q,c={n,lg:L,home:H,t:(+st-50)/8,c1,c2,eux:1};EUX[n]=c;CLM[n]=CLM[n]||c;EUXL[L].l.push(n);if(sd&&!STAD[n])STAD[n]={s:[sd,sd],k:+cp,c:[ct,ct]};if(!NWC.has(n))NWC.set(n,{s:th,n:'',f:th})});
 /* ทีมอื่นในลีก ใช้ตอนหน้าแมตช์สุ่มฟอร์มย้อนหลังของคู่แข่ง */for(const l in EUXL)LGT[l]=[...EUXL[l].l,...EUXL[l].x]}
/* คลังชื่อของประเทศที่เกิดในเกมไม่ได้ ประเทศ|ชื่อ|นามสกุล  (= ใช้คลังของประเทศที่ภาษาใกล้กัน) */
`เช็กเกีย|Jan,Tomáš,Petr,Lukáš,Jakub,Ondřej,David,Michal,Matěj,Vojtěch,Filip,Adam|Novák,Svoboda,Dvořák,Černý,Procházka,Kučera,Veselý,Horák,Němec,Marek,Pospíšil,Hájek,Král,Beneš,Fiala,Sedláček,Doležal,Zeman,Kolář,Navrátil,Čermák,Vaněk,Urban,Kříž
สโลวาเกีย|Martin,Peter,Juraj,Marek,Lukáš,Samuel,Matúš,Róbert,Patrik,Denis,Adam,Tomáš|Kováč,Horváth,Varga,Tóth,Baláž,Molnár,Szabó,Lukáč,Polák,Hudák,Šimko,Oravec,Mráz,Gajdoš,Ďuriš,Bielik,Hlinka,Vrábel,Kollár,Švec
กรีซ|Giorgos,Dimitris,Kostas,Nikos,Panagiotis,Vangelis,Christos,Thanasis,Giannis,Sotiris,Stavros,Petros|Papadopoulos,Georgiou,Nikolaidis,Karagiannis,Vlachos,Makris,Pappas,Oikonomou,Dimitriou,Alexiou,Samaris,Kotsiras,Mantas,Kyriakou,Galanis,Zervas,Lazaridis,Stathis,Tsimikas,Manolas
ไซปรัส=กรีซ
นอร์เวย์|Erik,Magnus,Henrik,Sander,Jonas,Kristian,Ole,Mathias,Fredrik,Andreas,Sondre,Håkon|Hansen,Johansen,Olsen,Larsen,Andersen,Pedersen,Nilsen,Kristiansen,Jensen,Karlsen,Berg,Haugen,Hagen,Solberg,Bakken,Moen,Strand,Lund,Dahl,Eide
สวีเดน|Erik,Oscar,Viktor,Emil,Gustav,Axel,Simon,Anton,Filip,Hugo,Isak,Ludvig|Andersson,Johansson,Karlsson,Nilsson,Eriksson,Larsson,Olsson,Persson,Svensson,Gustafsson,Lindberg,Lindström,Bergström,Sjöberg,Holm,Nyström,Ekdal,Wallin,Sandberg,Forsberg
เดนมาร์ก|Mads,Rasmus,Mikkel,Frederik,Christian,Nikolaj,Jesper,Lasse,Anders,Kasper,Victor,Simon|Nielsen,Jensen,Hansen,Pedersen,Christensen,Larsen,Sørensen,Rasmussen,Madsen,Kristensen,Olsen,Thomsen,Poulsen,Mortensen,Knudsen,Jakobsen,Møller,Holm,Lund,Vestergaard
ไอซ์แลนด์|Aron,Birkir,Jón,Kári,Ragnar,Arnór,Ísak,Viktor,Davíð,Hörður,Kristján,Andri|Jónsson,Sigurðsson,Guðmundsson,Gunnarsson,Ólafsson,Magnússon,Einarsson,Kristjánsson,Stefánsson,Jóhannsson,Björnsson,Bjarnason,Árnason,Helgason,Traustason,Finnbogason
ฟินแลนด์|Juho,Mikko,Joel,Lauri,Eetu,Ville,Antti,Teemu,Jere,Niko,Onni,Kaan|Korhonen,Virtanen,Mäkinen,Nieminen,Mäkelä,Hämäläinen,Laine,Heikkinen,Koskinen,Järvinen,Lehtonen,Saarinen,Salminen,Heinonen,Niemi,Kallio,Salonen,Rantanen
ยูเครน|Andriy,Oleksandr,Mykola,Serhiy,Dmytro,Vitaliy,Yevhen,Bohdan,Artem,Roman,Maksym,Danylo|Kovalenko,Shevchenko,Bondarenko,Tkachenko,Kravchenko,Oliynyk,Lysenko,Marchenko,Savchenko,Rudenko,Melnyk,Petrenko,Klymenko,Pavlenko,Moroz,Polishchuk,Hrytsenko,Sydorenko,Boyko,Zinchuk
ออสเตรีย|Lukas,Stefan,Dominik,Christoph,Michael,Florian,Raphael,Thomas,Patrick,Marcel,Philipp,Manuel|Gruber,Huber,Bauer,Wagner,Steiner,Moser,Hofer,Leitner,Berger,Fuchs,Eder,Fischer,Schmid,Winkler,Weber,Schwarz,Maier,Reiter,Brunner,Auer
สวิตเซอร์แลนด์|Fabian,Yann,Silvan,Cédric,Marco,Loris,Nico,Ruben,Kevin,Dereck,Michel,Steven|Müller,Meier,Schmid,Keller,Weber,Huber,Schneider,Frei,Baumann,Zimmermann,Gerber,Graf,Wyss,Roth,Suter,Favre,Rochat,Bianchi,Bernasconi,Moser
เซอร์เบีย|Nikola,Marko,Stefan,Luka,Aleksandar,Miloš,Filip,Dušan,Uroš,Nemanja,Strahinja,Vuk|Jovanović,Petrović,Nikolić,Marković,Đorđević,Stojanović,Ilić,Stanković,Pavlović,Milošević,Kostić,Živković,Ristić,Popović,Lukić,Savić,Mitrović,Radović,Tomić,Simić
โครเอเชีย|Ivan,Luka,Mateo,Josip,Ante,Marin,Domagoj,Petar,Dario,Lovro,Bruno,Toni|Horvat,Kovačević,Babić,Marić,Jurić,Novak,Knežević,Vuković,Matić,Perić,Božić,Blažević,Grgić,Šimić,Pavić,Barišić,Filipović,Lovrić,Vidović,Bilić
บอสเนีย=โครเอเชีย
สโลวีเนีย|Jan,Luka,Žan,Matic,Nejc,Rok,Tilen,Blaž,Gregor,Domen,Jaka,Miha|Novak,Horvat,Kovačič,Krajnc,Zupan,Potočnik,Mlakar,Kos,Vidmar,Golob,Turk,Božič,Kralj,Korošec,Zupančič,Bizjak,Hribar,Kotnik
มาซิโดเนียเหนือ|Stefan,Darko,Bojan,Filip,Aleksandar,Goran,Enis,Visar,Arijan,David,Kire,Tihomir|Trajkovski,Ristovski,Stojanovski,Nikolovski,Petrovski,Jovanovski,Spirovski,Alimi,Ademi,Musliu,Velkovski,Dimoski,Atanasov,Kostadinov,Ristevski,Angelov
โปแลนด์|Jakub,Mateusz,Kamil,Bartosz,Piotr,Michał,Paweł,Krzysztof,Adrian,Szymon,Filip,Maciej|Nowak,Kowalski,Wiśniewski,Wójcik,Kamiński,Lewandowicz,Zieliński,Szymański,Woźniak,Dąbrowski,Kozłowski,Jankowski,Mazur,Wojciechowski,Kwiatkowski,Krawczyk,Piotrowski,Grabowski,Pawlak,Michalski
ฮังการี|Bence,Ádám,Dominik,Balázs,Gergő,Zsolt,Márton,Dániel,Krisztián,Attila,Roland,Kevin|Nagy,Kovács,Tóth,Szabó,Horváth,Varga,Kiss,Molnár,Németh,Farkas,Balogh,Papp,Takács,Juhász,Lakatos,Mészáros,Simon,Fekete
โรมาเนีย|Andrei,Alexandru,Ionuț,Răzvan,Florin,Denis,Valentin,Marius,Cristian,Dennis,Nicolae,Darius|Popescu,Ionescu,Popa,Radu,Stan,Dumitru,Stoica,Gheorghe,Matei,Ciobanu,Rusu,Munteanu,Marin,Tudor,Dobre,Barbu,Nistor,Florea,Olaru,Bîrligea
มอลโดวา=โรมาเนีย
บัลแกเรีย|Ivan,Georgi,Dimitar,Kiril,Todor,Aleksandar,Martin,Spas,Radoslav,Filip,Stanislav,Plamen|Ivanov,Georgiev,Dimitrov,Petrov,Nikolov,Hristov,Stoyanov,Todorov,Iliev,Kolev,Vasilev,Marinov,Atanasov,Angelov,Yordanov,Popov,Tsvetkov,Rusev
อิสราเอล|Eran,Dor,Omer,Yonatan,Gal,Tal,Liel,Roy,Idan,Sagiv,Oscar,Ofir|Cohen,Levi,Mizrahi,Peretz,Biton,Dahan,Avraham,Friedman,Malka,Azulay,Katz,Yosef,Gabay,Haddad,Amar,Shalev
อาเซอร์ไบจาน|Elvin,Toral,Rəşad,Ramil,Mahir,Emin,Namiq,Tural,Abbas,Renat,Aleksey,Rahim|Məmmədov,Əliyev,Hüseynov,Həsənov,Quliyev,İsmayılov,Bayramov,Cəfərov,Mustafayev,Sadıqov,Axundov,Kərimov,Nəzərov,Rzayev,Abdullayev,Mirzəyev
คาซัคสถาน|Azamat,Nurali,Islambek,Askhat,Maksim,Bauyrzhan,Yerkin,Abat,Aslan,Dauren,Sultanbek,Temirlan|Akhmetov,Ospanov,Ibragimov,Kassymov,Suleimenov,Zhumabayev,Nurgaliyev,Beisebekov,Tapalov,Kuat,Orazov,Abiken,Seidakhmet,Muzhikov,Zainutdinov,Marochkin
ไอร์แลนด์|Conor,Sean,Jack,Aaron,Liam,Daniel,Dylan,Rory,Graham,Darragh,Evan,Cian|Murphy,Kelly,O'Sullivan,Walsh,Smith,O'Brien,Byrne,Ryan,O'Connor,O'Neill,Doyle,McCarthy,Gallagher,Doherty,Kennedy,Lynch,Murray,Quinn,Moore,McLoughlin
ไอร์แลนด์เหนือ=ไอร์แลนด์
เวลส์|Rhys,Aaron,Ben,Joe,Gareth,Owen,Dylan,Tom,Harry,Ethan,Declan,Ryan|Jones,Williams,Davies,Evans,Thomas,Roberts,Lewis,Hughes,Morgan,Griffiths,Edwards,Owen,James,Rees,Price,Jenkins
ยิบรอลตาร์|Lee,Roy,Tjay,Liam,Jayce,Kian,Ethan,Louie,Nicholas,Graeme,Julian,Bernardo|Casciaro,Chipolina,Walker,Wiseman,Olivero,Coleing,Annesley,Ronan,Mouelhi,Jolley,Hernandez,Torrilla,Valarino,Bent,Britto,Pozo
มอลตา|Matthew,Joseph,Zach,Teddy,Jurgen,Kurt,Luke,Ryan,Jake,Steve,Paul,Alexander|Borg,Camilleri,Vella,Farrugia,Zammit,Galea,Micallef,Grech,Attard,Spiteri,Azzopardi,Muscat,Mifsud,Pisani,Shaw,Guillaumier
อาร์เมเนีย|Tigran,Artak,Eduard,Hovhannes,Narek,Gevorg,Arman,Styopa,Edgar,Grant,Vahan,Davit|Grigoryan,Hakobyan,Sargsyan,Harutyunyan,Petrosyan,Khachatryan,Vardanyan,Karapetyan,Gevorgyan,Hovhannisyan,Avetisyan,Mkrtchyan,Barseghyan,Spertsyan,Muradyan,Manukyan
แอลเบเนีย|Arben,Ardit,Endri,Klaus,Kristal,Elseid,Taulant,Marash,Ermir,Redi,Albi,Nedim|Hoxha,Shehu,Gjoni,Krasniqi,Berisha,Gashi,Morina,Kastrati,Rama,Hysenaj,Çela,Lika,Muçi,Bytyqi,Dervishi,Zeqiri,Hoti,Bajrami
คอซอวอ=แอลเบเนีย
จอร์เจีย|Giorgi,Luka,Levan,Otar,Zurab,Nika,Guram,Saba,Irakli,Vato,Lasha,Budu|Beridze,Kapanadze,Gelashvili,Lomidze,Kvaratsia,Tsiklauri,Maisuradze,Giorgadze,Mamardashvili,Kiteishvili,Davitashvili,Lobjanidze,Gagua,Shengelia,Kakabadze,Zivzivadze
ลัตเวีย|Jānis,Roberts,Artūrs,Kristers,Dāvis,Raimonds,Andrejs,Vladislavs,Mārtiņš,Eduards,Aleksejs,Renārs|Bērziņš,Kalniņš,Ozoliņš,Krūmiņš,Liepiņš,Balodis,Zariņš,Jansons,Petersons,Vanags,Ikaunieks,Černomordijs,Savaļnieks,Gutkovskis,Uldriķis,Emsis
ลิทัวเนีย|Lukas,Mantas,Paulius,Edvinas,Domantas,Justas,Gytis,Karolis,Modestas,Tomas,Nauris,Rokas|Kazlauskas,Petrauskas,Jankauskas,Stankevičius,Butkus,Žukauskas,Paulauskas,Urbonas,Lasickas,Girdvainis,Novikovas,Šimkus,Černych,Baravykas,Utkus,Gineitis
เอสโตเนีย|Karl,Mattias,Rauno,Sten,Henri,Markus,Taijo,Vlasiy,Martin,Robert,Kevin,Erik|Tamm,Saar,Sepp,Mägi,Kask,Kukk,Rebane,Ilves,Pärn,Koppel,Lepik,Kallas,Käit,Paskotši,Sappinen,Zenjov
ลักเซมเบิร์ก|Leandro,Gerson,Maxime,Dirk,Laurent,Mathias,Olivier,Florian,Yvandro,Danel,Enes,Anthony|Schmit,Weber,Muller,Hoffmann,Wagner,Thill,Martins,Rodrigues,Jans,Carlson,Olesen,Moris,Pereira,Chanot,Gerson,Bohnert`.split('\n').forEach(l=>{const e=l.match(/^([^|=]+)=(.+)$/);if(e){NXL[e[1]]=NXL[e[2]];return}const[c,m,s]=l.split('|');NXL[c]={m:m.split(','),l:s.split(',')}});
/* สโมสรที่ได้เล่นจริงในฤดูกาล 2025/26 ใช้เป็นฤดูกาลแรกของโลกในเกม */
const EUR0={UCL:'Paris Saint-Germain;Real Madrid;Manchester City;Bayern München;Liverpool;Inter;Chelsea;Borussia Dortmund;Barcelona;Arsenal;Bayer Leverkusen;Atlético Madrid;Benfica;Atalanta;Villarreal;Juventus;Eintracht Frankfurt;Club Brugge;Tottenham Hotspur;PSV;Ajax;Napoli;Sporting CP;Olympiacos;Slavia Praha;Bodø/Glimt;Marseille;København;Monaco;Galatasaray;Union Saint-Gilloise;Qarabağ;Athletic Club;Newcastle United;Pafos;Kairat',
UEL:"Aston Villa;Nottingham Forest;Roma;Bologna;Real Betis;Celta Vigo;VfB Stuttgart;SC Freiburg;Lille;Lyon;Nice;Porto;Braga;Feyenoord;Go Ahead Eagles;Utrecht;Fenerbahçe;Genk;Rangers;Celtic;PAOK;Panathinaikos;Viktoria Plzeň;Basel;Young Boys;Red Bull Salzburg;Sturm Graz;Midtjylland;Malmö FF;Brann;Ferencváros;Dinamo Zagreb;Crvena zvezda;FCSB;Ludogorets;Maccabi Tel Aviv",
UECL:'Crystal Palace;Fiorentina;Rayo Vallecano;Mainz 05;Strasbourg;AZ;AEK Athens;Sparta Praha;Sigma Olomouc;Rapid Wien;Lausanne-Sport;Dynamo Kyiv;Shakhtar Donetsk;Legia Warszawa;Lech Poznań;Jagiellonia Białystok;Raków Częstochowa;Samsunspor;Celje;Rijeka;Slovan Bratislava;Zrinjski Mostar;Universitatea Craiova;Häcken;Aberdeen;Shamrock Rovers;Shelbourne;Breiðablik;KuPS;Noah;Omonia;AEK Larnaca;Drita;Shkëndija;Ħamrun Spartans;Lincoln Red Imps'};
/* นัดชิงจริงที่ผ่านมา: คู่ชิง สกอร์ จุดโทษ  ปีแรกของแต่ละถ้วยอยู่หน้าสุด */
const EUFR={UCL:[2010,'Manchester United|3-1;Bayern München|1-1|4-3;Borussia Dortmund|2-1;Atlético Madrid|4-1;Juventus|3-1;Atlético Madrid|1-1|5-3;Juventus|4-1;Liverpool|3-1;Tottenham Hotspur|2-0;Paris Saint-Germain|1-0;Manchester City|1-0;Liverpool|1-0;Inter|1-0;Borussia Dortmund|2-0;Inter|5-0'],
UEL:[2010,'Braga|1-0;Athletic Club|3-0;Benfica|2-1;Benfica|0-0|4-2;Dnipro|3-2;Liverpool|3-1;Ajax|2-0;Marseille|3-0;Arsenal|4-1;Inter|3-2;Manchester United|1-1|11-10;Rangers|1-1|5-4;Roma|1-1|4-1;Bayer Leverkusen|3-0;Manchester United|1-0'],
UECL:[2021,'Feyenoord|1-0;Fiorentina|2-1;Fiorentina|1-0;Real Betis|4-1']};
/* รหัสสามตัวอักษรที่ใช้ในสายการแข่งขัน */
const EUAB=Object.fromEntries("Arsenal:ARS,Chelsea:CHE,Liverpool:LIV,Manchester City:MCI,Manchester United:MUN,Tottenham Hotspur:TOT,Newcastle United:NEW,Aston Villa:AVL,Brighton & Hove Albion:BHA,West Ham United:WHU,Crystal Palace:CRY,Nottingham Forest:NFO,Bournemouth:BOU,Wolverhampton Wanderers:WOL,Leeds United:LEE,Real Madrid:RMA,Barcelona:BAR,Atlético Madrid:ATM,Sevilla:SEV,Real Sociedad:RSO,Villarreal:VIL,Athletic Club:ATH,Real Betis:BET,Celta Vigo:CEL,Rayo Vallecano:RAY,Inter:INT,Juventus:JUV,AC Milan:MIL,Napoli:NAP,Atalanta:ATA,Fiorentina:FIO,Bologna:BOL,Bayern München:FCB,Borussia Dortmund:BVB,Bayer Leverkusen:B04,RB Leipzig:RBL,Eintracht Frankfurt:SGE,VfB Stuttgart:VFB,VfL Wolfsburg:WOB,Union Berlin:FCU,Mainz 05:M05,SC Freiburg:SCF,TSG Hoffenheim:TSG,Werder Bremen:SVW,Borussia Mönchengladbach:BMG,Hamburger SV:HSV,1. FC Köln:KOE,FC Augsburg:FCA,FC St. Pauli:STP,1. FC Heidenheim:HDH,Paris Saint-Germain:PSG,Marseille:OM,Lyon:OL,Monaco:ASM,Lille:LIL,Sporting CP:SCP,Vitória de Guimarães:VSC,PSV:PSV,Club Brugge:CLB,Union Saint-Gilloise:USG,Galatasaray:GAL,Fenerbahçe:FB,Beşiktaş:BJK,Crvena zvezda:CZV,Dinamo Zagreb:DZG,Red Bull Salzburg:RBS,Sturm Graz:STU,Slavia Praha:SLP,Sparta Praha:SPP,Viktoria Plzeň:PLZ,København:FCK,Bodø/Glimt:BOD,Shakhtar Donetsk:SHK,Dynamo Kyiv:DYK,AEK Athens:AEK,Maccabi Tel Aviv:MTA,Maccabi Haifa:MHA,Hapoel Be'er Sheva:HBS,Slovan Bratislava:SLO,Spartak Trnava:TRN,Levski Sofia:LEV,CSKA Sofia:CSK,Lech Poznań:LPO,Legia Warszawa:LEG,Universitatea Craiova:CRA,AEK Larnaca:AEL,Lincoln Red Imps:LRI,The New Saints:TNS,Real Oviedo:OVI,Le Havre:HAC,Paris FC:PFC".split(',').map(x=>x.split(':')));
const euAb=n=>EUAB[n]||n.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/^(FC|SC|SV|AC|1\. FC) /,'').replace(/[^A-Za-z0-9]/g,'').slice(0,3).toUpperCase();
