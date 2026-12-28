/* รวมทุกชิ้น อบเงา แล้วเขียนไฟล์: c.bin ตัวและชุด, h<ทรง>.bin ผมทีละทรง, bd.bin หนวดเครา */
import {execFileSync} from 'child_process';import fs from 'fs';
import * as B from './body.mjs';import {H,headF,HAIR,stub,beardF,zf,HA,BU,BD,CF,EX} from './head.mjs';
import {net,BVH,bake,Pack,clean,xf,rz,add,mul,join,mirror,nrm} from './lib.mjs';
const F=process.env.FAST,R=F?20:112,S=200,OUT=process.env.OUT||'web/',only=(process.argv[2]||'').split(',').filter(Boolean),t0=Date.now();
const simp=(m,k)=>{if(m.U)return m;const n=m.P.length,nt=m.T.length,h=Buffer.from(new Int32Array([n,nt,Math.round(nt*k)]).buffer),cnt=new Map;for(const t of m.T)for(let i=0;i<3;i++){const a=t[i],b=t[(i+1)%3],q=a<b?a*1e6+b:b*1e6+a;cnt.set(q,(cnt.get(q)||0)+1)}const lk=new Int8Array(n);for(const[q,c]of cnt)if(c===1){lk[Math.floor(q/1e6)]=1;lk[q%1e6]=1}const o=execFileSync('src/simpcli',{input:Buffer.concat([h,Buffer.from(new Float32Array(m.P.flat()).buffer),Buffer.from(new Int32Array(m.T.flat()).buffer),Buffer.from(lk.buffer)]),maxBuffer:1e9}),c=o.readInt32LE(0),T=[];for(let i=0;i<c;i++)T.push([0,1,2].map(j=>o.readInt32LE(4+(i*3+j)*4)));return clean({...m,T})};
/* ตัวเต็มในท่ายืน ใช้เป็นตัวบังแสงตอนอบเงา */
const AR=28*Math.PI/180,SH=[33,110.5,0],HK=.9,HY=153.3,arm=m=>xf(m,p=>add(rz(p,AR),SH),n=>rz(n,AR)),hd=m=>xf(m,p=>[p[0]*HK,p[1]*HK+HY,p[2]*HK],n=>n),back=(m,A)=>({...m,A});
const gnd={P:[[-300,0,-300],[300,0,-300],[300,0,300],[-300,0,300]],N:[0,0,0,0].map(()=>[0,1,0]),T:[[0,2,1],[0,3,2]]};
const mk=(n,k=.5)=>{const m=simp(B[n](),k);return m};
const HEAD=simp(net(headF,[-56,-44,-44],[56,48,42],1.9),.42);
const torsoLite=xf(B.torso(),p=>[p[0]/HK,(p[1]-HY)/HK,p[2]/HK],n=>n);
if(!only.length||only.includes('c')){
 const pk=new Pack,o=[],put=(n,m)=>{o.push(pk.mesh(n,m,S))},M={};
 const K={torso:1,collar:.7,vneck:.6,shorts:.42,legs:.3,boots:.42,soles:.5,sleeve:1,cuff:1,armS:.42,socks:1, lsleeve:1,handS:.42,trouser:.36,shoes:.42,cast:.45,shirtV:.6,tie:.7,lapel:.6,button:.6,hanky:.8,hood:.5,strings:.7,pouch:.6,hem:.45,stand:.5,zip:.7,steth:.7,disc:.7,coat:1,gown:1,sash:.5,romper:.35,toes:.42,bib:.6,glasses:.6,lens:1,hat:.4,brim:.5,gcap:.25,tassel:.55,band:.4,cross:.6,pacif:.6,pacif2:.6,crownF:.6,veil:1};
 for(const n in K)M[n]=mk(n,K[n]);console.log('ปั้นครบ',Date.now()-t0);
 const AH=new Set(['sleeve','cuff','armS','lsleeve','handS']),HH=new Set(['glasses','lens','hat','brim','gcap','tassel','band','cross','pacif','pacif2','crownF','veil']),pl=n=>AH.has(n)?arm(M[n]):HH.has(n)?hd(M[n]):M[n],H2=hd(HEAD);
 const sets=[['kit',['torso','collar','vneck','shorts','legs','boots','soles','sleeve','cuff','armS','socks'],[]],['suit',['lsleeve','handS','trouser','shoes','shirtV','tie','lapel','button','hanky'],['torso','soles']],['cas',['hood','strings','pouch','hem'],['torso','lsleeve','handS','trouser','shoes']],['trk',['stand','zip'],['torso','lsleeve','trouser']],['coat',['coat','steth','disc'],['torso','lsleeve','trouser','lapel']],['cast',['cast'],['shorts','torso']],['gown',['gown','sash'],['torso','sleeve','armS']]];
 for(const[k,a,b]of sets){const occ=[...a,...b].flatMap(n=>{const m=pl(n);return AH.has(n)?[m,mirror(m)]:[m]});const bv=new BVH([...occ,H2,gnd]);const bt=k==='kit'&&new BVH([...a.filter(n=>n!=='collar'&&n!=='vneck').flatMap(n=>{const m=pl(n);return AH.has(n)?[m,mirror(m)]:[m]}),H2,gnd]);for(const n of a){/* ตารางของเสื้อห่าง เงาจากขอบคอจะเป็นฟันปลา จึงไม่นับคอเสื้อ */M[n].A=bake(pl(n),n==='torso'?bt:bv,{R:46,n:R});put(n,M[n])}if(k==='kit'){HEAD.A=bake(H2,bv,{R:46,n:R});put('head',HEAD)}console.log(k,Date.now()-t0)}
 {/* ทารก */const h=xf(HEAD,p=>[p[0]*.84,p[1]*.84+65.9,p[2]*.84],n=>n),bv=new BVH([M.romper,M.toes,h,gnd]);for(const n of['romper','toes','bib']){M[n].A=bake(M[n],bv,{R:40,n:R});put(n,M[n])}}
 for(const n of HH){const bv=new BVH([HEAD,M[n]]);M[n].A=bake(M[n],bv,{R:24,n:R>>1});put(n,M[n])}
 const z=pk.save(OUT+'c.bin',{S,m:o,VT:B.VT,PERI:B.PERI,H:[HA,BU,BD,CF,EX]});console.log('c.bin',z,o.reduce((a,m)=>a+(m.i?m.i[1]/3:0),0),Date.now()-t0)}
const HD=[HEAD,torsoLite];
for(const k in HAIR){if(only.length&&!only.includes('h'+k))continue;const q=HAIR[k],pk=new Pack,o=[],m=simp(net(q.f,q.lo,q.hi,q.h,{cull:p=>H(p)<-1.2}),+k===14||+k===15?.36:.42),bv=new BVH([m,...HD]);m.A=bake(m,bv,{R:34,n:R});o.push(pk.mesh('hair',m,S));o.push({n:'ao',a:pk.b8(bake(HEAD,bv,{R:44,n:R}),1,255)});console.log('h'+k,m.P.length,m.T.length,pk.save(OUT+`h${k}.bin`,{S,m:o}),Date.now()-t0)}
if(!only.length||only.includes('bd')){const pk=new Pack,o=[];for(const t of[1,2,3,4]){const s=simp(stub(t),.4);o.push(pk.mesh('s'+t,s,S));for(const l of[3,4,5]){const m=simp(net(beardF(t,l),[-56,-66,-10],[56,16,52],l===3?1.2:1.35,{cull:p=>H(p)<-1}),.45);m.A=bake(m,new BVH([m,...HD]),{R:30,n:R});o.push(pk.mesh(`d${t}${l}`,m,S))}}console.log('bd.bin',pk.save(OUT+'bd.bin',{S,m:o}),Date.now()-t0)}
