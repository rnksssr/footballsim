/* ตัวการ์ตูนนุ่ม 3 มิติ : อ่านไฟล์ที่ปั้นไว้ ประกอบร่าง ชุด ผม หน้า และการเคลื่อนไหว
   หน่วยเดียวกับแบบวาดเดิม: ผู้ใหญ่สูงราว 200 เท้าอยู่ที่ y=0 หน้าหันไป +z  ไฟล์ปั้นมาจาก art/src/toy3 */
import * as T from './three.js?v=db042c';
export {T};
export const BASE=new URL('./',import.meta.url).href;
export const cfg={v:{"bd.bin":"027904","c.bin":"799504","h1.bin":"ef1120","h10.bin":"6d27dc","h11.bin":"202e81","h12.bin":"3781c4","h13.bin":"3e453b","h14.bin":"421a8d","h15.bin":"3570dc","h16.bin":"47b521","h17.bin":"1c8d8d","h18.bin":"cce030","h19.bin":"537e93","h2.bin":"c5ecfc","h20.bin":"47cf73","h21.bin":"7d0d15","h22.bin":"06149b","h23.bin":"9a5005","h24.bin":"8952a0","h25.bin":"757f24","h26.bin":"95f803","h27.bin":"860527","h28.bin":"d506f0","h29.bin":"897225","h3.bin":"c133db","h30.bin":"20aebf","h31.bin":"d13a4f","h32.bin":"1c7b48","h33.bin":"f7cc3c","h34.bin":"f06acb","h35.bin":"499c58","h36.bin":"779ce4","h37.bin":"016bd1","h38.bin":"e87a5a","h39.bin":"82d734","h4.bin":"7fd53d","h40.bin":"24b8a5","h41.bin":"69d032","h42.bin":"f191bf","h43.bin":"90d5ce","h44.bin":"22a3e4","h45.bin":"883c17","h46.bin":"07990e","h47.bin":"93a94c","h48.bin":"cf297c","h49.bin":"281f80","h5.bin":"6f70e4","h50.bin":"22a934","h51.bin":"73af20","h52.bin":"6a6c10","h53.bin":"66f9a5","h54.bin":"0b8350","h55.bin":"62ef2d","h56.bin":"0c1741","h57.bin":"d2c43e","h58.bin":"93284f","h6.bin":"b84ea9","h7.bin":"4b9375","h9.bin":"20cbb3","three.core.min.js":"8c2e81","three.js":"db042c"}};
const V3=T.Vector3,D=Math.PI/180,mix=(a,b,t)=>a+(b-a)*t,clamp=T.MathUtils.clamp;
/* คลายไฟล์ gzip เอง สำหรับเครื่องที่เบราว์เซอร์ยังไม่มีตัวช่วย */
function inflate(s){let p=10,b=0,n=0;const f=s[3];if(f&4)p+=2+(s[p]|s[p+1]<<8);if(f&8)while(s[p++]);if(f&16)while(s[p++]);const L=s.length,out=new Uint8Array(s[L-4]|s[L-3]<<8|s[L-2]<<16|s[L-1]<<24);let o=0;
 const bits=k=>{while(n<k){b|=s[p++]<<n;n+=8}const v=b&(1<<k)-1;b>>>=k;n-=k;return v},tree=l=>{const c=new Uint16Array(16),q=new Uint16Array(16),m=new Uint16Array(l.length);for(const x of l)c[x]++;c[0]=0;for(let i=1;i<16;i++)q[i]=q[i-1]+c[i-1];l.forEach((x,i)=>{if(x)m[q[x]++]=i});return{c,m}},sym=t=>{let c=0,f=0,i=0;for(let l=1;l<16;l++){c|=bits(1);const k=t.c[l];if(c-f<k)return t.m[i+c-f];i+=k;f=f+k<<1;c<<=1}throw Error('gz')};
 const LB=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],LE=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],DB=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],DE=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13];
 for(let last=0;!last;){last=bits(1);const t=bits(2);if(!t){b=n=0;const l=s[p]|s[p+1]<<8;p+=4;out.set(s.subarray(p,p+l),o);p+=l;o+=l;continue}let A,D;if(t===1){A=tree(Array.from({length:288},(_,i)=>i<144?8:i<256?9:i<280?7:8));D=tree(Array(30).fill(5))}else{const h=bits(5)+257,d=bits(5)+1,c=bits(4)+4,l=Array(19).fill(0);for(let i=0;i<c;i++)l[[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15][i]]=bits(3);const C=tree(l),r=[];while(r.length<h+d){const k=sym(C);if(k<16)r.push(k);else{const x=k===16?r[r.length-1]:0;let q=k===16?3+bits(2):k===17?3+bits(3):11+bits(7);while(q--)r.push(x)}}A=tree(r.slice(0,h));D=tree(r.slice(h))}
  for(;;){let k=sym(A);if(k<256)out[o++]=k;else if(k===256)break;else{k-=257;let l=LB[k]+bits(LE[k]);const d=sym(D),x=DB[d]+bits(DE[d]);while(l--){out[o]=out[o-x];o++}}}}
 return out}
async function gunzip(b){if(self.DecompressionStream){try{return new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())}catch(e){}}return inflate(new Uint8Array(b))}
const FC=new Map;
export const url=n=>BASE+n+(cfg.v[n]?'?v='+cfg.v[n]:'');
/* ไฟล์หนึ่งไฟล์ = หลายชิ้น อ่านครั้งเดียวแล้วเก็บไว้ ถ้าโหลดพลาดลองใหม่ได้ครั้งหน้า */
export function file(n){let p=FC.get(n);if(!p){p=fetch(url(n+'.bin')).then(r=>{if(!r.ok)throw Error(n+' '+r.status);return r.arrayBuffer()}).then(gunzip).then(u=>{const l=new DataView(u.buffer,u.byteOffset).getUint32(0,true),H=JSON.parse(new TextDecoder().decode(u.subarray(4,4+l))),d=u.subarray(4+l),g={H};for(const m of H.m)g[m.n]=m.p?mesh(d,m,H.S):b8(d,m.a);p.v=g;return g});p.catch(()=>FC.delete(n));FC.set(n,p)}return p}
const s16=(d,[o,n,c],k)=>{const N=n*c,r=new Float32Array(N);let p=o;for(let j=0;j<c;j++){let v=0;for(let i=0;i<n;i++,p++){const z=d[p]|d[p+N]<<8;v+=z&1?-(z+1>>1):z>>1;r[i*c+j]=v/k}}return r};
const b8=(d,[o,n,c],C=Uint8Array)=>{const r=new C(n*c);let p=o;for(let j=0;j<c;j++){let v=0;for(let i=0;i<n;i++,p++){v=v+d[p]&255;r[i*c+j]=v}}return r};
const ba=(a,n,z)=>new T.BufferAttribute(a,n,z);
const aoA=(a,x,t)=>{const n=a.length,r=new Uint8Array(n*4);for(let i=0;i<n;i++){r[i*4]=a[i];r[i*4+1]=x?x[i]:255;if(t){r[i*4+2]=t[i*2];r[i*4+3]=t[i*2+1]}}return ba(r,4,true)};
function mesh(d,m,S){const g=new T.BufferGeometry,P=s16(d,m.p,S),n=m.p[1],N=b8(d,m.r,Int8Array),q=new Int8Array(n*4);for(let i=0;i<n;i++)for(let j=0;j<3;j++)q[i*4+j]=N[i*3+j];const[o,c]=m.i,I=n>65535?new Uint32Array(c):new Uint16Array(c);let v=0;for(let i=0,k=o;i<c;i++,k++){const z=d[k]|d[k+c]<<8|d[k+2*c]<<16;v+=z&1?-(z+1>>1):z>>1;I[i]=v}
 g.setAttribute('position',ba(P,3));g.setAttribute('normal',ba(q,4,true));g.setAttribute('ao',aoA(b8(d,m.a),m.x&&b8(d,m.x),m.t&&b8(d,m.t)));if(m.u){const u=s16(d,m.u,16000);for(let i=1;i<u.length;i+=2)u[i]=1-u[i];g.setAttribute('uv',ba(u,2))}g.setIndex(ba(I,1));return g}
/* ---------- เนื้อดินนุ่ม ----------
   แสงฟุ้งขอบบนซ้าย เงาซอกอมม่วงเหมือนแบบวาดเดิม */
export function clay(o={}){const{ex,keep,...p}=o,m=new T.MeshStandardMaterial({roughness:.64,metalness:0,...p});return soften(m,ex)}
export function soften(m,ex){m.onBeforeCompile=s=>{s.vertexShader='attribute vec4 ao;varying vec2 vA;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvA=ao.xy;');let f='varying vec2 vA;\n'+s.fragmentShader;if(ex)f=f.replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.a*=vA.y;');
  f=f.replace('#include <aomap_fragment>','vec3 ac=pow(vec3(max(vA.x,.02)),vec3(1.12,1.24,1.02));reflectedLight.indirectDiffuse*=ac;reflectedLight.directDiffuse*=mix(vec3(1.),ac,.5);reflectedLight.indirectSpecular*=vA.x*vA.x;reflectedLight.directSpecular*=vA.x;');
  f=f.replace('#include <opaque_fragment>','{float fr=1.-saturate(dot(normal,normalize(vViewPosition))),up=saturate(dot(normal,vec3(-.518,.777,.311))*.62+.38);outgoingLight+=mix(diffuseColor.rgb,vec3(1.),.42)*pow(fr,2.2)*up*.6*vA.x;}\n#include <opaque_fragment>');s.fragmentShader=f};m.customProgramCacheKey=()=>'clay'+(ex?1:0);return m}
/* ---------- เส้นผม ----------
   ร่องเส้นผมคำนวณในตัวแรเงาจากพิกัดเส้นผม (ข้ามช่อ, ตามยาว) และแถบเงาวาวพาดขวางเส้นผมตามทิศจริง */
const NZ=`float h1(float n){return fract(sin(n*12.9898+4.1)*43758.5453);}
float n2(vec2 p){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);float a=i.x+i.y*57.;return mix(mix(h1(a),h1(a+1.),f.x),mix(h1(a+57.),h1(a+58.),f.x),f.y);}
float strand(vec2 u){return n2(vec2(u.x*.62,u.y*.035))*.55+n2(vec2(u.x*1.5+7.,u.y*.05))*.3+n2(vec2(u.x*3.4+31.,u.y*.07))*.15;}`;
export function hairM(c,cp){const m=new T.MeshStandardMaterial({roughness:.7,metalness:0,color:c,...(cp?{transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1}:{})});m.onBeforeCompile=s=>{
  s.vertexShader='attribute vec4 ao;varying vec4 vA;varying vec2 vS;varying vec3 vT;\nattribute vec2 uv;\n'.replace('attribute vec2 uv;\n','')+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvA=ao;vS=vec2(uv.x*80.,uv.y*200.);{vec2 q=ao.zw*2.-1.;vec3 t=vec3(q,1.-abs(q.x)-abs(q.y));if(t.z<0.)t.xy=(1.-abs(t.yx))*vec2(t.x<0.?-1.:1.,t.y<0.?-1.:1.);vT=normalMatrix*normalize(t);}');
  let f='varying vec4 vA;varying vec2 vS;varying vec3 vT;\n'+NZ+'\nfloat sH;\n'+s.fragmentShader;
  f=f.replace('#include <color_fragment>','#include <color_fragment>\nsH=strand(vS);float sF=1.-smoothstep(.35,1.1,fwidth(vS.x));diffuseColor.rgb*=mix(1.,.80+.42*sH,.35+.65*sF);diffuseColor.a*=clamp(vA.y*(1.+(sH-.5)*.9*(1.-vA.y)),0.,1.);');
  f=f.replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n{vec2 e=vec2(.22,0.);float d=(strand(vS+e.xy)-strand(vS-e.xy))/.44;vec3 B=normalize(cross(vT,normal)+vec3(1e-4,0.,2e-4));normal=normalize(normal-B*d*.85*sF);}');
  f=f.replace('#include <aomap_fragment>','vec3 ac=pow(vec3(max(vA.x,.03)),vec3(.78,.84,.77));reflectedLight.indirectDiffuse*=ac;reflectedLight.directDiffuse*=mix(vec3(1.),ac,.6);reflectedLight.indirectSpecular*=vA.x*vA.x;reflectedLight.directSpecular*=vA.x*.5;');
  f=f.replace('#include <opaque_fragment>',`{vec3 Vd=normalize(vViewPosition),Tn=normalize(vT-normal*dot(vT,normal)+vec3(1e-4,2e-4,0.));float sp=0.,s2=0.;
#if NUM_DIR_LIGHTS>0
vec3 L=directionalLights[0].direction,Hh=normalize(L+Vd);float w=(sH-.5)*.34;vec3 T1=normalize(Tn+normal*(.10+w)),T2=normalize(Tn+normal*(-.16+w*1.4));float a=dot(T1,Hh),b=dot(T2,Hh),nl=smoothstep(-.1,.7,dot(normal,L));sp=pow(max(0.,1.-a*a),46.)*nl;s2=pow(max(0.,1.-b*b),11.)*nl;
#endif
vec3 c=diffuseColor.rgb;outgoingLight+=(mix(c,vec3(1.),.45)*sp*.15+(c*1.5+.010)*s2*.36)*vA.x;float fr=1.-saturate(dot(normal,Vd)),up=saturate(dot(normal,vec3(-.518,.777,.311))*.62+.38);outgoingLight+=mix(c,vec3(1.),.3)*pow(fr,2.6)*up*.34*vA.x;}
#include <opaque_fragment>`);s.fragmentShader=f};m.customProgramCacheKey=()=>'hair';m.defines={...(m.defines||{}),USE_UV:''};return m}
/* ผมหยิกฟู: ลายขดเล็ก ๆ วาดครั้งเดียวเป็นแผ่นต่อเนื่อง แล้วแปะสามด้านตามรูปทรง */
let CT=null;function curlTex(){if(CT)return CT;const N=512,c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d',{willReadFrequently:true});x.fillStyle='#3a3a3a';x.fillRect(0,0,N,N);x.lineCap='round';let s=7;const R=()=>(s=(s*16807)%2147483647)/2147483647;
 for(let i=0;i<1500;i++){const X=R()*N,Y=R()*N,r=9+R()*9,a=R()*6.3,l=3+R()*2.4,d=R()<.5,k=i/1500;for(const ox of[-N,0,N])for(const oy of[-N,0,N]){if(X+ox<-30||X+ox>N+30||Y+oy<-30||Y+oy>N+30)continue;for(const[w,g]of[[11,.16],[8,.42],[5,.74],[2.4,1]]){const v=Math.round((40+150*k+45)*(.35+.65*g));x.strokeStyle=`rgb(${v},${v},${v})`;x.lineWidth=w;x.beginPath();x.arc(X+ox,Y+oy,r,a,a+l,d);x.stroke()}}}
 const S=x.getImageData(0,0,N,N).data,o=x.createImageData(N,N),h=(i,j)=>S[(((j+N)%N)*N+(i+N)%N)*4]/255;for(let j=0;j<N;j++)for(let i=0;i<N;i++){const k=(j*N+i)*4,gx=(h(i+1,j)-h(i-1,j))*2+h(i+2,j)-h(i-2,j),gy=(h(i,j+1)-h(i,j-1))*2+h(i,j+2)-h(i,j-2);o.data[k]=clamp(128-gx*150,0,255);o.data[k+1]=clamp(128-gy*150,0,255);o.data[k+2]=h(i,j)*255;o.data[k+3]=255}x.putImageData(o,0,0);CT=new T.CanvasTexture(c);CT.wrapS=CT.wrapT=T.RepeatWrapping;CT.anisotropy=4;return CT}
export function puffM(c){const m=new T.MeshStandardMaterial({roughness:.86,metalness:0,color:c});m.onBeforeCompile=s=>{s.uniforms.uC={value:curlTex()};s.vertexShader='attribute vec4 ao;varying vec4 vA;varying vec3 vP,vO;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvA=ao;vP=position;vO=normal;');
  let f='uniform sampler2D uC;varying vec4 vA;varying vec3 vP,vO;uniform mat3 normalMatrix;\nvec3 cN;\n'+s.fragmentShader;f=f.replace('#include <color_fragment>','#include <color_fragment>\nvec3 w3=pow(abs(normalize(vO)),vec3(5.));w3/=w3.x+w3.y+w3.z;const float kS=1./34.;vec3 tx=texture2D(uC,vP.zy*kS).xyz,ty=texture2D(uC,vP.xz*kS+.37).xyz,tz=texture2D(uC,vP.xy*kS+.71).xyz;float hh=tx.z*w3.x+ty.z*w3.y+tz.z*w3.z;cN=vec3(0.,tx.y-.5,tx.x-.5)*w3.x+vec3(ty.x-.5,0.,ty.y-.5)*w3.y+vec3(tz.x-.5,tz.y-.5,0.)*w3.z;diffuseColor.rgb*=.52+.92*hh;');
  f=f.replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nnormal=normalize(normal+normalMatrix*cN*1.5);');
  f=f.replace('#include <aomap_fragment>','vec3 ac=pow(vec3(max(vA.x,.02)),vec3(1.05,1.12,1.));reflectedLight.indirectDiffuse*=ac;reflectedLight.directDiffuse*=mix(vec3(1.),ac,.55);reflectedLight.indirectSpecular*=vA.x*vA.x;reflectedLight.directSpecular*=vA.x;');
  f=f.replace('#include <opaque_fragment>','{float fr=1.-saturate(dot(normal,normalize(vViewPosition))),up=saturate(dot(normal,vec3(-.518,.777,.311))*.62+.38);outgoingLight+=mix(diffuseColor.rgb,vec3(1.),.3)*pow(fr,2.4)*up*.3*vA.x;}\n#include <opaque_fragment>');s.fragmentShader=f};m.customProgramCacheKey=()=>'puff';return m}
/* รูปทรงที่สร้างเอง ต้องมีค่าเงาซอกด้วย */
export const wao=(g,f)=>{const n=g.attributes.position.count,a=new Uint8Array(n).fill(255);if(f){const p=g.attributes.position;for(let i=0;i<n;i++)a[i]=255*f(p.getX(i),p.getY(i),p.getZ(i))}g.setAttribute('ao',aoA(a));return g};
const lum=c=>{const v=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));return v[0]*.3+v[1]*.59+v[2]*.11},hex=c=>c&&c.length===4?'#'+c[1]+c[1]+c[2]+c[2]+c[3]+c[3]:c;
/* ผมหงอก: สีเทาเขียวของธีมเปลี่ยนเป็นเทาเงินจริง */
const HC={'#CBDED2':'#cfd1d6','#D9E9DF':'#e6e7ea'},hairC=c=>HC[c]||hex(c)||'#2a1c14';
/* ---------- ผิวหน้าแบบคำนวณ ใช้วางตา ปาก คิ้ว ---------- */
const HA=43,BU=42,BD=39,CF=36.5,EX=2.35;
export const zf=(x,y)=>CF*Math.max(1e-4,1-Math.abs(x/HA)**EX-Math.abs(y/(y>0?BU:BD))**EX)**(1/EX);
const nf=(x,y)=>{const e=.2;return new V3(-(zf(x+e,y)-zf(x-e,y))/(2*e),-(zf(x,y+e)-zf(x,y-e))/(2*e),1).normalize()};
const on=(x,y,h=0)=>{const n=nf(x,y);return new V3(x,y,zf(x,y)).addScaledVector(n,h)};
const qb=(a,c,b,n=14)=>Array.from({length:n+1},(_,i)=>{const t=i/n,u=1-t;return[u*u*a[0]+2*u*t*c[0]+t*t*b[0],u*u*a[1]+2*u*t*c[1]+t*t*b[1]]});
/* เส้นนูนแนบหน้า ปลายมน */
function stroke(P,w,h=.7){const N=P.length,pos=[],nor=[],idx=[],K=10,ring=(x,y,tx,ty,r)=>{const n=nf(x,y),c=on(x,y,0),t=new V3(tx,ty,0);t.addScaledVector(n,-t.dot(n)).normalize();const b=n.clone().cross(t);for(let k=0;k<K;k++){const a=k/K*2*Math.PI,ca=Math.cos(a),sa=Math.sin(a),p=c.clone().addScaledVector(b,ca*r).addScaledVector(n,sa*r*h);pos.push(p.x,p.y,p.z);const q=b.clone().multiplyScalar(ca*h).addScaledVector(n,sa).normalize();nor.push(q.x,q.y,q.z)}},r=w/2;let m=0;const cp=(i,s)=>{const[x,y]=P[i],[X,Y]=P[i+s],l=Math.hypot(X-x,Y-y),tx=(X-x)/l*s,ty=(Y-y)/l*s;return{x,y,tx,ty}};const a=cp(0,1),b=cp(N-1,-1);
 for(const t of[.98,.7,.36]){ring(a.x-a.tx*r*t,a.y-a.ty*r*t,a.tx,a.ty,r*Math.sqrt(1-t*t)+.02);m++}for(let i=0;i<N;i++){const p=P[Math.max(0,i-1)],q=P[Math.min(N-1,i+1)],l=Math.hypot(q[0]-p[0],q[1]-p[1])||1;ring(P[i][0],P[i][1],(q[0]-p[0])/l,(q[1]-p[1])/l,r);m++}for(const t of[.36,.7,.98]){ring(b.x+b.tx*r*t,b.y+b.ty*r*t,b.tx,b.ty,r*Math.sqrt(1-t*t)+.02);m++}
 for(let i=0;i<m-1;i++)for(let k=0;k<K;k++){const A=i*K+k,B=i*K+(k+1)%K,C=A+K,E=B+K;idx.push(A,B,C,B,E,C)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setIndex(idx);return wao(g)}
/* แผ่นแนบหน้า f(u,v) -> [x,y] ขอบจางได้ */
function patch(R,n,h,edge=0,dome=0){const pos=[],nor=[],idx=[],a=[],M=8;for(let j=0;j<=M;j++)for(let i=0;i<=n;i++){const q=j/M,[x,y]=R(i/n,q),p=on(x,y,h+dome*(1-q*q)),k=nf(x,y);pos.push(p.x,p.y,p.z);nor.push(k.x,k.y,k.z);a.push(edge?clamp((1-q)/edge,0,1):1)}let ar=0;for(let i=0;i<n;i++){const a=R(i/n,1),b=R((i+1)/n,1);ar+=a[0]*b[1]-b[0]*a[1]}for(let j=0;j<M;j++)for(let i=0;i<n;i++){const A=j*(n+1)+i;ar>0?idx.push(A,A+n+1,A+1,A+1,A+n+1,A+n+2):idx.push(A,A+1,A+n+1,A+1,A+n+2,A+n+1)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setIndex(idx);wao(g);const q=g.attributes.ao.array;a.forEach((v,i)=>q[i*4+1]=v*255);return g}
const oval=(cx,cy,rx,ry)=>(u,q)=>[cx+Math.cos(u*2*Math.PI)*rx*q,cy+Math.sin(u*2*Math.PI)*ry*q];
const GB={},once=(k,f)=>GB[k]||(GB[k]=f());
const EYE=[15,-4],BR=[[9,8.6],[16,11.8],[22,7.8]];
const FACE={
 eye:()=>once('eye',()=>wao(new T.SphereGeometry(1,28,18))),dot:()=>once('dot',()=>wao(new T.SphereGeometry(1,16,10))),
 arcU:()=>once('arcU',()=>merge([-1,1].map(s=>stroke(qb([s*9.2,-3.6],[s*15,2.6],[s*20.8,-3.6]),3.3,.62)))),arcD:()=>once('arcD',()=>merge([-1,1].map(s=>stroke(qb([s*9.2,-3],[s*15,-8.8],[s*20.8,-3]),3.3,.62)))),
 brow:()=>once('brow',()=>merge([-1,1].map(s=>stroke(qb(...BR.map(p=>[p[0]*s,p[1]])),3.1,.72)))),browS:()=>once('browS',()=>merge([-1,1].map(s=>stroke(qb([s*9,11.6],[s*15,11.4],[s*22,5.8]),3.1,.72)))),
 lash:()=>once('lash',()=>merge([-1,1].flatMap(s=>[stroke([[s*18.6,.4],[s*21,1.9],[s*23.6,2.6]],2,.7),stroke([[s*19.6,-2],[s*22,-1.4],[s*24.4,-1.4]],1.8,.7)]))),
 blush:()=>once('blush',()=>merge([-1,1].map(s=>patch(oval(s*25,-16.2,7.4,4.9),30,.12,.5)))),
 smile:()=>once('smile',()=>stroke(qb([-9,-19.4],[0,-28.4],[9,-19.4],18),3,.62)),frown:()=>once('frown',()=>stroke(qb([-8,-26.6],[0,-19.4],[8,-26.6],16),3,.62)),
 open:()=>once('open',()=>{const B=[...qb([-11,-17],[0,-15.4],[11,-17],12),...qb([11,-17],[9.4,-31],[0,-31],12).slice(1),...qb([0,-31],[-9.4,-31],[-11,-17],12).slice(1)],n=B.length-1;return patch((u,q)=>{const i=Math.min(n-1,Math.floor(u*n)),f=u*n-i,x=mix(B[i][0],B[i+1][0],f),y=mix(B[i][1],B[i+1][1],f);return[x*q,mix(-22,y,q)]},n,.22)}),tongue:()=>once('tongue',()=>patch(oval(0,-27.2,5.4,2.9),24,.4,0,.7))};
/* รวมหลายชิ้นเป็นชิ้นเดียว */
export function merge(L){const o={},I=[];let k=0;const A=['position','normal','ao'];for(const n of A){const f=L[0].attributes[n],s=f.itemSize;let t=0;for(const g of L)t+=g.attributes[n].count;const C=n==='ao'?Uint8Array:Float32Array,r=new C(t*s);let q=0;for(const g of L){const a=g.attributes[n];if(n!=='ao'&&a.normalized)for(let i=0;i<a.count;i++)for(let j=0;j<3;j++)r[q+i*3+j]=a.getComponent(i,j);else r.set(a.array,q);q+=a.count*s}o[n]=new T.BufferAttribute(r,s,n==='ao')}for(const g of L){const n=g.attributes.position.count;if(g.index)for(const i of g.index.array)I.push(i+k);else for(let i=0;i<n;i++)I.push(i+k);k+=n}const g=new T.BufferGeometry;for(const n of A)g.setAttribute(n,o[n]);g.setIndex(I);return g}
/* ---------- เสื้อแข่ง ----------
   แผ่นหน้า 0..1024 แผ่นหลัง 1024..2048 หนึ่งหน่วยตัว = 10.24 จุด  X(x,y) Y(y) แปลงตำแหน่งบนตัวเป็นจุดบนผ้า */
const PX=10.24,SW=2048,SHt=Math.round(88*PX),FN='"FLS Digits",Mitr,sans-serif';
const cnv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
export const canTex=(c,srgb=true)=>{const t=new T.CanvasTexture(c);if(srgb)t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
const tint=(im,col)=>cnv(im.width,im.height,(x,w,h)=>{x.drawImage(im,0,0);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,w,h)});
const ARC=(()=>{const w=37,d=23.5,E=2.5,L=[[0,0]];let s=0,p=[0,d];for(let i=1;i<=200;i++){const a=i/200*Math.PI/2,x=Math.sin(a)**(2/E)*w,z=Math.cos(a)**(2/E)*d;s+=Math.hypot(x-p[0],z-p[1]);p=[x,z];L.push([x,s])}return x=>{const q=Math.min(Math.abs(x),w);let i=1;while(i<200&&L[i][0]<q)i++;const f=(q-L[i-1][0])/(L[i][0]-L[i-1][0]||1);return Math.sign(x)*mix(L[i-1][1],L[i][1],f)}})();
export function kitCanvas(o,VT,q=1){const row=y=>{let i=0;while(i<VT.length-2&&VT[i+1][0]>y)i++;const f=(VT[i][0]-y)/(VT[i][0]-VT[i+1][0]);return VT[i].map((v,k)=>mix(v,VT[i+1][k],f))},Y=y=>row(y)[1]*PX,X=(x,y,b=0)=>512+1024*b+ARC(x*37/row(y)[2])*PX;
 return cnv(SW*q,Math.round(SHt*q),x=>{x.scale(q,q);x.imageSmoothingQuality='high';const p=o.pt||'',c1=o.c1,c2=o.c2||'#ffffff',nc=o.nc||c2,/* เสื้อครึ่งซีก เบอร์ต้องอ่านออกทั้งสองสี */nb=p==='v'||p==='w'?Math.max(lum(c1),lum(c2))>165?'#17181c':'#ffffff':nc,R=(a,b,w,h,f)=>{x.fillStyle=f;x.fillRect(a,b,w,h)},U=PX,W=SW,H=SHt;R(0,0,W,H,c1);
 /* ลายวางสมมาตรจากกลางอก ริ้วต่อกันพอดีรอบตัว */
 if(p==='s')for(let i=0;i<14;i++)R(512+(i-.25)*W/14-W,0,W/28,H,c2),R(512+(i-.25)*W/14,0,W/28,H,c2);else if(p==='h')for(let y=124;y>60;y-=17)R(0,Y(y),W,Y(y-8.5)-Y(y),c2);else if(p==='v'||p==='w')R(512,0,1024,H,c2);else if(p==='b')R(0,Y(90.5),W,Y(77.5)-Y(90.5),c2);
 else if(p==='q'){const s=W/16;for(let i=0;i<16;i++)for(let j=0;j<8;j++)if((i+j)%2)R(i*s,j*s,s,s,c2)}else if(p&&p!=='l')for(const b of[0,1]){const cx=512+1024*b;x.save();x.beginPath();x.rect(cx-512,0,1024,H);x.clip();x.fillStyle=c2;if(p==='c')x.fillRect(cx-9*U,0,18*U,H);else if(p==='C')x.fillRect(cx-13*U,0,26*U,H);else if(p==='k'){x.fillRect(cx-6*U,0,12*U,H);x.fillRect(cx-512,Y(93),1024,Y(82)-Y(93))}else{const s=b?-1:1,L=p==='x'?[[-46,124],[-26,131],[46,70],[34,60]]:[[-52,60],[52,134],[52,58]];x.beginPath();L.forEach(([a,y],i)=>x[i?'lineTo':'moveTo'](cx+a*U*s,(y>128?0:Y(128))+(128-Math.min(128,y))*U));x.closePath();x.fill()}x.restore()}
 const rr=(a,b,w,h,r)=>{x.beginPath();x.roundRect?x.roundRect(a,b,w,h,r):x.rect(a,b,w,h)};
 /* ขอบสีเสื้อรอบตราลายเส้น ให้ตราไม่กลืนกับริ้ว */
 const halo=(im,cx,cy,w,h,r)=>{const t=tint(im,c1);x.save();for(let i=0;i<28;i++){const a=i/28*6.2832;x.drawImage(t,cx-w/2+Math.cos(a)*r,cy-h/2+Math.sin(a)*r,w,h)}x.restore()},busy='shq'.includes(p)&&p;
 if(o.crc){const im=o.crc,A=16.4*U,w0=im.width,h0=im.height,f=o.crf?Math.min(15*U/w0,10.4*U/h0):Math.min(A*.96/Math.sqrt(w0*h0),A*1.22/h0,A*1.24/w0),w=w0*f,h=h0*f,cx=X(p==='C'?22.4:19.2,99),cy=Y(98.6);if(o.crf){x.save();rr(cx-w/2,cy-h/2,w,h,18);x.strokeStyle='#fff';x.lineWidth=22;x.stroke();x.clip();x.drawImage(im,cx-w/2,cy-h/2,w,h);x.restore()}else{if(busy&&o.crp)halo(im,cx,cy,w,h,8);x.drawImage(im,cx-w/2,cy-h/2,w,h)}}
 if(o.mkc){const im=o.mkc,z=9.6*U,f=Math.min(z/Math.sqrt(im.width*im.height),z*1.5/im.width),w=im.width*f,h=im.height*f,cx=X(p==='C'?-21.6:p==='x'?-16.5:-19.2,99),cy=Y(p==='x'?95:98.6),near=busy&&Math.abs(lum(nc)-lum(c2))<60;if(near)halo(im,cx,cy,w,h,9);x.drawImage(tint(im,nc),cx-w/2,cy-h/2,w,h)}
 if(o.num){const bx=1536;x.textAlign='center';x.textBaseline='alphabetic';if(busy||p==='x'||p==='d'||p==='k'){R(bx-25*U,0,50*U,H,c1)}x.fillStyle=nb;if(o.nm){let z=11*U;x.font=`600 ${z}px ${FN}`;const w=x.measureText(o.nm).width;if(w>43*U){z*=43*U/w;x.font=`600 ${z}px ${FN}`}x.fillText(o.nm,bx,Y(105))}x.font=`600 ${(String(o.num).length>1?33:37)*U}px ${FN}`;x.fillText(o.num,bx,Y(74.5))}})}
/* ---------- แต่ละคนใช้ชิ้นไหนบ้าง ---------- */
const HM=k=>k===8||!k?0:k>58?1:k;
export function plan(o){const kid=o.age==='kid',baby=o.dress==='baby',h=HM((o.cap||o.grad)&&o.hs!==4?7:o.hs);let b=o.bt!=null?[o.bt,o.bl||3]:o.beard?[3,3]:o.mous?[1,4]:0;if(b&&!b[0]||kid||baby)b=0;return{h,b,f:['c',...(h?['h'+h]:[]),...(b?['bd']:[])]}}
export const filesOf=o=>plan(o).f;
export const warm=o=>Promise.all(filesOf(o).map(n=>n==='c'?file(n):file(n).catch(()=>0)));
export function drop(){for(const k in GB)delete GB[k];FC.clear()}
/* ทรงที่ผมคลุมหู: กดใบหูให้เรียบไปกับหัว ไม่โผล่ทะลุผม */
const noEar=p=>{const q=p.clone(),A=q.array;for(let i=0;i<A.length;i+=3){const y=A[i+1],z=A[i+2],k=1-Math.abs(y/(y>0?BU:BD))**EX-Math.abs(z/(z>0?CF:39.5))**EX;if(k>0){const w=HA*k**(1/EX);if(Math.abs(A[i])>w)A[i]=Math.sign(A[i])*w}}return q};
const HG=new Map;const headGeo=(C,h,k)=>{if(!h)return C.head;let g=HG.get(k);if(!g||g.src!==h){g=new T.BufferGeometry;g.setAttribute('position',h.H.ne?noEar(C.head.attributes.position):C.head.attributes.position);g.setAttribute('normal',C.head.attributes.normal);g.setAttribute('ao',aoA(h.ao));g.setIndex(C.head.index);g.src=h;HG.set(k,g)}return g};
/* แขนงอได้: ผิวแต่ละจุดตามหัวไหล่กับข้อศอกตามความยาวแขน */
const EL=15;const skinG=g=>{if(!g.attributes.skinIndex){const p=g.attributes.position,n=p.count,I=new Uint8Array(n*4),W=new Uint8Array(n*4);for(let i=0;i<n;i++){const t=T.MathUtils.smoothstep(-p.getY(i),EL-6.5,EL+6.5);I[i*4+1]=1;W[i*4]=Math.round((1-t)*255);W[i*4+1]=255-W[i*4]}g.setAttribute('skinIndex',ba(I,4));g.setAttribute('skinWeight',ba(W,4,true))}return g};
const mir=g=>{if(!g.mir){const m=g.clone(),p=m.attributes.position,n=m.attributes.normal,I=m.index.array;for(let i=0;i<p.count;i++){p.array[i*3]*=-1;n.array[i*4]*=-1}for(let i=0;i<I.length;i+=3){const t=I[i+1];I[i+1]=I[i+2];I[i+2]=t}g.mir=m}return g.mir};
/* ---------- ตัวละครหนึ่งตัว ---------- */
export class Fig{
 static async make(o,{S=1}={}){const f=new Fig,p=plan(o);f.o=o;f.p=p;const[C,HR,BD]=await Promise.all([file('c'),p.h?file('h'+p.h).catch(()=>0):0,p.b?file('bd').catch(()=>0):0]);if(p.h&&!HR||p.b&&!BD)f.miss=1;f.build(C,HR,BD,S);f.life=new Life(f);return f}
 build(C,HR,BD,S){const o=this.o,st=o.stat,baby=o.dress==='baby',kid=o.age==='kid',ks=kid?.74:o.age==='teen'?.9:1,hk=baby?.84:kid?1.04:.9,hy=baby?65.9:kid?155.3:153.3,mt=this.mt={},g=this.g=new T.Group,ms=this.ms=[],dis=this.dis=[];g.scale.setScalar(ks);
  const M=(k,c,x)=>mt[k]||(mt[k]=clay({color:new T.Color(st&&!(x&&x.keep)?st:hex(c)),...(x||{})})),add=(par,G,m,x={})=>{const q=x.sk?new T.SkinnedMesh(G,m):new T.Mesh(G,m);q.castShadow=x.cs!==0;q.receiveShadow=x.rs!==0;q.frustumCulled=false;if(x.ro)q.renderOrder=x.ro;par.add(q);ms.push(q);return q};
  const J=(par,x,y,z)=>{const q=new T.Group;q.position.set(x,y,z);par.add(q);return q},py=baby?6:64;
  /* ข้อต่อ: พื้น > สะโพก > ลำตัว > คอ */
  const hip=this.hip=J(g,0,0,0),tor=this.tor=J(hip,0,py,0),T0=J(tor,0,-py,0),nk=baby?36:kid?117:118,neck=this.neck=J(T0,0,nk,0),head=this.head=J(neck,0,hy-nk,0);head.scale.setScalar(hk);this.hk=hk;this.hy=hy;this.ks=ks;
  /* จุดสูงสุดจริงของหัวรวมทรงผม */let ht=42;if(HR&&(HR.hair||HR.puff)){const b=HR.puff||HR.hair;if(!b.boundingBox)b.computeBoundingBox();ht=Math.max(42,b.boundingBox.max.y)}if(o.cap)ht=55;if(o.grad)ht=56;this.top=(ht*hk+hy)*ks;
  const sk=o.skin||'#EFC198',SK=M('skin',sk),d=o.dress||'kit',pt=o.pt||'',c1=o.c1||'#02905C',c2=hex(o.c2)||'#ffffff';
  /* หัว */
  const hc=hairC(o.hair),h=this.p.h;add(head,headGeo(C,HR,this.p.h),SK);if(HR){if(HR.hair)add(head,HR.hair,mt.hair||(mt.hair=hairM(st||hc)));if(HR.cap)add(head,HR.cap,mt.cap||(mt.cap=hairM(st||hc,1)),{cs:0,ro:1});if(HR.puff)add(head,HR.puff,mt.puff||(mt.puff=puffM(st||hc)));if(HR.sk)add(head,HR.sk,SK,{cs:0});/* ยางรัดหรือผ้าคาดผมสีเดียวกับทีม */if(HR.x)add(head,HR.x,M('hx',d==='kit'&&c1!==hc?c1:'#E5484D',{roughness:.7}))}
  if(this.p.b&&BD){const[t,l]=this.p.b,bc=hairC(o.bc||o.br||o.hair);if(l<3)add(head,BD['s'+t],M('stub',bc,{transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,opacity:l===1?.30:.56,ex:1,roughness:.9}),{cs:0,ro:1});else add(head,BD['d'+t+l],mt.beard||(mt.beard=hairM(st||bc)))}
  this.face(head,o,hc,M,add,st);
  /* ลำตัว */
  if(baby){add(T0,C.romper,M('c1',c1));add(T0,C.toes,M('w','#ffffff'));add(T0,C.bib,M('w','#ffffff'));this.arms(T0,J,add,C,27,50,4,.82,()=>[['lsleeve',M('c1',c1)]])}
  else{const kit=d==='kit',long=d==='suit'||d==='casual'||d==='coat'||d==='track';let tm;
   if(kit&&!st){const t=canTex(kitCanvas(o,C.H.VT,S));dis.push(t);t.wrapS=T.RepeatWrapping;tm=mt.shirt=clay({map:t})}else tm=M('c1',d==='gown'?'#ffffff':c1);
   const sl=s=>!kit?d==='gown'?'#ffffff':c1:pt==='l'?c2:(pt==='v'||pt==='d')&&s>0||pt==='w'&&s<0?c2:c1,cf=s=>{const q=sl(s);return pt==='l'||q===c2?c1:c2};
   if(d==='gown'){add(T0,C.torso,tm);add(T0,C.gown,M('c1','#ffffff'));add(T0,C.sash,M('sash','#FFB3C4'));add(T0,C.vneck,SK,{cs:0});add(T0,C.collar,M('c1','#ffffff'))}else add(T0,C.torso,tm);
   if(kit){if(!st)add(T0,C.vneck,SK,{cs:0});add(T0,C.collar,M('col',pt==='l'||pt==='w'?c1:cf(0)))}
   if(d==='casual'){const hw=lum(c2)>200?c2:c2;add(T0,C.hood,M('c1',c1));add(T0,C.vneck,SK,{cs:0});add(T0,C.strings,M('c2',hw));add(T0,C.pouch,M('c1',c1));add(T0,C.hem,M('c1',c1))}
   if(d==='track'){add(T0,C.stand,M('c2',c2));add(T0,C.zip,M('c2',c2));add(T0,C.hem,M('c1',c1))}
   if(d==='suit'||d==='coat'){const w=d==='coat';add(T0,C.shirtV,M('shv',w?'#8FC4FF':'#ffffff'));add(T0,C.tie,M('c2',c2));add(T0,C.lapel,M('lap',w?'#ffffff':o.lap||c1));if(w){add(T0,C.coat,M('c1',c1));add(T0,C.steth,M('ste','#5AADFF'));add(T0,C.disc,M('dsc','#A9B8E8'))}else{add(T0,C.button,M('btn','#ffffff'));add(T0,C.hanky,M('shv','#ffffff'))}}
   /* แขน */
   this.arms(T0,J,add,C,33,110.5,0,1,s=>long?[['lsleeve',M('c1',c1)]]:[['sleeve',kit?M('sl'+s,sl(s)):M('c1','#ffffff')],['cuff',kit?M('cf'+s,st?c2:cf(s)):M('c1','#ffffff')],['armS',SK]]);
   /* ขา */
   if(d!=='gown'){if(long){add(hip,C.trouser,M('sh',o.sh||'#3b4a78'));add(hip,C.shoes,M('boot',o.boot||'#ffffff'))}else{add(hip,C.shorts,M('sh',o.sh||'#ffffff'));add(hip,C.legs,SK);add(hip,C.socks,M('so',o.so||'#ffffff'));add(hip,C.boots,M('boot',o.boot||'#FF7D5E'))}if(o.cast)add(hip,C.cast,M('w','#ffffff'))}}
  /* ของสวมหัว */
  const wr=(n,c,x)=>add(head,C[n],M('w'+n,c,x),x&&x.transparent?{cs:0,ro:3}:{});if(o.glass||o.old){wr('glasses',o.old?'#6b7f9e':'#2E8F68',{roughness:.35});wr('lens','#ffffff',{transparent:true,opacity:.2,depthWrite:false,roughness:.1})}
  if(o.cap){wr('hat',o.cap);wr('brim',o.cap)}if(o.grad){wr('gcap','#1F6B4C');wr('tassel','#FFC93F')}if(o.veil){wr('veil','#ffffff',{transparent:true,opacity:.5,side:2,depthWrite:false});wr('crownF','#FFB3C4')}if(o.pac){wr('pacif','#FF8FA8',{roughness:.4});wr('pacif2','#ffffff',{roughness:.4})}if(o.band){wr('band','#ffffff');wr('cross','#FF6F8E')}
  if(o.stat)for(const k in mt)mt[k].roughness=.42}
  /* แขนงอที่ศอก มือหมุนได้ที่ข้อมือ มีมือปล่อยสบายกับมือกางนิ้ว */
  arms(par,J,add,C,x,y,z,k,P){this.arm=[-1,1].map(s=>{const w=J(par,s*x,y,z),a=new T.Bone,b=new T.Bone,q=new T.Skeleton([a,b],[new T.Matrix4,new T.Matrix4().makeTranslation(0,EL,0)]);w.scale.setScalar(k);b.position.y=-EL;a.add(b);w.add(a);(this.skel=this.skel||[]).push(q);for(const[n,m]of P(s))add(w,skinG(s<0?mir(C[n]):C[n]),m,{sk:1}).bind(q,new T.Matrix4);const h=J(b,0,-(27.5-EL),0),m=['hand','handO','handG'].map(n=>add(h,s<0?mir(C[n]):C[n],this.mt.skin));m[1].visible=m[2].visible=false;return{w,a,b,s,h,m}})}
 /* ตา คิ้ว แก้ม ปาก ทุกแบบสร้างไว้ในตัวเดียว สลับโชว์ตามอารมณ์ */
 face(head,o,hc,M,add,st){const E=st?'#8a6420':'#2b1c3d',em=M('eye',E,{roughness:.32,keep:1}),wm=M('dot','#ffffff',{roughness:.3,keep:1,emissive:new T.Color('#8a8a8a')}),bw=hairC(o.br||o.hair),bm=M('brow',st?'#a97e2a':o.old||HC[o.br||o.hair]?'#8f929b':bw,{keep:1,roughness:.7}),mo=M('mouth',st?'#8a6420':'#7a2f2f',{keep:1,roughness:.5}),F=this.fc={eyes:[]};
  for(const s of[-1,1]){const g=new T.Group,n=nf(s*EYE[0],EYE[1]);g.position.copy(on(s*EYE[0],EYE[1],0));g.quaternion.setFromUnitVectors(new V3(0,0,1),n);head.add(g);const e=add(g,FACE.eye(),em,{cs:0});e.scale.set(4.7,6.5,1.7);const w=add(g,FACE.dot(),wm,{cs:0,rs:0});w.scale.set(1.75,1.75,.8);w.position.set(1.7,2.5,1.55);F.eyes.push(g)}
  const A=(n,m,x)=>add(head,FACE[n](),m,{cs:0,...x});F.arcU=A('arcU',em);F.arcD=A('arcD',em);F.brow=A('brow',bm);F.browS=A('browS',bm);F.smile=A('smile',mo);F.frown=A('frown',mo);F.open=A('open',mo);F.tongue=A('tongue',M('tong',st?'#e7b54a':'#ff8f9f',{keep:1}));if(o.lash&&!st)F.lash=A('lash',em);if(!st)A('blush',M('blush','#ff7a7a',{keep:1,transparent:true,opacity:.52,depthWrite:false,ex:1,roughness:.9,polygonOffset:true,polygonOffsetFactor:-1}),{ro:2})}
 mood(m){const F=this.fc,hp=m==='happy',joy=m==='joy',ch=m==='cheer',sad=m==='sad',sl=m==='sleep';this.md=m;for(const e of F.eyes)e.visible=!joy&&!sl&&!hp;F.arcU.visible=joy||hp;F.arcD.visible=sl;F.brow.visible=!sad;F.browS.visible=sad;F.smile.visible=!joy&&!ch&&!sad&&!this.o.pac;F.frown.visible=sad&&!this.o.pac;F.open.visible=F.tongue.visible=(joy||ch)&&!this.o.pac;if(F.lash)F.lash.visible=!joy&&!sl}
 dispose(){for(const t of this.dis)t.dispose();for(const k in this.mt)this.mt[k].dispose();for(const s of this.skel||[])s.dispose()}}
/* ---------- ท่าทาง ----------
   */
/* แขน [กางออก, ยกไปหน้า, หมุนข้อมือ, งอศอก] องศา  หมุนข้อมือ 0 = หลังมือหันหน้า 180 = หันฝ่ามือให้ */
const REST=[21,5,54,9];const POSE={sure:[REST,REST],easy:[[19,1,50,11],[24,9,62,14]],hips:[[50,9,150,-90,2],[50,9,150,-90,2]],wave:[REST,[95,13,176,86,1]],/* โบกอีกข้าง ใช้ตอนมีคนยืนอยู่ทางขวาของภาพ */waveL:[[95,13,176,86,1],REST],up:[[112,8,168,46,1],[112,8,168,46,1]],hold:[[118,10,150,50,1],[118,10,150,50,1]],mic:[REST,[34,44,60,60,2]],sit:[[34,24,50,18],[34,24,50,18]]};
export const MOODS={'':'',easy:'',sad:'sad',joy:'joy',cheer:'cheer',sleep:'sleep'};
const ease=(d,l)=>1-Math.exp(-d*l);
export class Life{
 constructor(f){this.f=f;this.t=Math.random()*20;this.pose='sure';this.md='';this.c=[REST.slice(),REST.slice()];this.bk=2+Math.random()*3;this.b=0;this.hop=9;this.lk=[0,0];this.tl=[0,0];this.ln=3;this.sp=0;this.gr=1.4;f.mood('')}
 play(p,t){this.pose=POSE[p]?p:'sure';if(t!=null)this.t=t}
 mood(m){this.md=m||'';this.f.mood(this.md)}
 tap(){if(this.hop>.8){this.hop=0;this.hj=!this.md;if(this.hj)this.f.mood('happy')}}
 update(dt,o={}){const f=this.f,t=this.t+=dt,snap=dt===0;/* ยืนเฉย ๆ อยู่ก็โบกมือทักทายเป็นระยะ */let ps=this.pose;if(o.live&&ps==='sure'&&!this.md){this.gr-=dt;if(this.gr<-2.2)this.gr=8+Math.random()*8;if(this.gr<0)ps='wave'}const P=POSE[ps],k=snap?1:ease(dt,9),W=(a,s,p=0)=>a*Math.sin(t*s+p);
  /* แรงเหวี่ยงตอนหมุนตัว */const v=clamp(o.spin||0,-9,9);this.sp+=(v-this.sp)*(snap?0:ease(dt,7));const sp=this.sp,fl=Math.min(26,Math.abs(sp)*4.4);
  /* กระโดดตอนแตะ: ย่อ พุ่ง ลงพื้น */let hy=0,sq=0,up=0;if(this.hop<1.5){this.hop+=dt;const h=this.hop;if(h<.14)sq=Math.sin(h/.14*Math.PI/2)*.13;else if(h<.62){const u=(h-.14)/.48;hy=21*4*u*(1-u);sq=-.07*Math.sin(u*Math.PI);up=Math.sin(u*Math.PI)}else if(h<1.1){const u=(h-.62)/.48;sq=.12*Math.exp(-u*4.5)*Math.cos(u*13)}if(h>=1.5&&this.hj){this.hj=0;f.mood(this.md)}}
  const liv=o.still?0:1,br=W(1,2.1)*liv,hopP=this.pose==='up'||this.pose==='hold'?Math.max(0,Math.sin(t*5.2))*liv:0;hy+=hopP*(this.pose==='up'?5:0);
  f.hip.position.y=hy;f.hip.scale.set(1+sq*.55,1-sq,1+sq*.55);f.tor.scale.set(1+.006*br,1+.011*br,1+.010*br);f.tor.rotation.z=W(.011,.9)*liv;f.tor.rotation.x=clamp(Math.abs(sp)*.006,0,.05);
  /* แขน */if(f.arm)f.arm.forEach((a,i)=>{const q=P[i],c=this.c[i],s=a.s;for(let j=0;j<4;j++)c[j]+=(q[j]-c[j])*k;let z=c[0]+W(1.3,2.1,.4)*liv+fl,x=c[1]+W(1.6,1.05,i*2.2)*liv,e=c[3];const wv=s>0?ps==='wave':ps==='waveL';/* แขนที่ยกสูงกางออกตามขนาดหัว มือจึงพ้นหน้าและหูเสมอ เด็กหัวโตต้องกางมากกว่า */const hi=T.MathUtils.smoothstep(c[0],70,100),wd=Math.max(0,f.hk-.9)*150*hi;z-=wd*.55;e-=wd*.9;if(wv){z+=W(4,6.6)*liv;e+=W(28,6.6,-.5)*liv}if(up){z+=(112-z)*up*.85;e+=(44-e)*up*.85}if(hopP)z+=hopP*6;a.a.rotation.set(-x*D,0,s*z*D,'ZYX');const hm=P[i][4]||0,op=hm===1;for(let j=0;j<3;j++)a.m[j].visible=j===hm;a.h.rotation.set((op?0:.06)+W(.03,1.4,i)*liv,s*c[2]*D,wv?W(.12,6.6,-1.4)*liv:0);a.b.rotation.set(-Math.max(0,e)*D*mix(.35,.13,hi),0,(e<0?-s*-e:s*Math.max(0,e)*.5)*D)});
  /* หัว: มองกล้องเบา ๆ แล้วเหลือบไปมาเป็นระยะ */this.ln-=dt;if(this.ln<0){this.ln=2.4+Math.random()*3.6;this.tl=Math.random()<.45?[0,0]:[(Math.random()-.5)*.5,(Math.random()-.42)*.16]}const yw=o.yaw==null?0:Math.abs(o.yaw)<1.05?-o.yaw*.38:0;for(let j=0;j<2;j++)this.lk[j]+=((j?0:yw)+this.tl[j]*liv-this.lk[j])*(snap?1:ease(dt,4));f.neck.rotation.set(-this.lk[1]+(this.md==='sad'?.13:0)-.05*up,this.lk[0]-clamp(sp*.05,-.34,.34),W(.022,1.15,1)*liv+(this.md==='joy'?W(.05,3.1)*liv:0)-clamp(sp*.012,-.08,.08),'YXZ');f.neck.position.y=(f.nk0??(f.nk0=f.neck.position.y))+br*.5-sq*5;
  /* กะพริบตา */this.bk-=dt;if(this.bk<0){this.b=.17;this.bk=Math.random()<.14?.28:2.2+Math.random()*3.6}if(this.b>0)this.b-=dt;const c=this.b>0&&!snap?1-Math.sin(clamp(this.b/.17,0,1)*Math.PI)*.93:1;for(const e of f.fc.eyes)e.scale.y=c}}
