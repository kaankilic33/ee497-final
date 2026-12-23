/* otomatik uretildi: tools/build.py */
/* Yönlendirme ve sayfalar */
(function(){
const {el,esc,inl,md}=EE,M=document.getElementById('main');let run=0;
const byId=id=>EE.lessons.find(l=>l.id==id);
const done=id=>EE.getScore(id)>=1;
const prog=L=>{const a=[...EE.secIds(L),...EE.exIds(L)];return a.length?a.filter(done).length/a.length:0};
const qid=(x,i)=>'x.'+x.id+'.'+i;
const got=x=>x.p.reduce((a,p,i)=>a+p.pt*EE.getScore(qid(x,i)),0),tried=x=>x.p.some((p,i)=>qid(x,i)in(EE.store.q||{}));
const n1=v=>(Math.round(v*10)/10).toString();
const typ=x=>[...new Set(x.p.map(p=>EE.typeName[p.t]))].join(', ');
const badge=x=>x.c?'Has code':'Theory';
const ttl=x=>LG()==='en'?x.t:x.tt||x.t;
const kod=L=>L.nc?'<span class="nocode">No code questions, study the theory</span>':`<span class="yescode">${L.id===10?'Code may be asked (not on Simulink)':'Code may be asked'}</span>`;
const lab=id=>EE.labs.find(x=>x.id===id),labP=l=>{const a=EE.labIds(l);return a.length?a.filter(done).length/a.length:0};


const TRK=[['Start here','Assumes you know nothing about electronics or code. In half an hour you learn the language of the whole course.',[0]],['C and hardware basics','Start here if you do not know C at all. All the code in later lessons is built on this.',[4,5,6]],['Communication and software architecture','How chips talk, how code is layered, how tasks share the processor.',[7,8,9]],['Control, models and safety','The calculation that turns the motor, the model that produces it, and what happens when things go wrong.',[10,11,12,14]]];
const card=L=>{const p=Math.round(prog(L)*100),sd=EE.secIds(L).filter(done).length,q=EE.exIds(L),qd=q.filter(done).length;return`<a class="lcard ${p===100?'full':''}" href="#/ders/${L.id}" style="--lc:var(--${L.w})"><span class="art"><b>${L.id}</b>${EE.glyph(L.id)}</span><span class="tx"><strong>${L.title}</strong><span class="sm">${L.sub}</span><span class="bar"><i style="width:${p}%"></i></span><span class="st">${sd}/${L.sec.length} stops, ${qd}/${q.length} questions${L.nc?', no code':''}</span></span></a>`};
const map=()=>TRK.map(t=>`<section class="trk"><h2>${t[0]}</h2><p>${t[1]}</p><div class="cards">${t[2].map(byId).filter(Boolean).map(card).join('')}</div></section>`).join('');
const nextStop=()=>{const l=EE.store.last;if(l){const m=l.match(/^#\/ders\/(\d+)\/?(\w*)/),L=m&&byId(m[1]);if(L){const s=L.sec.find(x=>x.id===m[2]);return[l,`Lesson ${L.id}: ${s?s.t:m[2]==='antrenman'?'Practice':L.title}`]}}return['#/ders/'+EE.lessons[0].id,'Lesson '+EE.lessons[0].id+': '+EE.lessons[0].title]};
function home(){
  const nq=EE.lessons.reduce((a,l)=>a+EE.exIds(l).length,0),x=EE.xp(),r=EE.rank(x),n=nextStop(),fresh=!EE.store.last;
  const wave=ph=>{let d='';for(let i=0;i<=240;i++){const t=i/240*1200,y=30+20*Math.sin(t/1200*Math.PI*26+ph);d+=(i?'L':'M')+t.toFixed(1)+' '+y.toFixed(1)}return d};
  M.innerHTML=`<div class="home"><section class="hero"><svg class="busw" viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true"><path class="p2" d="${wave(Math.PI)}"/><path class="p1" d="${wave(0)}"/></svg>
  <div class="hg2"><div><h1>Prepare for the EE 497 final from zero</h1><p class="lead">No problem if you know nothing yet. Every stop first teaches the words, then explains card by card and asks small questions on the way. Tap a word with a dotted underline to see what it means. ${EE.lessons.length} lessons, ${nq} exercises, ${EE.labs.length} labs from the professor’s projects, ${EE.exam.length} exam questions told as stories.</p><div class="cta"><a href="${n[0]}">${fresh?'Start with the first lesson':'Continue'}</a><a href="#/sinav">Go to the exam questions</a></div></div>
  <div class="pcard"><div class="ring" style="--p:${r.f*100}"><span>${x}<small>points</small></span></div><div><b>${r.t}</b><p>${r.next?`${r.left} points until ${r.next}.`:'You are at the top level.'}</p><p class="nx">Next: ${n[1]}</p><p>${EE.streak()>1?EE.streak()+' days in a row.':'Come back tomorrow to start a streak.'}</p></div></div></div></section>
  <section class="ann"><div><h2>What did the professor say, what should you do?</h2><p>According to the announcement there are <strong>no code questions</strong> on these four topics: AUTOSAR, model-based design, ASW–BSW integration and the introduction to Simulink. Code can come from every other topic. The professor also recommends looking at the <strong>MPLAB projects</strong> on the LMS.</p></div><div class="annl"><a href="#/tahmin"><strong>Where will the questions come from?</strong><span>A guess per lesson and the expected type of question</span></a><a href="#/proje"><strong>Project lab</strong><span>Run the professor’s code line by line</span></a></div></section>
  ${map()}
  <div class="two"><section><h2>Short on time? These first</h2><ul class="must">${[['Pointers: & and *','#/ders/5/pointer','the key to C'],['Timer and interrupt','#/ders/6/isr','code + “what is wrong?”'],['Mutex and lost update','#/ders/9/mutex','was in the previous exam'],['Safe queue: 7 conditions','#/ders/9/queue','code + theory'],['Project: three jobs with one timer','#/proje/gorev','code'],['Bit masks','#/ders/4/bit','code'],['CAN arbitration and CRC','#/ders/7/hat','calculation'],['Struct and union','#/ders/5/struct','code'],['ASIL, FTTI, safe state','#/ders/14/iso','scenario'],['PID: why is there a Ki?','#/ders/10/ornek','calculation + code'],['AUTOSAR layers','#/ders/8/katman','diagram, theory'],['The 45 V story','#/sinav/buck-over','theory']].map(m=>`<li><a href="${m[1]}"><span>${m[0]}</span><span>${m[2]}</span></a></li>`).join('')}</ul></section>
  <section><h2>How to study?</h2>${md('1. **Start with Lesson 0.** ECU, pin, register, bit… Everything else is built on these.\n2. **Go through the cards in order.** Tap a word you do not know, tap a line of code; both are explained in plain English.\n3. **After a lesson, do its Practice.** It goes from easy to medium to hard.\n4. **Step through the Projects.** The professor’s code runs line by line and you watch the variables.\n5. **In Questions, read the story and solve it on paper.** If you cannot write the C code, press **Get help**: the C coach reads your code and helps you find the next line.\n6. **Do the mock exam against the clock.** In the real exam, use the slide numbers from the Open book page.')}<p class="tr">Lesson 0 is preparation and is not in the notes. Lessons 2 and 3 are short, so they appear directly in Questions. Lesson 13 was not among the notes.</p></section></div></div>`;
}
/* derste gösterilmeyen slayt görsellerini sayfa numarasına göre bölümlere dağıt */
const pagesOf=r=>{const o=[];r.replace(/^L\d+ s\./,'').split(/,\s*/).forEach(x=>{const m=x.match(/(\d+)(?:[–-](\d+))?/);if(m)for(let i=+m[1];i<=+(m[2]||m[1]);i++)o.push(i)});return o};
const imgsOf=(b,u)=>b.forEach(x=>{if(x.img)u.add(x.img);if(x.hot)u.add(x.hot);if(x.imgs)x.imgs.forEach(i=>u.add(i[0]));if(x.more)imgsOf(x.b,u)});
const extra=L=>{const used=new Set;L.sec.forEach(s=>imgsOf(s.b,used));const R={};Object.keys(EE_SIZES).filter(k=>k.split('-')[0]==L.id&&!used.has(k)).map(k=>+k.split('-')[1]).sort((a,b)=>a-b).forEach(n=>{let best=L.sec[0],d=1e9;L.sec.forEach(s=>pagesOf(s.r).forEach(q=>{const v=Math.abs(q-n)+(q>n?.5:0);if(v<d){d=v;best=s}}));(R[best.id]=R[best.id]||[]).push(n)});return R};
const strip=(L,cur)=>`<nav class="strip" aria-label="Stops of lesson ${L.id}" style="--lc:var(--${L.w})"><a href="#/ders/${L.id}" class="${cur?'':'on'}"><b>Lesson ${L.id}</b></a>${L.sec.map((s,i)=>`<a href="#/ders/${L.id}/${s.id}" class="${cur===s.id?'on':''} ${done(`s.${L.id}.${s.id}`)?'ok':''}"${cur===s.id?' aria-current="step"':''}><i>${done(`s.${L.id}.${s.id}`)?'✓':i+1}</i>${s.t}</a>`).join('')}<a href="#/ders/${L.id}/antrenman" class="tr2 ${cur==='antrenman'?'on':''}"${cur==='antrenman'?' aria-current="step"':''}>Practice</a></nav>`;
const center=()=>{const a=M.querySelector('.strip .on'),n=a&&a.parentElement;if(n)n.scrollLeft=a.offsetLeft-n.clientWidth/2+a.offsetWidth/2};
function overview(L){
  const pj=EE.labs.filter(x=>x.l===L.id),q=EE.exIds(L),qd=q.filter(done).length,rel=EE.exam.filter(x=>x.l.includes(L.id));const nx=L.sec.find(s=>!done(`s.${L.id}.${s.id}`));
  M.innerHTML=`<header class="lhero" style="--lc:var(--${L.w})"><div><p class="num">Lesson ${L.id}</p><h1>${L.title}</h1><p>${L.sub}</p><p class="kd">${kod(L)}</p><a class="go" href="#/ders/${L.id}/${nx?nx.id:'antrenman'}">${nx?(nx===L.sec[0]?'Start':'Continue: '+nx.t):'Go to practice'}</a></div>${EE.glyph(L.id)}</header>
  <div class="path" style="--lc:var(--${L.w})">${L.sec.map((s,i)=>{const d=done(`s.${L.id}.${s.id}`);return`<a href="#/ders/${L.id}/${s.id}" class="${d?'ok':''} ${s===nx?'cur':''}"><i>${d?'✓':i+1}</i><span><strong>${s.t}</strong><span>${s.h||''}</span></span></a>`}).join('')}<a class="last" href="#/ders/${L.id}/antrenman"><i>?</i><span><strong>Practice</strong><span>${q.length} questions, from easy to hard. ${qd?qd+' solved so far.':'Finish the stops, then practise here.'}</span></span></a></div>
  ${pj.length?`<section class="rel"><h2>The professor’s projects</h2><div class="elist">${pj.map(prow).join('')}</div></section>`:''}
  <section class="rel"><h2>Exam questions from this lesson</h2><div class="elist">${rel.map(row).join('')}</div></section>`;
}
const adder=F=>n=>{const d=document.createElement('div');d.className='st '+(n.classList.contains('split')||n.classList.contains('run')||n.classList.contains('solved')||n.classList.contains('wid')||n.classList.contains('hot')||n.classList.contains('gal')||n.classList.contains('bigq')?'wd':'');d.append(n);F.append(d)};
function spyOn(F){
  const W=F.querySelector('.wire i'),S=[...F.querySelectorAll('.st')],my=run;const spy=()=>{if(my!==run)return removeEventListener('scroll',spy);const r=F.getBoundingClientRect(),y=Math.min(r.height,Math.max(0,innerHeight*.62-r.top));W.style.height=y+'px';S.forEach(x=>x.classList.toggle('lit',x.offsetTop+14<y))};spy();addEventListener('scroll',spy,{passive:true});requestAnimationFrame(spy);
}
function lesson(id,sec){
  const L=byId(id);if(!L)return nf();
  EE.store.last='#/ders/'+L.id+(sec?'/'+sec:'');EE.save();
  if(!sec)return overview(L);
  if(sec==='antrenman')return drill(L);
  const k=L.sec.findIndex(s=>s.id===sec),s=L.sec[k];if(!s)return overview(L);
  deck(L,s,k);
}
/* kart kart ders: kelimeler, sıfırdan anlatım, konu, özet */
const cardsOf=(L,s,k)=>{
  const key=L.id+'.'+s.id,Z=EE.Z[key]||{},C=[],bid=i=>`${key}.${i}`,sid='s.'+key;
  if(Z.w){C.push({f:()=>[EE.words(Z.w)]});if(Z.w.length>2)C.push({q:1,f:()=>[EE.wordGame(Z.w,'m.'+key+'.w')]})}
  (Z.a||[]).forEach((x,i)=>C.push({f:()=>[typeof x==='string'?el(`<div class="zr"><span class="tag">From zero</span>${md(x)}</div>`):EE.block(x,bid('a'+i))],q:!!(x.mini||x.sort)}));
  const yani=i=>Z.y&&Z.y[i]?[el(`<div class="yani"><span class="tag">In plain words</span>${md(Z.y[i])}</div>`)]:[];
  let pend=[];const flush=()=>{if(pend.length){const p=pend;pend=[];C.push({f:()=>p.flatMap(x=>x())})}};
  s.b.forEach((x,i)=>{const mk=()=>[EE.block(x,bid(i)),...yani(i)];
    if(typeof x==='string'){pend.push(mk);return}
    if((x.fix||x.more)&&!pend.length&&C.length){const c=C[C.length-1],f=c.f;c.f=()=>[...f(),...mk()];return}
    const p=pend;pend=[];C.push({q:!!(x.mini||x.sort),f:()=>[...p.flatMap(y=>y()),...mk()]})});
  flush();
  const X=extra(L)[s.id],n=L.sec[k+1],to=n?`#/ders/${L.id}/${n.id}`:`#/ders/${L.id}/antrenman`;
  C.push({end:1,f:()=>{const o=[el(`<div class="fin"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52"/><path d="M36 62L54 80L86 42"/></svg><div><h2>Stop completed</h2><p>${done(sid)?'You had already completed this stop. Repeating is good.':'You earned 10 points.'}</p></div></div>`)];
    if(Z.o)o.push(el(`<div class="ozt"><h3>What to remember from this stop</h3><ol>${Z.o.map(x=>`<li>${inl(x)}</li>`).join('')}</ol></div>`));
    o.push(el(`<div class="nextc"><a href="${to}"><small>Next</small><strong>${n?n.t:'Practice: '+EE.exIds(L).length+' questions'}</strong><span>${n?n.h||'':'From easy to hard, stop whenever you like.'}</span></a></div>`));
    if(X&&X.length)o.push(el(`<details class="more"><summary>Other slides of this section (${X.length})</summary><div class="gal">${X.map(n=>EE.fig(L.id+'-'+n,'Lesson '+L.id+', slide '+n)).join('')}</div></details>`));return o}});
  return C};
function deck(L,s,k){
  EE.resetFlip();const key=L.id+'.'+s.id,sid='s.'+key,C=cardsOf(L,s,k),N=C.length,P=EE.store.pos||(EE.store.pos={}),all=!!EE.store.all;let i=Math.min(P[key]||0,N-1);if(done(sid)&&i===N-1)i=0;
  M.innerHTML=`<div class="dk" style="--lc:var(--${L.w})"><header class="lsh"><a class="btn" href="#/ders/${L.id}">Lesson ${L.id}</a><div class="segs" role="progressbar" aria-label="Progress in this stop" aria-valuemin="1" aria-valuemax="${N}">${C.map(()=>'<i></i>').join('')}</div><button type="button" class="btn alt">${all?'Show card by card':'Show on one page'}</button></header><div class="lst"><p>Stop ${k+1} of ${L.sec.length}${s.nc||L.nc?'. No code questions, study the theory':''}</p><h1>${s.t}</h1><p class="lh">${s.h||''}</p></div><div class="deck"></div><nav class="lsn" aria-label="Cards"><button type="button" class="btn" data-a="p">Back</button><span></span><button type="button" class="btn pri" data-a="n">Continue</button></nav></div>`;
  const D=M.querySelector('.deck'),W=M.querySelector('.dk'),bp=W.querySelector('[data-a=p]'),bn=W.querySelector('[data-a=n]'),sg=W.querySelector('.segs'),nodes=[];
  const get=j=>nodes[j]||(nodes[j]=(()=>{const c=el('<div class="kart" tabindex="-1"></div>');C[j].f().forEach(x=>c.append(x));return c})());
  W.querySelector('.alt').onclick=()=>{EE.store.all=!all;EE.save();deck(L,s,k);scrollTo({top:0})};
  if(all){C.forEach((c,j)=>D.append(get(j)));W.classList.add('all');const z=get(N-1).querySelector('.nextc a');z.addEventListener('click',()=>EE.win(sid,1,z));return}
  const lbl=()=>{const c=C[i],a=c.q&&!get(i).querySelector('.mini.done')&&!get(i).querySelector('.mr>*');bn.textContent=a?'I’ll solve it later':'Continue';bn.classList.toggle('pri',!a)};
  const show=(mv)=>{const c=get(i);D.replaceChildren(c);[...sg.children].forEach((x,j)=>x.className=j<i?'d':j===i?'c':'');sg.setAttribute('aria-valuenow',i+1);W.querySelector('.lsn span').textContent=`${i+1} / ${N}`;bp.disabled=!i;bn.hidden=i===N-1;W.classList.toggle('ilk',i>0);P[key]=i;EE.save();lbl();
    if(mv){scrollTo({top:0,behavior:'instant'});c.focus({preventScroll:true});if(EE.anim()&&c.animate)c.animate([{transform:`translateX(${mv*46}px)`,opacity:0},{transform:'none',opacity:1}],{duration:260,easing:'cubic-bezier(.2,.8,.3,1)'})}
    if(C[i].end&&!done(sid)){EE.win(sid,1,c.querySelector('.fin svg'));EE.spark(c.querySelector('.fin svg'),40)}};
  const go=d=>{const j=i+d;if(j<0||j>=N)return;i=j;show(d)};
  bp.onclick=()=>go(-1);bn.onclick=()=>go(1);D.addEventListener('click',()=>setTimeout(lbl,0));
  const my=run,kd=e=>{if(my!==run)return removeEventListener('keydown',kd);if(e.target.closest('input,textarea,select,dialog,.gp')||e.ctrlKey||e.altKey||e.metaKey)return;if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)};addEventListener('keydown',kd);
  show(0);
}
/* ders sonu antrenmanı: tek tek, kolaydan zora */
function drill(L){
  const Q=EE.pr[L.id]||[],NM=['','Easy','Medium','Hard'];let i=Q.findIndex(q=>!done(q.id));if(i<0)i=0;
  M.innerHTML=strip(L,'antrenman')+`<header class="band" style="--lc:var(--${L.w})"><span class="big">?</span><div><h1>Practice: Lesson ${L.id}</h1><p>${L.title}. Whether your answer is right or wrong, the reason is explained from zero below it.</p></div>${EE.glyph(L.id)}</header><div class="drill" style="--lc:var(--${L.w})"><div class="lv">${[1,2,3].map(v=>`<div><b>${NM[v]}</b><span class="n"></span><div class="dots">${Q.map((q,k)=>q.lv===v?`<button type="button" data-k="${k}" aria-label="Question ${k+1}, ${NM[v]}">${k+1}</button>`:'').join('')}</div></div>`).join('')}</div><div class="cardq"></div><div class="dn"><button type="button" class="btn" data-a="p">Previous</button><span class="cmb" aria-live="polite"></span><button type="button" class="btn pri" data-a="n">Next question</button></div><div class="rv"></div></div>`;
  center();const C=M.querySelector('.cardq'),D=M.querySelector('.drill'),cm=M.querySelector('.cmb');
  const dots=()=>{D.querySelectorAll('.dots button').forEach(b=>{const q=Q[b.dataset.k];b.classList.toggle('ok',done(q.id));b.classList.toggle('on',+b.dataset.k===i);b.classList.toggle('half',!done(q.id)&&q.id in(EE.store.q||{}))});D.querySelectorAll('.lv>div').forEach((d,v)=>{const a=Q.filter(q=>q.lv===v+1);d.querySelector('.n').textContent=a.filter(q=>done(q.id)).length+' / '+a.length});
    const w=Q.filter(q=>!done(q.id)&&q.id in(EE.store.q||{})).length;D.querySelector('.rv').innerHTML=w?`<p>There are <strong>${w} questions</strong> you got wrong and have not fixed yet. Finish them before the exam.</p><button type="button" class="btn" data-a="w">Solve my wrong answers again</button>`:''};
  const show=foc=>{const q=Q[i];C.innerHTML='';const e=EE.exercise(q,{id:q.id,lab:`Question ${i+1}, ${NM[q.lv].toLowerCase()}`,onscore:f=>{dots();cm.textContent=f>=1?(EE.combo()>1?`${EE.combo()} correct in a row!`:'Nice, keep going.'):'';if(Q.every(x=>done(x.id)))cm.textContent='You finished all the questions of this lesson!'}});C.append(e.root);dots();cm.textContent='';D.querySelector('[data-a=p]').disabled=!i;D.querySelector('[data-a=n]').textContent=i<Q.length-1?'Next question':'Back to start';
    if(foc){const y=D.getBoundingClientRect().top+scrollY-130+D.querySelector('.lv').offsetHeight;scrollTo({top:y,behavior:EE.anim()?'smooth':'instant'})}};
  D.addEventListener('click',e=>{const b=e.target.closest('.dots button,[data-a]');if(!b)return;if(b.dataset.k!=null)i=+b.dataset.k;else if(b.dataset.a==='p')i=Math.max(0,i-1);else if(b.dataset.a==='w'){const W=Q.map((q,k)=>k).filter(k=>!done(Q[k].id)&&Q[k].id in(EE.store.q||{}));i=W.find(k=>k>i)??W[0]}else i=(i+1)%Q.length;show(1)});
  if(Q.length)show();else C.innerHTML='<p>No questions for this lesson.</p>';
}
const row=x=>{const i=EE.exam.indexOf(x)+1;return`<a href="#/sinav/${x.id}"><span class="no">${i}</span><span><strong>${esc(ttl(x))}</strong><span class="d">${esc(x.tr||'')}</span></span><span class="p">Lesson ${x.l.join(', ')}<br>${badge(x)}${tried(x)?`<b>${n1(got(x))} / 20</b>`:''}</span></a>`};

const prow=x=>{const p=labP(x);return`<a href="#/proje/${x.id}"><span class="no">${p>=1?'✓':EE.labs.indexOf(x)+1}</span><span><strong>${esc(x.t)}</strong><span class="d">${esc(x.h)}</span></span><span class="p">Lesson ${x.l}${x.nc?'<br>No code questions':''}${p&&p<1?`<b>${Math.round(p*100)}%</b>`:''}</span></a>`};
function labs(){M.innerHTML=`<div class="eh"><h1>Project lab</h1><p>The professor recommends looking at the MPLAB projects on the LMS and understanding how the code works. You do not need to install MPLAB: the important part of the code runs here line by line while the variables change next to it. Sometimes the number in a comment does not match what the code does; I marked those too.</p></div><div class="elist">${EE.labs.map(prow).join('')}</div>`}
function labPage(id){
  const x=lab(id);if(!x)return nf();const i=EE.labs.indexOf(x),n=EE.labs[i+1],p=EE.labs[i-1];EE.resetFlip();
  M.innerHTML=`<header class="band" style="--lc:var(--${x.w})"><span class="big">${i+1}</span><div><h1>${x.t}</h1><p>${x.h}</p><p class="kd"><span class="src">${esc(x.f)}</span></p></div>${EE.glyph(x.l)}</header><div class="flow" style="--lc:var(--${x.w})"><div class="wire" aria-hidden="true"><i></i></div></div>`;
  const F=M.querySelector('.flow'),add=adder(F);x.b.forEach((b,k)=>add(EE.block(b,`lab.${x.id}.${k}`)));
  add(el(`<div class="nextc"><p>Topic of this project: <a href="#/ders/${x.l}">Lesson ${x.l}</a></p>${n?`<a href="#/proje/${n.id}"><small>Next project</small><strong>${n.t}</strong><span>${n.h}</span></a>`:`<a href="#/sinav"><small>Projects done</small><strong>Go to the exam questions</strong><span>Many of them are based on these projects.</span></a>`}${p?`<a class="bk2" href="#/proje/${p.id}">Previous: ${p.t}</a>`:''}</div>`));
  spyOn(F);
}
function predict(){
  const H=['','As a short question','Likely','Very likely'],q=id=>EE.exam.find(x=>x.id===id);
  M.innerHTML=`<div class="eh"><h1>Where will the questions come from?</h1><p>I put the professor’s announcement, the slides, the projects and what is said about the previous exam side by side. This is a <strong>guess</strong>; do not skip any topic completely.</p></div>
  <div class="two pt"><section><h2>Code may come</h2><p>C and I/O (Lessons 4–6), communication (7), FreeRTOS (9), PID (10), functional safety (14).</p></section><section><h2>No code, theory only</h2><p>AUTOSAR (8), introduction to Simulink (end of 10), model-based design (11), ASW–BSW integration (12).</p></section></div>
  <div class="heat">${EE.predict.map(p=>`<article class="h${p.h}"><header><h2>${p.t}</h2><span class="lvx"><i></i><i></i><i></i>${H[p.h]}</span></header><p>${inl(p.why)}</p><p><strong>How is it asked?</strong> ${inl(p.form)}</p><p class="hl"><span class="${p.kod?'yescode':'nocode'}">${p.kod?'Code may be asked':'Theory only'}</span>${byId(p.l)?`<a class="btn" href="#/ders/${p.l}">Lesson ${p.l}</a>`:''}${p.q.map(i=>`<a class="btn" href="#/sinav/${i}">${esc(ttl(q(i)))}</a>`).join('')}</p></article>`).join('')}</div>
  <section class="rel"><h2>The professor’s question pattern</h2>${md('According to students, the professor asks like this: “An application has this problem. What is the cause? How can it be prevented?” Always build your answer with the same four steps:\n\n1. **Symptom:** What is observed? (The speed display is frozen.)\n2. **Cause:** Say it with its technical name. (Waiting forever with portMAX_DELAY.)\n3. **Prevention:** Name the mechanism. (Timeout + fallback + error flag.)\n4. **Why does it work?** One sentence. (Even if the sender goes silent, the receiver notices within 200 ms.)')}</section>`;
}
function lessons(){M.innerHTML=`<div class="eh"><h1>Lessons</h1><p>If you know nothing yet, start with Lesson 0; after that, follow the order of the notes. Open a lesson, go through its stops, then do its practice.</p></div>${map()}`}

function examList(){
  M.innerHTML=`<div class="eh"><h1>Possible exam questions</h1><p>Every question is a story: something went wrong in a company, a vehicle or a lab, and you are asked to solve it. Each question is worth 20 points. These are guesses, not taken from a real exam. <a href="#/tahmin">Where will the questions come from?</a></p></div><div class="fil"></div><div class="elist"></div>`;
  const F=M.querySelector('.fil'),E=M.querySelector('.elist');let f='all';const O=[['all','All'],['c','With code'],['v','Theory'],['p','From projects'],...[2,3,...EE.lessons.map(l=>l.id)].map(l=>[l,'Lesson '+l])];
  const up=()=>{[...F.children].forEach((b,i)=>b.classList.toggle('on',O[i][0]===f));E.innerHTML=EE.exam.filter(x=>f==='all'||(f==='c'?x.c:f==='v'?!x.c:f==='p'?x.k==='proje':x.l.includes(f))).map(row).join('')};
  O.forEach(o=>F.append(EE.btn(o[1],()=>{f=o[0];up()})));up();
}
const LG=()=>'en';
const langs=on=>{const d=el('<div class="lang" role="group" aria-label="Question language"></div>');[['tr','Turkish'],['en','English (as in the exam)']].forEach(o=>d.append(EE.btn(o[1],()=>{EE.store.en=o[0]==='en';EE.save();on()},LG()===o[0]?'on':'')));return d};
const part=p=>LG()==='en'||!p.qt?p:{...p,q:p.qt,o:p.ot||p.o};
function exam(id){
  const x=EE.exam.find(q=>q.id===id);if(!x)return nf();const i=EE.exam.indexOf(x);
  M.innerHTML=`<div class="eq"><article class="paper"><header><span>EE 497 Final</span><span>Question ${i+1}</span><span>20 points</span></header><h1>${esc(ttl(x))}</h1><div class="lg"></div><div class="stem">${md(LG()==='en'?x.s:x.st||x.s)}</div></article><p class="tr">If you get stuck, press <strong>Get help</strong> below the question; it guides you step by step.</p><div class="qs"></div></div>`;
  M.querySelector('.lg').remove();
  const Q=M.querySelector('.qs');
  x.p.forEach((p,k)=>Q.append(EE.exercise(part(p),{id:qid(x,k),lab:'abcdef'[k]+')'}).root));
  Q.append(el(`<p class="tr">Lessons for this topic: ${x.l.map(l=>byId(l)?`<a href="#/ders/${l}">Lesson ${l}</a>`:`Lesson ${l} (only in the notes)`).join(', ')}</p>`));
  const p=EE.exam[i-1],n=EE.exam[i+1];M.append(el(`<div class="pn"><span>${p?`<a class="btn" href="#/sinav/${p.id}">Previous</a>`:''}</span><a class="btn" href="#/sinav">List</a><span>${n?`<a class="btn pri" href="#/sinav/${n.id}">Next</a>`:''}</span></div>`));
}
function mocks(){
  const best=EE.store.mock||{};
  M.innerHTML=`<div class="eh"><h1>Mock exam</h1><p>Five questions, 100 points, 100 minutes. There are no hint or check buttons; everything is graded together at the end. You compare the short answers with the sample answer and mark them yourself. We do not know how long the real exam is, so keep that in mind.</p></div><div class="elist">${EE.mocks.map((m,i)=>`<a href="#/deneme/${i+1}"><span class="no">${i+1}</span><span><strong>${m.t}</strong><span class="d">${m.d}</span></span><span class="p">100 points${best[i]!=null?`<b>Best ${n1(best[i])}</b>`:''}</span></a>`).join('')}</div>`}
function mock(i){
  const m=EE.mocks[i-1];if(!m)return nf();
  M.innerHTML=`<div class="clock"><b>100:00</b><span>${m.t}</span><button class="btn pri" type="button">Finish the exam</button></div><div class="out"></div>`;
  const ex=[],t0=Date.now(),ck=M.querySelector('.clock b'),out=M.querySelector('.out');let done=false;
  m.q.forEach((id,k)=>{const x=EE.exam.find(q=>q.id===id);const s=el(`<section class="sec" style="max-width:900px"><h2>${k+1}. ${esc(ttl(x))}</h2><span class="ref">20 points</span><div class="stem">${md(LG()==='en'?x.s:x.st||x.s)}</div></section>`);x.p.forEach((p,j)=>{const e=EE.exercise(part(p),{id:null,lab:'abcdef'[j]+')',mock:true});ex.push(e);s.append(e.root)});out.append(s)});
  const fr=ex.map(()=>0);const show=()=>{const t=ex.reduce((a,e,j)=>a+fr[j]*e.q.pt,0);ck.textContent=n1(t)+' / 100';const b=EE.store.mock||(EE.store.mock={});if(!(b[i-1]>=t)){b[i-1]=t;EE.save()}};
  const fin=()=>{if(done)return;done=true;ex.forEach((e,j)=>{fr[j]=e.finish(f=>{fr[j]=f;show()})});show();const b=M.querySelector('.clock button');b.replaceWith(el('<span>Tick the boxes for the short answers, the score updates.</span>'),el('<a class="btn" href="#/deneme">Back to mock exams</a>'));scrollTo({top:0})};
  M.querySelector('.clock button').onclick=e=>{const b=e.currentTarget;if(b.dataset.c)return fin();b.dataset.c=1;b.textContent='Are you sure? Finish';setTimeout(()=>{if(!done&&b.isConnected){delete b.dataset.c;b.textContent='Finish the exam'}},4000)};
  EE.loop(M.firstElementChild,()=>{if(done)return;const s=Math.max(0,6000-Math.floor((Date.now()-t0)/1000));ck.textContent=String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');if(!s)fin()},500);
}
const TERM=EE.G.map(g=>[g.t,g.d,g.e||'']).sort((a,b)=>a[0].localeCompare(b[0],'en'));
function book(tab){
  tab=tab||'sorun';const T={sorun:'Symptom → fix',c:'C patterns',sozluk:'Glossary',slayt:'Slide mistakes'};
  M.innerHTML=`<div class="eh"><h1>Open book</h1><p>You will have the notes with you in the exam; the real task is finding the right slide quickly. Search for the symptom and see the slide number.</p></div><div class="fil">${Object.entries(T).map(([k,v])=>`<a class="btn ${k===tab?'on':''}" href="#/kitap/${k}">${v}</a>`).join('')}</div><input class="in srch" type="search" placeholder="Search: overshoot, pull-up, reset…" aria-label="Search"><div class="r"></div>`;
  const R=M.querySelector('.r'),I=M.querySelector('.srch');R.className='';const B=EE.book;
  const nrm=s=>s.toLocaleLowerCase('tr').replace(/ı/g,'i').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  const tb=(h,r)=>r.length?`<div class="tw"><table><thead><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${r.map(x=>`<tr>${x.map((c,i)=>`<td${i===x.length-1?' style="white-space:nowrap"':''}>${esc(c)||'–'}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:'<p style="margin-top:20px">No match. Try a shorter word.</p>';
  const up=()=>{const q=nrm(I.value.trim()),f=a=>a.filter(r=>!q||nrm(r.join(' ')).includes(q));
    R.innerHTML=tab==='sorun'?tb(['Symptom / need','Cause','Fix','Slide'],f(B.ps)):tab==='sozluk'?'<h2 style="margin-top:22px">Plain glossary</h2><p>All the words shown with a dotted underline on the site.</p>'+tb(['Term','What does it mean?','Think of it like this'],f(TERM).sort((a,b)=>q?nrm(b[0]).includes(q)-nrm(a[0]).includes(q):0)).replace(/ style="white-space:nowrap"/g,'')+'<h2 style="margin-top:34px">Slide glossary</h2><p>Which term is on which slide, so you find it quickly in the exam.</p>'+tb(['Term','Meaning','Slide'],f(B.gl)):tab==='slayt'?'<p style="margin-top:18px">Inconsistencies I saw in the notes. If you want to be sure, ask the professor.</p>'+tb(['Note','Slide'],f(B.fx).map(x=>[x[1],x[0]])):f(B.cc).map(c=>EE.codeBox(c[1],`${c[0]} (${c[2]})`)).join('')||'<p>No match.</p>'};I.oninput=up;up();
}
const nf=()=>{M.innerHTML='<div class="eh"><h1>Page not found</h1><p><a href="#/">Back to the home page</a></p></div>'};
let prev='';
const pill=()=>{const a=document.getElementById('xp');if(a){const x=EE.xp(),r=EE.rank(x);a.innerHTML=`<i style="--p:${r.f*100}"></i>${x} points`;a.title=r.t}};document.addEventListener('ee:score',pill);
function route(){
  const p=(location.hash.replace(/^#\/?/,'')||'').split('/');const key=p.slice(0,2).join('/');
  prev=key;run++;scrollTo({top:0,behavior:'instant'});
  document.querySelectorAll('.nav a').forEach(a=>a.dataset.r===p[0]?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  try{if(!p[0])home();else if(p[0]==='ders')p[1]?lesson(p[1],p[2]):lessons();else if(p[0]==='sinav')p[1]?exam(p[1]):examList();else if(p[0]==='deneme')p[1]?mock(+p[1]):mocks();else if(p[0]==='kitap')book(p[1]);else if(p[0]==='proje')p[1]?labPage(p[1]):labs();else if(p[0]==='tahmin')predict();else nf()}
  catch(e){console.error(e);M.innerHTML='<div class="eh"><h1>This page could not be loaded</h1><p><a href="#/">Back to the home page</a></p></div>'}
  pill();const h=M.querySelector('h1');document.title=(h&&p[0]?h.textContent+' | ':'')+'EE 497 Final';
}
if('scrollRestoration'in history)history.scrollRestoration='manual';
addEventListener('hashchange',route);
const tb=document.getElementById('theme'),R=document.documentElement,lt=()=>{tb.textContent=R.dataset.theme==='dark'?'Light':'Dark';tb.setAttribute('aria-label',tb.textContent+' theme')};lt();
tb.onclick=()=>{R.dataset.theme=R.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('ee497-theme',R.dataset.theme)}catch(e){}lt()};
route();
})();
