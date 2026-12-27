/* ---------- ตุ๊กตานุ่ม 3 มิติ (Canvas) ----------
   วาดเป็นชิ้น ๆ แล้วเก็บผลไว้ใช้ซ้ำ ไม่มีฟิลเตอร์ทำงานระหว่างเล่นเลย
   หน่วย: เท้าอยู่ที่ y=0 ตัวผู้ใหญ่สูงราว 214 */
const TYF=(n)=>Math.round(n*100)/100;
function tyCap(x1,y1,x2,y2,r1,r2){if(r2==null)r2=r1;const a=Math.atan2(y2-y1,x2-x1),d=Math.hypot(x2-x1,y2-y1)||1,b=Math.acos(Math.max(-1,Math.min(1,(r1-r2)/d))),P=(x,y,r,t)=>TYF(x+Math.cos(t)*r)+' '+TYF(y+Math.sin(t)*r);
 return `M${P(x1,y1,r1,a+b)}A${r1} ${r1} 0 1 1 ${P(x1,y1,r1,a-b)}L${P(x2,y2,r2,a-b)}A${r2} ${r2} 0 1 1 ${P(x2,y2,r2,a+b)}Z`}
const tyCir=(x,y,r)=>`M${x-r} ${y}A${r} ${r} 0 1 1 ${x+r} ${y}A${r} ${r} 0 1 1 ${x-r} ${y}Z`;
const tyEl=(x,y,a,b)=>`M${x-a} ${y}A${a} ${b} 0 1 1 ${x+a} ${y}A${a} ${b} 0 1 1 ${x-a} ${y}Z`;
const TY_IN='M-170-340H170V130H-170Z',TY_FAR=400;
/* ปั้นหนึ่งชิ้น: สีพื้น + เงาในขอบล่างขวา + แสงในขอบบนซ้าย */
function tyPart(g,d,fill,o){const Z=g._k*g._s,b=o&&o.b,sg=b?3.2:1.7,p=new Path2D(d),inv=new Path2D(TY_IN+d);
 /* เงาในขอบ: วาดกรอบเจาะรูไว้นอกจอ แล้วให้ตกมาแค่เงา ระยะเลื่อนต้องคิดเป็นหน่วยเดียวกับตัวละคร ไม่งั้นจอความละเอียดสูงจะเห็นกรอบดำ */
 const sh=(ox,oy,c)=>{g.save();g.clip(p);g.shadowColor=c;g.shadowBlur=sg*2*Z;g.shadowOffsetX=(ox+TY_FAR)*Z;g.shadowOffsetY=oy*Z;g.translate(-TY_FAR,0);g.fillStyle='#000';g.fill(inv,'evenodd');g.restore()};
 g.fillStyle=fill;g.fill(p);
 sh(b?-3:-1.5,b?-5:-2.6,`rgba(${/^#f{3,6}$/i.test(fill)?'18,84,62':'42,20,102'},${o&&o.d!=null?o.d:b?.42:.4})`);
 sh(b?3:1.5,b?5:2.6,o&&o.h||`rgba(255,255,255,${b?.7:.68})`)}
const TYH='rgba(214,180,150,.5)';
const TYHAIR={
 0:'M-44-162q-4-42 44-42t44 42q-5-13-12-17-32 7-64 0-7 4-12 17z',
 1:'M-44-160q-5-46 42-46 16-6 30 4 20 8 16 42-5-13-14-19-26 5-50-2-15 5-24 21z',
 2:'M-44-163q-6-20 6-28 2-14 18-15 10-8 22-2 14-5 24 5 14 3 16 17 7 10 2 24-4-13-14-17-28 6-58 0-12 5-16 16z',
 3:'M-45-158q-8-44 28-48 34-14 58 6 10 14 4 40-6-16-20-20-34 0-52-12-4 20-18 34z',
 4:'M-43-160q-4-42 43-42t43 42q-9-17-20-24-16 12-46 9-14 4-20 15z',
 5:'M-20-198q2-12 14-14 12 2 10 12-8-3-24 2z',
 6:'M-45-150q-4-8-2-18 3-6 6-8 4 10 2 24zM45-150q4-8 2-18-3-6-6-8-4 10-2 24z'};
function tyHead(g,o){const s=o.skin,hr=o.hair,hs=o.hs,bk=hs===4;
 if(bk)tyPart(g,'M-45-160q-6-46 45-46t45 46q4 34-10 40h-70q-14-6-10-40z',hr,{b:1,h:TYH});
 tyPart(g,tyCir(-41,-155,9)+tyCir(41,-155,9),s);
 tyPart(g,'M0-199c30 0 43 17 43 42s-16 39-43 39-43-14-43-39 13-42 43-42z',s,{b:1});
 if(o.beard){tyPart(g,'M-38-150q2 30 38 32 36-2 38-32-6 10-16 10-10-6-22-4-12-2-22 4-10 0-16-10z',hr,{h:TYH});}
 if(TYHAIR[hs])tyPart(g,TYHAIR[hs],hr,{b:hs<5,h:TYH});
 if(o.cap){tyPart(g,'M-45-168q-2-40 45-40t45 40q-44-12-90 0z',o.cap,{b:1});tyPart(g,'M-46-166q46-16 92 0 8 7-4 9-42-9-84 0-12-2-4-9z',o.cap2||o.cap)}
 if(o.grad){tyPart(g,'M-34-186q34 12 68 0v14q-34 12-68 0z','#17503A',{b:1});tyPart(g,'M0-216 56-198 0-180-56-198Z','#1F6B4C');g.strokeStyle='#FFC93F';g.lineWidth=3;g.lineCap='round';g.beginPath();g.moveTo(0,-198);g.lineTo(40,-190);g.lineTo(42,-172);g.stroke();tyPart(g,tyCir(42,-168,5),'#FFC93F')}
 if(o.veil){tyPart(g,'M-46-150q-10-60 46-60t46 60q-8-34-18-42-28 10-56 0-10 8-18 42z','#FFFFFF',{b:1,d:.18});[[-18,-203],[0,-208],[18,-203]].forEach(q=>tyPart(g,tyCir(q[0],q[1],6),'#FFB3C4'))}
 const E=o.stat?'#8a6420':'#2b1c3d',md=o.mood;
 g.lineCap='round';
 if(md==='sleep'||md==='joy'){g.strokeStyle=E;g.lineWidth=3.4;const u=md==='joy'?-1:1;g.beginPath();g.moveTo(-21,-153);g.quadraticCurveTo(-15,-153+6*u,-9,-153);g.moveTo(9,-153);g.quadraticCurveTo(15,-153+6*u,21,-153);g.stroke()}
 else{g.fillStyle=E;g.beginPath();g.ellipse(-15,-153,4.6,6.4,0,0,7);g.ellipse(15,-153,4.6,6.4,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(-13.3,-155.6,1.7,0,7);g.arc(16.7,-155.6,1.7,0,7);g.fill()}
 g.strokeStyle=o.brow||(hs===6||o.old?'#8d86a8':hr);g.lineWidth=3;g.beginPath();
 if(md==='sad'){g.moveTo(-22,-163);g.quadraticCurveTo(-15,-169,-9,-169);g.moveTo(9,-169);g.quadraticCurveTo(15,-169,22,-163)}else{g.moveTo(-22,-165);g.quadraticCurveTo(-15,-169,-9,-166);g.moveTo(9,-166);g.quadraticCurveTo(16,-169,22,-165)}g.stroke();
 if(!o.stat){g.fillStyle='rgba(255,125,125,.38)';g.beginPath();g.ellipse(-25,-141,7,4.5,0,0,7);g.ellipse(25,-141,7,4.5,0,0,7);g.fill()}
 if(o.lash){g.strokeStyle=E;g.lineWidth=2.2;g.beginPath();g.moveTo(-20,-157);g.lineTo(-24,-160);g.moveTo(20,-157);g.lineTo(24,-160);g.stroke()}
 if(md==='joy'||md==='cheer'){g.fillStyle='#7a2f2f';g.beginPath();g.moveTo(-11,-140);g.quadraticCurveTo(0,-142,11,-140);g.quadraticCurveTo(9,-126,0,-126);g.quadraticCurveTo(-9,-126,-11,-140);g.fill();g.fillStyle='#ff8f9f';g.beginPath();g.ellipse(0,-129.5,5,3,0,0,7);g.fill()}
 else{g.strokeStyle='#7a2f2f';g.lineWidth=3.2;g.beginPath();if(md==='sad'){g.moveTo(-8,-131);g.quadraticCurveTo(0,-138,8,-131)}else{g.moveTo(-9,-138);g.quadraticCurveTo(0,-129,9,-138)}g.stroke()}
 if(o.pac){tyPart(g,tyEl(0,-133,10,7),'#FF8FA8');tyPart(g,tyCir(0,-133,4),'#fff')}
 if(o.old||o.glass){g.strokeStyle='#2E8F68';g.lineWidth=3;g.fillStyle='rgba(255,255,255,.28)';g.beginPath();g.arc(-15,-152,11.5,0,7);g.fill();g.stroke();g.beginPath();g.arc(15,-152,11.5,0,7);g.fill();g.stroke();g.beginPath();g.moveTo(-3.5,-153);g.quadraticCurveTo(0,-156,3.5,-153);g.stroke()}
 if(o.mous)tyPart(g,'M0-141q-10-5-17 3 9 5 17 1 8 4 17-1-7-8-17-3z',hr==='#d4d4d4'?'#f3f1f8':hr,{h:TYH});
 if(o.band){tyPart(g,'M-44-176q44-14 88 0v11q-44-14-88 0z','#fff',{d:.25});tyPart(g,'M-14-184h9v-9h10v9h9v10h-9v9h-10v-9h-9z','#FF6F8E')}
 if(o.hp){g.strokeStyle='#12935F';g.lineWidth=6;g.beginPath();g.arc(0,-160,46,Math.PI*1.08,Math.PI*1.92);g.stroke();tyPart(g,tyEl(-46,-152,8,13)+tyEl(46,-152,8,13),'#12935F')}}
function tyBody(g,o){const s=o.skin,c1=o.c1,c2=o.c2,arm=o.arm||'wave',dr=o.dress||'kit',long=dr==='suit'||dr==='casual'||dr==='coat'||dr==='track',slv=long?c1:s,lc=long?(o.sh||'#3b4a78'):s;
 if(o.shadow!==0){g.fillStyle='rgba(10,60,40,.22)';g.beginPath();g.ellipse(0,0,50,8,0,0,7);g.fill()}
 if(dr==='baby'){
  tyPart(g,tyCap(-20,-14,-44,-10,12,13)+tyCap(20,-14,44,-10,12,13),c1);tyPart(g,tyEl(-48,-12,9,12)+tyEl(48,-12,9,12),'#fff',{d:.25});
  tyPart(g,'M-34-20q-6-52 34-54 40 2 34 54-6 16-34 16t-34-16z',c1,{b:1});tyPart(g,tyEl(0,-30,17,19),'#fff',{d:.22});
  const up=arm==='up'||arm==='wave';tyPart(g,up?tyCap(-30,-58,-50,-80,10,10):tyCap(-30,-56,-46,-36,10,10),c1);tyPart(g,up?tyCir(-53,-84,9):tyCir(-48,-32,9),s);tyPart(g,arm==='up'?tyCap(30,-58,50,-80,10,10):tyCap(30,-56,46,-36,10,10),c1);tyPart(g,arm==='up'?tyCir(53,-84,9):tyCir(48,-32,9),s);return}
 if(dr==='gown'){tyPart(g,'M-26-92Q-60-30-62-4q30 12 62 12t62-12Q60-30 26-92Z',c1,{b:1,d:.2})}
 else{
  if(long)tyPart(g,'M-31-82h62l3 34-3 36q-13 6-27 0l-2-32-2-3-2 3-2 32q-14 6-27 0l-3-36z',lc);
  else{tyPart(g,tyCap(-16,-52,-17,-20,10.5)+tyCap(16,-52,17,-20,10.5),lc);tyPart(g,tyCap(-17,-32,-17,-14,11.5)+tyCap(17,-32,17,-14,11.5),o.so)}
  tyPart(g,'M-34-3q-2-14 14-13 13 1 13 9v5q-12 3-27-1zM34-3q2-14-14-13-13 1-13 9v5q12 3 27-1z',o.boot);
  if(o.cast)tyPart(g,'M6-46h22v36q-11 5-22 0z','#fff',{d:.25})}
 const A=(S,up)=>up?[tyCap(S*34,-112,S*54,-142,8.5,9.8),tyCap(S*31,-110,S*43,-126,10.5)]:[tyCap(S*34,-106,S*48,-80,8.5,9.8),tyCap(S*32,-110,S*41,-95,10.5)];
 const H=(S)=>[tyCap(S*36,-104,S*20,-84,8.5,9.8),tyCap(S*33,-110,S*36,-96,10.5)];
 const armD=(S,up)=>{const a=A(S,up);if(long){tyPart(g,up?tyCir(S*55,-146,9.6):tyCir(S*49,-77,9.6),s);tyPart(g,up?tyCap(S*32,-110,S*50,-136,10.5,9.8):tyCap(S*32,-109,S*46,-86,10.5,9.8),c1)}else{tyPart(g,a[0],slv);tyPart(g,a[1],c1)}};
 if(arm!=='hold')armD(-1,arm==='up');
 if(dr!=='gown'&&!long)tyPart(g,'M-31-78h62l4 26q-14 7-30 2l-5-8-5 8q-16 5-30-2z',o.sh);
 tyPart(g,'M-27-124Q0-131 27-124 39-120 37-102L34-70Q0-61-34-70L-37-102Q-39-120-27-124Z',c1,{b:1,d:dr==='gown'?.2:null});
 if(dr==='suit'||dr==='coat'){tyPart(g,'M-13-128h26L0-88Z',dr==='coat'?'#8FC4FF':'#fff',{d:.2});tyPart(g,'M-5-124h10l3 26-8 10-8-10z',c2);tyPart(g,'M-14-128-24-120-4-84 0-90Z',o.lap||c1);tyPart(g,'M14-128 24-120 4-84 0-90Z',o.lap||c1);if(dr==='coat'){g.strokeStyle='#5AADFF';g.lineWidth=3.4;g.beginPath();g.moveTo(-14,-122);g.quadraticCurveTo(-18,-94,-6,-92);g.stroke();tyPart(g,tyCir(-4,-90,5),'#A9B8E8')}}
 else if(dr==='casual'){tyPart(g,'M-20-126q20 18 40 0l-3-5h-34z',c2,{d:.2});g.strokeStyle=c2;g.lineWidth=2.6;g.beginPath();g.moveTo(-6,-116);g.lineTo(-7,-102);g.moveTo(6,-116);g.lineTo(7,-104);g.stroke()}
 else if(dr==='track'){g.strokeStyle=c2;g.lineWidth=3;g.beginPath();g.moveTo(0,-122);g.lineTo(0,-68);g.stroke();tyPart(g,'M-17-127h34l-5 9h-24z',c2)}
 else if(dr==='gown'){g.fillStyle='rgba(255,179,196,.9)';g.beginPath();g.roundRect?g.roundRect(-34,-84,68,8,4):g.rect(-34,-84,68,8);g.fill()}
 else if(!o.num&&o.neck!==0){g.strokeStyle=c2;g.lineWidth=5;g.beginPath();g.moveTo(-12,-125);g.quadraticCurveTo(0,-115,12,-125);g.stroke()}
 if(o.num){g.fillStyle=o.nc||c2;g.font=`600 ${String(o.num).length>1?30:34}px "FLS Digits",Mitr,sans-serif`;g.textAlign='center';g.textBaseline='alphabetic';g.fillText(o.num,0,-78)}
 if(arm==='hold'){H(-1).forEach((d,i)=>tyPart(g,d,i||long?c1:s));H(1).forEach((d,i)=>tyPart(g,d,i||long?c1:s))}
 else armD(1,arm!=='hip');
 if(o.bouq){[[40,-150],[54,-158],[66,-148]].forEach((q,i)=>tyPart(g,tyCir(q[0],q[1],8),['#FF8FA8','#FFC93F','#7FD3A8'][i]))}}
/* วาดเต็มตัวลงบริบท โดยจุดเท้าอยู่ที่ (x,y) */
function toyDraw(g,o,x,y,sc){g.save();g.translate(x,y);g.scale(sc,sc);g._s=sc;const baby=o.dress==='baby',ks=o.age==='kid'?.74:o.age==='teen'?.9:1;g.scale(ks,ks);g._s=sc*ks;
 if(o.stat){o=Object.assign({},o,{skin:o.stat,c1:o.stat,c2:'#fff6d8',sh:o.stat,so:o.stat,boot:o.stat,hair:o.stat})}
 tyBody(g,o);g.save();const hk=baby?.84:o.age==='kid'?1.04:.9;g.translate(0,baby?66:o.age==='kid'?8:-12);g.scale(hk,hk);g._s=sc*ks*hk;tyHead(g,o);g.restore();g.restore()}
