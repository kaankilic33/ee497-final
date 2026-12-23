/* C koçu: kodu okur, sıradaki adımı bulur, üç basamakta yardım eder. Satır okuyucu: bir C satırını Türkçeye çevirir. */
(function(){
'use strict';
const {el,esc,inl,md,hl}=EE,nc=EE.normCode;
/* ---------- C satırını Türkçe oku ---------- */
const T={uint8_t:'0–255 arası tam sayı',int8_t:'−128…127 arası tam sayı',uint16_t:'0–65 535 arası tam sayı',int16_t:'−32 768…32 767 arası tam sayı',uint32_t:'büyük, eksisiz tam sayı',int32_t:'büyük tam sayı',int:'tam sayı',char:'tek karakter (1 bayt)',float:'virgüllü sayı',double:'virgüllü sayı',bool:'doğru/yanlış',long:'büyük tam sayı',TickType_t:'tick sayısı',QueueHandle_t:'queue’nun kimliği',SemaphoreHandle_t:'mutex/semaphore kimliği',TaskHandle_t:'görevin kimliği'};
const TY=Object.keys(T).join('|');
const strip1=s=>{s=s.trim();while(s[0]==='('&&s.endsWith(')')){let d=0,i=0;for(;i<s.length;i++){if(s[i]==='(')d++;if(s[i]===')'&&!--d)break}if(i!==s.length-1)break;s=s.slice(1,-1).trim()}return s};
const splitTop=(s,op)=>{const o=[];let d=0,p=0;for(let i=0;i<s.length;i++){if('(['.includes(s[i]))d++;if(')]'.includes(s[i]))d--;if(!d&&s.startsWith(op,i)){o.push(s.slice(p,i));p=i+op.length;i=p-1}}o.push(s.slice(p));return o};
const FN=[[/^xSemaphoreTake\((\w+),\s*(.*)\)$/,(a,b)=>`anahtarı ([[${a}]]) alabildiysen (${sure(b)})`],[/^xQueueReceive\((\w+),\s*&?(\w+),\s*(.*)\)$/,(a,b,c)=>`[[${a}]] kuyruğundan veri gelip [[${b}]] içine konduysa (${sure(c)})`],[/^xQueueSend\w*\((\w+),\s*&?(\w+),\s*(.*)\)$/,(a,b,c)=>`[[${b}]] kuyruğa konabildiyse (${sure(c)})`]];
const sure=b=>/portMAX/.test(b)?'sonsuza dek bekler, tehlikeli':b.trim()==='0'?'hiç beklemeden':`en çok [[${b}]] bekler`;
const cond=c=>{c=strip1(c);{const m=c.match(/^(.*\))\s*(==|!=)\s*(pdPASS|pdTRUE|pdFALSE|pdFAIL)$/);if(m)for(const[r,f]of FN){const k=m[1].match(r);if(k){const ok=(m[2]==='==')===/PASS|TRUE/.test(m[3]);return ok?f(...k.slice(1)):f(...k.slice(1)).replace('alabildiysen','**alamadıysan**').replace('konduysa','**konmadıysa**').replace('konabildiyse','**konamadıysa**')}}}let a=splitTop(c,'||');if(a.length>1)return a.map(cond).join(' **ya da** ');a=splitTop(c,'&&');if(a.length>1)return a.map(cond).join(' **ve** ');
  if(/^!(?!=)/.test(c))return`[[${c.slice(1).trim()}]] yanlışsa (0 ise)`;
  for(const[o,t]of[['==','eşitse'],['!=','eşit değilse'],['>=','büyük ya da eşitse'],['<=','küçük ya da eşitse'],['>','büyükse'],['<','küçükse']]){const p=splitTop(c.replace(/->/g,'\u0001').replace(/<<|>>/g,m=>m==='<<'?'\u0002':'\u0003'),o);if(p.length===2){const b=x=>x.replace(/\u0001/g,'->').replace(/\u0002/g,'<<').replace(/\u0003/g,'>>').trim();const n=/eşit/.test(t)&&o.length===2&&o[0]!=='>'&&o[0]!=='<';return`[[${b(p[0])}]], [[${b(p[1])}]] ${n?'değerine':'değerinden'} ${t}`.replace('değerinden büyük ya da eşitse','değerinden büyük ya da ona eşitse').replace('değerinden küçük ya da eşitse','değerinden küçük ya da ona eşitse')}}
  return`[[${c}]] sıfır değilse (doğruysa)`};
const oku=EE.oku=src=>{
  let s=src.replace(/\/\/.*$/,'').replace(/\/\*.*?\*\//g,'').trim(),m;if(!s)return'';
  if(/^#include/.test(s))return'Başka bir dosyayı buraya ekler. İçindeki isimleri ve fonksiyonları artık kullanabilirsin.';
  if(m=s.match(/^#define\s+(\w+)(\([^)]*\))?\s*(.*)$/))return m[2]?`[[${m[1]}]] adında bir kısayol tanımlar. Derlemeden önce, geçtiği yere sağdaki metin yapıştırılır.`:`Bundan sonra [[${m[1]}]] yazınca [[${m[3]||'1'}]] yazmış sayılırsın.`;
  if(/^#pragma config/.test(s))return'Çipin açılış ayarını seçer. Program değil, donanım ayarıdır.';
  if(/^#/.test(s))return'Derlemeden önce işlenen bir ayar satırı.';
  if(s==='}')return'Açılan bölüm burada bitiyor.';if(s==='{')return'Bölüm burada başlıyor.';if(s==='};')return'Tanım burada bitiyor. Sondaki noktalı virgül şart.';
  s=s.replace(/^\}\s*(?=else|while)/,'');
  if(m=s.match(/^(?:else\s+)?if\s*\((.*)\)\s*(\{?)(.*)$/)){let c=m[1],r=m[3];/* tek satırlık if: parantezi doğru yerde kapat */
    const st=s.indexOf('(');let d=0,i=st;for(;i<s.length;i++){if(s[i]==='(')d++;if(s[i]===')'&&!--d)break}c=s.slice(st+1,i);r=s.slice(i+1).replace(/^\s*\{?/,'').replace(/\}\s*$/,'').trim();
    return`${/^else/.test(s)?'Yukarıdaki tutmadıysa buna bak: ':''}Eğer ${cond(c)}${r&&r!==';'?`, şunu yap: ${low(oku(r))}`:', süslü parantezin içini çalıştır.'}`}
  if(/^else\b/.test(s)){const r=s.replace(/^else\s*\{?/,'').replace(/\}$/,'').trim();return r?`Koşul tutmadıysa: ${low(oku(r))}`:'Koşul tutmadıysa burası çalışır.'}
  if(m=s.match(/^for\s*\((.*?);(.*?);(.*)\)\s*\{?/)){if(!m[2].trim())return'Sonsuza dek tekrar et. Görevler ve ana döngü hiç bitmez.';return`Tekrar döngüsü. [[${m[1].trim()}]] ile başla, [[${m[2].trim()}]] doğru oldukça dön, her turun sonunda [[${m[3].replace(/\)\s*\{?.*$/,'').trim()}]] yap.`}
  if(m=s.match(/^while\s*\((.*)\)\s*(;|\{\s*\}|\{)?\s*$/)){if(m[2]&&m[2]!=='{')m[2]=';';if(/^(1|true)$/.test(m[1].trim()))return'Sonsuza dek tekrar et.';return m[2]===';'?`Burada bekle: ${cond(m[1])} olduğu yerde dön, bir şey yapma.`:`${cond(m[1])[0].toUpperCase()+cond(m[1]).slice(1)} içeriyi tekrar tekrar çalıştır.`}
  if(/^do\b/.test(s))return'Önce bir kez yap, koşula sonra bakacağız.';
  if(m=s.match(/^switch\s*\((.*)\)/))return`[[${m[1]}]] değerine bak ve aşağıda ona uyan [[case]] satırına atla.`;
  if(m=s.match(/^case\s+(.*?):\s*(.*)$/))return`Değer [[${m[1]}]] ise buradan devam et.${m[2]?' '+oku(m[2].split(';')[0]+';'):''}`;
  if(/^default/.test(s))return'Hiçbiri uymadıysa burası çalışır.';
  if(/^break/.test(s))return'Buradan çık. switch ya da döngü biter.';if(/^continue/.test(s))return'Bu turun kalanını atla, döngünün başına dön.';
  if(m=s.match(/^return\s*(.*?);/))return m[1]?`Fonksiyonu bitir ve sonucu ver: [[${m[1]}]].`:'Fonksiyonu burada bitir, sonuç yok.';
  if(m=s.match(/^(?:typedef\s+)?(struct|union|enum)\b/)&&/\{/.test(s)&&s.match(/(struct|union|enum)/))return{struct:'Birkaç bilgiyi tek pakette toplayan bir kalıp tanımlar.',union:'Üyeleri aynı bellek yerini paylaşan bir kalıp tanımlar.',enum:'Sayılara isim verir. İlki 0, sonrakiler birer artar.'}[m[1]];
  if(m=s.match(/^\}\s*(\w+);$/))return`Kalıp bitti, adı [[${m[1]}]]. Artık bu adla paket oluşturabilirsin.`;
  if((m=s.match(new RegExp('^('+TY+')\\s+([^()]*),(.*);$')))&&splitTop(s,',').length>1){const p=splitTop(s.slice(m[1].length,-1).trim(),',').map(x=>x.trim());return`Tek satırda ${p.length} kutu aç (${T[m[1]]}): ${p.map(x=>`[[${x}]]`).join(', ')}.`}
  if((m=s.match(/^(.+=)\s*([^=]+);$/))&&splitTop(s,'=').length>2&&!/[=!<>]=/.test(s))return`Hepsine birden [[${m[2]}]] koy: ${splitTop(m[1].slice(0,-1),'=').map(x=>`[[${x.trim()}]]`).join(', ')}.`;
  if(m=s.match(/^((?:static|const|extern|volatile)\s+)*(?:void|\w+)\s*\*?\s*(?:__interrupt\s*\([^)]*\)\s*)?(\w+)\s*\(([^)]*)\)\s*\{/))return/__interrupt/.test(s)?'Interrupt fonksiyonu başlıyor. Bunu sen çağırmazsın, donanım çağırır.':`[[${m[2]}]] adlı fonksiyon başlıyor.${m[3].trim()&&m[3].trim()!=='void'?` Dışarıdan aldığı bilgi: [[${m[3].trim()}]].`:' Dışarıdan bilgi almıyor.'}`;
  if(m=s.match(new RegExp('^((?:(?:static|const|volatile|extern|unsigned|signed)\\s+)*)('+TY+')\\s+(\\*?)\\s*(\\w+)\\s*(\\[[^\\]]*\\])?\\s*(?:=\\s*(.*?))?;'))){const q=m[1];
    return`${m[3]?`[[${m[4]}]] adında, bir adres tutan değişken (pointer)`:m[5]?`[[${m[4]}]] adında bir dizi: yan yana ${m[5].slice(1,-1)||'birkaç'} kutu`:`[[${m[4]}]] adında bir kutu aç (${T[m[2]]})`}${m[6]!==undefined?`${m[3]||m[5]?'. Başlangıç':', içine'} [[${m[6]}]]${m[3]||m[5]?'':' koy'}`:''}.${/static/.test(q)?' [[static]]: fonksiyon bitse de değeri kaybolmaz.':''}${/volatile/.test(q)?' [[volatile]]: her seferinde bellekten yeniden oku.':''}${/const/.test(q)?' [[const]]: değiştirilemez.':''}${/extern/.test(q)?' [[extern]]: aslı başka dosyada.':''}`}
  const A='([\\w.\\[\\]>*()+ -]+?)';
  if(m=s.match(/^(\+\+|--)?\s*([\w.\[\]>-]+?)\s*(\+\+|--)?;$/)&&(s.includes('++')||s.includes('--')))if(m=s.match(/^(?:(\+\+|--)\s*)?(\(?\*?[\w.\[\]>-]+?\)?)\s*(\+\+|--)?;$/))return`[[${m[2]}]] değerini bir ${(m[1]||m[3])==='++'?'artır':'azalt'}.`;
  if(m=s.match(/^(.+?)\s*\|=\s*(.*);$/))return`[[${m[1]}]] içinde yalnızca seçilen bitleri **1 yap** ([[${m[2]}]]), ötekilere dokunma.`;
  if(m=s.match(/^(.+?)\s*&=\s*~\s*(.*);$/))return`[[${m[1]}]] içinde yalnızca seçilen bitleri **0 yap** ([[${m[2]}]]), ötekilere dokunma.`;
  if(m=s.match(/^(.+?)\s*&=\s*(.*);$/))return`[[${m[1]}]] içinde yalnızca [[${m[2]}]] kalıbındaki bitleri bırak, gerisini sil.`;
  if(m=s.match(/^(.+?)\s*\^=\s*(.*);$/))return`[[${m[1]}]] içinde seçilen biti **tersine çevir** ([[${m[2]}]]): 0 ise 1, 1 ise 0.`;
  if(m=s.match(/^(.+?)\s*>>=\s*(.*);$/))return`[[${m[1]}]] bitlerini ${m[2]} basamak sağa kaydır.`;if(m=s.match(/^(.+?)\s*<<=\s*(.*);$/))return`[[${m[1]}]] bitlerini ${m[2]} basamak sola kaydır.`;
  if(m=s.match(/^(.+?)\s*\+=\s*(.*);$/))return`[[${m[1]}]] değerinin **üstüne ekle**: [[${m[2]}]].`;if(m=s.match(/^(.+?)\s*-=\s*(.*);$/))return`[[${m[1]}]] değerinden çıkar: [[${m[2]}]].`;
  if(/^xSemaphoreTake/.test(s))return'Anahtarı al. Başkasındaysa verilen süre kadar bekle.';if(/^xSemaphoreGive/.test(s))return'Anahtarı geri ver, sıradaki girebilsin.';
  if(m=s.match(/^vTaskDelay\s*\((.*)\);/))return`Görevi uyut: [[${m[1]}]]. Bu sırada işlemciyi başkası kullanır.`;if(/^vTaskStartScheduler/.test(s))return'Görevleri başlat. Bu satırdan normalde geri dönülmez.';
  if(/^CLRWDT|clrwdt/.test(s))return'Watchdog’a “yaşıyorum” de, sayacı sıfırla.';
  if(m=s.match(/^\*\s*(\w+)\s*=\s*(.*);$/))return`[[${m[1]}]] hangi adresi gösteriyorsa **oraya** [[${m[2]}]] yaz.`;
  if(m=s.match(/^([^=]+?)\s*=\s*([^=].*);$/)){const v=m[2].match(/^\(?(.+?)\)?\s*\?\s*(.+?)\s*:\s*(.+)$/);return v?`Eğer ${cond(v[1])} [[${m[1]}]] = [[${v[2]}]], değilse [[${v[3]}]].`:`Sağdaki değeri ([[${m[2]}]]) soldaki yere ([[${m[1].trim()}]]) koy.`}
  if(m=s.match(/^(\w+)\s*\((.*)\);$/))return`[[${m[1]}]] fonksiyonunu çalıştır${m[2].trim()?`, ona şunu ver: [[${m[2]}]]`:''}.`;
  return''};
/* satırda geçen zor işaretlerin kısa sözlüğü */
const NOT=[[/&\s*0xFF\b/i,'[[& 0xFF]]: yalnızca en alttaki 8 biti al'],[/>>\s*8\b/,'[[>> 8]]: üstteki baytı aşağı indir'],[/<<\s*8\b/,'[[<< 8]]: baytı bir üst sıraya taşı'],[/1u?\s*<<\s*\(?\w+/,'[[1 << n]]: yalnızca n numaralı bit 1 olan sayı'],[/\((?:u?int(?:8|16|32)_t|float|int)\)/,'[[(tip)]]: değeri önce o tipe çevir'],[/\w+->\w+/,'[[->]]: adresteki paketin içindeki alan'],[/\d\.\d*f\b/,'sondaki [[f]]: bu virgüllü bir sayı'],[/pdMS_TO_TICKS/,'[[pdMS_TO_TICKS]]: milisaniyeyi tick’e çevirir'],[/\babs\(/,'[[abs]]: eksi işaretini atar, fark hep artı olur'],[/%/,'[[%]]: bölmeden kalan']];
EE.okuNot=s=>NOT.filter(x=>x[0].test(s.replace(/\/\/.*$/,''))).map(x=>x[1]);
const low=t=>t?t[0].toLocaleLowerCase('tr')+t.slice(1):'';
/* ders içindeki kod kutuları: satıra dokun, Türkçesini oku */
document.addEventListener('click',e=>{const p=e.target.closest('.cb pre:not(.bug)');if(!p||e.target.closest('button,input,.gt')||!p.closest('main'))return;
  if(String(getSelection())) return;
  const r=document.createRange(),pos=document.caretPositionFromPoint?document.caretPositionFromPoint(e.clientX,e.clientY):document.caretRangeFromPoint(e.clientX,e.clientY);if(!pos)return;const n=pos.offsetNode||pos.startContainer,of=pos.offset??pos.startOffset;if(!p.contains(n))return;
  r.selectNodeContents(p);r.setEnd(n,of);const all=p.innerText.replace(/\u00a0/g,' '),idx=r.toString().split('\n').length-1,line=(p.textContent.split('\n')[idx]||'').replace(/^\d+(?=\S)/,m=>m);
  const t=oku([...line].join(''));const b=p.closest('.cb');let o=b.querySelector('.okur');if(!t)return;if(!o){o=el('<div class="okur" aria-live="polite"></div>');b.append(o)}o.innerHTML=`<code>${esc(line.trim())}</code><p><strong>Türkçesi:</strong> ${inl(t)}</p>${EE.okuNot(line).map(x=>`<p>${inl(x)}</p>`).join('')}`});

/* ---------- yazım denetçisi: en sık yapılan C hataları ---------- */
EE.lint=src=>{const O=[],c=src.replace(/\/\*[\s\S]*?\*\//g,m=>m.replace(/[^\n]/g,' ')).replace(/\/\/[^\n]*/g,'').replace(/'(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*"/g,m=>'"'+'x'.repeat(Math.max(0,m.length-2))+'"');
  const n=x=>c.split(x).length-1,L=c.split('\n');
  if(/[“”‘’]/.test(src))O.push('Kodda kıvrık tırnak var. C yalnızca düz tırnak kabul eder: [["]] ve [[\']].');
  if(/[ğüşıöçİĞÜŞÖÇ]/.test(c))O.push('Kodda Türkçe harf var. Değişken ve fonksiyon isimlerinde yalnızca İngiliz harfleri kullan.');
  if(n('(')!==n(')'))O.push(`Parantez sayısı tutmuyor: ${n('(')} açılmış, ${n(')')} kapanmış.`);
  if(n('{')!==n('}'))O.push(`Süslü parantez sayısı tutmuyor: ${n('{')} açılmış, ${n('}')} kapanmış.`);
  L.forEach((l,i)=>{const k=`**${i+1}. satır:** `,t=l.trim();let m;
    if(m=t.match(/\b(if|while)\s*\(([^=!<>]*[\w\])])\s*=\s*([^=][^=]*)\)/)){if(!/[=!<>]=/.test(m[2]+m[3].slice(0,0)))O.push(k+`[[${m[1]}]] içinde tek [[=]] var. Tek eşittir **atar**, karşılaştırmak için [[==]] yaz.`)}
    if(/^(?:\}?\s*else\s+)?if\s*\(.*\)\s*;$/.test(t))O.push(k+'[[if]] satırının sonunda [[;]] var. Bu, koşulu hemen bitirir; altındaki blok her zaman çalışır.');
    if(/^for\s*\(.*;.*;.*\)\s*;$/.test(t))O.push(k+'[[for]] satırının sonundaki [[;]] döngüyü boş bırakır.');
    if(/^else\s*;$/.test(t))O.push(k+'[[else;]] boş bir else demektir. [[;]] işaretini sil.');
    if(/^(return\b.*|.*[^=!<>]=[^=].*|\w+\s*\(.*\)|.*(\+\+|--))$/.test(t)&&!/[;{},:&|+\-*\/(?]$/.test(t.replace(/(\+\+|--)$/,'x'))&&!/^(if|for|while|else|switch|#|case|typedef|do)\b|^#|^\}/.test(t)){const nx=(L.slice(i+1).find(x=>x.trim())||'').trim();if(!/^[{&|+\-*\/?:.)]/.test(nx))O.push(k+'Sonunda [[;]] eksik görünüyor.')}});
  return O};

/* ---------- yazma sorusu koçu ---------- */
const KEEP=/^(if|else|for|while|do|return|switch|case|break|continue|default|static|const|volatile|void|sizeof|struct|NULL|true|false|bool|int|char|float|double|unsigned|long|u?int(8|16|32)_t|TickType_t|pdPASS|pdTRUE)$/;
const skel=l=>l.replace(/"[^"]*"|\b0x[0-9A-Fa-f]+\b|\b\d+(\.\d+)?[fuL]*\b|[A-Za-z_]\w*/g,x=>KEEP.test(x)?x:x[0]==='"'?'"…"':'____');
EE.coachPlan=(q,run)=>{ /* her kontrolün örnek çözümde hangi satırda, anlatımda hangi adımda tamamlandığını bul */
  const S=q.sol.split('\n'),st=run((q.starter||'')+'\n;'),W=q.walk||[];
  const line=k=>{for(let j=0;j<S.length;j++)if(run(S.slice(0,j+1).join('\n'))[k])return j;return S.length-1};
  const walk=k=>{let a='';for(let j=0;j<W.length;j++){if(!W[j][2])continue;a+='\n'+W[j][2];if(run((q.starter||'')+a)[k]||run(W[j][2])[k])return j}return-1};
  return q.checks.map((c,k)=>({k,t:c[0],line:line(k),w:st[k]?-1:walk(k),pre:st[k]})).sort((a,b)=>a.line-b.line)};
EE.coach=(q,api)=>{
  const P=EE.coachPlan(q,api.run),S=q.sol.split('\n'),W=q.walk||[];let cur=null,lv=0,was=null;
  const r=el('<section class="coach"><header><h5>C koçu</h5><span class="cn"></span></header><div class="cbar"><i></i></div><div class="intro"></div><div class="now" aria-live="polite"></div><div class="lint" aria-live="polite"></div></section>'),now=r.querySelector('.now'),lt=r.querySelector('.lint');
  const intro=W.filter((w,i)=>!w[2]&&i<2);if(intro.length)r.querySelector('.intro').innerHTML=`<details open><summary>Önce düşün: ne yapmaya çalışıyoruz?</summary>${intro.map(w=>`<p><strong>${inl(w[0])}</strong></p>${md(w[1])}`).join('')}</details>`;
  const talk=(t,h)=>{const d=el(`<div class="talk"><h6>${t}</h6>${h}</div>`);now.querySelector('.ts').append(d)};
  const LV=[['Ne yapmam gerekiyor?',p=>{const w=W[p.w];talk('Yapılacak iş',(w?`<p><strong>${inl(w[0])}</strong></p>${md(w[1])||''}`:`<p>Sıradaki parça: ${inl(p.t)}.</p>`)+(()=>{const o=oku(S[p.line]);return o?`<p>Türkçe söyleyelim: <em>${inl(o)}</em></p>`:''})())}],
    ['C’de nasıl yazılır?',p=>{const l=S[p.line].trim();talk('Kalıbı',`<pre>${hl(skel(l))}</pre><p>Boşluklara bu sorudaki isimleri ve sayıları koy. ${/\{$/.test(l)?'Açtığın süslü parantezi kapatmayı unutma.':/;$/.test(l)?'Satır noktalı virgülle bitiyor.':''}</p>`)}],
    ['Satırı göster',p=>{const l=S[p.line].trim();talk('Tam satır',`<pre>${hl(l)}</pre><p>Kopyalamak yerine kendin yaz. Elin alışırsa sınavda aklına gelir.</p>`+EE.okuNot(l).map(x=>`<p>${inl(x)}</p>`).join(''))}]];
  const draw=()=>{const ok=api.run(api.ta.value),L=P.map(p=>({...p,ok:ok[p.k]})),nx=L.find(p=>!p.ok&&!p.pre)||L.find(p=>!p.ok),n=L.filter(p=>p.ok).length;
    r.querySelector('.cn').textContent=`${n} / ${L.length} parça tamam`;r.querySelector('.cbar i').style.width=n/L.length*100+'%';
    if(was&&L.some(p=>p.ok&&!was[p.k])){EE.pop(api.ta,'Bu parça tamam');}
    was=ok;const li=EE.lint(api.ta.value);lt.innerHTML=li.length?`<p><strong>Kodunda gözüme çarpan:</strong></p><ul>${li.slice(0,3).map(x=>`<li>${inl(x)}</li>`).join('')}</ul>`:'';
    if(!nx){if(cur!=='bitti'){cur='bitti';now.innerHTML='<p class="g">Bütün parçalar yerinde. <strong>Kontrol et</strong>’e bas, sonra kodu baştan sona bir kez sesli oku.</p>'}return}
    if(cur===nx.k)return;cur=nx.k;lv=0;
    now.innerHTML=`<p class="lb">Sıradaki parça</p><p class="gl">${inl(nx.t)}</p><div class="ts"></div>`;
    const b=EE.btn(LV[0][0],()=>{LV[lv][1](nx);lv++;if(lv>=LV.length)b.remove();else b.textContent=LV[lv][0]},'pri');now.append(b)};
  let t;api.ta.addEventListener('input',()=>{clearTimeout(t);t=setTimeout(draw,350)});draw();r.draw=draw;return r};

/* ---------- boşluk doldurma koçu ---------- */
const fillCoach=(q,api)=>{const{inputs:I,B}=api,bw=q.bw||[],code=q.code!=null;let i=0,lv=0;
  const r=el('<section class="coach"><header><h5>Boşluk koçu</h5><span class="cn"></span></header><p class="tr">Takıldığın boşluğa dokun, sırayla ipucu vereyim.</p><div class="now" aria-live="polite"></div></section>'),now=r.querySelector('.now');
  const good=k=>B[k].some(a=>nc(a)===nc(I[k].value));
  const hide=s=>{let x=s;B[i].forEach(a=>{if(a.length>1||/\d/.test(a))x=x.split(a).join('____')});return x};
  const go=k=>{i=k;lv=0;r.querySelector('.cn').textContent=`${k+1}. boşluk`;now.innerHTML='<div class="ts"></div>';const ts=now.firstElementChild,ln=code?q.code.split('\n').find((l,n,a)=>a.slice(0,n+1).join('\n').split('⟦').length-1>k):'';
    const st=[['Bu boşluk ne işe yarıyor?',()=>`<p>${bw[k]?inl(hide(bw[k])):'Cümleyi ya da satırı baştan oku: eksik olan ne?'}</p>`],['Harflerini göster',()=>{const a=B[k][0];return`<p>${a.length} karakter: <code>${esc(a.length<3?a[0]+'_'.repeat(a.length-1):a.split('').map((c,n)=>n===0||/[^\w]/.test(c)||n%4===0?c:'_').join(''))}</code></p>`}],['Cevabı yaz',()=>{I[k].value=B[k][0];I[k].classList.remove('w');I[k].style.width=Math.max(5,B[k][0].length+2)+'ch';I[k].dispatchEvent(new Event('input'));return`<p><code>${esc(B[k][0])}</code> ${bw[k]?inl(bw[k]):''}</p>`}]];
    const b=EE.btn(st[0][0],()=>{ts.append(el(`<div class="talk">${st[lv][1]()}</div>`));lv++;if(lv>=st.length){b.remove();const n=I.findIndex((_,j)=>j!==k&&!good(j));if(n>=0)now.append(EE.btn('Sıradaki boşluk',()=>{I[n].focus();go(n)}))}else b.textContent=st[lv][0]},'pri');now.append(b)};
  I.forEach((x,k)=>x.addEventListener('focus',()=>{if(k!==i)go(k)}));go(Math.max(0,I.findIndex((_,j)=>!good(j))));return r};

/* ---------- öteki türler: sırayla ipucu ---------- */
const steps=(title,H)=>{const g=el(`<section class="coach"><header><h5>${title}</h5></header><div class="now"><div class="ts"></div></div></section>`),ts=g.querySelector('.ts');let n=0;const b=EE.btn('',()=>{const h=H[n]();ts.append(el(`<div class="talk">${h}</div>`));if(++n>=H.length)b.remove();else b.textContent=`Bir ipucu daha (${H.length-n})`},'pri');b.textContent=`İpucu ver (${H.length})`;g.querySelector('.now').append(b);return g};
EE.help=(q,api)=>{const x=q.x||{},H=(q.hints||[]).map(h=>()=>md(h));
  if(!api)return[];
  if(q.t==='write'){const o=[];if(H.length)o.push(steps('Kısa ipucu',H));o.unshift(EE.coach(q,api));return o}
  if(q.t==='fill'){return[fillCoach(q,api),...(H.length?[steps('Kısa ipucu',H)]:[])]}
  if(q.t==='mcq'&&q.o.length>2){const A=[].concat(q.a),W=q.o.map((_,i)=>i).filter(i=>!A.includes(i)).slice(0,Math.max(1,q.o.length-2));if(A.length>1)H.push(()=>'<p>Birden çok doğru şık var. Her şıkkı ayrı bir doğru/yanlış sorusu gibi oku.</p>');W.forEach(i=>H.push(()=>{api.drop(i);return`<p>Bir yanlış şıkkı eledim: <strong>${inl(q.o[i])}</strong>. ${x.w&&x.w[i]?inl(x.w[i]):''}</p>`}))}
  if(q.t==='match'&&x.m)q.p.slice(0,-2).forEach((p,i)=>H.push(()=>`<p><strong>${inl(p[0])}</strong> → ${inl(p[1])}. ${inl(x.m[i]||'')}</p>`));
  if(q.t==='order')q.s.slice(0,-2).forEach((s,i)=>H.push(()=>`<p><strong>${i+1}. adım:</strong> ${inl(s)}. ${x.m&&x.m[i]?inl(x.m[i]):''}</p>`));
  if(q.t==='label'){const D=q.box.filter(b=>b[5]);D.slice(0,-2).forEach((b,i)=>H.push(()=>`<p><strong>${i+1}. kutu:</strong> ${esc(b[4])}. ${x.m&&x.m[i]?inl(x.m[i]):''}</p>`))}
  if(q.t==='bug'){const A=Object.keys(q.bad).map(Number),N=q.code.replace(/^\n+|\s+$/g,'').split('\n').length;H.push(()=>'<p>Kodu bilgisayar gibi, satır satır oku. Her satırda sor: tek [[=]] var mı, [[;]] yanlış yerde mi, döngü sınırı doğru mu, değişken yaşıyor mu, alınan şey geri veriliyor mu?</p>'.replace(/\[\[(.+?)\]\]/g,(m,c)=>`<code>${esc(c)}</code>`));A.forEach((n,i)=>H.push(()=>{const a=Math.max(1,n-2),b=Math.min(N,n+1);return`<p>${A.length>1?`${i+1}. hata`:'Hata'}, ${a}. ile ${b}. satırlar arasında.</p>`}))}
  if(q.t==='open'&&q.pts){H.push(()=>'<p>Cevabı dört cümlede kur: <strong>ne görülüyor</strong>, <strong>sebebi ne</strong> (teknik adıyla), <strong>nasıl önlenir</strong>, <strong>neden işe yarar</strong>.</p>');q.pts.slice(0,-1).forEach((p,i)=>H.push(()=>`<p>Cevabında şu geçmeli: <strong>${inl(p)}</strong></p>`))}
  return H.length?[steps('İpucu',H)]:[]};
EE.hasHelp=q=>q.t==='write'||q.t==='fill'||q.t==='open'||q.t==='bug'||q.t==='order'||q.t==='label'||(q.hints||[]).length||(q.t==='mcq'&&q.o.length>2)||(q.t==='match'&&q.x&&q.x.m);
})();
