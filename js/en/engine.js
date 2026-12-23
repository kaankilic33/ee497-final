/* otomatik uretildi: tools/build.py */
/* Çekirdek: işaretleme, C renklendirme, alıştırma türleri, ilerleme kaydı */
(function(){
'use strict';
const EE=window.EE={Z:{},zero(o){for(const k in o)EE.Z[k]=o[k]},lessons:[],exam:[],mocks:[],book:{},W:{},store:{}};
const LS='ee497-v1';
try{EE.store=JSON.parse(localStorage.getItem(LS))||{}}catch(e){}
EE.save=()=>{try{localStorage.setItem(LS,JSON.stringify(EE.store))}catch(e){}};
EE.setScore=(id,f)=>{if(!id)return;const o=EE.store.q||(EE.store.q={});if(!(o[id]>=f)){o[id]=f;EE.save()}document.dispatchEvent(new CustomEvent('ee:score',{detail:id}))};
EE.getScore=id=>(EE.store.q||{})[id]||0;

const esc=EE.esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const el=EE.el=(html)=>{const t=document.createElement('template');t.innerHTML=html.trim();return t.content.firstElementChild};
EE.anim=()=>!matchMedia('(prefers-reduced-motion:reduce)').matches;

/* küçük işaretleme dili */
const inl=EE.inl=s=>String(s).replace(/\[\[([\s\S]+?)\]\](?!\])/g,(m,c)=>'<code>'+esc(c)+'</code>').replace(/\*\*([\s\S]+?)\*\*/g,'<strong>$1</strong>');
const md=EE.md=s=>String(s).trim().split(/\n\s*\n/).map(b=>{
  b=b.trim();if(!b)return'';
  if(/^<(div|table|ul|ol|p|h\d|svg|figure|pre)/.test(b))return inl(b);
  if(b.startsWith('### '))return'<h4>'+inl(b.slice(4))+'</h4>';
  const L=b.split('\n');
  if(L.every(x=>/^\s*- /.test(x)))return'<ul>'+L.map(x=>'<li>'+inl(x.replace(/^\s*- /,''))+'</li>').join('')+'</ul>';
  if(L.every(x=>/^\s*\d+\. /.test(x)))return`<ol start="${parseInt(L[0],10)||1}">`+L.map(x=>'<li>'+inl(x.replace(/^\s*\d+\. /,''))+'</li>').join('')+'</ol>';
  return'<p>'+inl(b)+'</p>'}).join('');

/* C renklendirme */
const KW=/^(void|int|char|float|double|unsigned|signed|long|short|const|volatile|static|extern|if|else|for|while|do|return|switch|case|break|continue|struct|typedef|enum|sizeof|union|register|default|bool|true|false|NULL|uint8_t|uint16_t|uint32_t|int8_t|int16_t|int32_t|uint16|uint8|TickType_t|SemaphoreHandle_t|QueueHandle_t|TaskHandle_t|pdPASS|pdTRUE|portMAX_DELAY)$/;
const hl=EE.hl=src=>src.replace(/(\/\*[\s\S]*?\*\/|\/\/[^\n]*)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')|(^[ \t]*#[^\n]*)|(\b0x[0-9A-Fa-f]+\b|\b\d+(?:\.\d+)?[fUuL]*\b)|([A-Za-z_]\w*)(?=(\s*\()?)|([&<>])/gm,
  (m,c,s,p,n,id,call,sp)=>{
    if(c)return c.split('\n').map(x=>'<span class="c">'+esc(x)+'</span>').join('\n');
    if(s)return'<span class="s">'+esc(s)+'</span>';
    if(p)return'<span class="p">'+esc(p)+'</span>';
    if(n)return'<span class="n">'+n+'</span>';
    if(id)return KW.test(id)?'<span class="k">'+id+'</span>':call?'<span class="f">'+id+'</span>':id;
    return esc(sp)});
EE.lines=(src,cls)=>hl(src).split('\n').map((l,i)=>`<span class="ln${cls?' '+(cls(i+1)||''):''}" data-n="${i+1}">${l}</span>`).join('');
EE.codeBox=(src,cap)=>`<div class="cb"><div class="cap"><span>${inl(cap||'C')}</span><button type="button" data-copy>Kopyala</button></div><pre>${hl(src.replace(/^\n+|\s+$/g,''))}</pre></div>`;
document.addEventListener('click',e=>{
  const c=e.target.closest('[data-copy]');
  if(c){const t=c.closest('.cb').querySelector('pre').textContent;
    const done=()=>{c.textContent='Copied';setTimeout(()=>c.textContent='Copy',1400)};
    if(navigator.clipboard)navigator.clipboard.writeText(t).then(done,()=>{});}
  const z=e.target.closest('[data-zoom]');
  if(z){const d=document.getElementById('zoom'),i=d.querySelector('img');i.src=z.dataset.zoom;i.alt=z.querySelector('img').alt;d.showModal()}
  if(e.target.closest('#zoom button')||e.target.id==='zoom')document.getElementById('zoom').close();
});

/* widget yardımcıları */
EE.widget=(name,meta,fn)=>{EE.W[name]={...meta,fn}};
EE.mount=(name,opt)=>{
  const w=EE.W[name];const r=el(`<section class="wid" data-w="${name}"><header><h3>${inl(opt&&opt.title||(w?w.title:name))}</h3><p>${inl(opt&&opt.tip||w?(opt&&opt.tip)||w.tip||'':'')}</p></header><div class="wb"></div></section>`);
  const b=r.querySelector('.wb');
  try{w.fn(b,opt||{})}catch(err){b.textContent='This model could not be loaded.';console.error('widget',name,err)}
  return r};
EE.loop=(node,fn,ms)=>{ /* düğüm sayfadan kalkınca kendini durdurur */
  let seen=false;const t=setInterval(()=>{if(document.contains(node)){seen=true;fn()}else if(seen)clearInterval(t)},ms);return()=>clearInterval(t)};
EE.stepper=(box,o)=>{
  let i=0,stop=null;
  const st=el('<div class="stage"></div>'),cap=el('<div class="say" aria-live="polite"></div>'),
  c=el('<div class="steps"><button type="button" class="btn" data-a="p">Back</button><button type="button" class="btn pri" data-a="n">Next</button><button type="button" class="btn" data-a="a">Play</button><span></span></div>');
  box.append(st,cap,c);const [bp,bn,ba]=c.querySelectorAll('button');
  const N=()=>typeof o.n==='function'?o.n():o.n;
  const draw=()=>{const s=o.draw(i,st);if(typeof s==='string')st.innerHTML=s;const t=o.cap(i);cap.className='say '+(t.cls||'');cap.innerHTML=inl(t.t||t);
    c.querySelector('span').textContent=`Step ${i+1} / ${N()}`;bp.disabled=i<=0;bn.disabled=i>=N()-1};
  const halt=()=>{if(stop){stop();stop=null;ba.textContent='Play'}};
  c.onclick=e=>{const a=e.target.dataset.a;if(a==='p'){halt();i=Math.max(0,i-1);draw()}if(a==='n'){halt();i=Math.min(N()-1,i+1);draw()}
    if(a==='a'){if(stop)return halt();if(i>=N()-1)i=-1;ba.textContent='Pause';const go=()=>{if(i>=N()-1)return halt();i++;draw()};go();stop=EE.loop(box,go,o.ms||1900)}};
  draw();return{reset(){halt();i=0;draw()},redraw(){if(i>=N())i=N()-1;draw()},go(k){halt();i=k;draw()},get i(){return i}}};
EE.slider=(lab,min,max,step,val,on,fmt)=>{const f=fmt||(v=>v);const r=el(`<label><span>${lab}: <b>${f(val)}</b></span><input type="range" min="${min}" max="${max}" step="${step}" value="${val}"></label>`);
  const i=r.querySelector('input');i.oninput=()=>{r.querySelector('b').textContent=f(+i.value);on(+i.value)};r.set=v=>{i.value=v;r.querySelector('b').textContent=f(v)};return r};
EE.check=(lab,val,on)=>{const r=el(`<label class="ck"><input type="checkbox" ${val?'checked':''}><span>${lab}</span></label>`);r.querySelector('input').onchange=e=>on(e.target.checked);return r};
EE.btn=(lab,on,cls)=>{const b=el(`<button type="button" class="btn ${cls||''}">${lab}</button>`);b.onclick=()=>on(b);return b};
EE.row=(...x)=>{const r=el('<div class="ctl"></div>');r.append(...x);return r};
EE.path=(pts,x0,y0,sx,sy)=>pts.map((p,i)=>(i?'L':'M')+(x0+p[0]*sx).toFixed(1)+' '+(y0-p[1]*sy).toFixed(1)).join('');
const wrap=EE.wrap=(t,n)=>{const o=[''];t.split(' ').forEach(w=>{const l=o.length-1;if((o[l]+' '+w).trim().length>n&&o[l])o.push(w);else o[l]=(o[l]+' '+w).trim()});return o};
EE.tbox=(x,y,w,t,sz,cls,lh)=>{const L=wrap(t,Math.max(4,Math.floor(w/(sz*.54))));const h=lh||sz*1.2;return L.map((l,i)=>`<text x="${x}" y="${(y+(i-(L.length-1)/2)*h+sz*.35).toFixed(1)}" text-anchor="middle" font-size="${sz}" class="${cls||''}">${esc(l)}</text>`).join('')};

/* ---------- alıştırmalar ---------- */
const nc=EE.normCode=s=>s.replace(/\/\*[\s\S]*?\*\//g,'').replace(/\/\/.*$/gm,'').replace(/[“”]/g,'"').replace(/\s+/g,'');
const nt=s=>s.toLocaleLowerCase('tr').replace(/ı/g,'i').replace(/[\s.,;:'’"()-]+/g,'');
const nb=s=>nc(s).replace(/;$/,'');
const parseBlanks=src=>{const B=[];const t=src.replace(/⟦([\s\S]+?)⟧/g,(m,x)=>{B.push(x.split('¦'));return'\uE000'+String.fromCharCode(0xE100+B.length-1)});return{t,B}};
const okBlank=(v,alts,code)=>alts.some(a=>code?nb(v)===nb(a):nt(v)===nt(a));
EE.parseBlanks=parseBlanks;
const NAMES={mcq:'Multiple choice',match:'Match',order:'Put in order',fill:'Fill in the blanks',write:'Write C code',bug:'Find the error',label:'Complete the diagram',open:'Short answer'};
EE.typeName=NAMES;
const shuffle=(a,seed)=>{a=a.slice();let s=seed||7;for(let i=a.length-1;i>0;i--){s=(s*1103515245+12345)&0x7fffffff;const j=s%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const hash=s=>{let h=5;for(const c of String(s))h=(h*33+c.charCodeAt(0))&0x7fffffff;return h};

const T={
mcq(q,b){
  const multi=Array.isArray(q.a),A=multi?q.a:[q.a];let S=new Set();
  const ord=q.keep?q.o.map((_,i)=>i):shuffle(q.o.map((_,i)=>i),hash(q.q));
  const w=el('<div class="opts"></div>');
  ord.forEach((i,k)=>{const o=el(`<button type="button" class="opt" aria-pressed="false"><i>${'ABCDEFGH'[k]}</i><span>${inl(q.o[i])}</span></button>`);o.dataset.i=i;
    o.onclick=()=>{if(w.dataset.lock)return;if(multi){S.has(i)?S.delete(i):S.add(i)}else S=new Set([i]);[...w.children].forEach(c=>{const on=S.has(+c.dataset.i);c.classList.toggle('sel',on);c.setAttribute('aria-pressed',on);c.classList.remove('r','w')})};w.append(o)});
  if(multi)b.append(el('<p class="tr">More than one is correct, select all of them.</p>'));
  b.append(w);
  return{grade(){const good=A.filter(i=>S.has(i)).length,bad=[...S].filter(i=>!A.includes(i)).length;[...w.children].forEach(c=>{const i=+c.dataset.i;c.classList.remove('r','w');if(S.has(i))c.classList.add(A.includes(i)?'r':'w')});return Math.max(0,(good-bad)/A.length)},
    drop(i){const c=[...w.children].find(c=>+c.dataset.i===i);if(c){c.disabled=true;c.classList.add('gone');S.delete(i);c.classList.remove('sel')}},
    solve(){S=new Set(A);[...w.children].forEach(c=>{c.classList.remove('w','sel');c.classList.toggle('r',A.includes(+c.dataset.i))})},lock(){w.dataset.lock=1},empty:()=>!S.size,
    reveal(){[...w.children].forEach(c=>{if(A.includes(+c.dataset.i))c.classList.add('r')})},
    tell(){const X=q.x||{},W=X.w||{},lt=i=>'ABCDEFGH'[ord.indexOf(i)],li=i=>`<li><strong>${lt(i)}) ${inl(q.o[i])}</strong><br>${inl(W[i])}</li>`,bad=ord.filter(i=>!A.includes(i)&&W[i]),me=bad.filter(i=>S.has(i)),ot=bad.filter(i=>!S.has(i));
      return{right:A.slice().sort((a,b)=>ord.indexOf(a)-ord.indexOf(b)).map(i=>`<p class="ra">${lt(i)}) ${inl(q.o[i])}</p>`).join(''),mine:me.length?`<h5>Why is your choice wrong?</h5><ul>${me.map(li).join('')}</ul>`:'',more:ot.length?`<h5>Why are the ${me.length?'other options':'other options'} wrong?</h5><ul>${ot.map(li).join('')}</ul>`:''}}}},
match(q,b){
  const n=q.p.length,R=shuffle(q.p.map((_,i)=>i),hash(q.q)+3);let cur=null,M={};
  const g=el('<div class="mt"><div></div><div></div></div>'),[L,Rr]=g.children;let lock=false;
  const up=()=>{[...L.children].forEach((c,i)=>{c.classList.toggle('sel',cur===i);c.querySelector('em').textContent=i in M?'→ '+'ABCDEFGHIJKL'[R.indexOf(M[i])]:''});[...Rr.children].forEach((c,k)=>c.classList.toggle('sel',Object.values(M).includes(R[k])))};
  q.p.forEach((p,i)=>{const o=el(`<button type="button" class="opt"><span>${inl(p[0])}</span><em></em></button>`);o.onclick=()=>{if(lock)return;cur=i;clr();up()};L.append(o)});
  R.forEach((ri,k)=>{const o=el(`<button type="button" class="opt"><i>${'ABCDEFGHIJKL'[k]}</i><span>${inl(q.p[ri][1])}</span></button>`);o.onclick=()=>{if(lock||cur===null)return;for(const x in M)if(M[x]===ri)delete M[x];M[cur]=ri;let nx=q.p.findIndex((_,i)=>!(i in M));cur=nx<0?null:nx;clr();up()};Rr.append(o)});
  const clr=()=>g.querySelectorAll('.r,.w').forEach(x=>x.classList.remove('r','w'));
  b.append(el('<p class="tr">First choose on the left, then its partner on the right.</p>'),g);cur=0;up();
  const eq=(i,j)=>q.p[i][1]===q.p[j][1];
  return{grade(){let g=0;[...L.children].forEach((c,i)=>{c.classList.remove('r','w','sel');if(i in M){const ok=eq(i,M[i]);g+=ok;c.classList.add(ok?'r':'w')}});return g/n},
    solve(){M={};q.p.forEach((_,i)=>M[i]=i);cur=null;clr();up();[...L.children].forEach(c=>c.classList.add('r'))},lock(){lock=true},empty:()=>!Object.keys(M).length,
    tell(){const m=(q.x||{}).m||[];return{right:`<ul class="pr">${q.p.map((p,i)=>{const bad=i in M&&!eq(i,M[i]);return`<li class="${bad?'bd':''}"><strong>${inl(p[0])}</strong> → <strong class="to">${inl(p[1])}</strong>${bad?`<em>You said “${inl(q.p[M[i]][1])}”.</em>`:''}${m[i]?`<br>${inl(m[i])}`:''}</li>`}).join('')}</ul>`}}}},
order(q,b){
  const S=q.s,sh=shuffle(S.map((_,i)=>i),hash(q.q)+1);if(sh.every((x,i)=>x===i))sh.reverse();let P=[],lock=false;
  const seq=el('<div class="seq"></div>'),pool=el('<div class="opts"></div>');
  const up=()=>{seq.innerHTML='';pool.innerHTML='';P.forEach((x,k)=>{const o=el(`<button type="button" class="opt sel" title="Geri al"><i>${k+1}</i><span>${inl(S[x])}</span></button>`);o.onclick=()=>{if(!lock){P=P.filter(y=>y!==x);up()}};seq.append(o)});
    sh.filter(x=>!P.includes(x)).forEach(x=>{const o=el(`<button type="button" class="opt"><i>+</i><span>${inl(S[x])}</span></button>`);o.onclick=()=>{if(!lock){P.push(x);up()}};pool.append(o)})};
  b.append(el('<p class="tr">Tap the steps in order, starting with the first; tap a placed step to take it back.</p>'),seq,pool);up();
  return{grade(){let g=0;[...seq.children].forEach((c,i)=>{const ok=S[P[i]]===S[i];g+=ok;c.classList.add(ok?'r':'w')});return g/S.length},
    solve(){P=S.map((_,i)=>i);up();[...seq.children].forEach(c=>c.classList.add('r'))},lock(){lock=true},empty:()=>!P.length,
    tell(){const m=(q.x||{}).m||[];return{right:`<ol class="pr">${S.map((s,i)=>`<li><strong>${inl(s)}</strong>${m[i]?`<br>${inl(m[i])}`:''}</li>`).join('')}</ol>`}}}},
fill(q,b){
  const code=q.code!=null,{t,B}=parseBlanks((code?q.code:q.txt).replace(/^\n+|\s+$/g,''));
  const inp=i=>`<input class="blank" data-i="${i}" aria-label="Blank ${i+1}" autocomplete="off" autocapitalize="off" spellcheck="false" style="width:${Math.max(5,Math.min(34,Math.max(...B[i].map(a=>a.length))+2))}ch">`;
  const put=s=>s.replace(/\uE000([\uE100-\uE1FF])/g,(m,c)=>inp(c.charCodeAt(0)-0xE100));
  const w=el(code?`<div class="cb"><div class="cap"><span>${inl(q.cap||'Fill in the blanks with C')}</span></div><pre>${put(hl(t))}</pre></div>`:`<div class="txt">${put(md(t))}</div>`);
  b.append(w);const I=[...w.querySelectorAll('input')].sort((x,y)=>x.dataset.i-y.dataset.i);
  I.forEach(x=>x.oninput=()=>x.classList.remove('r','w'));
  return{inputs:I,B,grade(){let g=0;I.forEach((x,i)=>{const ok=okBlank(x.value,B[i],code);g+=ok;x.classList.remove('r','w');if(x.value.trim())x.classList.add(ok?'r':'w');
      x.title=!ok&&code&&B[i].some(a=>nb(a).toLowerCase()===nb(x.value).toLowerCase())?'Upper/lower case is different: C is case sensitive.':''});
      this.note=I.some(x=>x.title)?'One of the remaining orange blanks differs only in upper/lower case. C is case sensitive.':'';return g/B.length},
    solve(){I.forEach((x,i)=>{x.value=B[i][0];x.style.width=Math.max(5,x.value.length+2)+'ch';x.classList.remove('w');x.classList.add('r')})},lock(){I.forEach(x=>x.readOnly=true)},empty:()=>I.every(x=>!x.value.trim()),
    tell(f){const src=(code?q.code:q.txt).replace(/^\n+|\s+$/g,''),bw=q.bw||[];
      return{right:(f<1?(code?EE.codeBox(src.replace(/⟦([\s\S]+?)⟧/g,(m,x)=>x.split('¦')[0]),'Correct version'):`<div class="txt">${md(src.replace(/⟦([\s\S]+?)⟧/g,(m,x)=>'[['+x.split('¦')[0]+']]'))}</div>`):'')+`<h5>Why these answers?</h5><ol class="pr">${B.map((b,i)=>{const v=I[i].value.trim(),bad=v&&!okBlank(v,b,code);return`<li class="${bad?'bd':''}"><code>${esc(b[0])}</code>${bad?`<em>You wrote <code>${esc(v)}</code>.</em>`:''} ${bw[i]?inl(bw[i]):''}</li>`}).join('')}</ol>`}}}},
write(q,b){
  const ta=el('<textarea class="ed" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="C kodu"></textarea>');ta.value=(q.starter||'').replace(/^\n+|\s+$/g,'')+'\n';
  ta.style.height=Math.max(210,Math.min(560,(ta.value.split('\n').length+3)*23+30))+'px';
  ta.onkeydown=e=>{if(e.key==='Tab'&&!e.shiftKey&&!e.ctrlKey){e.preventDefault();ta.setRangeText('  ',ta.selectionStart,ta.selectionEnd,'end')}if(e.key==='Escape')ta.blur()};
  const l=el('<ul class="chk"></ul>');b.append(ta,l);const st=nc(ta.value);
  const run=v=>{const c=nc(v);if(c===nc(q.starter||''))return q.checks.map(()=>false);return q.checks.map(k=>typeof k[1]==='function'?!!k[1](c):k[1].test(c))};
  return{ta,run,grade(){const r=run(ta.value);l.innerHTML=q.checks.map((k,i)=>`<li class="${r[i]?'y':'n'}">${r[i]?'✓':'✗'} ${inl(k[0])}</li>`).join('');return r.filter(Boolean).length/r.length},
    solve(){l.innerHTML=''},lock(){ta.readOnly=true},empty:()=>nc(ta.value)===st,
    tell(){return{right:EE.codeBox(q.sol,'Sample solution')+(q.walk?`<h5>How is this code built from zero?</h5><ol class="pr">${q.walk.map(w=>`<li><strong>${inl(w[0])}</strong>${md(w[1])}${w[2]?`<pre class="wp">${hl(w[2])}</pre>`:''}</li>`).join('')}</ol>`:'')}}}},
bug(q,b){
  let S=new Set(),lock=false;const A=Object.keys(q.bad).map(Number);
  const w=el(`<div class="cb"><div class="cap"><span>Tap the wrong line${A.length>1?'s':''} (${A.length} in total)</span></div><pre class="bug">${EE.lines(q.code.replace(/^\n+|\s+$/g,''))}</pre></div>`);
  const L=[...w.querySelectorAll('.ln')];L.forEach((x,i)=>{x.tabIndex=0;x.setAttribute('role','button');const f=()=>{if(lock)return;const n=i+1;S.has(n)?S.delete(n):S.add(n);x.classList.remove('r','w');x.classList.toggle('sel',S.has(n))};x.onclick=f;x.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f()}}});
  b.append(w);
  return{reveal(){A.forEach(n=>L[n-1].classList.add('r'))},tell(){const no=[...S].filter(n=>!A.includes(n)).sort((a,b)=>a-b),X=q.x||{};return{right:`<ul class="pr">${A.map(n=>`<li><strong>Line ${n}</strong><br>${inl(q.bad[n])}</li>`).join('')}</ul>${X.fix?EE.codeBox(X.fix,'Corrected code'):''}`,mine:no.length?`<p>The lines you marked (<strong>${no.join(', ')}</strong>) were actually correct, nothing to fix there.</p>`:''}},grade(){let g=0,bad=0;S.forEach(n=>{const ok=A.includes(n);ok?g++:bad++;L[n-1].classList.add(ok?'r':'w')});return Math.max(0,(g-bad)/A.length)},
    solve(){S=new Set(A);L.forEach((x,i)=>{x.classList.remove('w','sel');x.classList.toggle('r',A.includes(i+1))})},lock(){lock=true},empty:()=>!S.size}},
label(q,b){
  let lock=false,V={},cur=null;const D=q.box.map((x,i)=>i).filter(i=>q.box[i][5]);
  const words=shuffle([...D.map(i=>q.box[i][4]),...(q.extra||[])],hash(q.q));const used=()=>Object.values(V);
  const st=el('<div class="stage lab"></div>'),bk=el('<div class="bank"></div>');
  const up=(mark)=>{const f=document.activeElement&&st.contains(document.activeElement)?document.activeElement.dataset.i:null;
    st.innerHTML=`<svg viewBox="0 0 ${q.w} ${q.h}" style="--mw:${q.mw||Math.min(q.w,520)}px" role="group"><defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--mut)"/></marker></defs>
    ${(q.ar||[]).map(a=>`<path d="${a[0]}" fill="none" stroke="var(--mut)" stroke-width="2" ${a[2]?'':'marker-end="url(#ah)"'} ${a[2]===2?'marker-end="url(#ah)" marker-start="url(#ah)"':''}/>${a[1]?`<text x="${a[3]}" y="${a[4]}" font-size="13.5" class="mu" text-anchor="${a[5]||'middle'}">${esc(a[1])}</text>`:''}`).join('')}
    ${q.box.map((x,i)=>{const d=x[5],v=d?V[i]:x[4];return`<g class="${d?'dz'+(v?' fil':'')+(mark&&d?(v===x[4]?' r':' w'):''):''}" ${d?`data-i="${i}" tabindex="0" role="button" aria-label="Box ${D.indexOf(i)+1}: ${esc(v||'empty')}"`:''}><rect x="${x[0]}" y="${x[1]}" width="${x[2]}" height="${x[3]}" rx="7"/>${EE.tbox(x[0]+x[2]/2,x[1]+x[3]/2,x[2],v||'? '+(D.indexOf(i)+1),x[6]||15)}</g>`}).join('')}</svg>`;
    bk.innerHTML='';const cnt={};used().forEach(u=>cnt[u]=(cnt[u]||0)+1);words.forEach((w,k)=>{const u=cnt[w]>0;if(u)cnt[w]--;const x=el(`<button type="button" class="btn ${cur===w&&!u?'on':''} ${u?'used':''}">${esc(w)}</button>`);x.onclick=()=>{if(!lock){cur=w;up()}};bk.append(x)});
    if(f!=null){const g=st.querySelector(`[data-i="${f}"]`);g&&g.focus()}};
  const act=e=>{const g=e.target.closest('.dz');if(!g||lock)return;const i=g.dataset.i;if(cur){V[i]=cur;cur=null}else delete V[i];up()};
  st.onclick=act;st.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();act(e)}};
  b.append(el('<p class="tr">First choose a word below, then a box with a question mark. Tap a full box to empty it.</p>'),st,bk);up();
  return{grade(){up(true);return D.filter(i=>V[i]===q.box[i][4]).length/D.length},solve(){D.forEach(i=>V[i]=q.box[i][4]);up(true)},lock(){lock=true},empty:()=>!used().length,
    tell(){const m=(q.x||{}).m||[];return{right:`<ol class="pr">${D.map((i,k)=>{const bad=V[i]&&V[i]!==q.box[i][4];return`<li class="${bad?'bd':''}"><strong class="to">${esc(q.box[i][4])}</strong>${bad?`<em>You placed “${esc(V[i])}”.</em>`:''}${m[k]?`<br>${inl(m[k])}`:''}</li>`}).join('')}</ol>`}}}},
open(q,b){
  const ta=el('<textarea class="op" aria-label="Your answer" placeholder="Write your answer in your own words, then compare it with the sample answer."></textarea>');b.append(ta);let shown=false,box=null;
  const show=api=>{if(shown)return;shown=true;box=el(`<div class="res"><div class="tell"><h5>Sample answer</h5>${md(q.ans)}${q.x&&q.x.d?`<h5>How is this answer built?</h5>${md(q.x.d)}`:''}</div><p><strong>Grade yourself:</strong> which of these are in your answer?</p><ul class="chk">${q.pts.map((p,i)=>`<li><label><input type="checkbox"><span>${inl(p)}</span></label></li>`).join('')}</ul></div>`);b.append(box);
    box.onchange=()=>api.onself&&api.onself(api.frac())};
  return{open:true,ta,show,frac:()=>box?[...box.querySelectorAll('input:checked')].length/q.pts.length:0,grade(){show(this);return this.frac()},solve(){show(this)},lock(){},empty:()=>!ta.value.trim()}}
};

/* q: soru, o:{id,exam(bool),mock(bool),n} */
EE.exercise=(q,o)=>{
  o=o||{};const root=el(`<section class="q" data-t="${q.t}"><div class="qh"><span>${o.lab?o.lab+' · ':''}${NAMES[q.t]}${q.pt?` · ${q.pt} points`:''}</span><span>${q.ref||''}</span></div><div class="qt">${md(q.q)}</div>${q.pre?EE.codeBox(q.pre,q.precap||'Given code'):''}<div class="bd"></div><div class="act"></div><div class="hs"></div><div class="rs" aria-live="polite"></div></section>`);
  const bd=root.querySelector('.bd'),act=root.querySelector('.act'),rs=root.querySelector('.rs'),hs=root.querySelector('.hs');
  let api;try{api=T[q.t](q,bd)}catch(err){console.error('soru',o.id,err);bd.textContent='The question could not be loaded.';return{root,q,grade:()=>0,finish(){return 0}}}
  if(EE.getScore(o.id)>=1)root.classList.add('done');
  const H=q.hints||[];
  /* doğru da olsa yanlış da olsa: doğru cevap, seninki neden olmadı, sıfırdan anlatım */
  const why=f=>{const t=api.tell?api.tell(f):{},x=q.x||{};
    return`<div class="tell"><h5>Correct answer</h5>${t.right||''}${t.mine||''}${q.why||x.d?`<h5>Why? Let’s explain it from zero</h5>${x.d?md(x.d):''}${q.why?md(q.why):''}`:''}${t.more?t.more.replace(/^<h5>(.*?)<\/h5>/,'<details><summary>$1</summary>')+'</details>':''}${x.k?`<p class="kk"><strong>Remember:</strong> ${inl(x.k)}</p>`:''}</div>`};
  const say=(cls,html)=>{rs.innerHTML=`<div class="res ${cls}">${html}</div>`};
  const score=f=>{if(o.id)EE.win(o.id,f,act);if(f>=1)root.classList.add('done');if(o.onscore)o.onscore(f)};
  const pct=f=>Math.round(f*100);
  const check=()=>{
    if(api.empty()&&!api.open)return say('','<p>Give an answer first.</p>');
    if(api.open){api.onself=score;api.show(api);return}
    const f=api.grade();score(f);
    if(f>=1)say('g','<p><strong>Correct.</strong> Read the reason too, so it was not just luck.</p>'+why(f));
    else{say('x',`<p><strong>${f>0?`${pct(f)}% correct.`:'Not this time.'}</strong> ${inl(api.note||'No problem, once you know the reason you will get it next time.')}</p>`+why(f));if(api.reveal)api.reveal();again()}};
  /* cevabı gördükten sonra aynı soruyu boş hâliyle yeniden çöz */
  const again=()=>{if(q.t==='write')return;api.lock();[...act.children].forEach(b=>b.remove());const go=()=>{const n=EE.exercise(q,o);root.replaceWith(n.root);n.root.tabIndex=-1;n.root.focus({preventScroll:true});const y=n.root.getBoundingClientRect().top;if(y<120||y>innerHeight-200)scrollBy({top:y-130,behavior:EE.anim()?'smooth':'instant'})};
    act.append(EE.btn('Got it, let me try again',go,'pri'))};
  const solve=()=>{if(api.open){api.onself=score;api.show(api);return}api.solve();say('',why(1));again()};
  if(!o.mock){act.append(EE.btn(api.open?'Show the sample answer':'Check',check,'pri'));if(EE.hasHelp(q)){const hb=EE.btn('Get help',()=>{hb.remove();EE.help(q,api).forEach(x=>hs.append(x))},'help');act.append(hb)}if(!api.open)act.append(EE.btn('Show the solution',solve))}
  return{root,q,api,check,solve,finish(cb){ /* deneme sınavı: puanla ve kilitle */
    const f=api.empty()?0:api.grade();if(api.open){api.onself=cb;api.show(api)}else{say(f>=1?'g':'x',`<p><strong>${Math.round(f*q.pt*10)/10} / ${q.pt} points</strong></p>`);rs.insertAdjacentHTML('beforeend','<div class="res">'+why(f)+'</div>');if(api.reveal)api.reveal()}api.lock();return f}}};

/* ders blokları */
EE.block=(b,id)=>{
  if(typeof b==='string'){const d=document.createElement('div');d.innerHTML=md(b);return d}
  if(b.t)return EE.exercise(b,{id}).root;
  if(b.w)return EE.mount(b.w,b.opt);
  if(b.key)return el(`<div class="key"><b class="k">${inl(b.key)}</b>${md(b.why)}${b.ex?`<div class="ex"><strong>In the exam:</strong> ${inl(b.ex)}</div>`:''}</div>`);
  if(b.ana)return el(`<div class="ana">${md(b.ana)}</div>`);
  if(b.fix)return el(`<details class="fix"><summary>If you look at the slide: there is a small mistake on it</summary>${md(b.fix)}</details>`);
  if(b.code)return el(EE.codeBox(b.code,b.cap));
  if(b.tbl)return el(`<div class="tw"><table><thead><tr>${b.tbl[0].map(c=>`<th>${inl(c)}</th>`).join('')}</tr></thead><tbody>${b.tbl.slice(1).map(r=>`<tr>${r.map(c=>`<td>${inl(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
  if(b.img)return el(EE.fig(b.img,b.cap));
  return document.createElement('div')};
EE.fig=(k,cap)=>{const s=(window.EE_SIZES||{})[k]||[1280,800],[l,p]=k.split('-');return`<figure><button type="button" data-zoom="assets/slides/${k}.webp"><img loading="lazy" src="assets/slides/${k}.webp" width="${s[0]}" height="${s[1]}" alt="${esc(cap.replace(/[*\[\]=]/g,''))}"></button><figcaption>${inl(cap)} (L${l} p.${p}, tap to enlarge)</figcaption></figure>`};
EE.exIds=L=>L.sec.flatMap(s=>s.b.map((x,i)=>x.t?`${L.id}.${s.id}.${i}`:0).filter(Boolean));
EE.types=T;
})();
