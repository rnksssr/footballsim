/* รวมทุกชิ้น อบเงา แล้วเขียนไฟล์: c.bin ตัวและชุด, h<ทรง>.bin ผมทีละทรง, bd.bin หนวดเครา */
import {execFileSync} from 'child_process';import fs from 'fs';
import * as B from './body.mjs';import {H,headF,stub,beardF,REG,BT,zf,HA,BU,BD,CF,EX} from './head.mjs';
import {GR,beardL,beardUV} from './hair.mjs';import {joinL,capG} from './lock.mjs';
import {ss,mix,clamp,net,BVH,bake,Pack,clean,xf,rz,ry,add,mul,join,mirror,nrm} from './lib.mjs';
const clean2=m=>{const M=new Map,o={P:[],N:[],U:[],G:[],T:[],...(m.A?{A:[]}:{})};for(const t of m.T)o.T.push(t.map(i=>{let j=M.get(i);if(j===undefined){M.set(i,j=o.P.length);for(const n of['P','N','U','G',...(m.A?['A']:[])])o[n].push(m[n][i])}return j}));return o};
const simpX=m=>{const M=new Map,o={P:[],N:[],U:[],G:[],X:[],T:[]};for(const t of m.T)o.T.push(t.map(i=>{let j=M.get(i);if(j===undefined){M.set(i,j=o.P.length);for(const n of['P','N','U','G','X'])o[n].push(m[n][i])}return j}));return o};
/* จุดที่ไม่มีแนวแสงไหนหลุดออกไปได้เลย = มองไม่เห็นจากข้างนอก */
const HD0=(()=>{const D=[],g=Math.PI*(3-Math.sqrt(5));for(let i=0;i<110;i++){const y=1-(i+.5)/55,r=Math.sqrt(1-y*y);D.push([Math.cos(i*g)*r,y,Math.sin(i*g)*r])}return D})();
const hide=(m,bv)=>{const see=(p,n)=>{const o=[0,1,2].map(k=>p[k]+n[k]*.1);for(const d of HD0){if(d[0]*n[0]+d[1]*n[1]+d[2]*n[2]<.02)continue;if(bv.hit(o,d,80)>=80)return 1}return 0},vis=m.P.map((p,i)=>see(p,m.N[i]));m.T=m.T.filter(t=>vis[t[0]]||vis[t[1]]||vis[t[2]]||see([0,1,2].map(k=>(m.P[t[0]][k]+m.P[t[1]][k]+m.P[t[2]][k])/3),nrm([0,1,2].map(k=>m.N[t[0]][k]+m.N[t[1]][k]+m.N[t[2]][k]))))};
const F=process.env.FAST,R=F?20:112,S=200,OUT=process.env.OUT||'web/',only=(process.argv[2]||'').split(',').filter(Boolean),t0=Date.now();
const simp=(m,k)=>{if(m.U)return m;const n=m.P.length,nt=m.T.length,h=Buffer.from(new Int32Array([n,nt,Math.round(nt*k)]).buffer),cnt=new Map;for(const t of m.T)for(let i=0;i<3;i++){const a=t[i],b=t[(i+1)%3],q=a<b?a*1e6+b:b*1e6+a;cnt.set(q,(cnt.get(q)||0)+1)}const lk=new Int8Array(n);for(const[q,c]of cnt)if(c===1){lk[Math.floor(q/1e6)]=1;lk[q%1e6]=1}const o=execFileSync('src/simpcli',{input:Buffer.concat([h,Buffer.from(new Float32Array(m.P.flat()).buffer),Buffer.from(new Int32Array(m.T.flat()).buffer),Buffer.from(lk.buffer)]),maxBuffer:1e9}),c=o.readInt32LE(0),T=[];for(let i=0;i<c;i++)T.push([0,1,2].map(j=>o.readInt32LE(4+(i*3+j)*4)));return clean({...m,T})};
/* ตัวเต็มในท่ายืน ใช้เป็นตัวบังแสงตอนอบเงา */
const AR=28*Math.PI/180,SH=[33,110.5,0],HK=.9,HY=153.3,arm=m=>xf(m,p=>add(rz(p,AR),SH),n=>rz(n,AR)),hd=m=>xf(m,p=>[p[0]*HK,p[1]*HK+HY,p[2]*HK],n=>n),back=(m,A)=>({...m,A});
const gnd={P:[[-300,0,-300],[300,0,-300],[300,0,300],[-300,0,300]],N:[0,0,0,0].map(()=>[0,1,0]),T:[[0,2,1],[0,3,2]]};
const mk=(n,k=.5)=>{const m=simp(B[n](),k);return n.startsWith('hand')?B.wristN(m):m};
const HEAD=simp(net(headF,[-56,-44,-44],[56,48,42],1.9),.42);
const torsoLite=xf(B.torso(),p=>[p[0]/HK,(p[1]-HY)/HK,p[2]/HK],n=>n);
if(!only.length||only.includes('c')){
 const pk=new Pack,o=[],put=(n,m)=>{o.push(pk.mesh(n,m,S))},M={};
 const K={torso:1,collar:.7,vneck:1,shorts:.42,legs:1,boots:.42,soles:.5,sleeve:1,cuff:1,armS:1,hand:.24,handO:.24,handG:.24,socks:1, lsleeve:1,trouser:.36,shoes:.42,cast:.45,shirtV:.6,tie:.7,lapel:.6,button:.6,hanky:.8,hood:.5,strings:.7,pouch:.6,hem:.45,stand:.5,zip:.7,steth:.7,disc:.7,coat:1,gown:1,sash:.5,romper:.35,toes:.42,bib:.6,glasses:.6,lens:1,hat:.4,brim:.5,gcap:.25,tassel:.55,band:.4,cross:.6,pacif:.6,pacif2:.6,crownF:.6,veil:1};
 for(const n in K)M[n]=mk(n,K[n]);console.log('ปั้นครบ',Date.now()-t0);
 /* มืออยู่ต่อจากแขน ฝั่งตรงข้ามเป็นภาพสะท้อน */const WR=-27.5,TW=.95,AH=new Set(['sleeve','cuff','armS','lsleeve','hand','handO','handG']),HH=new Set(['glasses','lens','hat','brim','gcap','tassel','band','cross','pacif','pacif2','crownF','veil']),pl=n=>n==='hand'||n==='handO'||n==='handG'?arm(xf(M[n],p=>{const q=ry(p,TW);return[q[0],q[1]+WR,q[2]]},n=>ry(n,TW))):AH.has(n)?arm(M[n]):HH.has(n)?hd(M[n]):M[n],H2=hd(HEAD);
 const sets=[['kit',['torso','collar','vneck','shorts','legs','boots','soles','sleeve','cuff','armS','hand','socks'],[]],['suit',['lsleeve','handO','handG','trouser','shoes','shirtV','tie','lapel','button','hanky'],['torso','soles']],['cas',['hood','strings','pouch','hem'],['torso','lsleeve','hand','trouser','shoes']],['trk',['stand','zip'],['torso','lsleeve','trouser']],['coat',['coat','steth','disc'],['torso','lsleeve','trouser','lapel']],['cast',['cast'],['shorts','torso']],['gown',['gown','sash'],['torso','sleeve','armS']]];
 for(const[k,a,b]of sets){const occ=[...a,...b].flatMap(n=>{const m=pl(n);return AH.has(n)?[m,mirror(m)]:[m]});const bv=new BVH([...occ,H2,gnd]);/* ชิ้นที่ต่อกันสนิทไม่นับเงาซึ่งกันและกัน จะได้ไม่เห็นรอยต่อ */const EX={torso:['collar','vneck','sleeve','cuff','armS','hand'],sleeve:['torso'],armS:['hand'],hand:['armS','lsleeve'],handO:['lsleeve','handG'],handG:['lsleeve','handO'],lsleeve:['handG']};for(const n of a){const b2=EX[n]?new BVH([...a,...b].filter(x=>!EX[n].includes(x)).flatMap(x=>{const m=pl(x);return AH.has(x)?[m,mirror(m)]:[m]}).concat([H2,gnd])):bv;M[n].A=bake(pl(n),b2,{R:46,n:R});/* ความเข้มเงาตรงข้อมือเท่ากันทั้งแขนและมือ */if(n==='armS')M[n].A=M[n].A.map((a,i)=>mix(a,.8,ss(-22,-26.5,M[n].P[i][1])));if(n.startsWith('hand'))M[n].A=M[n].A.map((a,i)=>mix(a,.8,ss(-5,-1,M[n].P[i][1])));put(n,M[n])}if(k==='kit'){HEAD.A=bake(H2,bv,{R:46,n:R});put('head',HEAD)}console.log(k,Date.now()-t0)}
 {/* ทารก */const h=xf(HEAD,p=>[p[0]*.84,p[1]*.84+65.9,p[2]*.84],n=>n),bv=new BVH([M.romper,M.toes,h,gnd]);for(const n of['romper','toes','bib']){M[n].A=bake(M[n],bv,{R:40,n:R});put(n,M[n])}}
 for(const n of HH){const bv=new BVH([HEAD,M[n]]);M[n].A=bake(M[n],bv,{R:24,n:R>>1});put(n,M[n])}
 const z=pk.save(OUT+'c.bin',{S,m:o,VT:B.VT,PERI:B.PERI,H:[HA,BU,BD,CF,EX]});console.log('c.bin',z,o.reduce((a,m)=>a+(m.i?m.i[1]/3:0),0),Date.now()-t0)}
const HD=[HEAD,torsoLite];
/* ผม: ช่อผม + หนังหัวใต้ผมที่จางตามไรผม + ยางรัดผม */
for(const k in GR){if(only.length&&!only.includes('h'+k))continue;const q=GR[k](),pk=new Pack,o=[],SH=64;let m=q.L&&q.L.length?joinL(q.L):null;
 if(m){m={...m,T:m.T.filter(t=>t.some(i=>H(m.P[i])>.25))};m=clean2(m)}
 const oc=[...(m?[m]:[]),...HD];let PF=0;if(q.pf)oc.push(simp(net(q.pf,q.lo||[-66,-50,-66],q.hi||[66,80,62],3.4,{cull:p=>H(p)<-1}),.6));const bv=new BVH(oc);
 if(m){m.A=bake(m,bv,{R:26,n:F?28:90,b:.12});/* ตัดผิวที่ถูกบังมิด */const n0=m.T.length;hide(m,bv);m=clean2(m);o.push(pk.mesh('hair',m,SH));console.log('  ช่อ',q.L.length,'สามเหลี่ยม',n0,'->',m.T.length)}
 if(q.pf){const x=simp(net(q.pf,q.lo||[-66,-50,-66],q.hi||[66,80,62],F?2.6:1.9,{cull:p=>H(p)<-1}),.6);x.A=bake(x,bv,{R:34,n:F?28:80});PF=x;o.push(pk.mesh('puff',x,SH))}
 if(q.x){const x=simp(net(q.x,...(q.xb||[[-60,-10,-66],[60,70,50]]),1.15),.5);x.A=bake(x,new BVH([x,...oc]),{R:24,n:R>>1});o.push(pk.mesh('x',x,SH))}
 if(q.cap){const c=simpX(capG(q.l,q.cap,q.co||{}));c.A=bake(c,bv,{R:26,n:F?28:70,b:.5});o.push(pk.mesh('cap',c,SH))}
 if(q.sk){const m2=joinL(q.sk);delete m2.U;delete m2.G;o.push(pk.mesh('sk',m2,SH))}
 o.push({n:'ao',a:pk.b8(bake(HEAD,bv,{R:44,n:R}),1,255)});console.log('h'+k,m?m.P.length:0,pk.save(OUT+`h${k}.bin`,{S:SH,m:o,...(q.ne?{ne:1}:{})}),Date.now()-t0)}
if(!only.length||only.includes('bd')){const pk=new Pack,o=[],SH=64;for(const t of[1,2,3,4]){const s=simp(stub(t),.4);o.push(pk.mesh('s'+t,s,SH));for(const l of[3,4,5]){let m=beardUV(simp(net(beardF(t,l,l>3?(l>4?4.4:3.5):0),[-56,-66,-10],[56,16,52],1.25,{cull:p=>H(p)<-1}),.4));if(l>3)m=joinL([m,...beardL(t,l,REG,BT)]);m={...m,T:m.T.filter(q=>q.some(i=>H(m.P[i])>-.2))};m=clean2(m);const bv=new BVH([m,...HD]);m.A=bake(m,bv,{R:26,n:F?28:80,b:.12});hide(m,bv);m=clean2(m);console.log(' หนวด',t,l,m.T.length);o.push(pk.mesh(`d${t}${l}`,m,SH))}}console.log('bd.bin',pk.save(OUT+'bd.bin',{S:SH,m:o}),Date.now()-t0)}
