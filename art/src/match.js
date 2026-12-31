/* ---------- ทีมในสนาม: ตำแหน่งย่อย แผนการเล่น ผังตัวจริง เบอร์เสื้อ ----------
   แถวละทีม: ชื่อ|แผน|กองหลัง|กองกลาง|กองหน้า ตามลำดับชื่อใน RSQ
   กองหลัง c กลาง l ซ้าย r ขวา  กองกลาง d ตัวรับ c กลาง a ตัวรุก  กองหน้า l ปีกซ้าย r ปีกขวา s หน้าเป้า */
const PROLE={},TFORM={};
`Manchester City|A|clccrrcl|dccaacd|lrlsr
Liverpool|B|cclrrlcc|ccdcad|rsslr
Arsenal|A|ccrrllcl|acdcaa|rsllrss
Chelsea|B|rccclrcl|dcadc|rssrll
Manchester United|E|cccclrrlc|adcda|rrlss
Tottenham Hotspur|B|ccrllcc|accdcda|rrssll
Newcastle United|A|ccccrrl|dccccc|llssrr
Aston Villa|B|cccrllc|cddcaac|slrr
Brighton & Hove Albion|B|ccrllcr|daccc|lrsssr
West Ham United|B|cccrlrc|accdd|lrsr
Everton|B|ccclrrr|dccaaa|rlssr
Crystal Palace|E|cccrllc|ddcc|rlss
Fulham|B|ccclrrc|dcdaaa|rrlss
Brentford|B|cccclrr|acdca|llsr
Sunderland|A|ccclrrr|dcacac|lrssr
Burnley|B|ccrlccr|dcca|lrsssr
Real Madrid|B|ccccrrllcl|acdcaca|slrrss
Barcelona|B|ccrlccl|cdcaadd|rlssl
Atlético Madrid|C|ccccrrlr|dccada|rlsss
Sevilla|B|clrcr|ddccaa|sssl
Real Sociedad|A|cccllrc|aacdcc|lssr
Villarreal|C|ccrrllc|ccdda|rrssss
Athletic Club|B|cccrlrr|cdadc|rllrss
Real Betis|B|ccccrllr|aaddc|lrlsss
Valencia|C|ccclrrl|dcac|rrlsls
Getafe|D|ccrlrcr|cdda|sslr
Rayo Vallecano|B|cclrrc|ddcaacc|rlsss
Osasuna|B|ccclclr|dcadac|lssr
Celta Vigo|E|ccrrccl|ddca|slrssl
Inter|D|cccccrllr|cdccccc|ssss
Juventus|E|ccccllr|dcccc|lrrssss
AC Milan|D|cccclrlr|dcccdd|rlss
Napoli|A|cccrllcl|dccad|rllsss
Roma|E|cccrlrlc|dcacca|rrlssl
Lazio|A|cclrrlc|cdccc|lrlssl
Atalanta|E|cccccrll|cdcca|rllssr
Fiorentina|D|cccrllc|dccca|ssss
Bologna|B|ccccrrl|dccca|rlllsss
Torino|D|cccrrl|ccdadc|rsss
Genoa|D|ccclrr|dacc|rssss
Udinese|D|ccccrll|dccccc|ssss
Parma|D|cccrlcr|ccddc|lsrss
Bayern München|B|ccclrrcrl|ddcaa|rrlss
Borussia Dortmund|E|ccccrlrc|dccdcaa|rsls
Bayer Leverkusen|E|ccclrrc|cdcaada|rlssl
RB Leipzig|A|ccclrrr|cdaccd|lrrss
Eintracht Frankfurt|B|cclrcr|cdacad|lrsssl
VfB Stuttgart|B|ccclrrc|ddcac|lrrss
VfL Wolfsburg|B|cccllrr|ddcaca|rlsss
Union Berlin|E|ccclrrl|dcccd|lsrssl
Mainz 05|D|ccrclrc|dcaadc|rsss
SC Freiburg|B|ccclrlrc|dadc|lrrlsss
Hamburger SV|E|ccccrlr|cdaca|lrsrss
Paris Saint-Germain|A|ccrlccl|dcccac|slrls
Marseille|B|cccclrl|ddcca|rrllss
Lyon|B|ccrllc|ccddaa|lrls
Monaco|B|cccrlcc|dcaac|lrslss
Lille|B|cccrllr|dccac|lrssl
Nice|B|ccrlrlc|cccda|rsls
Lens|E|cccrlc|cdcc|rlssl
Rennes|B|cccclrr|cdcca|rlss
Brest|A|cclrc|dccc|rlrs
Nantes|B|ccrlrc|dccaa|rssl
Benfica|B|cccrl|cdcca|rlrss
Porto|A|cccrlrl|dcaad|lrrsss
Sporting CP|B|cccclr|dcccad|lrrss
Ajax|A|cccrrlc|cadac|lrrss
PSV|B|cccrll|dcaaa|llrsss
Feyenoord|A|cclrcl|cdadc|rllsss
Celtic|A|cccrlr|dcccac|rllss
Rangers|B|cccrllr|cdccaa|lrsss
Galatasaray|B|ccrlll|dcca|rlrss
Fenerbahçe|B|cccrlrc|cddaa|lrlss
Al-Hilal|B|cccrll|dccc|lrlsss
Al-Nassr|C|ccclr|dadca|lrrsss
Inter Miami|B|lcccrr|dccac|lrs`.split('\n').forEach(l=>{const [n,f,...g]=l.split('|');TFORM[n]=f;const q=RSQ[n];if(q)'DMF'.split('').forEach((p,i)=>q.filter(x=>x.p===p).forEach((x,j)=>{PROLE[x.n+p]=g[i][j]}))});
/* แผนการเล่น: ช่องละ ตำแหน่ง+บทบาท, x y ในสนาม 2D (ทีมเหย้าบุกไปทางขวา), แถวและคอลัมน์ในผัง */
const FORMS=(()=>{const B4='Gc 5 34 0 .5;Dl 24 10 .3 .12;Dc 19 26 .27 .37;Dc 19 42 .27 .63;Dr 24 58 .3 .88;',B3='Gc 5 34 0 .5;Dc 18 20 .26 .22;Dc 16 34 .24 .5;Dc 18 48 .26 .78;',o={
 A:['4-3-3',B4+'Md 38 34 .6 .5;Mc 46 19 .64 .2;Mc 46 49 .64 .8;Fs 70 34 1 .5;Fl 66 12 .95 .15;Fr 66 56 .95 .85'],
 B:['4-2-3-1',B4+'Md 38 26 .52 .32;Mc 38 42 .52 .68;Ma 56 34 .76 .5;Fs 71 34 1 .5;Fl 61 12 .8 .15;Fr 61 56 .8 .85'],
 C:['4-4-2',B4+'Md 41 26 .6 .36;Mc 41 42 .6 .64;Fs 68 27 1 .33;Fs 68 41 1 .67;Fl 47 9 .66 .11;Fr 47 59 .66 .89'],
 D:['3-5-2',B3+'Dl 41 8 .66 .115;Dr 41 60 .66 .885;Md 36 34 .52 .5;Mc 46 21 .62 .315;Mc 46 47 .62 .685;Fs 68 26 1 .33;Fs 68 42 1 .67'],
 E:['3-4-2-1',B3+'Dl 42 8 .55 .11;Dr 42 60 .55 .89;Md 38 27 .52 .37;Mc 38 41 .52 .63;Fs 71 34 1 .5;Fl 60 20 .79 .26;Fr 60 48 .79 .74']};
 for(const k in o)o[k]={n:o[k][0],s:o[k][1].split(';').map(x=>{const[q,a,b,u,v]=x.split(' ');return{p:q[0],r:q[1],x:+a,y:+b,u:+u,v:+v}})};return o})();
const formOf=cn=>FORMS[TFORM[cn]||'ABBAC'[aHash(cn+'f')%5]],pKey=p=>Array.isArray(p.n)?p.n[1]:p.n;
const roleOf=p=>{if(p.me)return{D:'c',M:'c',F:'s'}[p.p]||'c';if(p.p==='G')return'c';const k=p.k||pKey(p);return PROLE[k+p.p]||{D:'cclrcclr',M:'dcacdcca',F:'lrsslrss'}[p.p][aHash(k)%8]};
const RPEN={D:{l:{c:6,r:4},r:{c:6,l:4},c:{l:6,r:6}},M:{d:{c:3,a:9},c:{d:2,a:3},a:{c:4,d:9}},F:{s:{l:5,r:5},l:{r:2,s:6},r:{l:2,s:6}}},rPen=(s,p)=>p.p!==s.p?14:s.p==='G'||roleOf(p)===s.r?0:RPEN[s.p][s.r][roleOf(p)]||0;
/* เลือก 11 ตัวจริงตามแผน: เทียบฝีเท้ากับความถนัดของแต่ละช่อง */
function xiPick(sq,f,me){const sl=f.s.map(s=>({...s,ref:null}));if(me){const s=sl.find(x=>x.p===me.p&&x.r===roleOf(me))||sl.find(x=>x.p===me.p);s.ref=me}
 const used=new Set();for(;;){let b=null,bv=-1e9;for(const s of sl)if(!s.ref)for(const p of sq)if(!used.has(p)&&(p.p==='G')===(s.p==='G')){const v=(p.o||60)-rPen(s,p);if(v>bv){bv=v;b=[s,p]}}if(!b)break;b[0].ref=b[1];used.add(b[1])}
 const L=sl.filter(s=>s.ref);return{f,sl:L,xi:L.map(s=>s.ref),bench:sq.filter(p=>!used.has(p)).sort((a,b)=>b.o-a.o)}}
/* เบอร์เสื้อของทั้งทีม: เบอร์จริงถ้ามี ที่เหลือจัดตามตำแหน่ง ชื่อเดิมได้เบอร์เดิม */
const NLIST={Gc:[1,13,12,31,40],Dc:[4,5,6,15,3,2,25,24,34,35],Dl:[3,12,33,23,21,26],Dr:[2,22,20,12,24,27],Md:[6,16,5,28,14,30],Mc:[8,14,16,18,23,20,26,42],Ma:[10,8,20,21,18,30],Fl:[11,17,7,19,27,29],Fr:[7,11,17,19,22,27],Fs:[9,19,18,29,10,39]};
function noMap(sq,mine,pre){const o=new Map,used=new Set(mine?[mine]:[]),has=p=>o.has(p),put=(p,v)=>{if(!v||has(p)||used.has(v))return false;o.set(p,v);used.add(v);return true};
 if(pre)sq.forEach(p=>put(p,pre[pKey(p)]));[...sq].sort((a,b)=>b.o-a.o).forEach(p=>{if(!has(p))put(p,SQNO[pKey(p)])});
 sq.filter(p=>!has(p)).map(p=>[aHash(p.k||pKey(p)),p]).sort((a,b)=>a[0]-b[0]).forEach(([h,p])=>{const l=NLIST[p.p+roleOf(p)],s=Math.floor(Math.pow(h%97/97,2)*l.length);for(let i=0;i<l.length;i++)if(put(p,l[(s+i)%l.length]))return;for(let v=32;!put(p,v);)v++});return o}

/* ---------- ไอคอนเหตุการณ์ในแมตช์ ----------
   วงกลมขาว ลายสีเข้ม ใช้ชุดเดียวกันทุกหน้า: evIc = มีวงกลม evFl = ลายล้วนตามสีตัวอักษร */
const EVI={"ball":"<circle cx=\"12\" cy=\"12\" r=\"9.2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\"/><path d=\"M18.75 10.51L16.13 12.58L13.04 10.22L13.75 6.69L17.28 6.87ZM20.16 16.25L20.43 11.97L21.00 10.11L21.20 12.20L20.91 14.28L20.16 16.25ZM19.67 6.93L15.33 3.52L17.59 4.69L19.06 6.11L19.67 6.93ZM4.64 11.98L7.05 9.40L10.01 11.44L9.43 15.29L6.11 15.62ZM11.88 3.14L11.31 5.01L7.64 6.49L5.93 5.55L8.56 3.48ZM11.74 19.92L11.98 17.23L15.65 15.75L17.69 17.52L15.27 20.10ZM3.85 7.73L2.92 13.46L2.90 10.63L3.43 8.66L3.85 7.73ZM4.21 16.89L9.01 20.20L9.08 20.72L7.18 19.83L5.52 18.53L4.21 16.89Z\" fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\".5\" stroke-linejoin=\"round\"/>","boot":"<g transform=\"translate(-.7 1.1) rotate(-33 12 12) scale(.93)\"><path fill-rule=\"evenodd\" d=\"M1.9 13.400C1.9 11.3 4 10.5 6.7 9.6 9.3 8.7 11.5 6.9 13.1 4.700c.4-.6 1.2-.6 1.7-.1.9 1 2 1.3 3.2.8.8-.3 1.3-.8 1.8-1.3.5-.5 1.3-.4 1.6.2.9 1.9 1.3 4.3 1.3 6.900v3c0 1-.7 1.7-1.7 1.700H4.300c-1.5 0-2.4-1-2.4-2.500ZM8.1 9.9l.95-.55 1.7 2.7-.95.55zM10.35 8.45l.95-.55 1.7 2.7-.95.55zM12.35 6.6l.95-.55 1.7 2.7-.95.55z\" fill=\"currentColor\"/><path d=\"M3.7 17h2.300l-.35 2.100q-.1.5-.6.500h-.4q-.5 0-.6-.5zM7.1 17h2.300l-.35 2.100q-.1.5-.6.500h-.4q-.5 0-.6-.5zM15.6 17h2.300l-.35 2.100q-.1.5-.6.500h-.4q-.5 0-.6-.5zM19.0 17h2.300l-.35 2.100q-.1.5-.6.500h-.4q-.5 0-.6-.5z\" fill=\"currentColor\"/></g>","miss":"<g transform=\"translate(1.1 1) scale(.91)\"><path d=\"M3 18.300V7.400q0-1 1-1h16q1 0 1 1v10.9\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M9.3 11.900l5.4 5.400M14.7 11.900l-5.4 5.4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\"/></g>","pen":"<g transform=\"translate(1.1 1) scale(.91)\"><path d=\"M3 18.300V7.400q0-1 1-1h16q1 0 1 1v10.9\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"12\" cy=\"14.8\" r=\"3.2\" fill=\"currentColor\"/></g>","no":"<circle cx=\"12\" cy=\"12\" r=\"9.2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\"/><path d=\"M18.75 10.51L16.13 12.58L13.04 10.22L13.75 6.69L17.28 6.87ZM20.16 16.25L20.43 11.97L21.00 10.11L21.20 12.20L20.91 14.28L20.16 16.25ZM19.67 6.93L15.33 3.52L17.59 4.69L19.06 6.11L19.67 6.93ZM4.64 11.98L7.05 9.40L10.01 11.44L9.43 15.29L6.11 15.62ZM11.88 3.14L11.31 5.01L7.64 6.49L5.93 5.55L8.56 3.48ZM11.74 19.92L11.98 17.23L15.65 15.75L17.69 17.52L15.27 20.10ZM3.85 7.73L2.92 13.46L2.90 10.63L3.43 8.66L3.85 7.73ZM4.21 16.89L9.01 20.20L9.08 20.72L7.18 19.83L5.52 18.53L4.21 16.89Z\" fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\".5\" stroke-linejoin=\"round\"/><path d=\"M4.2 19.8 19.8 4.2\" stroke=\"#fff\" stroke-width=\"5.6\" stroke-linecap=\"round\"/><path d=\"M4.2 19.8 19.8 4.2\" stroke=\"#E0485D\" stroke-width=\"2.7\" stroke-linecap=\"round\"/>","cap":"<path d=\"M16.7 8.300a6 6 0 1 0 0 7.4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3.2\" stroke-linecap=\"round\"/>","y":"<rect x=\"6\" y=\"3.8\" width=\"12\" height=\"16.4\" rx=\"2.8\" fill=\"#FFC93F\"/>","r":"<rect x=\"6\" y=\"3.8\" width=\"12\" height=\"16.4\" rx=\"2.8\" fill=\"#EF4F67\"/>","y2":"<rect x=\"5\" y=\"4.6\" width=\"8.8\" height=\"13\" rx=\"2.2\" fill=\"#FFC93F\" transform=\"rotate(-8 9 11)\"/><rect x=\"9.4\" y=\"6.2\" width=\"9.6\" height=\"13.8\" rx=\"2.6\" fill=\"#EF4F67\" stroke=\"#fff\" stroke-width=\"1.5\"/>","in":"<circle cx=\"12\" cy=\"12\" r=\"9.3\" fill=\"#1E9A62\"/><path d=\"M7.3 12h9.200M12.7 8.200l3.9 3.8-3.9 3.8\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>","out":"<circle cx=\"12\" cy=\"12\" r=\"9.3\" fill=\"#DD5A68\"/><path d=\"M16.7 12H7.500M11.3 8.2 7.4 12l3.9 3.8\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>","swap":"<path d=\"M5 8.600h12.300M13.9 5l3.7 3.6-3.7 3.6\" fill=\"none\" stroke=\"#1E9A62\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M19 15.600H6.700M10.1 12l-3.7 3.6 3.7 3.6\" fill=\"none\" stroke=\"#DD5A68\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>","inj":"<path d=\"M9.9 5.700q0-1 1-1h2.200q1 0 1 1v4.200h4.200q1 0 1 1v2.200q0 1-1 1h-4.200v4.200q0 1-1 1h-2.200q-1 0-1-1v-4.200H5.700q-1 0-1-1v-2.200q0-1 1-1h4.200z\" fill=\"#E0485D\"/>","glove":"<g fill=\"currentColor\" transform=\"translate(.8 -.2)\"><rect x=\"6.8\" y=\"4.5\" width=\"2.9\" height=\"9\" rx=\"1.450\"/><rect x=\"10.1\" y=\"3.2\" width=\"2.9\" height=\"10\" rx=\"1.450\"/><rect x=\"13.4\" y=\"3.7\" width=\"2.9\" height=\"10\" rx=\"1.450\"/><rect x=\"16.6\" y=\"5.8\" width=\"2.7\" height=\"8\" rx=\"1.350\"/><path d=\"M6.8 9.800h12.500v3.700q0 3-2.3 4.300H9.600Q6 15.8 3.7 11.900q-.6-1.1.4-1.7 1-.5 1.7.4l1 1.300z\"/><rect x=\"8.7\" y=\"18.7\" width=\"9.2\" height=\"2.7\" rx=\"1.2\"/></g>","whis":"<path fill-rule=\"evenodd\" fill=\"currentColor\" d=\"M9.2 9h11.600q1 0 1 1v2.200q0 .9-.9 1l-5.8.6a6.1 6.1 0 1 1-5.9-4.800Zm-.4 3.500a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z\"/><path d=\"M12.2 3.400v2.700M8.5 4.200l1 2.200M15.9 4.200l-1 2.2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>"};
const evIc=(k,s=18,c='',l='')=>`<svg class="evi ${k==='og'?'og ':''}${c}" viewBox="${k==='in'||k==='out'?'0 0 24 24':'-1.5 -1.5 27 27'}" style="width:${s}px;height:${s}px" ${l?`role="img" aria-label="${l}"`:'aria-hidden="true"'}>${EVI[k==='og'?'ball':k]}</svg>`,evFl=(k,s=17)=>`<svg class="evf" viewBox="1.5 1.5 21 21" style="width:${s}px;height:${s}px" aria-hidden="true">${EVI[k]}</svg>`;
/* ปลอกแขนกัปตัน: รายชื่อกัปตันและรองกัปตันจริงของสโมสรใหญ่ เรียงตามลำดับ ถ้าไม่มีใครลงเป็นตัวจริงแล้ว ให้คนที่อาวุโสและเก่งที่สุดในสนามสวมแทน */
const CAPL=Object.fromEntries(`Manchester City|Rúben Dias,Bernardo Silva,Erling Haaland,Rodri
Liverpool|Virgil van Dijk,Andy Robertson,Alisson,Dominik Szoboszlai
Arsenal|Martin Ødegaard,Declan Rice,Gabriel Magalhães
Chelsea|Reece James,Moisés Caicedo,Enzo Fernández,Trevoh Chalobah
Manchester United|Bruno Fernandes,Harry Maguire,Lisandro Martínez
Tottenham Hotspur|Micky van de Ven,Cristian Romero,Guglielmo Vicario
Newcastle United|Dan Burn,Bruno Guimarães,Kieran Trippier
Aston Villa|John McGinn,Ezri Konsa,Emiliano Martínez
Brighton & Hove Albion|Lewis Dunk,James Milner,Danny Welbeck
West Ham United|Jarrod Bowen,Tomáš Souček
Everton|James Tarkowski,Jordan Pickford,Séamus Coleman
Crystal Palace|Dean Henderson,Marc Guéhi,Will Hughes
Fulham|Tom Cairney,Bernd Leno,Joachim Andersen
Brentford|Nathan Collins,Jordan Henderson
Sunderland|Granit Xhaka,Luke O'Nien,Dan Ballard
Burnley|Josh Cullen,Kyle Walker
Leeds United|Ethan Ampadu
Nottingham Forest|Ryan Yates,Morgan Gibbs-White
Bournemouth|Adam Smith,Marcos Senesi
Real Madrid|Federico Valverde,Dani Carvajal,Thibaut Courtois,Vinícius Júnior
Barcelona|Raphinha,Pedri,Eric García,Frenkie de Jong,Lamine Yamal
Atlético Madrid|Koke,José María Giménez,Jan Oblak,Antoine Griezmann
Sevilla|Nemanja Gudelj,Marcão
Real Sociedad|Mikel Oyarzabal,Igor Zubeldia,Aritz Elustondo,Álex Remiro
Villarreal|Gerard Moreno,Dani Parejo,Juan Foyth
Athletic Club|Iñaki Williams,Unai Simón,Yeray Álvarez,Dani Vivian
Real Betis|Isco,Marc Bartra,Aitor Ruibal
Valencia|José Gayà,Mouctar Diakhaby,Hugo Duro
Getafe|Djené,Mauro Arambarri,David Soria
Rayo Vallecano|Óscar Trejo,Óscar Valentín,Isi Palazón
Osasuna|Sergio Herrera,Lucas Torró,Jon Moncayola
Celta Vigo|Iago Aspas,Iván Villar,Carl Starfelt
Inter|Lautaro Martínez,Nicolò Barella,Alessandro Bastoni
Juventus|Manuel Locatelli,Gleison Bremer
AC Milan|Mike Maignan,Rafael Leão,Matteo Gabbia
Napoli|Giovanni Di Lorenzo,Amir Rrahmani
Roma|Bryan Cristante,Lorenzo Pellegrini,Gianluca Mancini
Lazio|Mattia Zaccagni,Alessio Romagnoli
Atalanta|Marten de Roon,Berat Djimsiti
Fiorentina|David de Gea,Luca Ranieri
Bologna|Lorenzo De Silvestri,Remo Freuler,Lewis Ferguson
Torino|Duván Zapata,Nikola Vlašić
Genoa|Johan Vásquez
Udinese|Jesper Karlström
Parma|Enrico Delprato,Lautaro Valenti
Bayern München|Manuel Neuer,Joshua Kimmich,Jonathan Tah
Borussia Dortmund|Emre Can,Nico Schlotterbeck,Waldemar Anton,Gregor Kobel
Bayer Leverkusen|Edmond Tapsoba,Patrik Schick,Robert Andrich
RB Leipzig|David Raum,Christoph Baumgartner,Willi Orbán
Eintracht Frankfurt|Robin Koch,Mario Götze
VfB Stuttgart|Deniz Undav,Atakan Karazor
VfL Wolfsburg|Maximilian Arnold
Union Berlin|Christopher Trimmel,Rani Khedira
Mainz 05|Silvan Widmer,Nadiem Amiri,Robin Zentner
SC Freiburg|Christian Günter,Maximilian Eggestein,Vincenzo Grifo
Hamburger SV|Nicolai Remberg,Albert Sambi Lokonga,Nicolás Capaldo
Paris Saint-Germain|Marquinhos,Achraf Hakimi,Ousmane Dembélé,Vitinha
Marseille|Leonardo Balerdi,Pierre-Emile Højbjerg,Gerónimo Rulli
Lyon|Corentin Tolisso,Moussa Niakhaté,Clinton Mata
Monaco|Denis Zakaria,Aleksandr Golovin,Thilo Kehrer
Lille|Benjamin André,Aïssa Mandi
Nice|Dante,Jonathan Clauss,Hicham Boudaoui
Lens|Adrien Thomasson,Jonathan Gradit
Rennes|Valentin Rongier,Brice Samba
Brest|Brendan Chardonnet
Nantes|Anthony Lopes,Francis Coquelin
Benfica|Nicolás Otamendi,Fredrik Aursnes
Porto|Diogo Costa
Sporting CP|Morten Hjulmand,Pedro Gonçalves
Ajax|Davy Klaassen,Steven Berghuis
PSV|Jerdy Schouten
Feyenoord|Sem Steijn,Gernot Trauner
Celtic|Callum McGregor,Cameron Carter-Vickers
Rangers|James Tavernier,John Souttar
Galatasaray|Mauro Icardi,Abdülkerim Bardakcı,Uğurcan Çakır
Fenerbahçe|Milan Škriniar
Al-Hilal|Salem Al-Dawsari,Kalidou Koulibaly
Al-Nassr|Cristiano Ronaldo
Inter Miami|Lionel Messi,Sergio Busquets`.split('\n').map(l=>{const[c,n]=l.split('|');return[c,n.split(',')]}));
function capOf(cn,l,y){const L=CAPL[cn]||[],v=p=>{const i=L.indexOf(pKey(p)),g=y-(p.b||y-24);return i>=0?900-i:(p.o||70)*.7+Math.min(14,Math.max(0,g-20))*1.5+{G:-1,D:2,M:2.5,F:0}[p.p]+aHash(pKey(p)+'c')%100/25};return l.filter(p=>!p.me).reduce((a,p)=>!a||v(p)>v(a)?p:a,null)}
/* ผู้เล่นเป็นกัปตันของสโมสรที่รับปลอกแขนมา ย้ายทีมหรือไปเล่นแบบยืมตัวแล้วไม่ได้สวมต่อ */
function capMe(){if(!S.cap)return null;const e=S.log.find(e=>{const t=Array.isArray(e.t)?e.t[1]:e.t;return typeof t==='string'&&/^(Named captain of |ได้รับเลือกเป็นกัปตันทีม )/.test(t)});if(!S.capC){const t=e&&(Array.isArray(e.t)?e.t[1]:e.t);S.capC=t?t.replace(/^(Named captain of |ได้รับเลือกเป็นกัปตันทีม )/,''):S.club||''}return{c:S.capC,i:e?e.i:-1}}
const capNow=()=>{const q=capMe();return!!q&&!!S.club&&q.c===S.club},capAt=e=>{const m=e.m;if(m.mg)return false;if(m.cp)return true;const q=capMe();return!!q&&q.c===m.c&&e.i>q.i};

/* ---------- เหตุการณ์ในแมตช์ ----------
   ผลมาจากรหัสประจำนัด เปิดดูกี่ครั้งหรือเปลี่ยนภาษาก็เหมือนเดิม คำนวณครั้งเดียวแล้วจำไว้ */
const MEV=new WeakMap();
function matchEvents(e){let d=MEV.get(e);if(!d)MEV.set(e,d=mkEvents(e));return d}
function mkEvents(e){const m=e.m,sd=m.sd||e.i*7919,r=srng(sd),r2=srng(((sd^0x2f6e2b1)>>>0)||1),ys=m.ys||S.yr,c=CLM[m.c]||oppC(m.c,m.lg),o=oppC(m.o,m.lg);
 const ME={n:fullName(),me:1,p:PL[S.pos||'MF']||'M'},mePlayed=m.mn>0,started=m.mn>=58,win=mePlayed?(started?[1,m.mn]:[91-m.mn,90]):null,my=m.mg?0:artNum(S);
 const sqU=squadOf(m.c,m.lg,ys).filter(x=>tx(x.n)!==tx(ME.n)),sqT=squadOf(m.o,m.olg||m.lg,ys);if(!m.mg)sqMark(sqU,ME);const U=xiPick(sqU,formOf(m.c),started?ME:null),T=xiPick(sqT,formOf(m.o));
 const onU=U.xi.slice(),evs=[],usSide=m.h?'h':'a',thSide=m.h?'a':'h';
 if(mePlayed&&!started)evs.push({t:win[0],k:'sub',s:usSide,a:ME,b:pickW(U.xi.filter(x=>x.p!=='G'),x=>x.p===ME.p?4:1,r)});
 else if(started&&m.mn<90){const q=U.bench.find(x=>x.p===ME.p)||U.bench[0];if(q)evs.push({t:m.mn+1,k:'subout',s:usSide,a:ME,b:q})}
 const scW=x=>x.p==='G'?0:({F:5,M:2.4,D:.7}[x.p])*Math.pow((x.o||70)/80,3),rndMin=(lo=1,hi=90)=>lo+Math.floor(r()*(hi-lo+1)),inWin=t=>win&&t>=win[0]&&t<=win[1];
 /* ประตู */
 const ours=[],theirs=[],mates=U.xi.filter(x=>!x.me);for(let i=0;i<m.g;i++)ours.push({t:rndMin(win[0],win[1]),who:ME});
 const rest=m.us-m.g,ast=Math.min(m.a,rest);for(let i=0;i<rest;i++){const t=i<ast?rndMin(win[0],win[1]):rndMin();ours.push({t,who:pickW(mates,scW,r),ast:i<ast?ME:null})}
 for(let i=0;i<m.th;i++)theirs.push({t:rndMin(),who:pickW(T.xi,scW,r)});
 /* ประตูต้องห่างกันอย่างน้อย 2 นาที (มีเขี่ยบอลเริ่มใหม่) */
 const gs=[...ours,...theirs];gs.forEach((g,i)=>{const w=g.who.me||g.ast?win:[1,90],near=()=>gs.some((q,j)=>j<i&&Math.abs(q.t-g.t)<2);for(let k=0;k<40&&near();k++)g.t=w[0]+Math.floor(r2()*(w[1]-w[0]+1))});
 const addG=(g,side,squad,opp)=>{const og=!g.who.me&&!g.ast&&r()<.04,pen=!og&&!g.ast&&r()<.11;
  if(og){g.who=pickW(opp.filter(x=>x.p==='D'&&!x.me),()=>1,r)||g.who;evs.push({t:g.t,k:'og',s:side,a:g.who});return}
  if(!g.ast&&!pen&&r()<.68){const cand=squad.filter(x=>x!==g.who&&x.p!=='G'&&(!x.me||inWin(g.t))),as=cand.length?pickW(cand,x=>({F:2,M:3,D:1.2}[x.p]),r):null;if(as&&!as.me)g.ast=as}
  evs.push({t:g.t,k:'goal',s:side,a:g.who,b:g.ast||null,pen,var:pen&&r()<.4})};
 ours.forEach(g=>addG(g,usSide,onU,T.xi));theirs.forEach(g=>addG(g,thSide,T.xi,U.xi));
 /* ใบเหลือง ใบแดง และประตูที่ถูกริบ */
 const pr=l=>{let L=Math.exp(-l),k=0,q=1;do{k++;q*=r()}while(q>L);return k-1};const cardsFor=(side,xi)=>{const n=pr(1.7),got={};for(let i=0;i<n;i++){const p=pickW(xi,x=>x.p==='G'?.15:x.p==='D'?1.6:x.p==='M'?1.4:.8,r);if(p.me&&(!mePlayed||r()<.6))continue;const t=p.me?rndMin(win[0],win[1]):rndMin(8,90);if(got[tx(p.n)]){if(r()<.25){evs.push({t:Math.max(t,got[tx(p.n)]+3),k:'y2',s:side,a:p})}continue}got[tx(p.n)]=t;evs.push({t,k:'y',s:side,a:p})}
  if(r()<.045){const p=pickW(xi.filter(x=>!x.me),x=>x.p==='D'?2:1,r);if(p)evs.push({t:rndMin(20,90),k:'r',s:side,a:p})}};
 cardsFor(usSide,onU);cardsFor(thSide,T.xi);
 if(r()<.17){const side=r()<.5?usSide:thSide,xi=side===usSide?onU:T.xi,p=pickW(xi,scW,r);if(p&&(!p.me||mePlayed))evs.push({t:p.me?rndMin(win[0],win[1]):rndMin(),k:'var',s:side,a:p,why:Math.floor(r()*3)})}
 evs.forEach(v=>{v.t=Math.min(v.t,90);v.st=v.t===45||v.t===90?(r()<.5?1+Math.floor(r()*4):0):0;if(v.k==='y')v.why=r2()<.72?0:1+Math.floor(r2()*3);if(v.k==='r')v.why=r2()<.6?0:1});
 const srt=()=>evs.sort((a,b)=>a.t-b.t||(a.st||0)-(b.st||0)||(/^sub/.test(a.k)?1:0)-(/^sub/.test(b.k)?1:0));srt();evFix(evs,{U:U.xi,T:T.xi,us:usSide,ME});
 mSubs(evs,U,usSide,r2,scW);mSubs(evs,T,thSide,r2,scW);srt();
 pmiss(evs,{h:m.h?U:T,a:m.h?T:U},sd,x=>x.p==='D'&&!x.me?.12:x.me&&(m.mg||x.p==='G'||x.p==='D'||!(m.r<7.3))?0:scW(x));
 {const R=subRule(m);[['h',m.h?U:T,m.h?m.c:m.o],['a',m.h?T:U,m.h?m.o:m.c]].forEach(([z,X,n])=>subPlan(evs,X,z,n,R,ys,e.a<=22,sd));srt();
  /* ผู้เล่นลงสนามแล้วทำประตูนาทีเดียวกัน: การเปลี่ยนตัวต้องมาก่อน */
  const i=evs.findIndex(v=>v.k==='sub'&&v.a.me),v=evs[i],j=v?evs.findIndex(x=>x!==v&&x.t===v.t&&(x.a===ME||x.b===ME)):-1;if(j>-1&&j<i){v.st=evs[j].st||0;evs.splice(i,1);evs.splice(j,0,v)}}
 const add=[1,2].map(h=>Math.max(h===1?1+Math.floor(r2()*4):3+Math.floor(r2()*5),...evs.filter(v=>v.t===h*45).map(v=>v.st||0)));
 const N=S.nos,cur=!m.mg&&S.club===m.c&&ys===S.yr;if(cur&&sqU.length)sqNums(c,sqU,my);const nU=noMap(sqU,my,S.nos&&S.nos.c===m.c?S.nos.m:null),nT=noMap(sqT,0);
 const ht=s=>evs.filter(x=>x.t<=45&&x.s===s&&(x.k==='goal'||x.k==='og')).length;
 U.cap=started&&capAt(e)?ME:capOf(m.c,U.xi,ys);T.cap=capOf(m.o,T.xi,ys);
 return{U:U.xi,T:T.xi,XU:U,XT:T,evs,ht:[ht('h'),ht('a')],add,c,o,no:(p,us)=>p.me?my:(us?nU:nT).get(p)||0}}
/* จุดโทษที่ยิงไม่เข้า ใช้ตัวสุ่มแยกและเลือกเฉพาะคนที่อยู่ในสนามนาทีนั้น เหตุการณ์อื่นของนัดเก่าจึงไม่ขยับ */
function pmiss(evs,X,sd,w){const r=srng(((sd^0x6d2b79f5)>>>0)||1);r();if(r()>=.085)return;const s=r()<.55?'h':'a',o=s==='h'?'a':'h';let t=0;for(let k=0;k<30&&!t;k++){const q=5+Math.floor(r()*84);if(q!==45&&!evs.some(v=>Math.abs(v.t-q)<3))t=q}if(!t)return;
 const on=z=>{const l=new Set(X[z].xi);evs.forEach(v=>{if(v.s!==z||v.t>t)return;if(v.k==='sub'){l.delete(v.b);l.add(v.a)}else if(v.k==='subout'){l.delete(v.a);l.add(v.b)}else if(v.k==='r'||v.k==='y2')l.delete(v.a)});return[...l]},l=on(s),g=on(o).find(p=>p.p==='G'),u=evs.find(v=>v.pen&&v.s===s&&l.includes(v.a)),a=u&&w(u.a)?u.a:pickW(l,w,r);if(!a||!w(a))return;
 const v={t,st:0,k:'pm',s,a,g:g||null,sv:g&&r()<.7?1:0,pen:1},i=evs.findIndex(x=>x.t>t);i<0?evs.push(v):evs.splice(i,0,v)}
/* ชั้นแรก: เลือกว่าตัวสำรองคนไหนมีส่วนกับประตู (ตัวสุ่มชุดเดิม คนยิงของนัดเก่าจึงไม่เปลี่ยน) เวลาและจำนวนจริงจัดใหม่ใน subPlan */
function mSubs(evs,X,side,r,scW){const mine=evs.find(v=>v.s===side&&/^sub/.test(v.k)),q=r(),n=(q<.12?3:q<.42?4:5)-(mine?1:0),W=[r()<.25?46:55+Math.floor(r()*11),67+Math.floor(r()*9),78+Math.floor(r()*10)];
 if(mine)W[mine.t<64?0:mine.t<77?1:2]=mine.t;const early=r()<.05,inj=early||r()<.1,used=new Set(mine?[mine.a,mine.b]:[]),on=[];if(early&&!(mine&&mine.t<64))W[0]=14+Math.floor(r()*30);
 const at=[];for(let i=0;i<n;i++)at.push(W[i===0?0:early?1+Math.floor(r()*2):Math.floor(r()*3)]);at.sort((a,b)=>a-b);
 at.forEach((t,i)=>{const c=X.xi.filter(p=>!p.me&&p.p!=='G'&&!used.has(p)&&!evs.some(v=>(v.a===p||v.b===p)&&(v.t>=t||v.k==='r'||v.k==='y2')));if(!c.length)return;const o=pickW(c,p=>({F:2,M:1.7,D:t<60?.6:1}[p.p])*(evs.some(v=>v.k==='y'&&v.a===p)?1.5:1),r);
  const s={p:o.p,r:roleOf(o)},b=X.bench.filter(p=>p.p!=='G'&&!used.has(p)).map(p=>[p.o-rPen(s,p)+r()*5,p]).sort((a,b)=>b[0]-a[0])[0];if(!b)return;used.add(o);used.add(b[1]);evs.push({t,k:'sub',s:side,a:b[1],b:o,inj:inj&&i===0?1:0});on.push([t,b[1]])});
 evs.forEach(v=>{if(v.k!=='goal'||v.s!==side)return;const l=on.filter(x=>x[0]<v.t-1&&x[1]!==v.a&&x[1]!==v.b).map(x=>x[1]);if(!l.length)return;if(!v.a.me&&r()<.3)v.a=pickW(l,scW,r);else if(v.b&&!v.b.me&&r()<.25)v.b=pickW(l,()=>1,r)})}

/* ---------- เปลี่ยนตัวตามกติกาจริง ----------
   กติกา IFAB 2026/27: เปลี่ยนได้สูงสุด 5 คน หยุดเกมเปลี่ยนได้ 3 ช่วง พักครึ่งไม่นับเป็นช่วง
   [คน, ช่วง, ม้านั่ง, ค่าเฉลี่ยที่โค้ชใช้จริงต่อทีมต่อนัด]  เคลีก 2 ต้องใช้ผู้เล่น U22 จึงเปลี่ยนได้ครบ 5 */
const SUBR={'พรีเมียร์ลีก':[5,3,9,3.95],'ลีกเอิง':[5,3,9,4.34],'บุนเดสลีกา':[5,3,9,4.55],'ลาลีกา':[5,3,12,4.63],'เซเรียอา':[5,3,12,4.69],'เคลีก 2':[5,3,9,4.4,1]},subRule=m=>m.cup?[5,3,12,4.45]:SUBR[m.lg]||[5,3,9,4.4],isSub=v=>v.k==='sub'||v.k==='subout';
/* side = ทีมที่จัด X = ผังของทีม tm = ชื่อทีม y = ปี u = ผู้เล่นอายุไม่เกิน 22 หรือไม่ */
function subPlan(evs,X,side,tm,rl,y,u,sd){const r=srng(((sd^(side==='h'?0x3c6ef372:0x5be0cd19))>>>0)||1);r();const ri=n=>Math.floor(r()*n),inv=(p,t)=>evs.some(v=>!isSub(v)&&(v.a===p||v.b===p)&&v.t>=t),mine=evs.find(v=>v.s===side&&isSub(v)&&(v.a.me||v.b.me)),old=new Map,oth=new Set(evs.filter(v=>v.s!==side&&isSub(v)).map(v=>v.t));
 for(let i=evs.length;i--;){const v=evs[i];if(v.s===side&&isSub(v)&&v!==mine){old.set(v.a,v);evs.splice(i,1)}}
 const dif=t=>evs.reduce((a,v)=>a+((v.k==='goal'||v.k==='og')&&v.t<t?(v.s===side?1:-1):0),0),by=p=>Math.min(...evs.filter(v=>!isSub(v)&&(v.a===p||v.b===p)).map(v=>v.t)),need=[...old.keys()].filter(p=>inv(p,0)).sort((a,b)=>by(a)-by(b)),
  W=[],at=t=>W.find(w=>w.t===t),add=(t,o)=>{let w=at(t);if(!w)W.push(w={t,k:0,q:[]});return Object.assign(w,o)},live=()=>W.filter(w=>w.t!==46).length;
 /* ช่วงที่ต้องมีแน่: ช่วงของผู้เล่น และคนที่ลงมาแล้วมีส่วนกับประตู */
 if(mine)add(mine.t).k=1;need.forEach(p=>{const t=old.get(p).t,b=by(p),w=W.filter(w=>w.t<b-1&&w.t>t-13&&w.k<2).sort((a,b)=>b.t-a.t)[0]||(live()<rl[1]||t===46||at(t)?add(t):W.filter(w=>w.t<b).sort((a,b)=>b.t-a.t)[0]);if(w){w.k++;w.q.push(p)}});
 /* จำนวนคน: กระจายรอบค่าเฉลี่ยจริงของลีก แต่ละสโมสรใช้มากน้อยไม่เท่ากัน */
 const avg=Math.max(3.1,Math.min(4.9,rl[3]+(aHash(tm+'subs')%100-50)/50*.38));let ded=0;{let q=Math.exp(-(rl[0]-avg)*1.06),v=r();while(v>q&&ded<4){v-=q;ded++;q*=(rl[0]-avg)*1.06/ded}}
 const bench=X.bench.filter(p=>p.p!=='G').slice(0,rl[2]-1);need.forEach(p=>bench.includes(p)||bench.push(p));const isU=p=>p.me?u:p.b>=y-22;let cap=rl[0],ymin=0;
 if(rl[4]){const st=X.xi.filter(isU).length,n=bench.filter(isU).length;if(st<2){if(st===1)n?ymin=1:cap=4;else if(n>1){cap=4;ymin=2}else cap=3}}
 let n=Math.max(1,W.reduce((a,w)=>a+w.k,0),Math.min(cap,rl[0]-ded));if(rl[4]&&n<cap)ymin=st1(X,isU)?n>4?ymin:0:n>3?ymin:0;
 /* เจ็บครึ่งแรก ใบแดง และพักครึ่ง */
 if(r()<.052&&live()<rl[1]&&!W.some(w=>w.t<47)){const w=add(9+ri(35),{inj:1});w.k=1}
 const red=evs.find(v=>v.s===side&&(v.k==='r'||v.k==='y2'));if(red&&red.t<82&&red.a.p!=='F'){const t=red.t>41&&red.t<46?46:red.t+1+ri(4);if(!W.some(w=>w.t>=red.t&&w.t<=red.t+7)&&(t===46||live()<rl[1]))add(t).k=1;const w=W.filter(w=>w.t>red.t||w.t===46&&red.t<46).sort((a,b)=>a.t-b.t)[0];if(w&&w.t-red.t<8)w.red=red.a.p}
 const d2=dif(46),bk=X.xi.some(p=>!p.me&&p.p!=='F'&&evs.some(v=>v.k==='y'&&v.a===p&&v.t<46));if(!at(46)&&r()<(d2<-1?.62:d2<0?.42:d2?.15:.24)+(bk?.08:0))add(46).k=1;
 /* ช่วงที่เหลือ: ราวนาที 60 71 และ 82 ตามหลังเปลี่ยนเร็วขึ้น นำอยู่เปลี่ยนช้าลง เพิ่งเสียประตูมักขยับทันที */
 let left=n-W.reduce((a,w)=>a+w.k,0);const free=rl[1]-live(),q=r(),ew=left<1?0:Math.min(free,left<2?1:left<3?q<.64?2:1:left<4?q<.3?3:q<.94?2:1:left<5?q<.62?3:2:3),C=ew>2?[60,71,83]:ew>1?(W.some(w=>w.t>46&&w.t<66)?[73,84]:[64,79]):[W.some(w=>w.t>64)?61:74];
 for(let i=0;i<ew;i++){let t=C[i]+Math.round((r()+r()-1)*(ew>2?i>1?9:6.5:9.5));const d=dif(t);if(i===0&&d)t+=d<0?-2-ri(3):1+ri(3);const g=evs.find(v=>(v.k==='goal'||v.k==='og')&&v.s!==side&&v.t>54&&v.t<84&&Math.abs(v.t-t)<8);if(g&&r()<.45)t=g.t+1+ri(3);
  t=Math.max(50,Math.min(89,t));if(oth.has(t)&&r()<.6)t++;for(let k=1;k<14&&W.some(w=>Math.abs(w.t-t)<5);k++){const z=t+(k%2?1:-1)*k;if(z>49&&z<90&&!W.some(w=>Math.abs(w.t-z)<5)){t=z;break}}if(W.some(w=>Math.abs(w.t-t)<3)||t>89)continue;add(t).k=1}
 /* นำอยู่หนึ่งลูกช่วงท้าย เก็บไว้ถ่วงเวลาตอนทดเวลา */
 {const l=W.filter(w=>w.t>79&&w.t<90&&!w.q.length&&!(mine&&w.t===mine.t)).pop();if(l&&r()<(dif(91)===1&&dif(l.t)===1?.34:.09)&&!W.some(w=>w.t===90)){l.t=90;l.st=1+ri(3)}}
 /* คนที่เหลือไปรวมกับช่วงที่มีอยู่ ปกติช่วงละไม่เกิน 2 คน นาน ๆ ครั้งมี 3 คน ไม่มี 4-5 คนพร้อมกัน */
 left=n-W.reduce((a,w)=>a+w.k,0);if(left>1&&r()<(Math.abs(dif(66))>1?.24:.11)){const l=W.filter(w=>w.k===1&&!w.inj&&(w.t===46?d2<-1:w.t>56&&w.t<82));if(l.length){pickW(l,()=>1,r).k=3;left-=2}}while(left-->0){const l=W.filter(w=>!w.inj&&w.t>45&&w.k<2);if(!l.length)break;pickW(l,w=>w.t===46?(d2<-1?1.1:.55):w.t===90?.45:w.t<56?.8:1.3,r).k++}
 /* เลือกคนออกและคนเข้า */
 const slot=new Map(X.sl.map(s=>[s.ref,{p:s.p,r:s.r}])),on=new Set(X.xi),used=new Set(mine?[mine.a,mine.b]:[]),R=new Set(need),mu=X.xi.reduce((a,p)=>a+(p.o||72),0)/(X.xi.length||1);let left2=W.reduce((a,w)=>a+w.k,0),um=ymin;
 if(mine&&mine.a.me&&isU(mine.a))um--;W.sort((a,b)=>a.t-b.t||(a.st||0)-(b.st||0)).forEach(w=>{const t=w.t,d=dif(t+(w.st?1:0)),close=Math.abs(d)<2;let k=w.k;if(mine&&mine.t===t){const o=mine.k==='sub'?mine.b:mine.a,i=mine.k==='sub'?mine.a:mine.b;slot.set(i,slot.get(o)||{p:i.p,r:roleOf(i)});on.delete(o);on.add(i);k--;left2--}
  for(let j=0;j<k;j++,left2--){const fix=w.q[j],c=[...on].filter(p=>!p.me&&p.p!=='G'&&!used.has(p)&&!R.has(p)&&slot.get(p)&&!evs.some(v=>(v.k==='r'||v.k==='y2')&&v.a===p&&v.t<=t)&&!inv(p,t));let o=null;
   if(c.length)o=pickW(c,p=>{const s=slot.get(p),wd=s.r==='l'||s.r==='r',y1=evs.some(v=>v.k==='y'&&v.a===p&&v.t<=t),x=Math.max(-1.5,Math.min(1.5,((p.o||72)-mu)/7));if(w.inj)return 1;let v=s.p==='D'?wd?1:.42:s.p==='M'?s.r==='d'?1.05:s.r==='a'||wd?2:1.5:2.15;if(s.p==='D'&&t<60)v*=.6;if(y1)v*=s.p==='F'?1.25:t<61?2.4:1.7;v*=Math.exp((close?-.45:d>2?.4:-.1)*x);if(close&&evs.some(e=>e.k==='goal'&&e.a===p))v*=.7;if(w.red&&j===0)v*=s.p==='D'?.1:s.p==='F'?2.2:1.2;if(d<0&&t>69&&s.p==='F')v*=.6;if(d===1&&t>74&&s.p==='D')v*=.5;if(fix)v*=(fix.p===s.p?1:.05)*Math.exp(-rPen(s,fix)/4);return v},r);
   if(!o&&fix)o=old.get(fix)&&on.has(old.get(fix).b)&&!used.has(old.get(fix).b)?old.get(fix).b:null;if(!o)continue;const s=slot.get(o)||{p:o.p,r:roleOf(o)};
   let i=fix;if(!i){const uo=um>=left2;let l=bench.filter(p=>!used.has(p)&&!R.has(p)&&!on.has(p)&&(!uo||isU(p)));if(!l.length)l=bench.filter(p=>!used.has(p)&&!R.has(p)&&!on.has(p));if(!l.length)continue;
    i=l.map(p=>[(p.o||60)-rPen(s,p)+r()*7+(w.red&&j===0?p.p===w.red?16:0:t>67&&d<0?p.p==='F'?5.5:p.p==='D'?-3:0:t>76&&d===1?p.p==='D'?5:p.p==='F'?-3:1:d>2&&p.b>=y-21?5:0),p]).sort((a,b)=>b[0]-a[0])[0][1]}
   if(isU(i))um--;used.add(o);used.add(i);R.delete(i);on.delete(o);on.add(i);slot.set(i,s);evs.push({t,st:w.st||0,k:'sub',s:side,a:i,b:o,inj:w.inj||t>46&&t<76&&j===0&&!fix&&r()<.045?1:0})}});
 /* เคลีก 2: ถ้าใช้ U22 ไม่ครบเงื่อนไข ตัดการเปลี่ยนตัวครั้งท้ายออกจนไม่เกินสิทธิ์ */
 if(rl[4]){const st=X.xi.filter(isU).length;for(;;){const l=evs.filter(v=>v.s===side&&isSub(v)),q=l.filter(v=>isU(v.k==='sub'?v.a:v.b)).length,c=st>1||st&&q?5:st||q>1?4:3;if(l.length<=c)break;const x=l.filter(v=>v!==mine&&!need.includes(v.a)&&!(isU(v.a)&&st<2)).sort((a,b)=>b.t-a.t)[0]||l.filter(v=>v!==mine&&!need.includes(v.a)).pop();if(!x)break;evs.splice(evs.indexOf(x),1)}}}
const st1=(X,f)=>X.xi.filter(f).length===1;

/* ---------- แสดงผล: คนยิงบนการ์ด เส้นเวลา ผังตัวจริง ---------- */
const evMin=v=>v.st?`${v.t}+${v.st}'`:`${v.t}'`,pSh=p=>{const v=nmV(p);return p.dn?v[0]:vLen(v[1])>15?v[2]:v[1]},pNm=(p,s)=>`<b${p.me?' class="meN"':''}>${esc(s?pSh(p):tx(p.n))}</b>`;
function scorers(d){const f=s=>{const o=[];d.evs.forEach(v=>{if(v.s!==s||v.k!=='goal'&&v.k!=='og')return;const q=o.find(x=>x.p===v.a&&x.k===v.k);if(q)q.m.push(evMin(v));else o.push({p:v.a,k:v.k,m:[evMin(v)]})});return o.map(x=>`<span>${pNm(x.p,1)} ${x.m.join(', ')}${x.k==='og'?' (OG)':''}</span>`).join('')},h=f('h'),a=f('a');
 return h||a?`<div class="gsc"><div>${h}</div>${evFl('ball',17)}<div>${a}</div></div>`:''}
const EWHY={var:[['ล้ำหน้า','Offside'],['แฮนด์บอล','Handball'],['ฟาวล์ก่อนยิง','Foul in the build-up']],y:[['ฟาวล์','Foul'],['ดึงคู่แข่ง','Holding'],['ถ่วงเวลา','Time wasting'],['ประท้วงผู้ตัดสิน','Dissent']],r:[['เข้าบอลอันตราย','Serious foul play'],['ตัดโอกาสทำประตู','Denied a clear chance']]};
const arrS=(k,s,z=20)=>evIc(k,z,s==='h'?'':'fx'),capB=(z=16,c='')=>evIc('cap',z,'cpb '+c,tr('กัปตันทีม','Captain')),pmTx=v=>v.sv?tr(`ยิงจุดโทษพลาด ${esc(pSh(v.g))} เซฟได้`,`Penalty missed, saved by ${esc(pSh(v.g))}`):tr('ยิงจุดโทษพลาด หลุดกรอบ','Penalty missed, off target');
function timeline(e,d){const m=e.m,sc=[0,0],out=[];
 const row=v=>{let i='',a='',b='';const w=(k)=>tx(EWHY[k][v.why||0]);
  if(v.k==='goal'||v.k==='og'){const s=v.s==='h'?0:1;sc[s]++;const g=k=>k===s?`<em>${sc[k]}</em>`:sc[k];i=evIc(v.k==='og'?'og':v.pen?'pen':'ball',28);a=`${pNm(v.a)} <span class="nw">(${g(0)} - ${g(1)})</span>`;b=v.k==='og'?tr('ทำเข้าประตูตัวเอง','Own goal'):v.b?`${tr('แอสซิสต์โดย ','Assist by ')}${pNm(v.b)}`:v.pen?v.var?tr('จุดโทษ หลังเช็ก VAR','Penalty after VAR check'):tr('จุดโทษ','Penalty'):''}
  else if(v.k==='sub'||v.k==='subout'){const n=v.k==='sub'?v.a:v.b,o=v.k==='sub'?v.b:v.a;return`<div class="tv ${v.s} sw"><time>${evMin(v)}</time><i>${arrS('in',v.s)}${arrS('out',v.s)}</i><div><p class="in">${pNm(n)}</p><p class="ot">${v.inj?evIc('inj',18,'ln'):''}${pNm(o)}</p></div></div>`}
  else if(v.k==='var'){i=evIc('no',28);a=pNm(v.a);b=tr(`VAR ริบประตู ${w('var')}`,`VAR: goal ruled out, ${w('var').toLowerCase()}`)}
  else if(v.k==='pm'){i=evIc('miss',28);a=pNm(v.a);b=pmTx(v)}
  else{i=evIc(v.k,28);a=pNm(v.a);b=v.k==='y2'?tr('ใบเหลืองที่สอง','Second yellow card'):w(v.k)}
  return`<div class="tv ${v.s}"><time>${evMin(v)}</time><i>${i}</i><div><p>${a}</p>${b?`<small>${b}</small>`:''}</div></div>`};
 const half=h=>{const l=d.evs.filter(v=>(v.t<=45)===(h===1)),at=l.findIndex(v=>v.t===h*45&&v.st),t=`<p class="adt">${tr(`ทดเวลา ${d.add[h-1]} นาที`,`${d.add[h-1]} min added time`)}</p>`;l.forEach((v,i)=>{if(i===at)out.push(t);out.push(row(v))});if(at<0)out.push(t)};
 const mk=(k,l,a,b)=>`<div class="tmk"><span class="${k}" aria-label="${l}">${k.toUpperCase()}</span><b>${a} - ${b}</b></div>`;half(1);out.push(mk('ht',tr('พักครึ่ง','Half-time'),...d.ht));half(2);out.push(mk('ft',tr('จบเกม','Full-time'),m.h?m.us:m.th,m.h?m.th:m.us));return`<div class="tl">${out.join('')}</div>`}
/* ผังตัวจริงสองทีมบนสนามเดียว ทีมเหย้าอยู่ครึ่งบน สีวงกลมตรงกับในแมตช์ 2D */
function lineupHTML(e,d){const m=e.m,H=m.h?d.c:d.o,A=m.h?d.o:d.c,XH=m.h?d.XU:d.XT,XA=m.h?d.XT:d.XU,kit=simKit(H,A);
 const hd=(t,X,k)=>`<div class="lnh ${k}">${crest(t,26)}<b>${esc(t.n)}</b><span>${X.f.n}</span></div>`,dots=(X,i)=>X.sl.map(s=>{const p=s.ref,us=!!m.h===(i===0),c=p.p==='G'?i?'#FF9F4C':'#FFD23D':kit[i],y=i?698-s.u*298:30+s.u*284;return`<div class="lnd${p.me?' me':''}" style="left:${((i?s.v:1-s.v)*100).toFixed(1)}%;top:${y.toFixed(0)}px"><i style="background-color:${c};color:${lum(c)>150?'#1C3F2D':'#fff'}">${d.no(p,us)}</i><u class="nmr${p===X.cap&&!/[\s-]/.test(pSh(p))?' c':''}">${p===X.cap?capB(16):''}<span${vLen(pSh(p))>10?' class="l"':''}${mpFit(pSh(p),vLen(pSh(p))>10?12:13,(p.me?64:78)-(p===X.cap?Math.abs(s.v-.5)>.3?18:6:0))}>${esc(pSh(p))}</span></u></div>`}).join('');
 return`<div class="lnu">${hd(H,XH,'a')}<div class="lnp"><svg viewBox="0 0 100 740" preserveAspectRatio="none" aria-hidden="true"><path d="M0 370H100M26 0V104H74V0M39 0V42H61V0M26 740V636H74V740M39 740V698H61V740"/></svg><u></u>${dots(XH,0)}${dots(XA,1)}</div>${hd(A,XA,'b')}</div>`}

/* ---------- สถิติในแมตช์ 2D ----------
   จังหวะที่เห็นในสนามนับจริงทุกครั้ง ส่วนจังหวะนอกกล้อง (แมตช์ถูกย่อเหลือไม่กี่นาที) กระจายตามเวลาแข่งไว้ล่วงหน้าให้ยอดรวมใกล้เคียงเกมจริง */
const stNew=()=>{const z=()=>[0,0];return{sh:z(),ot:z(),xg:z(),bc:z(),bm:z(),tb:z(),pt:z(),fo:z(),of:z(),co:z(),ps:z()}};
function stAdd(M,k,s,v=1){M.st[M.half-1][k][s]+=v;M.dirty=1}
function stShot(M,s,x,goal,on){stAdd(M,'sh',s);stAdd(M,'xg',s,x);if(on)stAdd(M,'ot',s);if(x>=.25||goal&&x>=.17){stAdd(M,'bc',s);if(!goal)stAdd(M,'bm',s)}}
function stPoss(M,s,dt){const t=M.st[M.half-1];t.ps[s]+=dt;t.pt[s]+=dt*4.55}
function stPlan(M,ev){const r=M.rs,pr=l=>{const L=Math.exp(-l);let k=0,q=1;do{k++;q*=r()}while(q>L);return k-1},L=[],T=h=>h===1?1+r()*43.5:46+r()*43.5;
 for(const s of[0,1]){const a=s?-M.df:M.df;for(const h of[1,2]){const put=(k,n)=>{for(let i=0;i<n;i++)L.push({T:T(h),h,s,k})};
  put('shx',pr(simC(2.7+a*1.3,1,4.6)));put('co',pr(simC(1.7+a*.8,.6,3)));put('tb',pr(simC(5+a*3,2,9)));put('fo',pr(4.9));put('of',pr(.85))}}
 ev.forEach(v=>{const w={y:v.why<2,y2:1,r:1}[v.k];if(w)L.push({T:v.T,h:v.hf,s:v.sd,k:'fo'});if(v.k==='var'&&v.why!==1)L.push({T:v.T,h:v.hf,s:v.sd,k:v.why?'fo':'of'})});return L.sort((a,b)=>a.h-b.h||a.T-b.T)}
function stTick(M,all){for(;;){const x=M.sx[M.sq];if(!x||!all&&(x.h>M.half||x.h===M.half&&x.T>M.ck))return;M.sq++;const h=M.half;M.half=x.h;if(x.k==='shx'){const g=M.rs()<.07;stShot(M,x.s,g?.3+M.rs()*.12:.02+M.rs()*.08,0,M.rs()<.2);if(M.rs()<.55)stAdd(M,'tb',x.s)}else stAdd(M,x.k,x.s);M.half=h}}
/* โอกาสเป็นประตูจากระยะและมุมยิง */
function stXg(M,p,o){const D=simDir(M,p.s),dx=Math.max(1,D>0?105-p.x:p.x),dy=Math.abs(p.y-34),d=Math.hypot(dx,dy),x=.53*Math.exp(-d/10.5)*(.35+.65*dx/d)*(.7+M.rs()*.7);return Math.min(.72,x*(o||1))}
const stSum=(M,v)=>{const l=v?[M.st[v-1]]:M.st,o={};for(const k in M.st[0])o[k]=[0,1].map(s=>l.reduce((a,t)=>a+t[k][s],0));o.pa=[0,1].map(s=>l.reduce((a,t)=>a+Math.round(t.pt[s]*M.acc[s][M.st.indexOf(t)]),0));return o};
function simBuild(e){const m=e.m,d=matchEvents(e),sd=((m.sd||e.i*7919)^0x5f3759df)>>>0||1,r=srng(sd),home=m.h?d.XU:d.XT,away=m.h?d.XT:d.XU;
 const NX={G:[1],Dc:[4,5,6],D:[3,2],M:[6,8,10],F:[9,11,7,12]},mk=(X,s)=>{const c={};return X.sl.map(q=>{const p=q.p,k=p==='D'&&q.r==='c'?'Dc':p,i=c[k]=(c[k]??-1)+1;return{ref:q.ref,s,p,nx:(NX[k]||NX[p])[i]||12,no:d.no(q.ref,!!m.h===(s===0)),bx:q.x,by:q.y,x:0,y:0,vx:0,vy:0,ph:r()*6.28,ph2:r()*6.28,on:1,me:q.ref.me?1:0}})};
 const M={e,m,d,r,P:[...mk(home,0),...mk(away,1)],ev:d.evs.map(v=>({...v,T:v.t+(v.st||0),sd:v.s==='h'?0:1,hf:v.t<=45?1:2})),q:0,half:1,ck:0,sc:[0,0],feed:[],
  ball:{x:52.5,y:34,own:null,fl:null},att:null,wait:0,after:null,done:false,st:[stNew(),stNew()],rs:srng((sd^0x51ed27)>>>0||1),sq:0,banner:null,trail:[],t:0,last:null,setp:null,press:0};
 const av=s=>{const l=M.P.filter(p=>p.s===s);return l.reduce((a,p)=>a+(p.ref.o||72),0)/(l.length||1)};M.df=simC((av(0)-av(1))/14+.12+(m.us!==m.th?((m.h?1:-1)*Math.sign(m.us-m.th)*.12):0),-1,1);
 M.acc=[0,1].map(s=>{const b=.805+(s?-1:1)*M.df*.05+(av(s)-76)*.004+(M.rs()-.5)*.05;return[0,1].map(()=>simC(b+(M.rs()-.5)*.03,.66,.92))});M.sx=stPlan(M,M.ev);
 M.end=[45+d.add[0]+r()*.8,90+d.add[1]+r()*.8];simLine(M,true);simKick(M,0,1.2);return M}
function simShot(M,p,res,ev,cb){const D=simDir(M,p.s),gx=D>0?105:0,gk=simOn(M,1-p.s).find(x=>x.p==='G');
 if(!(ev&&ev.k==='var')){stShot(M,p.s,ev&&ev.pen?.79:stXg(M,p,res==='goal'?1.5:1),res==='goal',res!=='miss');if(ev)ev.cn=1;const ax=simAx(M,p.s,p.x);if(ax>88.5&&Math.abs(p.y-34)<20.2)stAdd(M,'tb',p.s)}
 const yy=res==='miss'?34+(M.r()<.5?-1:1)*(4.8+M.r()*4):34+(M.r()<.5?-1:1)*(res==='goal'?1.6+M.r()*1.6:M.r()*2.6);
 if(gk){gk.dive=res==='goal'?34+(34-yy)*.25:yy;gk.divT=1.1}
 if(res==='goal')simFly(M,gx+D*1.7,yy,27,'shot',null,()=>cb());
 else if(ev&&ev.k==='pm')simFly(M,ev.sv?gx-D*1.6:gx+D*3,yy,26,'shot',null,()=>{simSfx(M,'ooh',{home:p.s===0,save:ev.sv});simPm(M,ev,gk)});
 else if(res==='save')simFly(M,gx-D*1.6,yy,25,'shot',null,()=>{simSfx(M,'ooh',{home:p.s===0,save:1});simSay(M,null,{k:'save',s:p.s,p:p.ref,g:gk&&gk.ref});if(gk&&M.r()<.55)simHold(M,gk,1.3);else simCorner(M,p.s,yy>34?68:0)});
 else simFly(M,gx+D*3,yy,26,'shot',null,()=>{simSfx(M,'ooh',{home:p.s===0});simSay(M,null,{k:'miss',s:p.s,p:p.ref});simGK(M,1-p.s,.9)})}
function simHold(M,p,t){const b=M.ball,nw=b.own!==p;b.fl=null;b.own=p;p.hold=t;M.last=p;if(nw&&p.p!=='G'&&simAx(M,p.s,p.x)>88.5&&Math.abs(p.y-34)<20.2)stAdd(M,'tb',p.s,1+Math.floor(M.rs()*3))}
/* จุดโทษไม่เข้า: เซฟได้หรือหลุดกรอบ เกมเดินต่อโดยสกอร์ไม่เปลี่ยน */
function simPm(M,ev,gk){if(!ev.cn){ev.cn=1;stShot(M,ev.sd,.79,0,ev.sv)}simSfx(M,ev.sd===0?'groan':'claps');simSay(M,ev);simBan(M,'pmiss',ev,3);M.att=null;if(ev.sv&&gk)simHold(M,gk,1.6);else simGK(M,1-ev.sd,1.4)}
function simPen(M,A){const ev=A.ev,s=A.s,D=simDir(M,s),b=M.ball,k=A.a||simNear(M,s,b.x,b.y);const go=()=>{b.own=null;b.fl=null;b.x=D>0?94:11;b.y=34;k.kx=b.x-D*3;k.ky=34;M.ck_=k;simSfx(M,'whistle');simSfx(M,s===0?'rise':'boo',{home:true});simBan(M,'pen',ev,2.4);simPause(M,2.9,'pen',()=>{k.x=b.x-D*.6;k.y=34;M.last=k;simShot(M,k,ev.k==='pm'?ev.sv?'save':'miss':'goal',ev,()=>simGoal(M,ev,k))})};
 b.own=null;b.fl=null;A.pen=1;if(ev.var){simSfx(M,'var');simBan(M,'varchk',ev,2);simPause(M,2,'free',go)}else go()}
function simGoal(M,ev,sc){if(ev.k==='pm'){simPm(M,ev,simOn(M,1-ev.sd).find(x=>x.p==='G'));return}const og=ev.k==='og',no=ev.k==='var';M.ball.own=null;M.cel=no?null:{s:ev.sd,p:og?null:sc,x:simAx(M,ev.sd,98),y:M.ball.y>34?63:5};
 if(no){simSfx(M,'goal',{home:ev.sd===0});simBan(M,'goal?',ev,1.5);simPause(M,1.5,'cel',()=>{simSfx(M,'var');simBan(M,'varchk',ev,2);simPause(M,2,'cel',()=>{simSfx(M,ev.sd===0?'groan':'claps');simSay(M,ev);simBan(M,'nogoal',ev,2.4);M.att=null;simPause(M,1.6,null,()=>simGK(M,1-ev.sd,.4))})});return}
 if(!og&&!ev.cn){ev.cn=1;stShot(M,ev.sd,ev.pen?.79:.24+M.rs()*.2,1,1)}
 M.sc[ev.sd]++;M.flash=1;simSfx(M,'goal',{home:ev.sd===0});simSay(M,ev);simBan(M,'goal',ev,3.4);M.att=null;simPause(M,3.6,'cel',()=>{M.cel=null;simKick(M,1-ev.sd,2.2)})}
function simStart(M,ev){const g=ev.k==='goal'||ev.k==='og'||ev.k==='var'||ev.k==='pm';
 if(ev.k==='sub'||ev.k==='subout'){const inn=ev.k==='sub'?ev.a:ev.b,out=ev.k==='sub'?ev.b:ev.a,p=simFind(M,out);if(p){const was=M.ball.own===p;p.ref=inn;p.me=inn.me?1:0;p.no=M.d.no(inn,!!M.m.h===(p.s===0));if(!was){p.x=52.5+(M.r()-.5)*4;p.y=67.6;p.vx=p.vy=0}}simSay(M,ev);
  /* เปลี่ยนหลายคนในนาทีเดียวกัน รวมไว้ในป้ายเดียว */
  const b=M.banner;if(b&&b.k==='sub'&&b.l&&b.ev.t===ev.t){b.l.push(ev);b.t=Math.min(4,b.t+.5);M.dirty=1}else{simSfx(M,'claps');simBan(M,'sub',ev,2.6);M.banner.l=[ev]}M.q++;return}
 M.att={ev,s:g?ev.sd:1-ev.sd,k:g?'goal':'card',a:simFind(M,ev.a),b:simFind(M,ev.b),t:0,n:0};M.q++}
/* แถวสถิติ: ฝั่งที่ดีกว่าได้พื้นสีทีม (ฟาวล์ ล้ำหน้า และโอกาสทองที่พลาด ยิ่งน้อยยิ่งดี) */
function simStats(M,v,kit){/* ชุดขาวบนการ์ดสว่างจะกลืนพื้น ใช้เทาอ่อนแทน */kit=kit.map(c=>lum(c)>228&&document.documentElement.dataset.mode==='light'?'#D3DED8':c);const o=stSum(M,v),T=o.ps[0]+o.ps[1],p=T?Math.round(o.ps[0]/T*100):50,fg=c=>lum(c)>150?'#1C3F2D':'#fff',pc=s=>o.pt[s]?Math.round(o.pa[s]/o.pt[s]*100):0;
 const row=(l,k,low,f)=>{const a=o[k][0],b=o[k][1],A=f?f(a,0):a,B=f?f(b,1):b,w=A===B?-1:(a>b)!==!!low?0:1,c=(x,i)=>`<b${w===i?` class="w" style="background-color:${kit[i]};color:${fg(kit[i])}"`:''}>${x}</b>`;return`<div class="stv">${c(A,0)}<span>${l}</span>${c(B,1)}</div>`};
 return`<p class="skl">${tr('การครองบอล','Possession')}</p><div class="skb"><b style="flex:${Math.max(24,p)};background-color:${kit[0]};color:${fg(kit[0])}">${p}%</b><b style="flex:${Math.max(24,100-p)};background-color:${kit[1]};color:${fg(kit[1])}">${100-p}%</b></div>`
 +row(tr('ประตูที่คาดการณ์ (xG)','Expected goals (xG)'),'xg',0,x=>x.toFixed(2))+row(tr('จำนวนยิงทั้งหมด','Total shots'),'sh')+row(tr('ยิงเข้ากรอบ','Shots on target'),'ot')+row(tr('การแตะบอลในพื้นที่ฝ่ายตรงข้าม','Touches in opposition box'),'tb')+row(tr('โอกาสทอง','Big chances'),'bc')+row(tr('โอกาสทองที่พลาด','Big chances missed'),'bm',1)
 +row(tr('ความแม่นยำของการผ่านบอล','Accurate passes'),'pa',0,(x,s)=>`${x} (${pc(s)}%)`)+row(tr('ฟาวล์','Fouls'),'fo',1)+row(tr('ล้ำหน้า','Offsides'),'of',1)+row(tr('เตะมุม','Corners'),'co')}
