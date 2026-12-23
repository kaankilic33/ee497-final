/* Yönlendirme ve sayfalar */
(function(){
const {el,esc,inl,md}=EE,M=document.getElementById('main');let run=0;
const byId=id=>EE.lessons.find(l=>l.id==id);
const done=id=>EE.getScore(id)>=1;
const prog=L=>{const a=[...EE.secIds(L),...EE.exIds(L)];return a.length?a.filter(done).length/a.length:0};
const qid=(x,i)=>'x.'+x.id+'.'+i;
const got=x=>x.p.reduce((a,p,i)=>a+p.pt*EE.getScore(qid(x,i)),0),tried=x=>x.p.some((p,i)=>qid(x,i)in(EE.store.q||{}));
const n1=v=>(Math.round(v*10)/10).toString().replace('.',',');
const typ=x=>[...new Set(x.p.map(p=>EE.typeName[p.t]))].join(', ');
const badge=x=>x.c?'C kodu var':'Sözel';
const ttl=x=>LG()==='en'?x.t:x.tt||x.t;
const kod=L=>L.nc?'<span class="nocode">Kod sorusu yok, sözel çalış</span>':`<span class="yescode">${L.id===10?'Kod çıkabilir (Simulink hariç)':'Kod çıkabilir'}</span>`;
const lab=id=>EE.labs.find(x=>x.id===id),labP=l=>{const a=EE.labIds(l);return a.length?a.filter(done).length/a.length:0};


const TRK=[['Buradan başla','Elektronik ya da kod hakkında hiçbir şey bilmediğini varsayar. Yarım saatte bütün dersin dilini öğrenirsin.',[0]],['C ve donanım temelleri','C’yi hiç bilmiyorsan buradan. Sonraki derslerdeki her kod bunların üstüne kurulu.',[4,5,6]],['Haberleşme ve yazılım mimarisi','Çipler nasıl konuşur, kod nasıl katmanlanır, görevler nasıl paylaşılır.',[7,8,9]],['Kontrol, model ve güvenlik','Motoru döndüren hesap, onu üreten model ve işler ters gidince olanlar.',[10,11,12,14]]];
const card=L=>{const p=Math.round(prog(L)*100),sd=EE.secIds(L).filter(done).length,q=EE.exIds(L),qd=q.filter(done).length;return`<a class="lcard ${p===100?'full':''}" href="#/ders/${L.id}" style="--lc:var(--${L.w})"><span class="art"><b>${L.id}</b>${EE.glyph(L.id)}</span><span class="tx"><strong>${L.title}</strong><span class="sm">${L.sub}</span><span class="bar"><i style="width:${p}%"></i></span><span class="st">${sd}/${L.sec.length} durak, ${qd}/${q.length} soru${L.nc?', kod yok':''}</span></span></a>`};
const map=()=>TRK.map(t=>`<section class="trk"><h2>${t[0]}</h2><p>${t[1]}</p><div class="cards">${t[2].map(byId).filter(Boolean).map(card).join('')}</div></section>`).join('');
const nextStop=()=>{const l=EE.store.last;if(l){const m=l.match(/^#\/ders\/(\d+)\/?(\w*)/),L=m&&byId(m[1]);if(L){const s=L.sec.find(x=>x.id===m[2]);return[l,`Ders ${L.id}: ${s?s.t:m[2]==='antrenman'?'Antrenman':L.title}`]}}return['#/ders/'+EE.lessons[0].id,'Ders '+EE.lessons[0].id+': '+EE.lessons[0].title]};
function home(){
  const nq=EE.lessons.reduce((a,l)=>a+EE.exIds(l).length,0),x=EE.xp(),r=EE.rank(x),n=nextStop(),fresh=!EE.store.last;
  const wave=ph=>{let d='';for(let i=0;i<=240;i++){const t=i/240*1200,y=30+20*Math.sin(t/1200*Math.PI*26+ph);d+=(i?'L':'M')+t.toFixed(1)+' '+y.toFixed(1)}return d};
  M.innerHTML=`<div class="home"><section class="hero"><svg class="busw" viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true"><path class="p2" d="${wave(Math.PI)}"/><path class="p1" d="${wave(0)}"/></svg>
  <div class="hg2"><div><h1>EE 497 finaline sıfırdan hazırlan</h1><p class="lead">Hiç bilmiyorsan sorun değil. Her durak önce kelimeleri öğretir, sonra kart kart anlatır, arada sorar. Altı noktalı bir kelimeye dokunursan ne demek olduğunu görürsün. ${EE.lessons.length} ders, ${nq} alıştırma, hocanın projelerinden ${EE.labs.length} laboratuvar, ${EE.exam.length} hikâyeli sınav sorusu.</p><div class="cta"><a href="${n[0]}">${fresh?'İlk dersten başla':'Devam et'}</a><a href="#/sinav">Sınav sorularına geç</a></div></div>
  <div class="pcard"><div class="ring" style="--p:${r.f*100}"><span>${x}<small>puan</small></span></div><div><b>${r.t}</b><p>${r.next?`${r.next} olmana ${r.left} puan kaldı.`:'En üst seviyedesin.'}</p><p class="nx">Sırada: ${n[1]}</p><p>${EE.streak()>1?EE.streak()+' gündür üst üste çalışıyorsun.':'Yarın da gelirsen serin başlar.'}</p></div></div></div></section>
  <section class="ann"><div><h2>Hoca ne dedi, ne yapmalı?</h2><p>Duyuruya göre bu dört konudan <strong>kod sorusu yok</strong>: AUTOSAR, model-based design, ASW–BSW integration ve Simulink’e giriş. Kalan her konudan kod gelebilir. Hoca ayrıca LMS’teki <strong>MPLAB projelerine</strong> bakmanı öneriyor.</p></div><div class="annl"><a href="#/tahmin"><strong>Soru nereden gelir?</strong><span>Ders ders tahmin ve beklenen soru kalıbı</span></a><a href="#/proje"><strong>Proje laboratuvarı</strong><span>Hocanın kodunu satır satır çalıştır</span></a></div></section>
  ${map()}
  <div class="two"><section><h2>Vaktin azsa önce bunlar</h2><ul class="must">${[['Pointer’lar: & ve *','#/ders/5/pointer','C’nin anahtarı'],['Timer ve interrupt','#/ders/6/isr','kod + “sorun ne?”'],['Mutex ve lost update','#/ders/9/mutex','önceki sınavda çıktı'],['Güvenli queue: 7 şart','#/ders/9/queue','kod + sözel'],['Proje: üç işi tek timer’la','#/proje/gorev','kod'],['Bit maskeleri','#/ders/4/bit','kod'],['CAN arbitration ve CRC','#/ders/7/hat','hesap'],['Struct ve union','#/ders/5/struct','kod'],['ASIL, FTTI, safe state','#/ders/14/iso','senaryo'],['PID: Ki neden var?','#/ders/10/ornek','hesap + kod'],['AUTOSAR katmanları','#/ders/8/katman','şema, sözel'],['45 V hikâyesi','#/sinav/buck-over','sözel']].map(m=>`<li><a href="${m[1]}"><span>${m[0]}</span><span>${m[2]}</span></a></li>`).join('')}</ul></section>
  <section><h2>Nasıl çalışmalı?</h2>${md('1. **Ders 0’dan başla.** ECU, pin, register, bit… Sonraki her şey bunların üstünde.\n2. **Kartları sırayla geç.** Bilmediğin kelimeye dokun, kod satırına dokun; ikisi de Türkçe açıklanır.\n3. **Ders bitince Antrenman’a gir.** Kolay, orta, zor diye ilerler.\n4. **Projeler’de Step Over de.** Hocanın kodu satır satır çalışır, değişkenleri izlersin.\n5. **Sorular’da hikâyeyi oku, kâğıda çöz.** C yazamıyorsan **Yardım al** de: C koçu yazdığın kodu okur, sıradaki satırı buldurur.\n6. **Deneme sınavını süre tutarak yap.** Sınavda da Açık kitap sayfasındaki slayt numaralarını kullan.')}<p class="tr">Ders 0 hazırlıktır, notlarda yoktur. Ders 2 ve 3 kısa olduğu için doğrudan Sorular bölümünde. 13 numaralı ders notların arasında yoktu.</p></section></div></div>`;
}
/* derste gösterilmeyen slayt görsellerini sayfa numarasına göre bölümlere dağıt */
const pagesOf=r=>{const o=[];r.replace(/^L\d+ s\./,'').split(/,\s*/).forEach(x=>{const m=x.match(/(\d+)(?:[–-](\d+))?/);if(m)for(let i=+m[1];i<=+(m[2]||m[1]);i++)o.push(i)});return o};
const imgsOf=(b,u)=>b.forEach(x=>{if(x.img)u.add(x.img);if(x.hot)u.add(x.hot);if(x.imgs)x.imgs.forEach(i=>u.add(i[0]));if(x.more)imgsOf(x.b,u)});
const extra=L=>{const used=new Set;L.sec.forEach(s=>imgsOf(s.b,used));const R={};Object.keys(EE_SIZES).filter(k=>k.split('-')[0]==L.id&&!used.has(k)).map(k=>+k.split('-')[1]).sort((a,b)=>a-b).forEach(n=>{let best=L.sec[0],d=1e9;L.sec.forEach(s=>pagesOf(s.r).forEach(q=>{const v=Math.abs(q-n)+(q>n?.5:0);if(v<d){d=v;best=s}}));(R[best.id]=R[best.id]||[]).push(n)});return R};
const strip=(L,cur)=>`<nav class="strip" aria-label="Ders ${L.id} durakları" style="--lc:var(--${L.w})"><a href="#/ders/${L.id}" class="${cur?'':'on'}"><b>Ders ${L.id}</b></a>${L.sec.map((s,i)=>`<a href="#/ders/${L.id}/${s.id}" class="${cur===s.id?'on':''} ${done(`s.${L.id}.${s.id}`)?'ok':''}"${cur===s.id?' aria-current="step"':''}><i>${done(`s.${L.id}.${s.id}`)?'✓':i+1}</i>${s.t}</a>`).join('')}<a href="#/ders/${L.id}/antrenman" class="tr2 ${cur==='antrenman'?'on':''}"${cur==='antrenman'?' aria-current="step"':''}>Antrenman</a></nav>`;
const center=()=>{const a=M.querySelector('.strip .on'),n=a&&a.parentElement;if(n)n.scrollLeft=a.offsetLeft-n.clientWidth/2+a.offsetWidth/2};
function overview(L){
  const pj=EE.labs.filter(x=>x.l===L.id),q=EE.exIds(L),qd=q.filter(done).length,rel=EE.exam.filter(x=>x.l.includes(L.id));const nx=L.sec.find(s=>!done(`s.${L.id}.${s.id}`));
  M.innerHTML=`<header class="lhero" style="--lc:var(--${L.w})"><div><p class="num">Ders ${L.id}</p><h1>${L.title}</h1><p>${L.sub}</p><p class="kd">${kod(L)}</p><a class="go" href="#/ders/${L.id}/${nx?nx.id:'antrenman'}">${nx?(nx===L.sec[0]?'Başla':'Devam et: '+nx.t):'Antrenmana geç'}</a></div>${EE.glyph(L.id)}</header>
  <div class="path" style="--lc:var(--${L.w})">${L.sec.map((s,i)=>{const d=done(`s.${L.id}.${s.id}`);return`<a href="#/ders/${L.id}/${s.id}" class="${d?'ok':''} ${s===nx?'cur':''}"><i>${d?'✓':i+1}</i><span><strong>${s.t}</strong><span>${s.h||''}</span></span></a>`}).join('')}<a class="last" href="#/ders/${L.id}/antrenman"><i>?</i><span><strong>Antrenman</strong><span>${q.length} soru, kolaydan zora. ${qd?qd+' tanesini çözdün.':'Durakları bitirince burada pekiştir.'}</span></span></a></div>
  ${pj.length?`<section class="rel"><h2>Hocanın projeleri</h2><div class="elist">${pj.map(prow).join('')}</div></section>`:''}
  <section class="rel"><h2>Bu dersten sınav soruları</h2><div class="elist">${rel.map(row).join('')}</div></section>`;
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
  (Z.a||[]).forEach((x,i)=>C.push({f:()=>[typeof x==='string'?el(`<div class="zr"><span class="tag">Sıfırdan</span>${md(x)}</div>`):EE.block(x,bid('a'+i))],q:!!(x.mini||x.sort)}));
  const yani=i=>Z.y&&Z.y[i]?[el(`<div class="yani"><span class="tag">Yani?</span>${md(Z.y[i])}</div>`)]:[];
  let pend=[];const flush=()=>{if(pend.length){const p=pend;pend=[];C.push({f:()=>p.flatMap(x=>x())})}};
  s.b.forEach((x,i)=>{const mk=()=>[EE.block(x,bid(i)),...yani(i)];
    if(typeof x==='string'){pend.push(mk);return}
    if((x.fix||x.more)&&!pend.length&&C.length){const c=C[C.length-1],f=c.f;c.f=()=>[...f(),...mk()];return}
    const p=pend;pend=[];C.push({q:!!(x.mini||x.sort),f:()=>[...p.flatMap(y=>y()),...mk()]})});
  flush();
  const X=extra(L)[s.id],n=L.sec[k+1],to=n?`#/ders/${L.id}/${n.id}`:`#/ders/${L.id}/antrenman`;
  C.push({end:1,f:()=>{const o=[el(`<div class="fin"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52"/><path d="M36 62L54 80L86 42"/></svg><div><h2>Durak bitti</h2><p>${done(sid)?'Bu durağı daha önce de tamamlamıştın. Tekrar iyidir.':'10 puan kazandın.'}</p></div></div>`)];
    if(Z.o)o.push(el(`<div class="ozt"><h3>Bu duraktan aklında kalması gereken</h3><ol>${Z.o.map(x=>`<li>${inl(x)}</li>`).join('')}</ol></div>`));
    o.push(el(`<div class="nextc"><a href="${to}"><small>Sıradaki</small><strong>${n?n.t:'Antrenman: '+EE.exIds(L).length+' soru'}</strong><span>${n?n.h||'':'Kolaydan zora doğru, istediğin yerde bırak.'}</span></a></div>`));
    if(X&&X.length)o.push(el(`<details class="more"><summary>Bu bölümün diğer slaytları (${X.length})</summary><div class="gal">${X.map(n=>EE.fig(L.id+'-'+n,'Ders '+L.id+', slayt '+n)).join('')}</div></details>`));return o}});
  return C};
function deck(L,s,k){
  EE.resetFlip();const key=L.id+'.'+s.id,sid='s.'+key,C=cardsOf(L,s,k),N=C.length,P=EE.store.pos||(EE.store.pos={}),all=!!EE.store.all;let i=Math.min(P[key]||0,N-1);if(done(sid)&&i===N-1)i=0;
  M.innerHTML=`<div class="dk" style="--lc:var(--${L.w})"><header class="lsh"><a class="btn" href="#/ders/${L.id}">Ders ${L.id}</a><div class="segs" role="progressbar" aria-label="Durakta ilerleme" aria-valuemin="1" aria-valuemax="${N}">${C.map(()=>'<i></i>').join('')}</div><button type="button" class="btn alt">${all?'Kart kart göster':'Tek sayfada göster'}</button></header><div class="lst"><p>${k+1}. durak, toplam ${L.sec.length}${s.nc||L.nc?'. Kod sorusu yok, sözel çalış':''}</p><h1>${s.t}</h1><p class="lh">${s.h||''}</p></div><div class="deck"></div><nav class="lsn" aria-label="Kartlar"><button type="button" class="btn" data-a="p">Geri</button><span></span><button type="button" class="btn pri" data-a="n">Devam</button></nav></div>`;
  const D=M.querySelector('.deck'),W=M.querySelector('.dk'),bp=W.querySelector('[data-a=p]'),bn=W.querySelector('[data-a=n]'),sg=W.querySelector('.segs'),nodes=[];
  const get=j=>nodes[j]||(nodes[j]=(()=>{const c=el('<div class="kart" tabindex="-1"></div>');C[j].f().forEach(x=>c.append(x));return c})());
  W.querySelector('.alt').onclick=()=>{EE.store.all=!all;EE.save();deck(L,s,k);scrollTo({top:0})};
  if(all){C.forEach((c,j)=>D.append(get(j)));W.classList.add('all');const z=get(N-1).querySelector('.nextc a');z.addEventListener('click',()=>EE.win(sid,1,z));return}
  const lbl=()=>{const c=C[i],a=c.q&&!get(i).querySelector('.mini.done')&&!get(i).querySelector('.mr>*');bn.textContent=a?'Sonra çözerim':'Devam';bn.classList.toggle('pri',!a)};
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
  const Q=EE.pr[L.id]||[],NM=['','Kolay','Orta','Zor'];let i=Q.findIndex(q=>!done(q.id));if(i<0)i=0;
  M.innerHTML=strip(L,'antrenman')+`<header class="band" style="--lc:var(--${L.w})"><span class="big">?</span><div><h1>Antrenman: Ders ${L.id}</h1><p>${L.title}. Cevabın doğru da olsa yanlış da olsa altında sebebi sıfırdan anlatılır.</p></div>${EE.glyph(L.id)}</header><div class="drill" style="--lc:var(--${L.w})"><div class="lv">${[1,2,3].map(v=>`<div><b>${NM[v]}</b><span class="n"></span><div class="dots">${Q.map((q,k)=>q.lv===v?`<button type="button" data-k="${k}" aria-label="Soru ${k+1}, ${NM[v]}">${k+1}</button>`:'').join('')}</div></div>`).join('')}</div><div class="cardq"></div><div class="dn"><button type="button" class="btn" data-a="p">Önceki</button><span class="cmb" aria-live="polite"></span><button type="button" class="btn pri" data-a="n">Sonraki soru</button></div><div class="rv"></div></div>`;
  center();const C=M.querySelector('.cardq'),D=M.querySelector('.drill'),cm=M.querySelector('.cmb');
  const dots=()=>{D.querySelectorAll('.dots button').forEach(b=>{const q=Q[b.dataset.k];b.classList.toggle('ok',done(q.id));b.classList.toggle('on',+b.dataset.k===i);b.classList.toggle('half',!done(q.id)&&q.id in(EE.store.q||{}))});D.querySelectorAll('.lv>div').forEach((d,v)=>{const a=Q.filter(q=>q.lv===v+1);d.querySelector('.n').textContent=a.filter(q=>done(q.id)).length+' / '+a.length});
    const w=Q.filter(q=>!done(q.id)&&q.id in(EE.store.q||{})).length;D.querySelector('.rv').innerHTML=w?`<p>Yanlış yapıp henüz düzeltmediğin <strong>${w} soru</strong> var. Bunları bitirmeden sınava girme.</p><button type="button" class="btn" data-a="w">Yanlışlarımı tekrar çöz</button>`:''};
  const show=foc=>{const q=Q[i];C.innerHTML='';const e=EE.exercise(q,{id:q.id,lab:`${i+1}. soru, ${NM[q.lv].toLowerCase()}`,onscore:f=>{dots();cm.textContent=f>=1?(EE.combo()>1?`${EE.combo()} doğru üst üste!`:'Güzel, devam.'):'';if(Q.every(x=>done(x.id)))cm.textContent='Bu dersin bütün sorularını bitirdin!'}});C.append(e.root);dots();cm.textContent='';D.querySelector('[data-a=p]').disabled=!i;D.querySelector('[data-a=n]').textContent=i<Q.length-1?'Sonraki soru':'Başa dön';
    if(foc){const y=D.getBoundingClientRect().top+scrollY-130+D.querySelector('.lv').offsetHeight;scrollTo({top:y,behavior:EE.anim()?'smooth':'instant'})}};
  D.addEventListener('click',e=>{const b=e.target.closest('.dots button,[data-a]');if(!b)return;if(b.dataset.k!=null)i=+b.dataset.k;else if(b.dataset.a==='p')i=Math.max(0,i-1);else if(b.dataset.a==='w'){const W=Q.map((q,k)=>k).filter(k=>!done(Q[k].id)&&Q[k].id in(EE.store.q||{}));i=W.find(k=>k>i)??W[0]}else i=(i+1)%Q.length;show(1)});
  if(Q.length)show();else C.innerHTML='<p>Bu ders için soru yok.</p>';
}
const row=x=>{const i=EE.exam.indexOf(x)+1;return`<a href="#/sinav/${x.id}"><span class="no">${i}</span><span><strong>${esc(ttl(x))}</strong><span class="d">${esc(x.tr||'')}</span></span><span class="p">Ders ${x.l.join(', ')}<br>${badge(x)}${tried(x)?`<b>${n1(got(x))} / 20</b>`:''}</span></a>`};

const prow=x=>{const p=labP(x);return`<a href="#/proje/${x.id}"><span class="no">${p>=1?'✓':EE.labs.indexOf(x)+1}</span><span><strong>${esc(x.t)}</strong><span class="d">${esc(x.h)}</span></span><span class="p">Ders ${x.l}${x.nc?'<br>Kod sorusu yok':''}${p&&p<1?`<b>%${Math.round(p*100)}</b>`:''}</span></a>`};
function labs(){M.innerHTML=`<div class="eh"><h1>Proje laboratuvarı</h1><p>Hoca LMS’teki MPLAB projelerine bakmanı ve kodun nasıl çalıştığını anlamanı öneriyor. MPLAB kurmana gerek yok: kodun önemli kısmı burada satır satır çalışıyor, değişkenler yanda değişiyor. Yorumdaki sayı ile kodun yaptığı bazen tutmuyor; onları da işaretledim.</p></div><div class="elist">${EE.labs.map(prow).join('')}</div>`}
function labPage(id){
  const x=lab(id);if(!x)return nf();const i=EE.labs.indexOf(x),n=EE.labs[i+1],p=EE.labs[i-1];EE.resetFlip();
  M.innerHTML=`<header class="band" style="--lc:var(--${x.w})"><span class="big">${i+1}</span><div><h1>${x.t}</h1><p>${x.h}</p><p class="kd"><span class="src">${esc(x.f)}</span></p></div>${EE.glyph(x.l)}</header><div class="flow" style="--lc:var(--${x.w})"><div class="wire" aria-hidden="true"><i></i></div></div>`;
  const F=M.querySelector('.flow'),add=adder(F);x.b.forEach((b,k)=>add(EE.block(b,`lab.${x.id}.${k}`)));
  add(el(`<div class="nextc"><p>Bu projenin konusu: <a href="#/ders/${x.l}">Ders ${x.l}</a></p>${n?`<a href="#/proje/${n.id}"><small>Sıradaki proje</small><strong>${n.t}</strong><span>${n.h}</span></a>`:`<a href="#/sinav"><small>Projeler bitti</small><strong>Sınav sorularına geç</strong><span>Birçoğu bu projelerden türetildi.</span></a>`}${p?`<a class="bk2" href="#/proje/${p.id}">Önceki: ${p.t}</a>`:''}</div>`));
  spyOn(F);
}
function predict(){
  const H=['','Kısa soru olarak','Olası','Çok olası'],q=id=>EE.exam.find(x=>x.id===id);
  M.innerHTML=`<div class="eh"><h1>Soru nereden gelir?</h1><p>Hocanın duyurusunu, slaytları, projeleri ve önceki sınav hakkında anlatılanları yan yana koydum. Bu bir <strong>tahmin</strong>; hiçbir konuyu tamamen atlama.</p></div>
  <div class="two pt"><section><h2>Kod gelebilir</h2><p>C ve I/O (Ders 4–6), haberleşme (7), FreeRTOS (9), PID (10), fonksiyonel güvenlik (14).</p></section><section><h2>Kod gelmez, sözel gelir</h2><p>AUTOSAR (8), Simulink’e giriş (10’un sonu), model-based design (11), ASW–BSW integration (12).</p></section></div>
  <div class="heat">${EE.predict.map(p=>`<article class="h${p.h}"><header><h2>${p.t}</h2><span class="lvx"><i></i><i></i><i></i>${H[p.h]}</span></header><p>${inl(p.why)}</p><p><strong>Nasıl sorar?</strong> ${inl(p.form)}</p><p class="hl"><span class="${p.kod?'yescode':'nocode'}">${p.kod?'Kod çıkabilir':'Yalnızca sözel'}</span>${byId(p.l)?`<a class="btn" href="#/ders/${p.l}">Ders ${p.l}</a>`:''}${p.q.map(i=>`<a class="btn" href="#/sinav/${i}">${esc(ttl(q(i)))}</a>`).join('')}</p></article>`).join('')}</div>
  <section class="rel"><h2>Hocanın soru kalıbı</h2>${md('Öğrencilerin anlattığına göre hoca şöyle soruyor: “Bir uygulamada şu sorun var. Sebebi ne? Nasıl önlenir?” Cevabını hep aynı dört adımla kur:\n\n1. **Belirti:** Ne görülüyor? (Hız göstergesi donmuş.)\n2. **Sebep:** Teknik adıyla söyle. (portMAX_DELAY ile sonsuz bekleme.)\n3. **Önlem:** Mekanizmayı adıyla yaz. (Timeout + fallback + hata bayrağı.)\n4. **Neden işe yarar?** Tek cümle. (Gönderici sussa bile alıcı 200 ms’de fark eder.)')}</section>`;
}
function lessons(){M.innerHTML=`<div class="eh"><h1>Dersler</h1><p>Hiç bilmiyorsan Ders 0’dan başla, sonrası notlardaki sırayla. Bir derse gir, duraklarını geç, sonunda antrenmanını yap.</p></div>${map()}`}

function examList(){
  M.innerHTML=`<div class="eh"><h1>Çıkabilecek sınav soruları</h1><p>Her soru bir hikâye: bir şirkette, bir araçta ya da laboratuvarda bir şey ters gitmiş ve senden çözmeni istiyorlar. Her soru 20 puan. Türkçe okuyabilir ya da sınavdaki gibi İngilizceye çevirebilirsin. Bunlar tahmindir, gerçek sınavdan alınmadı. <a href="#/tahmin">Soru nereden gelir?</a></p></div><div class="fil"></div><div class="elist"></div>`;
  const F=M.querySelector('.fil'),E=M.querySelector('.elist');let f='all';const O=[['all','Hepsi'],['c','C kodlu'],['v','Sözel'],['p','Projelerden'],...[2,3,...EE.lessons.map(l=>l.id)].map(l=>[l,'Ders '+l])];
  const up=()=>{[...F.children].forEach((b,i)=>b.classList.toggle('on',O[i][0]===f));E.innerHTML=EE.exam.filter(x=>f==='all'||(f==='c'?x.c:f==='v'?!x.c:f==='p'?x.k==='proje':x.l.includes(f))).map(row).join('')};
  O.forEach(o=>F.append(EE.btn(o[1],()=>{f=o[0];up()})));up();
}
const LG=()=>EE.store.en?'en':'tr';
const langs=on=>{const d=el('<div class="lang" role="group" aria-label="Soru dili"></div>');[['tr','Türkçe'],['en','İngilizce (sınavdaki gibi)']].forEach(o=>d.append(EE.btn(o[1],()=>{EE.store.en=o[0]==='en';EE.save();on()},LG()===o[0]?'on':'')));return d};
const part=p=>LG()==='en'||!p.qt?p:{...p,q:p.qt,o:p.ot||p.o};
function exam(id){
  const x=EE.exam.find(q=>q.id===id);if(!x)return nf();const i=EE.exam.indexOf(x);
  M.innerHTML=`<div class="eq"><article class="paper"><header><span>EE 497 Final</span><span>Soru ${i+1}</span><span>20 puan</span></header><h1>${esc(ttl(x))}</h1><div class="lg"></div><div class="stem">${md(LG()==='en'?x.s:x.st||x.s)}</div></article><p class="tr">Takılırsan her sorunun altındaki <strong>Yardım al</strong> düğmesine bas; adım adım yol gösterir. Örnek cevaplar İngilizce, çünkü sınavda İngilizce yazacaksın.</p><div class="qs"></div></div>`;
  M.querySelector('.lg').append(langs(()=>exam(id)));
  const Q=M.querySelector('.qs');
  x.p.forEach((p,k)=>Q.append(EE.exercise(part(p),{id:qid(x,k),lab:'abcdef'[k]+')'}).root));
  Q.append(el(`<p class="tr">Konu anlatımı: ${x.l.map(l=>byId(l)?`<a href="#/ders/${l}">Ders ${l}</a>`:`Ders ${l} (yalnızca notlarda)`).join(', ')}</p>`));
  const p=EE.exam[i-1],n=EE.exam[i+1];M.append(el(`<div class="pn"><span>${p?`<a class="btn" href="#/sinav/${p.id}">Önceki</a>`:''}</span><a class="btn" href="#/sinav">Liste</a><span>${n?`<a class="btn pri" href="#/sinav/${n.id}">Sonraki</a>`:''}</span></div>`));
}
function mocks(){
  const best=EE.store.mock||{};
  M.innerHTML=`<div class="eh"><h1>Deneme sınavı</h1><p>Beş soru, 100 puan, 100 dakika. İpucu ve kontrol düğmesi yok; bitirince hepsi birden puanlanır. Kısa cevapları örnek cevapla karşılaştırıp kendin işaretlersin. Gerçek sınavın süresini bilmiyoruz, süreyi buna göre düşün.</p></div><div class="elist">${EE.mocks.map((m,i)=>`<a href="#/deneme/${i+1}"><span class="no">${i+1}</span><span><strong>${m.t}</strong><span class="d">${m.d}</span></span><span class="p">100 puan${best[i]!=null?`<b>En iyi ${n1(best[i])}</b>`:''}</span></a>`).join('')}</div>`}
function mock(i){
  const m=EE.mocks[i-1];if(!m)return nf();
  M.innerHTML=`<div class="clock"><b>100:00</b><span>${m.t}</span><button class="btn pri" type="button">Sınavı bitir</button></div><div class="out"></div>`;
  const ex=[],t0=Date.now(),ck=M.querySelector('.clock b'),out=M.querySelector('.out');let done=false;
  m.q.forEach((id,k)=>{const x=EE.exam.find(q=>q.id===id);const s=el(`<section class="sec" style="max-width:900px"><h2>${k+1}. ${esc(ttl(x))}</h2><span class="ref">20 puan</span><div class="stem">${md(LG()==='en'?x.s:x.st||x.s)}</div></section>`);x.p.forEach((p,j)=>{const e=EE.exercise(part(p),{id:null,lab:'abcdef'[j]+')',mock:true});ex.push(e);s.append(e.root)});out.append(s)});
  const fr=ex.map(()=>0);const show=()=>{const t=ex.reduce((a,e,j)=>a+fr[j]*e.q.pt,0);ck.textContent=n1(t)+' / 100';const b=EE.store.mock||(EE.store.mock={});if(!(b[i-1]>=t)){b[i-1]=t;EE.save()}};
  const fin=()=>{if(done)return;done=true;ex.forEach((e,j)=>{fr[j]=e.finish(f=>{fr[j]=f;show()})});show();const b=M.querySelector('.clock button');b.replaceWith(el('<span>Kısa cevaplarda kutucukları işaretle, puan güncellenir.</span>'),el('<a class="btn" href="#/deneme">Denemelere dön</a>'));scrollTo({top:0})};
  M.querySelector('.clock button').onclick=e=>{const b=e.currentTarget;if(b.dataset.c)return fin();b.dataset.c=1;b.textContent='Emin misin? Bitir';setTimeout(()=>{if(!done&&b.isConnected){delete b.dataset.c;b.textContent='Sınavı bitir'}},4000)};
  EE.loop(M.firstElementChild,()=>{if(done)return;const s=Math.max(0,6000-Math.floor((Date.now()-t0)/1000));ck.textContent=String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');if(!s)fin()},500);
}
const TERM=EE.G.map(g=>[g.t,g.d,g.e||'']).sort((a,b)=>a[0].localeCompare(b[0],'tr'));
function book(tab){
  tab=tab||'sorun';const T={sorun:'Belirti → çözüm',c:'C kalıpları',sozluk:'Sözlük',slayt:'Slayt hataları'};
  M.innerHTML=`<div class="eh"><h1>Açık kitap</h1><p>Sınavda notlar yanında olacak; asıl mesele doğru slaytı hızlı bulmak. Belirtiyi ara, slayt numarasını gör.</p></div><div class="fil">${Object.entries(T).map(([k,v])=>`<a class="btn ${k===tab?'on':''}" href="#/kitap/${k}">${v}</a>`).join('')}</div><input class="in srch" type="search" placeholder="Ara: overshoot, pull-up, reset…" aria-label="Ara"><div class="r"></div>`;
  const R=M.querySelector('.r'),I=M.querySelector('.srch');R.className='';const B=EE.book;
  const nrm=s=>s.toLocaleLowerCase('tr').replace(/ı/g,'i').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  const tb=(h,r)=>r.length?`<div class="tw"><table><thead><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${r.map(x=>`<tr>${x.map((c,i)=>`<td${i===x.length-1?' style="white-space:nowrap"':''}>${esc(c)||'–'}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:'<p style="margin-top:20px">Eşleşme yok. Daha kısa bir kelime dene.</p>';
  const up=()=>{const q=nrm(I.value.trim()),f=a=>a.filter(r=>!q||nrm(r.join(' ')).includes(q));
    R.innerHTML=tab==='sorun'?tb(['Belirti / ihtiyaç','Sebep','Çözüm','Slayt'],f(B.ps)):tab==='sozluk'?'<h2 style="margin-top:22px">Sade sözlük</h2><p>Sitede altı noktalı görünen kelimelerin hepsi.</p>'+tb(['Terim','Ne demek?','Şöyle düşün'],f(TERM).sort((a,b)=>q?nrm(b[0]).includes(q)-nrm(a[0]).includes(q):0)).replace(/ style="white-space:nowrap"/g,'')+'<h2 style="margin-top:34px">Slayt sözlüğü</h2><p>Hangi terim hangi slaytta, sınavda hızlı bulmak için.</p>'+tb(['Terim','Anlamı','Slayt'],f(B.gl)):tab==='slayt'?'<p style="margin-top:18px">Notlarda gördüğüm tutarsızlıklar. Emin olmak istersen hocaya sor.</p>'+tb(['Not','Slayt'],f(B.fx).map(x=>[x[1],x[0]])):f(B.cc).map(c=>EE.codeBox(c[1],`${c[0]} (${c[2]})`)).join('')||'<p>Eşleşme yok.</p>'};I.oninput=up;up();
}
const nf=()=>{M.innerHTML='<div class="eh"><h1>Sayfa bulunamadı</h1><p><a href="#/">Ana sayfaya dön</a></p></div>'};
let prev='';
const pill=()=>{const a=document.getElementById('xp');if(a){const x=EE.xp(),r=EE.rank(x);a.innerHTML=`<i style="--p:${r.f*100}"></i>${x} puan`;a.title=r.t}};document.addEventListener('ee:score',pill);
function route(){
  const p=(location.hash.replace(/^#\/?/,'')||'').split('/');const key=p.slice(0,2).join('/');
  prev=key;run++;scrollTo({top:0,behavior:'instant'});
  document.querySelectorAll('.nav a').forEach(a=>a.dataset.r===p[0]?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  try{if(!p[0])home();else if(p[0]==='ders')p[1]?lesson(p[1],p[2]):lessons();else if(p[0]==='sinav')p[1]?exam(p[1]):examList();else if(p[0]==='deneme')p[1]?mock(+p[1]):mocks();else if(p[0]==='kitap')book(p[1]);else if(p[0]==='proje')p[1]?labPage(p[1]):labs();else if(p[0]==='tahmin')predict();else nf()}
  catch(e){console.error(e);M.innerHTML='<div class="eh"><h1>Bu sayfa yüklenemedi</h1><p><a href="#/">Ana sayfaya dön</a></p></div>'}
  pill();const h=M.querySelector('h1');document.title=(h&&p[0]?h.textContent+' | ':'')+'EE 497 Final';
}
if('scrollRestoration'in history)history.scrollRestoration='manual';
addEventListener('hashchange',route);
const tb=document.getElementById('theme'),R=document.documentElement,lt=()=>{tb.textContent=R.dataset.theme==='dark'?'Açık':'Koyu';tb.setAttribute('aria-label',tb.textContent+' temaya geç')};lt();
tb.onclick=()=>{R.dataset.theme=R.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('ee497-theme',R.dataset.theme)}catch(e){}lt()};
route();
})();
