/* otomatik uretildi: tools/build.py */
/* C koçu: kodu okur, sıradaki adımı bulur, üç basamakta yardım eder. Satır okuyucu: bir C satırını Türkçeye çevirir. */
(function(){
'use strict';
const {el,esc,inl,md,hl}=EE,nc=EE.normCode;
/* ---------- C satırını Türkçe oku ---------- */
const T={uint8_t:'whole number from 0 to 255',int8_t:'whole number from −128 to 127',uint16_t:'whole number from 0 to 65 535',int16_t:'whole number from −32 768 to 32 767',uint32_t:'large whole number without minus',int32_t:'large whole number',int:'whole number',char:'single character (1 byte)',float:'number with decimals',double:'number with decimals',bool:'true/false',long:'large whole number',TickType_t:'number of ticks',QueueHandle_t:'handle of the queue',SemaphoreHandle_t:'handle of the mutex/semaphore',TaskHandle_t:'handle of the task'};
const TY=Object.keys(T).join('|');
const strip1=s=>{s=s.trim();while(s[0]==='('&&s.endsWith(')')){let d=0,i=0;for(;i<s.length;i++){if(s[i]==='(')d++;if(s[i]===')'&&!--d)break}if(i!==s.length-1)break;s=s.slice(1,-1).trim()}return s};
const splitTop=(s,op)=>{const o=[];let d=0,p=0;for(let i=0;i<s.length;i++){if('(['.includes(s[i]))d++;if(')]'.includes(s[i]))d--;if(!d&&s.startsWith(op,i)){o.push(s.slice(p,i));p=i+op.length;i=p-1}}o.push(s.slice(p));return o};
const FN=[[/^xSemaphoreTake\((\w+),\s*(.*)\)$/,(a,b)=>`the key ([[${a}]]) was taken (${sure(b)})`],[/^xQueueReceive\((\w+),\s*&?(\w+),\s*(.*)\)$/,(a,b,c)=>`data came from the queue [[${a}]] into [[${b}]] (${sure(c)})`],[/^xQueueSend\w*\((\w+),\s*&?(\w+),\s*(.*)\)$/,(a,b,c)=>`[[${b}]] could be put into the queue (${sure(c)})`]];
const sure=b=>/portMAX/.test(b)?'waits forever, dangerous':b.trim()==='0'?'without waiting':`waits at most [[${b}]]`;
const cond=c=>{c=strip1(c);{const m=c.match(/^(.*\))\s*(==|!=)\s*(pdPASS|pdTRUE|pdFALSE|pdFAIL)$/);if(m)for(const[r,f]of FN){const k=m[1].match(r);if(k){const ok=(m[2]==='==')===/PASS|TRUE/.test(m[3]);return ok?f(...k.slice(1)):f(...k.slice(1)).replace('was taken','**was not taken**').replace('data came','**no data came**').replace('could be put','**could not be put**')}}}let a=splitTop(c,'||');if(a.length>1)return a.map(cond).join(' **or** ');a=splitTop(c,'&&');if(a.length>1)return a.map(cond).join(' **and** ');
  if(/^!(?!=)/.test(c))return`[[${c.slice(1).trim()}]] is false (0)`;
  for(const[o,t]of[['==','is equal to'],['!=','is not equal to'],['>=','is greater than or equal to'],['<=','is less than or equal to'],['>','is greater than'],['<','is less than']]){const p=splitTop(c.replace(/->/g,'\u0001').replace(/<<|>>/g,m=>m==='<<'?'\u0002':'\u0003'),o);if(p.length===2){const b=x=>x.replace(/\u0001/g,'->').replace(/\u0002/g,'<<').replace(/\u0003/g,'>>').trim();const n=/eşit/.test(t)&&o.length===2&&o[0]!=='>'&&o[0]!=='<';return`[[${b(p[0])}]] ${n?'':''}${t} [[${b(p[1])}]]`.replace('@none1@','@none1@').replace('@none2@','@none2@')}}
  return`[[${c}]] is not zero (true)`};
const oku=EE.oku=src=>{
  let s=src.replace(/\/\/.*$/,'').replace(/\/\*.*?\*\//g,'').trim(),m;if(!s)return'';
  if(/^#include/.test(s))return'Adds another file here. Now you can use the names and functions inside it.';
  if(m=s.match(/^#define\s+(\w+)(\([^)]*\))?\s*(.*)$/))return m[2]?`Defines a shortcut called [[${m[1]}]]. Before compiling, the text on the right is pasted wherever it appears.`:`From now on, writing [[${m[1]}]] is the same as writing [[${m[3]||'1'}]].`;
  if(/^#pragma config/.test(s))return'Selects a start-up setting of the chip. It is a hardware setting, not part of the program.';
  if(/^#/.test(s))return'A setting line that is processed before compiling.';
  if(s==='}')return'The open section ends here.';if(s==='{')return'The section starts here.';if(s==='};')return'The definition ends here. The semicolon at the end is required.';
  s=s.replace(/^\}\s*(?=else|while)/,'');
  if(m=s.match(/^(?:else\s+)?if\s*\((.*)\)\s*(\{?)(.*)$/)){let c=m[1],r=m[3];/* tek satırlık if: parantezi doğru yerde kapat */
    const st=s.indexOf('(');let d=0,i=st;for(;i<s.length;i++){if(s[i]==='(')d++;if(s[i]===')'&&!--d)break}c=s.slice(st+1,i);r=s.slice(i+1).replace(/^\s*\{?/,'').replace(/\}\s*$/,'').trim();
    return`${/^else/.test(s)?'If the one above did not match, check this: ':''}If ${cond(c)}${r&&r!==';'?`, do this: ${low(oku(r))}`:', run what is inside the braces.'}`}
  if(/^else\b/.test(s)){const r=s.replace(/^else\s*\{?/,'').replace(/\}$/,'').trim();return r?`If the condition was not true: ${low(oku(r))}`:'If the condition was not true, this part runs.'}
  if(m=s.match(/^for\s*\((.*?);(.*?);(.*)\)\s*\{?/)){if(!m[2].trim())return'Repeat forever. Tasks and the main loop never end.';return`A repeating loop. Start with [[${m[1].trim()}]], keep going while [[${m[2].trim()}]] is true, and do [[${m[3].replace(/\)\s*\{?.*$/,'').trim()}]] at the end of every round.`}
  if(m=s.match(/^while\s*\((.*)\)\s*(;|\{\s*\}|\{)?\s*$/)){if(m[2]&&m[2]!=='{')m[2]=';';if(/^(1|true)$/.test(m[1].trim()))return'Repeat forever.';return m[2]===';'?`Wait here: as long as ${cond(m[1])}, keep looping in place and do nothing.`:`Repeat the inside as long as this is true: ${cond(m[1])[0].toUpperCase()+cond(m[1]).slice(1)}.`}
  if(/^do\b/.test(s))return'Do it once first, we check the condition afterwards.';
  if(m=s.match(/^switch\s*\((.*)\)/))return`Look at the value of [[${m[1]}]] and jump to the matching [[case]] line below.`;
  if(m=s.match(/^case\s+(.*?):\s*(.*)$/))return`If the value is [[${m[1]}]], continue from here.${m[2]?' '+oku(m[2].split(';')[0]+';'):''}`;
  if(/^default/.test(s))return'If nothing matched, this part runs.';
  if(/^break/.test(s))return'Leave here. The switch or the loop ends.';if(/^continue/.test(s))return'Skip the rest of this round and go back to the start of the loop.';
  if(m=s.match(/^return\s*(.*?);/))return m[1]?`End the function and give back the result: [[${m[1]}]].`:'End the function here, no result.';
  if(m=s.match(/^(?:typedef\s+)?(struct|union|enum)\b/)&&/\{/.test(s)&&s.match(/(struct|union|enum)/))return{struct:'Defines a template that collects several pieces of information in one package.',union:'Defines a template whose members share the same place in memory.',enum:'Gives names to numbers. The first is 0, each next one is one more.'}[m[1]];
  if(m=s.match(/^\}\s*(\w+);$/))return`The template is complete, its name is [[${m[1]}]]. Now you can create packages with this name.`;
  if((m=s.match(new RegExp('^('+TY+')\\s+([^()]*),(.*);$')))&&splitTop(s,',').length>1){const p=splitTop(s.slice(m[1].length,-1).trim(),',').map(x=>x.trim());return`Open ${p.length} boxes in one line (${T[m[1]]}): ${p.map(x=>`[[${x}]]`).join(', ')}.`}
  if((m=s.match(/^(.+=)\s*([^=]+);$/))&&splitTop(s,'=').length>2&&!/[=!<>]=/.test(s))return`Put [[${m[2]}]] into all of these at once: ${splitTop(m[1].slice(0,-1),'=').map(x=>`[[${x.trim()}]]`).join(', ')}.`;
  if(m=s.match(/^((?:static|const|extern|volatile)\s+)*(?:void|\w+)\s*\*?\s*(?:__interrupt\s*\([^)]*\)\s*)?(\w+)\s*\(([^)]*)\)\s*\{/))return/__interrupt/.test(s)?'The interrupt function starts. You do not call it, the hardware does.':`The function [[${m[2]}]] starts.${m[3].trim()&&m[3].trim()!=='void'?` Information it takes from outside: [[${m[3].trim()}]].`:' It takes no information from outside.'}`;
  if(m=s.match(new RegExp('^((?:(?:static|const|volatile|extern|unsigned|signed)\\s+)*)('+TY+')\\s+(\\*?)\\s*(\\w+)\\s*(\\[[^\\]]*\\])?\\s*(?:=\\s*(.*?))?;'))){const q=m[1];
    return`${m[3]?`[[${m[4]}]] is a variable that holds an address (pointer)`:m[5]?`[[${m[4]}]] is an array: ${m[5].slice(1,-1)||'several'} boxes side by side`:`Open a box called [[${m[4]}]] (${T[m[2]]})`}${m[6]!==undefined?`${m[3]||m[5]?'. Start value':' and put in'} [[${m[6]}]]${m[3]||m[5]?'':''}`:''}.${/static/.test(q)?' [[static]]: its value is not lost when the function ends.':''}${/volatile/.test(q)?' [[volatile]]: read it from memory again every time.':''}${/const/.test(q)?' [[const]]: cannot be changed.':''}${/extern/.test(q)?' [[extern]]: the original is in another file.':''}`}
  const A='([\\w.\\[\\]>*()+ -]+?)';
  if(m=s.match(/^(\+\+|--)?\s*([\w.\[\]>-]+?)\s*(\+\+|--)?;$/)&&(s.includes('++')||s.includes('--')))if(m=s.match(/^(?:(\+\+|--)\s*)?(\(?\*?[\w.\[\]>-]+?\)?)\s*(\+\+|--)?;$/))return`${(m[1]||m[3])==='++'?'Increase':'Decrease'} [[${m[2]}]] by one.`;
  if(m=s.match(/^(.+?)\s*\|=\s*(.*);$/))return`In [[${m[1]}]], **set** only the selected bits to 1 ([[${m[2]}]]), leave the others alone.`;
  if(m=s.match(/^(.+?)\s*&=\s*~\s*(.*);$/))return`In [[${m[1]}]], **clear** only the selected bits to 0 ([[${m[2]}]]), leave the others alone.`;
  if(m=s.match(/^(.+?)\s*&=\s*(.*);$/))return`In [[${m[1]}]], keep only the bits of the pattern [[${m[2]}]], clear the rest.`;
  if(m=s.match(/^(.+?)\s*\^=\s*(.*);$/))return`In [[${m[1]}]], **flip** the selected bit ([[${m[2]}]]): 0 becomes 1, 1 becomes 0.`;
  if(m=s.match(/^(.+?)\s*>>=\s*(.*);$/))return`Shift the bits of [[${m[1]}]] right by ${m[2]} places.`;if(m=s.match(/^(.+?)\s*<<=\s*(.*);$/))return`Shift the bits of [[${m[1]}]] left by ${m[2]} places.`;
  if(m=s.match(/^(.+?)\s*\+=\s*(.*);$/))return`**Add to** the value of [[${m[1]}]]: [[${m[2]}]].`;if(m=s.match(/^(.+?)\s*-=\s*(.*);$/))return`Subtract from the value of [[${m[1]}]]: [[${m[2]}]].`;
  if(/^xSemaphoreTake/.test(s))return'Take the key. If someone else has it, wait for the given time.';if(/^xSemaphoreGive/.test(s))return'Give the key back so the next one can enter.';
  if(m=s.match(/^vTaskDelay\s*\((.*)\);/))return`Put the task to sleep: [[${m[1]}]]. Meanwhile someone else uses the processor.`;if(/^vTaskStartScheduler/.test(s))return'Start the tasks. Normally the program never returns from this line.';
  if(/^CLRWDT|clrwdt/.test(s))return'Tell the watchdog “I am alive” and reset its counter.';
  if(m=s.match(/^\*\s*(\w+)\s*=\s*(.*);$/))return`Write [[${m[2]}]] **to the address** that [[${m[1]}]] points to.`;
  if(m=s.match(/^([^=]+?)\s*=\s*([^=].*);$/)){const v=m[2].match(/^\(?(.+?)\)?\s*\?\s*(.+?)\s*:\s*(.+)$/);return v?`If ${cond(v[1])}, [[${m[1]}]] = [[${v[2]}]], otherwise [[${v[3]}]].`:`Put the value on the right ([[${m[2]}]]) into the place on the left ([[${m[1].trim()}]]).`}
  if(m=s.match(/^(\w+)\s*\((.*)\);$/))return`Run the function [[${m[1]}]]${m[2].trim()?` and give it this: [[${m[2]}]]`:''}.`;
  return''};
/* satırda geçen zor işaretlerin kısa sözlüğü */
const NOT=[[/&\s*0xFF\b/i,'[[& 0xFF]]: take only the lowest 8 bits'],[/>>\s*8\b/,'[[>> 8]]: move the upper byte down'],[/<<\s*8\b/,'[[<< 8]]: move the byte one place up'],[/1u?\s*<<\s*\(?\w+/,'[[1 << n]]: a number in which only bit n is 1'],[/\((?:u?int(?:8|16|32)_t|float|int)\)/,'[[(type)]]: first convert the value to that type'],[/\w+->\w+/,'[[->]]: a field inside the package at that address'],[/\d\.\d*f\b/,'the [[f]] at the end: this is a number with decimals'],[/pdMS_TO_TICKS/,'[[pdMS_TO_TICKS]]: converts milliseconds to ticks'],[/\babs\(/,'[[abs]]: removes the minus sign, the difference is always positive'],[/%/,'[[%]]: remainder of a division']];
EE.okuNot=s=>NOT.filter(x=>x[0].test(s.replace(/\/\/.*$/,''))).map(x=>x[1]);
const low=t=>t?t[0].toLowerCase()+t.slice(1):'';
/* ders içindeki kod kutuları: satıra dokun, Türkçesini oku */
document.addEventListener('click',e=>{const p=e.target.closest('.cb pre:not(.bug)');if(!p||e.target.closest('button,input,.gt')||!p.closest('main'))return;
  if(String(getSelection())) return;
  const r=document.createRange(),pos=document.caretPositionFromPoint?document.caretPositionFromPoint(e.clientX,e.clientY):document.caretRangeFromPoint(e.clientX,e.clientY);if(!pos)return;const n=pos.offsetNode||pos.startContainer,of=pos.offset??pos.startOffset;if(!p.contains(n))return;
  r.selectNodeContents(p);r.setEnd(n,of);const all=p.innerText.replace(/\u00a0/g,' '),idx=r.toString().split('\n').length-1,line=(p.textContent.split('\n')[idx]||'').replace(/^\d+(?=\S)/,m=>m);
  const t=oku([...line].join(''));const b=p.closest('.cb');let o=b.querySelector('.okur');if(!t)return;if(!o){o=el('<div class="okur" aria-live="polite"></div>');b.append(o)}o.innerHTML=`<code>${esc(line.trim())}</code><p><strong>In plain English:</strong> ${inl(t)}</p>${EE.okuNot(line).map(x=>`<p>${inl(x)}</p>`).join('')}`});

/* ---------- yazım denetçisi: en sık yapılan C hataları ---------- */
EE.lint=src=>{const O=[],c=src.replace(/\/\*[\s\S]*?\*\//g,m=>m.replace(/[^\n]/g,' ')).replace(/\/\/[^\n]*/g,'').replace(/'(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*"/g,m=>'"'+'x'.repeat(Math.max(0,m.length-2))+'"');
  const n=x=>c.split(x).length-1,L=c.split('\n');
  if(/[“”‘’]/.test(src))O.push('There are curly quotes in the code. C accepts only straight quotes: [["]] and [[\']].');
  if(/[ğüşıöçİĞÜŞÖÇ]/.test(c))O.push('There are Turkish letters in the code. Use only English letters in variable and function names.');
  if(n('(')!==n(')'))O.push(`The number of brackets does not match: ${n('(')} opened, ${n(')')} closed.`);
  if(n('{')!==n('}'))O.push(`The number of braces does not match: ${n('{')} opened, ${n('}')} closed.`);
  L.forEach((l,i)=>{const k=`**Line ${i+1}:** `,t=l.trim();let m;
    if(m=t.match(/\b(if|while)\s*\(([^=!<>]*[\w\])])\s*=\s*([^=][^=]*)\)/)){if(!/[=!<>]=/.test(m[2]+m[3].slice(0,0)))O.push(k+`There is a single [[=]] inside [[${m[1]}]]. A single equals sign **assigns**; write [[==]] to compare.`)}
    if(/^(?:\}?\s*else\s+)?if\s*\(.*\)\s*;$/.test(t))O.push(k+'There is a [[;]] at the end of the [[if]] line. It ends the condition right away, so the block below always runs.');
    if(/^for\s*\(.*;.*;.*\)\s*;$/.test(t))O.push(k+'The [[;]] at the end of the [[for]] line leaves the loop empty.');
    if(/^else\s*;$/.test(t))O.push(k+'[[else;]] means an empty else. Delete the [[;]].');
    if(/^(return\b.*|.*[^=!<>]=[^=].*|\w+\s*\(.*\)|.*(\+\+|--))$/.test(t)&&!/[;{},:&|+\-*\/(?]$/.test(t.replace(/(\+\+|--)$/,'x'))&&!/^(if|for|while|else|switch|#|case|typedef|do)\b|^#|^\}/.test(t)){const nx=(L.slice(i+1).find(x=>x.trim())||'').trim();if(!/^[{&|+\-*\/?:.)]/.test(nx))O.push(k+'There seems to be a [[;]] missing at the end.')}});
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
  const r=el('<section class="coach"><header><h5>C coach</h5><span class="cn"></span></header><div class="cbar"><i></i></div><div class="intro"></div><div class="now" aria-live="polite"></div><div class="lint" aria-live="polite"></div></section>'),now=r.querySelector('.now'),lt=r.querySelector('.lint');
  const intro=W.filter((w,i)=>!w[2]&&i<2);if(intro.length)r.querySelector('.intro').innerHTML=`<details open><summary>Think first: what are we trying to do?</summary>${intro.map(w=>`<p><strong>${inl(w[0])}</strong></p>${md(w[1])}`).join('')}</details>`;
  const talk=(t,h)=>{const d=el(`<div class="talk"><h6>${t}</h6>${h}</div>`);now.querySelector('.ts').append(d)};
  const LV=[['What do I have to do?',p=>{const w=W[p.w];talk('What to do',(w?`<p><strong>${inl(w[0])}</strong></p>${md(w[1])||''}`:`<p>Next part: ${inl(p.t)}.</p>`)+(()=>{const o=oku(S[p.line]);return o?`<p>In plain English: <em>${inl(o)}</em></p>`:''})())}],
    ['How do I write it in C?',p=>{const l=S[p.line].trim();talk('The pattern',`<pre>${hl(skel(l))}</pre><p>Fill the gaps with the names and numbers from this question. ${/\{$/.test(l)?'Do not forget to close the brace you opened.':/;$/.test(l)?'The line ends with a semicolon.':''}</p>`)}],
    ['Show the line',p=>{const l=S[p.line].trim();talk('The full line',`<pre>${hl(l)}</pre><p>Type it yourself instead of copying. Once your hands know it, it comes back in the exam.</p>`+EE.okuNot(l).map(x=>`<p>${inl(x)}</p>`).join(''))}]];
  const draw=()=>{const ok=api.run(api.ta.value),L=P.map(p=>({...p,ok:ok[p.k]})),nx=L.find(p=>!p.ok&&!p.pre)||L.find(p=>!p.ok),n=L.filter(p=>p.ok).length;
    r.querySelector('.cn').textContent=`${n} / ${L.length} parts done`;r.querySelector('.cbar i').style.width=n/L.length*100+'%';
    if(was&&L.some(p=>p.ok&&!was[p.k])){EE.pop(api.ta,'This part is done');}
    was=ok;const li=EE.lint(api.ta.value);lt.innerHTML=li.length?`<p><strong>What I noticed in your code:</strong></p><ul>${li.slice(0,3).map(x=>`<li>${inl(x)}</li>`).join('')}</ul>`:'';
    if(!nx){if(cur!=='bitti'){cur='bitti';now.innerHTML='<p class="g">All parts are in place. Press <strong>Check</strong>, then read the code aloud once from start to end.</p>'}return}
    if(cur===nx.k)return;cur=nx.k;lv=0;
    now.innerHTML=`<p class="lb">Next part</p><p class="gl">${inl(nx.t)}</p><div class="ts"></div>`;
    const b=EE.btn(LV[0][0],()=>{LV[lv][1](nx);lv++;if(lv>=LV.length)b.remove();else b.textContent=LV[lv][0]},'pri');now.append(b)};
  let t;api.ta.addEventListener('input',()=>{clearTimeout(t);t=setTimeout(draw,350)});draw();r.draw=draw;return r};

/* ---------- boşluk doldurma koçu ---------- */
const fillCoach=(q,api)=>{const{inputs:I,B}=api,bw=q.bw||[],code=q.code!=null;let i=0,lv=0;
  const r=el('<section class="coach"><header><h5>Blank coach</h5><span class="cn"></span></header><p class="tr">Tap the blank you are stuck on and I will give you hints one by one.</p><div class="now" aria-live="polite"></div></section>'),now=r.querySelector('.now');
  const good=k=>B[k].some(a=>nc(a)===nc(I[k].value));
  const hide=s=>{let x=s;B[i].forEach(a=>{if(a.length>1||/\d/.test(a))x=x.split(a).join('____')});return x};
  const go=k=>{i=k;lv=0;r.querySelector('.cn').textContent=`Blank ${k+1}`;now.innerHTML='<div class="ts"></div>';const ts=now.firstElementChild,ln=code?q.code.split('\n').find((l,n,a)=>a.slice(0,n+1).join('\n').split('⟦').length-1>k):'';
    const st=[['What is this blank for?',()=>`<p>${bw[k]?inl(hide(bw[k])):'Read the sentence or the line from the start: what is missing?'}</p>`],['Show its letters',()=>{const a=B[k][0];return`<p>${a.length} karakter: <code>${esc(a.length<3?a[0]+'_'.repeat(a.length-1):a.split('').map((c,n)=>n===0||/[^\w]/.test(c)||n%4===0?c:'_').join(''))}</code></p>`}],['Write the answer',()=>{I[k].value=B[k][0];I[k].classList.remove('w');I[k].style.width=Math.max(5,B[k][0].length+2)+'ch';I[k].dispatchEvent(new Event('input'));return`<p><code>${esc(B[k][0])}</code> ${bw[k]?inl(bw[k]):''}</p>`}]];
    const b=EE.btn(st[0][0],()=>{ts.append(el(`<div class="talk">${st[lv][1]()}</div>`));lv++;if(lv>=st.length){b.remove();const n=I.findIndex((_,j)=>j!==k&&!good(j));if(n>=0)now.append(EE.btn('Next blank',()=>{I[n].focus();go(n)}))}else b.textContent=st[lv][0]},'pri');now.append(b)};
  I.forEach((x,k)=>x.addEventListener('focus',()=>{if(k!==i)go(k)}));go(Math.max(0,I.findIndex((_,j)=>!good(j))));return r};

/* ---------- öteki türler: sırayla ipucu ---------- */
const steps=(title,H)=>{const g=el(`<section class="coach"><header><h5>${title}</h5></header><div class="now"><div class="ts"></div></div></section>`),ts=g.querySelector('.ts');let n=0;const b=EE.btn('',()=>{const h=H[n]();ts.append(el(`<div class="talk">${h}</div>`));if(++n>=H.length)b.remove();else b.textContent=`One more hint (${H.length-n})`},'pri');b.textContent=`Give me a hint (${H.length})`;g.querySelector('.now').append(b);return g};
EE.help=(q,api)=>{const x=q.x||{},H=(q.hints||[]).map(h=>()=>md(h));
  if(!api)return[];
  if(q.t==='write'){const o=[];if(H.length)o.push(steps('Short hint',H));o.unshift(EE.coach(q,api));return o}
  if(q.t==='fill'){return[fillCoach(q,api),...(H.length?[steps('Short hint',H)]:[])]}
  if(q.t==='mcq'&&q.o.length>2){const A=[].concat(q.a),W=q.o.map((_,i)=>i).filter(i=>!A.includes(i)).slice(0,Math.max(1,q.o.length-2));if(A.length>1)H.push(()=>'<p>More than one option is correct. Read each option as a separate true/false question.</p>');W.forEach(i=>H.push(()=>{api.drop(i);return`<p>I removed one wrong option: <strong>${inl(q.o[i])}</strong>. ${x.w&&x.w[i]?inl(x.w[i]):''}</p>`}))}
  if(q.t==='match'&&x.m)q.p.slice(0,-2).forEach((p,i)=>H.push(()=>`<p><strong>${inl(p[0])}</strong> → ${inl(p[1])}. ${inl(x.m[i]||'')}</p>`));
  if(q.t==='order')q.s.slice(0,-2).forEach((s,i)=>H.push(()=>`<p><strong>Step ${i+1}:</strong> ${inl(s)}. ${x.m&&x.m[i]?inl(x.m[i]):''}</p>`));
  if(q.t==='label'){const D=q.box.filter(b=>b[5]);D.slice(0,-2).forEach((b,i)=>H.push(()=>`<p><strong>Box ${i+1}:</strong> ${esc(b[4])}. ${x.m&&x.m[i]?inl(x.m[i]):''}</p>`))}
  if(q.t==='bug'){const A=Object.keys(q.bad).map(Number),N=q.code.replace(/^\n+|\s+$/g,'').split('\n').length;H.push(()=>'<p>Read the code line by line, like the computer. At every line ask: is there a single [[=]], is a [[;]] in the wrong place, is the loop limit correct, is the variable still alive, is everything that was taken given back?</p>'.replace(/\[\[(.+?)\]\]/g,(m,c)=>`<code>${esc(c)}</code>`));A.forEach((n,i)=>H.push(()=>{const a=Math.max(1,n-2),b=Math.min(N,n+1);return`<p>${A.length>1?`Error ${i+1}`:'The error'} is between lines ${a} and ${b}.</p>`}))}
  if(q.t==='open'&&q.pts){H.push(()=>'<p>Build your answer in four sentences: <strong>what is observed</strong>, <strong>what is the cause</strong> (with its technical name), <strong>how to prevent it</strong>, <strong>why that works</strong>.</p>');q.pts.slice(0,-1).forEach((p,i)=>H.push(()=>`<p>Your answer should contain this: <strong>${inl(p)}</strong></p>`))}
  return H.length?[steps('Hint',H)]:[]};
EE.hasHelp=q=>q.t==='write'||q.t==='fill'||q.t==='open'||q.t==='bug'||q.t==='order'||q.t==='label'||(q.hints||[]).length||(q.t==='mcq'&&q.o.length>2)||(q.t==='match'&&q.x&&q.x.m);
})();
