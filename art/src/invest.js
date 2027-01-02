/* ---------- ผลลงทุนรายปีและบันทึกการลงทุน ----------
   S.invH = [{y, r:{สินทรัพย์:[เงินก่อนคิดผล, กำไรหรือขาดทุน]}, b:ลงทุนเพิ่ม, s:ขายออก}] ใหม่สุดก่อน
   S.ivF  = เงินเข้าออกและค่าธรรมเนียมซื้อของปีที่กำลังเล่น  e.iv = รายการแยกสินทรัพย์ในบันทึกชีวิต */
const ivP=(v,d=1)=>`${v>=0?'+':'−'}${Math.abs(v).toFixed(d)}%`,ivS=v=>`${v>=0?'+':'−'}${bahtS(Math.abs(v))}`,ivC=v=>v>=0?'up2':'dn2',ivN=k=>tx(PAM[k].n);
const ivFlow=()=>S.ivF&&S.ivF.y===S.yr?S.ivF:S.ivF={y:S.yr,b:0,s:0,f:{}};
const ivSum=x=>{let v=0,g=0;for(const k in x.r){v+=x.r[k][0];g+=x.r[k][1]}return{v,g,p:v>0?g/v*100:0}};
const ivLast=()=>{const h=(S.invH||[])[0];return h&&h.y===S.yr-1?h:null};
/* ข้อความในบันทึก  b ลงทุน  s ขาย  y สรุปสิ้นปี */
function ivTxt(iv){const r=iv.r,one=r.length===1,n=()=>ivN(r[0][0]),low=()=>EN()?n().toLowerCase():n(),t=r.reduce((a,x)=>a+x[1],0),g=r.reduce((a,x)=>a+(x[2]||0),0),c=r.reduce((a,x)=>a+(x[3]||0),0),pl=()=>tr(`${g>=0?'กำไร':'ขาดทุน'} ${baht(Math.abs(g))}`,`${g>=0?'profit':'loss'} ${baht(Math.abs(g))}`);
 if(iv.t==='b')return()=>one?tr(`ลงทุนใน${n()} ${baht(t)}`,`Invested ${baht(t)} in ${low()}`):tr(`ลงทุนเพิ่มรวม ${baht(t)}`,`Invested ${baht(t)} in total`);
 if(iv.t==='y')return()=>{const p=ivP(t?g/t*100:0);return tr(`ผลลงทุนปี ${iv.y} ${pl()} (${p})`,`${iv.y} investment result: ${pl()} (${p})`)};
 return()=>{const e=Math.abs(g)<1?'':tr(` ${pl()} (${ivP(c?g/c*100:0)})`,`, ${pl()} (${ivP(c?g/c*100:0)})`);return(iv.au?tr('เงินสดไม่พอจ่าย ขายสินทรัพย์ลงทุนอัตโนมัติ ','Short of cash, investments sold automatically for '):one?tr(`ขาย${n()} `,`Sold ${low()} for `):tr('ขายสินทรัพย์ลงทุนรวม ','Sold investments for '))+tr(`ได้เงิน ${baht(t)}`,baht(t))+e}}
/* กดลงทุนหรือขายติดกันหลายครั้งรวมเป็นรายการเดียว */
function ivLog(t,rows,o={}){const e=S.log[0];let iv=e&&e.iv;if(iv&&t!=='y'&&iv.t===t&&iv.y===S.yr&&!iv.au&&!o.au){rows.forEach(x=>{const q=iv.r.find(z=>z[0]===x[0]);if(q)for(let i=1;i<x.length;i++)q[i]+=x[i];else iv.r.push(x)});e.t=both(ivTxt(iv));return}
 iv={t,y:S.yr,r:rows,...(o.au?{au:1}:{})};const g=rows.reduce((a,x)=>a+(x[2]||0),0),c0=curCat;flushD();curCat='money';L(ivTxt(iv),t==='y'?g>=0?'good':'bad':'',o.f||'');S.log[0].iv=iv;curCat=c0;flushD()}
const ivRows=iv=>iv.t!=='y'&&iv.r.length<2?'':`<div class="ivl">${iv.r.map(x=>`<div><i style="background:var(--${PAJ[x[0]]})"></i><span>${ivN(x[0])}</span>${iv.t==='b'?`<b>${bahtS(x[1])}</b>`:`<b class="${ivC(x[2])}">${ivS(x[2])}</b><em>${ivP((iv.t==='y'?x[1]:x[3])>0?x[2]/(iv.t==='y'?x[1]:x[3])*100:0)}</em>`}</div>`).join('')}</div>`;

function portTake(need){const p=portOf(S),pc=portCost(S),rows=[];let got=0;for(const k of['dep','fund','gold','stock','crypto']){if(got>=need)break;const h=p[k]||0,v=Math.min(h,need-got);if(h>0){const c=(pc[k]||0)*v/h;pc[k]=(pc[k]||0)-c;if(v>=1)rows.push([k,v,v-c,c])}p[k]=h-v;got+=v}portSync();if(rows.length){ivFlow().s+=got;ivLog('s',rows,{au:1})}return got}
function portBuy(k){const a=PAM[k];if(!a||S.age<a.age)return;const pct=(S.invPct||25)/100,v=Math.round(S.money*pct);if(v<100){toast([tr('เงินสดไม่พอสำหรับลงทุน','Not enough cash to invest')]);return}
 const fee=Math.round(v*a.fee);S.money-=v;const p=portOf(S),pc=portCost(S),f=ivFlow();p[k]=(p[k]||0)+v-fee;pc[k]=(pc[k]||0)+v;f.b+=v;if(fee)f.f[k]=(f.f[k]||0)+fee;portSync();ivLog('b',[[k,v]]);
 toast([tr(`ลงทุน${a.n[0]} ${baht(v)}${fee?` (ค่าธรรมเนียม ${baht(fee)})`:''}`,`Put ${baht(v)} into ${a.n[1].toLowerCase()}${fee?` (${baht(fee)} fee)`:''}`)]);save();renderAll()}
function portSell(k,frac){const a=PAM[k],p=portOf(S),h=p[k]||0;if(!a||h<=0)return;const v=frac>=1?h:Math.round(h*frac),fee=Math.round(v*a.fee),pc=portCost(S),c=frac>=1?pc[k]||0:(pc[k]||0)*v/h,f=ivFlow();pc[k]=frac>=1?0:(pc[k]||0)-c;p[k]=h-v;if(p[k]<1){p[k]=0;pc[k]=0}if(f.f[k])f.f[k]*=1-v/h;S.money+=v-fee;f.s+=v-fee;portSync();ivLog('s',[[k,v-fee,v-fee-c,c]]);
 toast([tr(`ขาย${a.n[0]} ได้เงิน ${baht(v-fee)}`,`Sold ${a.n[1].toLowerCase()} for ${baht(v-fee)}`)]);save();renderAll()}
/* สิ้นปี: คิดผลของแต่ละสินทรัพย์ จดเป็นประวัติ แล้วสรุปลงบันทึกชีวิต */
function portYear(){const p=portOf(S),fl=ivFlow(),rec=(r,b)=>{S.invH=[{y:S.yr,r,b:Math.round(fl.b),s:Math.round(fl.s)},...(S.invH||[]).filter(x=>x.y!==S.yr)].slice(0,80);S.ivF=null};
 if(portTot(S)<=0){S.portR=null;S.ivF=null;return}
 const m=gauss(),e=()=>gauss(),R_={};let ev=null;
 R_.dep=PAM.dep.mu;
 R_.fund=PAM.fund.mu+PAM.fund.sd*(.95*m+.31*e());
 R_.stock=PAM.stock.mu+PAM.stock.sd*(.8*m+.6*e());
 R_.gold=PAM.gold.mu+PAM.gold.sd*(-.3*m+.95*e());
 let c=PAM.crypto.mu+.45*(.4*m+.92*e());const cr=R();if(cr<.08){c=-(.6+R()*.22);ev='ccrash'}else if(cr>.88){c=1+R()*1.5;ev='cboom'}R_.crypto=c;
 if(m<-1.5&&!ev)ev='crash';else if(m>1.6&&!ev)ev='bull';
 const r={},rows=[];let tot=0;for(const a of PA){const k=a.k;R_[k]=Math.max(-.92,R_[k]);const h=p[k]||0;if(!(h>0))continue;const g=h*R_[k],fe=fl.f[k]||0;p[k]=h+g;tot+=g;if(h>=1){r[k]=[Math.round(h+fe),Math.round(g-fe)];rows.push([k,...r[k]])}}
 S.portR=R_;S.fin.inv+=tot;portSync();rec(r);if(!rows.length)return;
 const has=k=>(p[k]||0)>0,mk=has('fund')||has('stock'),why=ev==='crash'&&mk?()=>tr('ตลาดหุ้นทั่วโลกร่วงหนักจากภาวะเศรษฐกิจถดถอย','Global markets slumped in a recession'):ev==='bull'&&mk?()=>tr('ตลาดหุ้นเป็นขาขึ้นแรงทั้งปี','A roaring bull market lasted all year'):ev==='ccrash'&&has('crypto')?()=>tr(`ตลาดคริปโตล่มหนัก มูลค่าหายไปกว่า ${Math.round(-R_.crypto*100)}% ในปีเดียว`,`Crypto crashed, losing over ${Math.round(-R_.crypto*100)}% in a year`):ev==='cboom'&&has('crypto')?()=>tr(`คริปโตพุ่งแรงกว่า ${Math.round(R_.crypto*100)}% ในปีเดียว`,`Crypto soared more than ${Math.round(R_.crypto*100)}% in a year`):'';
 ivLog('y',rows,{f:why});const q=ivSum(S.invH[0]);toast([tr(`ผลลงทุนปี ${S.yr} ${q.g>=0?'กำไร':'ขาดทุน'} ${baht(Math.abs(q.g))} (${ivP(q.p)})`,`${S.yr} investments: ${q.g>=0?'profit':'loss'} ${baht(Math.abs(q.g))} (${ivP(q.p)})`)])}
/* ---------- การ์ดผลลงทุนรายปีในหน้าการเงิน ---------- */
let ivY=null;
function ivCard(){const H=S.invH||[],hd=H2(tr('ผลลงทุนรายปี','Yearly results'));if(!H.length)return hd.replace('class="H"','class="H" id="ivH"')+`<div class="pf s row" style="gap:13px">${ic('chart',44)}<p class="sp sub">${tr('กำไรขาดทุนแยกตามสินทรัพย์จะสรุปให้ตอนสิ้นปี','Profit and loss by asset appears here at the end of each year')}</p></div>`;
 const x=H.find(h=>h.y===ivY)||H[0],q=ivSum(x),L_=H.slice().reverse(),G=L_.map(h=>ivSum(h).g),up=Math.max(0,...G),dn=Math.max(0,...G.map(g=>-g)),T=up+dn||1,Z=up/T*100;
 const bars=H.length<2?'':`<div class="ivs">${L_.map((h,i)=>{const g=G[i],on=h===x,hh=Math.max(5,Math.abs(g)/T*100);return`<button data-ivy="${h.y}" class="${on?'on':''}" aria-pressed="${on}" aria-label="${h.y} ${ivS(g)}"><span><i class="${g>=0?'u':'d'}" style="height:${hh.toFixed(1)}%;${g>=0?`bottom:${(100-Z).toFixed(1)}%`:`top:${Z.toFixed(1)}%`}"></i><u style="top:${Z.toFixed(1)}%"></u></span><em>${h.y}</em></button>`}).join('')}</div>`;
 return hd.replace('class="H"','class="H" id="ivH"')+`<div class="pf">${bars}<div class="ivt"><span><b>${tr(`ปี ${x.y}`,x.y)}</b><small>${tr('เงินลงทุน','Invested')} ${bahtS(q.v)}</small></span><span class="${ivC(q.g)}"><b>${ivS(q.g)}</b><small>${q.g>=0?tr('กำไร','Profit'):tr('ขาดทุน','Loss')} ${ivP(q.p)}</small></span></div>
 ${PA.filter(a=>x.r[a.k]).map(a=>{const[v,g]=x.r[a.k];return`<div class="ivr"><span class="im" style="background:var(--${PAJ[a.k]}S)">${imgM('m_'+a.k)}</span><span class="sp"><b>${tx(a.n)}</b><small>${tr('จาก','From')} ${bahtS(v)}</small></span><span class="r ${ivC(g)}"><b>${ivS(g)}</b><small>${ivP(v>0?g/v*100:0)}</small></span></div>`}).join('')}
 ${x.b||x.s?`<p class="note ivn">${[x.b?tr(`ปีนั้นลงทุนเพิ่ม ${bahtS(x.b)}`,`Added ${bahtS(x.b)} that year`):'',x.s?tr(`ขายออก ${bahtS(x.s)}`,`${x.b?'sold':'Sold'} ${bahtS(x.s)}`):''].filter(Boolean).join(tr(' ',', '))}</p>`:''}</div>`}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-ivy],[data-ivg]');if(!t)return;if(t.dataset.ivy){ivY=+t.dataset.ivy;renderMain()}else{const h=$('#ivH'),g=$('#game');if(h)g.scrollTo({top:g.scrollTop+h.getBoundingClientRect().top-($('.hud').offsetHeight+6),behavior:calmFx()?'auto':'smooth'})}});
