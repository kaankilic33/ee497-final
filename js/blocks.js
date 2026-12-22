/* Ders blokları, puan sistemi ve adım adım anlatım */
(function(){
'use strict';
const {el,inl,md,esc,hl}=EE,old=EE.block;
EE.old={};EE.pr={};

/* ---------- puan ---------- */
const PT={1:10,2:20,3:30};
EE.lvOf={};
EE.wt=id=>{const p=id[0];if(id[1]!=='.')return 0;return p==='p'?PT[EE.lvOf[id]||1]:p==='m'?5:p==='s'?10:p==='x'?15:0};
EE.xp=()=>Object.entries(EE.store.q||{}).reduce((a,[k,v])=>a+Math.round(EE.wt(k)*v),0);
const RK=[[0,'Boş kart'],[60,'LED yakan'],[200,'Pin ustası'],[450,'Interrupt avcısı'],[800,'Task yöneticisi'],[1300,'Bus hâkimi'],[2000,'ECU mimarı'],[2900,'Safety engineer'],[4000,'ASIL D']];
EE.rank=x=>{let i=0;while(i<RK.length-1&&x>=RK[i+1][0])i++;const n=RK[i+1];return{i:i+1,t:RK[i][1],next:n&&n[1],left:n?n[0]-x:0,f:n?(x-RK[i][0])/(n[0]-RK[i][0]):1}};
EE.streak=()=>{const d=new Date,k=x=>x.getFullYear()+'-'+(x.getMonth()+1)+'-'+x.getDate(),s=EE.store.day||{n:0},t=k(d);if(s.d!==t){const y=new Date(d);y.setDate(d.getDate()-1);EE.store.day={d:t,n:s.d===k(y)?s.n+1:1};EE.save()}return EE.store.day.n};
EE.pop=(node,t)=>{const r=node&&node.getBoundingClientRect?node.getBoundingClientRect():{left:innerWidth/2,top:innerHeight/2,width:0};const p=el(`<div class="pop" aria-hidden="true">${esc(t)}</div>`);p.style.left=Math.min(innerWidth-120,Math.max(10,r.left+r.width/2-40))+'px';p.style.top=Math.max(70,r.top-14)+'px';document.body.append(p);
  if(EE.anim()&&p.animate)p.animate([{transform:'translateY(8px) scale(.8)',opacity:0},{transform:'translateY(-14px) scale(1.08)',opacity:1,offset:.25},{transform:'translateY(-46px) scale(1)',opacity:0}],{duration:1500,easing:'ease-out'}).onfinish=()=>p.remove();else setTimeout(()=>p.remove(),1200)};
EE.spark=(node,n)=>{if(!EE.anim()||!node||!node.animate)return;const r=node.getBoundingClientRect(),c=['var(--cu)','var(--ok)','var(--lo)','var(--hi)','var(--w9)'];for(let i=0;i<(n||16);i++){const s=el('<i class="spk" aria-hidden="true"></i>');s.style.cssText=`left:${r.left+r.width/2}px;top:${r.top+r.height/2}px;background:${c[i%5]}`;document.body.append(s);const a=Math.random()*6.28,d=60+Math.random()*120;s.animate([{transform:'translate(0,0) rotate(0)',opacity:1},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d-40}px) rotate(${a*200}deg)`,opacity:1,offset:.6},{transform:`translate(${Math.cos(a)*d*1.2}px,${Math.sin(a)*d+70}px) rotate(${a*400}deg)`,opacity:0}],{duration:900+Math.random()*500,easing:'cubic-bezier(.2,.7,.4,1)'}).onfinish=()=>s.remove()}};
/* bir soruyu ilk kez doğru yapınca kutla */
let combo=0;
EE.win=(id,f,node)=>{const b=EE.getScore(id);EE.setScore(id,f);if(f>=1){combo++;const g=Math.round(EE.wt(id)*(1-b));if(g>0){EE.pop(node,'+'+g+' puan');EE.spark(node,EE.lvOf[id]===3?34:14)}else EE.spark(node,8)}else combo=0;return combo};
EE.combo=()=>combo;

/* ---------- çözülmüş boşluklar: ne yazılır, neden? ---------- */
const solved=b=>{
  const code=b.code!=null,{t,B}=EE.parseBlanks((code?b.code:b.txt).replace(/^\n+|\s+$/g,''));
  const put=s=>s.replace(/\uE000([\uE100-\uE1FF])/g,(m,c)=>{const i=c.charCodeAt(0)-0xE100;return`<button type="button" class="fb" data-i="${i}" aria-label="${i+1}. boşluk: ${esc(B[i][0])}"><i>${i+1}</i>${esc(B[i][0])}</button>`});
  const r=el(`<section class="solved"><header><h4>${inl(b.sol)}</h4><p>${inl(b.say||'Boşluklar dolu. Numaralara dokun, neden öyle dolduğunu gör.')}</p></header><div class="sg">${code?`<div class="cb"><div class="cap"><span>${inl(b.cap||'Çözülmüş örnek')}</span></div><pre>${put(hl(t))}</pre></div>`:`<div class="txt stx">${put(md(t))}</div>`}<ol class="wy">${b.n.map((x,i)=>`<li><button type="button" data-i="${i}"><i>${i+1}</i><span><code>${esc(B[i]?B[i][0]:'')}</code> ${inl(x)}</span></button></li>`).join('')}</ol></div></section>`);
  const on=(i,sc)=>{r.querySelectorAll('[data-i]').forEach(x=>x.classList.toggle('on',x.dataset.i==i));if(sc){const f=r.querySelector('.fb.on');const p=f&&f.closest('pre');if(p){const a=f.offsetLeft-p.clientWidth/2;p.scrollTo({left:Math.max(0,a)})}}};
  r.onclick=e=>{const x=e.target.closest('[data-i]');if(x)on(x.dataset.i,1)};on(0);return r};

/* ---------- kısa etkinlikler ---------- */
const mini=(b,id)=>{
  const r=el(`<section class="mini"><header><span class="tag">Hızlı dene</span></header><div class="mq">${md(b.mini)}</div>${b.pre?EE.codeBox(b.pre,b.precap||'C'):''}<div class="mo"></div><div class="mr" aria-live="polite"></div></section>`),o=r.querySelector('.mo'),m=r.querySelector('.mr');
  if(EE.getScore(id)>=1)r.classList.add('done');
  b.o.forEach((x,i)=>{const [t,w]=Array.isArray(x)?x:[x,''];const k=el(`<button type="button" class="mb">${inl(t)}</button>`);k.onclick=()=>{const ok=i===b.a;[...o.children].forEach(c=>c.classList.remove('r','w'));k.classList.add(ok?'r':'w');m.innerHTML=`<p class="${ok?'g':'x'}"><strong>${ok?'Evet.':'Hayır.'}</strong> ${inl(w||b.y||'')}</p>`;if(ok){r.classList.add('done');EE.win(id,1,k)}};o.append(k)});
  return r};
const sort=(b,id)=>{
  const r=el(`<section class="mini sort"><header><span class="tag">Kutulara ayır</span><span class="ct"></span></header><div class="mq">${md(b.sort)}</div><div class="card" aria-live="polite"></div><div class="bk">${b.b.map((x,i)=>`<div><button type="button" class="mb" data-k="${i}">${inl(x)}</button><ul></ul></div>`).join('')}</div><div class="mr" aria-live="polite"></div></section>`);
  const c=r.querySelector('.card'),m=r.querySelector('.mr'),ct=r.querySelector('.ct');let k=0;r.style.setProperty('--n',b.b.length);
  const show=()=>{ct.textContent=`${k} / ${b.i.length}`;if(k<b.i.length)c.innerHTML=inl(b.i[k][0]);else{c.innerHTML='Hepsi yerinde.';r.classList.add('done');EE.win(id,1,c)}};
  r.querySelector('.bk').onclick=e=>{const x=e.target.closest('[data-k]');if(!x||k>=b.i.length)return;const it=b.i[k],ok=+x.dataset.k===it[1];m.innerHTML=`<p class="${ok?'g':'x'}">${ok?(it[2]?inl(it[2]):'Doğru kutu.'):'O kutu değil, bir daha düşün.'}</p>`;
    if(ok){x.nextElementSibling.append(el(`<li>${inl(it[0])}</li>`));k++;show()}else if(EE.anim()&&c.animate)c.animate([{transform:'translateX(0)'},{transform:'translateX(-9px)'},{transform:'translateX(9px)'},{transform:'translateX(0)'}],{duration:260})};
  show();return r};

/* ---------- görseller ---------- */
const flow=b=>{const r=el(`<section class="flw"><div class="fr">${b.flow.map((x,i)=>`<button type="button" data-i="${i}" aria-pressed="${!i}"><b>${i+1}</b><span>${inl(x[0])}</span></button>`).join('')}</div><div class="say" aria-live="polite"></div></section>`);
  const go=i=>{[...r.querySelectorAll('[data-i]')].forEach(x=>{x.classList.toggle('on',x.dataset.i==i);x.setAttribute('aria-pressed',x.dataset.i==i)});r.querySelector('.say').innerHTML=inl(b.flow[i][1])};r.onclick=e=>{const x=e.target.closest('[data-i]');if(x)go(x.dataset.i)};go(0);return r};
const hot=b=>{const s=EE_SIZES[b.hot]||[1280,800],r=el(`<section class="hot"><div class="hi"><img src="assets/slides/${b.hot}.webp" width="${s[0]}" height="${s[1]}" alt="${esc(b.cap)}">${b.pts.map((p,i)=>`<button type="button" data-i="${i}" style="left:${p[0]}%;top:${p[1]}%" aria-label="${esc(p[2])}">${i+1}</button>`).join('')}</div><div class="hx"><h4>${inl(b.cap)}</h4><p class="tr">Fotoğraftaki numaralara dokun. (L${b.hot.replace('-',' s.')})</p><div class="say" aria-live="polite"></div></div></section>`);
  const go=i=>{r.querySelectorAll('[data-i]').forEach(x=>x.classList.toggle('on',x.dataset.i==i));r.querySelector('.say').innerHTML=`<strong>${inl(b.pts[i][2])}</strong><br>${inl(b.pts[i][3])}`};r.onclick=e=>{const x=e.target.closest('[data-i]');if(x)go(x.dataset.i)};go(0);return r};
let flip=0;EE.resetFlip=()=>{flip=0};
const split=b=>{const r=el(`<section class="split ${flip++%2?'fl':''}"><div class="sx">${md(b.x)}</div></section>`);r.append(el(EE.fig(b.img,b.cap)));return r};

EE.block=(b,id)=>{
  if(typeof b==='string')return old(b,id); /* 'metin'.big gibi eski String metotlarına takılmasın */
  if(b.sol)return solved(b);
  if(b.mini)return mini(b,'m.'+id);
  if(b.sort)return sort(b,'m.'+id);
  if(b.flow)return flow(b);
  if(b.hot)return hot(b);
  if(b.img&&b.x)return split(b);
  if(b.imgs){const g=el('<div class="gal"></div>');b.imgs.forEach(i=>g.append(el(EE.fig(i[0],i[1]))));return g}
  if(b.big)return el(`<div class="bigq"><p>${inl(b.big)}</p>${b.x?md(b.x):''}</div>`);
  if(b.more){const d=el(`<details class="more"><summary>${inl(b.more)}</summary><div></div></details>`);b.b.forEach((x,i)=>d.lastElementChild.append(EE.block(x,id+'_'+i)));return d}
  if(b.key)return el(`<div class="key"><div><b class="k">${inl(b.key)}</b>${md(b.why)}</div>${b.ex?`<div class="ex"><strong>Sınavda böyle gelir</strong>${md(b.ex)}</div>`:''}</div>`);
  if(b.ana)return el(`<div class="ana"><span class="tag">Şöyle düşün</span>${md(b.ana)}</div>`);
  return old(b,id)};

/* ---------- sıfırdan anlatım: her adım bir öncekinin üstüne ---------- */
EE.walk=(W,lab)=>{
  const r=el(`<div class="walk"><p class="wl">${esc(lab||'Hiç bilmiyormuşsun gibi, adım adım')}</p><ol></ol><button type="button" class="btn"></button></div>`),o=r.querySelector('ol'),b=r.querySelector('button');let i=0;
  const lbl=()=>{b.textContent=i?`Devam: ${W[i][0]}`:'Anlatmaya başla'};
  b.onclick=()=>{const w=W[i];const li=el(`<li><b>${inl(w[0])}</b>${md(w[1])}${w[2]?`<pre>${hl(w[2])}</pre>`:''}</li>`);o.append(li);i++;if(i>=W.length)b.remove();else lbl();li.tabIndex=-1;li.focus({preventScroll:true})};lbl();return r};
/* bir sorunun yardım bölümü */
EE.help=q=>{const H=[];
  if(q.walk)H.push(EE.walk(q.walk));
  if(q.bw){const B=EE.parseBlanks(q.code!=null?q.code:q.txt).B;H.push(EE.walk(q.bw.map((x,i)=>[`${i+1}. boşluk`,x+` Yani: [[${B[i][0]}]]`]),'Boşlukları tek tek anlat'))}
  if(q.hints&&q.hints.length){const g=el('<div class="hh"></div>');let n=0;const b=EE.btn(`Kısa ipucu (${q.hints.length})`,()=>{b.before(el(`<div class="hint">${md(q.hints[n])}</div>`));if(++n>=q.hints.length)b.remove();else b.textContent=`Bir ipucu daha (${q.hints.length-n})`});g.append(b);H.unshift(g)}
  return H};

/* ---------- alıştırma bankası ---------- */
const TF=['Doğru','Yanlış'];
EE.practice=(L,g)=>{const out=[];['k','o','z'].forEach((k,i)=>(g[k]||[]).forEach(q=>{
  if(typeof q==='string'){const id=q;q=EE.old[id];if(!q){console.error('eski soru yok',id);return}}
  if(Array.isArray(q))q=typeof q[1]==='boolean'?{t:'mcq',q:q[0],o:TF,keep:1,a:q[1]?0:1,why:q[2],ref:q[3]}:{t:'mcq',q:q[0],o:q[1],a:q[2],why:q[3],ref:q[4]};
  q.lv=i+1;q.id=`p.${L}.${out.length}`;EE.lvOf[q.id]=i+1;out.push(q)}));EE.pr[L]=out};
EE.exIds=L=>(EE.pr[L.id]||[]).map(q=>q.id);
EE.secIds=L=>L.sec.map(s=>`s.${L.id}.${s.id}`);

/* ---------- ders simgeleri ---------- */
const G={
4:'<g class="g4">'+[1,0,1,1,0,0,1,0].map((b,i)=>`<g style="--d:${i*.35}s"><rect x="${4+i*14}" y="26" width="12" height="28" rx="2"/><text x="${10+i*14}" y="45" text-anchor="middle">${b}</text></g>`).join('')+'</g>',
5:'<rect x="8" y="42" width="34" height="24" rx="3"/><text x="25" y="59" text-anchor="middle">p</text><rect x="78" y="42" width="34" height="24" rx="3"/><text x="95" y="59" text-anchor="middle">x</text><path class="dash" d="M25 40C30 8 90 8 95 38"/><path d="M89 31L95 39L102 32"/>',
6:'<path d="M4 44L34 14V44L64 14V44L94 14V44L116 22"/><path class="dash" d="M4 70V56H22V70H34V56H52V70H64V56H82V70H94V56H112V70H116"/>',
7:'<path class="dash" d="M4 34H24L30 16H48L54 34H70L76 16H88L94 34H116"/><path class="dash" d="M4 46H24L30 64H48L54 46H70L76 64H88L94 46H116"/>',
8:'<rect class="up" style="--d:0s" x="18" y="8" width="84" height="13" rx="3"/><rect class="up" style="--d:.3s" x="18" y="25" width="84" height="10" rx="3"/><rect class="up" style="--d:.6s" x="18" y="39" width="84" height="16" rx="3"/><rect class="up" style="--d:.9s" x="18" y="59" width="84" height="13" rx="3" fill="currentColor"/>',
9:'<path d="M8 72H116"/><rect x="10" y="50" width="26" height="14" rx="2"/><rect x="38" y="30" width="22" height="14" rx="2"/><rect x="62" y="10" width="16" height="14" rx="2" fill="currentColor"/><rect x="80" y="50" width="28" height="14" rx="2"/><path class="tick" d="M8 6V74"/>',
10:'<path d="M6 30H116" stroke-dasharray="4 5"/><path class="dash" d="M6 72C22 72 24 8 42 12S60 40 74 34S92 28 116 30"/>',
11:'<circle cx="60" cy="40" r="32"/><g class="rot"><rect x="52" y="14" width="16" height="52" rx="7" fill="currentColor"/></g><path d="M60 2V10M27 60L34 55M93 60L86 55"/>',
12:'<path d="M4 20H20V60H26V20H42V60H48V20H64V60H70V20H80"/><path class="dash" d="M4 66C40 66 60 48 116 46"/><text x="100" y="36" text-anchor="middle">12</text>',
14:'<path d="M60 6L92 16V40C92 58 78 69 60 75C42 69 28 58 28 40V16Z"/><path class="dash" d="M44 40L56 52L78 28"/>'};
EE.glyph=n=>`<svg class="gly" viewBox="0 0 120 80" aria-hidden="true">${G[n]||''}</svg>`;
})();
