/* Ders 8, 9 ve 12 modelleri: AUTOSAR, RTOS, çağrı zinciri */
(function(){
const {widget,stepper,slider,check,btn,row,el,esc,tbox}=EE;

/* ---- AUTOSAR katmanları ---- */
const LY=[['asw','Application Software (SWC1, SWC2 … SWCn)',10,8,520,46,'var(--lobg)','**ASW:** aracın “ne yapacağını” bilen kısım. Donanımdan bağımsızdır; genelde Simulink’te tasarlanır. Her özellik (cam, sıcaklık ölçümü…) ayrı bir SWC olabilir.'],
['rte','AUTOSAR Runtime Environment (RTE)',10,60,520,34,'var(--warnbg)','**RTE:** SWC’lerin tek muhatabı. SWC’ler arası ve (BSW üzerinden) ECU’lar arası iletişimi **port**lar aracılığıyla sağlar.'],
['srv','Services Layer',10,100,150,122,'var(--okbg)','**Services Layer:** System, Memory, Crypto, Communication ve off-board communication servisleri. DEM, FIM, DCM ve NvM burada yaşar. Sol tarafta mikrodenetleyicinin hemen üstüne kadar iner.'],
['eal','ECU Abstraction Layer',166,100,230,58,'color-mix(in srgb,var(--w9) 22%,var(--card))','**ECU Abstraction Layer:** hangi pin, hangi ADC kanalı olduğunu gizler; “soğutma suyu sıcaklığını oku” gibi donanımdan bağımsız bir arayüz verir. İçeride MCAL’ı kullanır.'],
['mcal','MCAL',166,164,230,58,'color-mix(in srgb,var(--w14) 24%,var(--card))','**MCAL:** Microcontroller Abstraction Layer. Register, pin, ADC kanalı, timer ve CAN controller’ı doğrudan bilir. **Tamamen donanıma bağlıdır.**'],
['cdd','Complex Device Drivers',402,100,128,122,'var(--badbg)','**CDD:** standart katmanlara sığmayan özel sürücüler. RTE’den doğrudan donanıma iner, genelde **elle** kodlanır.'],
['mcu','Microcontroller',10,228,520,36,'var(--ink)','**Microcontroller:** asıl donanım.']];
const stack=(on,hot)=>`<svg viewBox="0 0 540 272" style="--mw:0;max-width:660px">${LY.map(l=>{const a=on?on.includes(l[0]):true;return`<g data-l="${l[0]}" style="cursor:pointer" opacity="${a?1:.35}"><rect x="${l[2]}" y="${l[3]}" width="${l[4]}" height="${l[5]}" rx="6" fill="${hot&&hot.includes(l[0])?'var(--hi)':l[6]}" stroke="${on&&a?'var(--ink)':'var(--line)'}" stroke-width="${on&&a?2.5:1}"/>${tbox(l[2]+l[4]/2,l[3]+l[5]/2,l[4],l[1],l[4]<140?14:15).replace(/<text/g,`<text style="fill:${l[0]==='mcu'||(hot&&hot.includes(l[0]))?'var(--card)':'var(--ink)'}"`)}</g>`}).join('')}</svg>`;
widget('layers',{title:'AUTOSAR katmanlarını keşfet',tip:'Bir katmana dokun ya da bir senaryo seç.'},b=>{
  const st=el('<div class="stage"></div>'),s=el('<div class="say" aria-live="polite"></div>');
  const S={'NXP yerine Infineon MCU':[['mcal','mcu'],['mcal','mcu'],'MCU değişince yalnızca **MCAL** (ve varsa CDD) değişir. ECU-AL aynı arayüzü sunduğu için ASW’ye **tek satır dokunulmaz**. AUTOSAR’ın varlık sebebi bu.'],
  'Sıcaklık okuma yolu':[['asw','rte','eal','mcal','mcu'],[],'SWC → RTE → ECU-AL ([[EcuAb_GetSensorValue(SENSOR_COOLANT_TEMPERATURE)]]) → MCAL ([[Adc_ReadGroup(...)]]) → ADC donanımı. Değer aynı yoldan geri çıkar.'],
  'Middleware neresi?':[['rte','srv','eal','mcal','cdd'],[],'**Middleware = RTE + BSW.** SWC’ler arasında standart arayüz sağlar ve ECU içi / ECU’lar arası iletişimi üstlenir.'],
  'BSW neresi?':[['srv','eal','mcal','cdd'],[],'**Basic Software** = Services + ECU Abstraction + MCAL + Complex Device Drivers. Donanıma bağımlıdır, C ile yazılır, genelde konfigürasyon araçlarıyla üretilir.']};
  const r=row();const sh=(o,h,t)=>{st.innerHTML=stack(o,h);s.innerHTML=EE.inl(t)};Object.keys(S).forEach(k=>r.append(btn(k,x=>{[...r.children].forEach(c=>c.classList.toggle('on',c===x));sh(...S[k])})));
  st.onclick=e=>{const g=e.target.closest('[data-l]');if(!g)return;[...r.children].forEach(c=>c.classList.remove('on'));const l=LY.find(x=>x[0]===g.dataset.l);sh([l[0]],[],l[7])};
  b.append(r,st,s);sh(null,null,'Yukarı çıktıkça donanımdan uzaklaşırsın: MCAL register bilir, ASW yalnızca “soğutma suyu 92 °C” bilir.');
});

/* ---- VFB / dağıtım ---- */
widget('vfb',{title:'SWC’leri ECU’lara dağıt',tip:'Adaptive Cruise Control: radar → karar → fren. Bir SWC’ye dokunup başka ECU’ya taşı.'},b=>{
  const S=[['Sensor SWC',0],['Control SWC',0],['Actuator SWC',0]],o=el('<div></div>');
  const up=()=>{o.innerHTML='';const c=el('<div class="cols"></div>');[0,1,2].forEach(e=>{const d=el(`<div class="bx"><b>ECU ${e+1}</b><div style="min-height:104px;display:grid;gap:6px;align-content:start;margin:8px 0"></div><div class="bx" style="background:var(--warnbg);padding:5px 10px">RTE</div><div class="bx" style="background:var(--sunk);padding:5px 10px;margin-top:4px">BSW</div></div>`);S.forEach((x)=>{if(x[1]===e)d.children[1].append(btn(x[0],()=>{x[1]=(x[1]+1)%3;up()}))});c.append(d)});
    const L=(a,b)=>`<li><strong>${S[a][0]} → ${S[b][0]}:</strong> ${S[a][1]===S[b][1]?'aynı ECU, RTE içinden':'farklı ECU: RTE → BSW → <strong>CAN/LIN/Ethernet</strong> → BSW → RTE'}</li>`;
    o.append(c,el(`<div class="say"><ul style="margin:0 0 8px;padding-left:1.2em">${L(0,1)}${L(1,2)}</ul>SWC’nin kodunda her iki durumda da aynı satır var: <code>Rte_Write_TargetSpeed(v);</code> SWC komşusunun nerede olduğunu <strong>fark etmez</strong>.</div>`))};up();b.append(o);
});

/* ---- Autosar_Simple_Project ---- */
widget('asr1',{title:'Autosar_Simple_Project’i çalıştır',tip:'RB7 butonunu değiştir, SchM’in bir turunu adım adım izle.'},b=>{
  let btnv=1,s;const C=`void SchM_Run(void) {
  Runnable_Button_Read();
  Runnable_LED_Control();
  Runnable_UART_Logger();
}
void Runnable_Button_Read(void) {
  bool button = Dio_ReadChannel(BUTTON_PIN);
  Rte_Write_ButtonState(button);
}
void Runnable_LED_Control(void) {
  if (Rte_Read_ButtonState()) Rte_Call_LedDriver_On();
  else Rte_Call_LedDriver_Off();
}
void Runnable_UART_Logger(void) {
  Uart_SendString(Rte_Read_ButtonState() ? "Button Pressed" : "Button Released");
}`;
  const T=[[1,'main.c’deki [[while(1)]] sürekli [[SchM_Run()]] çağırır. İşletim sistemi yok; sırayı SchM belirler.'],[7,'**SWC_Button_Reader (Sender):** pini MCAL’ın [[Dio_ReadChannel]] fonksiyonuyla okur.'],[8,'Değeri RTE’ye yazar. LED’den ya da UART’tan haberi yoktur.'],[11,'**SWC_LED_Handler (Receiver + Client):** durumu RTE’den **okur** (Sender-Receiver), sonra LED sürücüsünden **hizmet ister** (Client-Server).'],[15,'**SWC_UART_Logger (Receiver):** aynı değeri okuyup UART’tan mesaj gönderir. Simülasyonda [[U1TXREG]] değişir.'],[1,'Tur bitti, döngü başa döner. Hiçbir SWC diğerini doğrudan çağırmadı; hepsi yalnızca RTE ile konuştu.']];
  const a=btn('RB7 = 1 (basılı)',()=>{btnv^=1;a.textContent=btnv?'RB7 = 1 (basılı)':'RB7 = 0 (bırakıldı)';s.reset()});b.append(row(a));
  s=stepper(b,{n:6,ms:2600,draw:(i,st)=>{const rte=i>=2,led=i>=3,ua=i>=4;st.innerHTML=`<div class="cols"><div class="bx on"><b>RB7 (buton)</b>${btnv}</div><div class="bx ${rte?'on':''}"><b>RTE: ButtonState</b>${rte?btnv:'?'}</div><div class="bx ${led&&btnv?'on':''}"><b>RB8 (LED)</b>${led?(btnv?'High, yanıyor':'Low, sönük'):'?'}</div><div class="bx ${ua?'on':''}"><b>UART</b>${ua?(btnv?'Button Pressed':'Button Released'):'–'}</div></div><div class="cb"><pre>${EE.lines(C,n=>n===T[i][0]?'on':'')}</pre></div>`},cap:i=>T[i][1]});
});

/* ---- zamanlayıcı ---- */
widget('sched',{title:'Preemptive scheduler laboratuvarı',tip:'Görevlerin önceliğini, süresini ve periyodunu değiştir. Her kare 1 tick = 1 ms. FreeRTOS’ta **büyük sayı = yüksek öncelik**.'},b=>{
  const T=[{n:'Task A',p:0,c:4,t:12,k:'var(--lo)'},{n:'Task B',p:1,c:2,t:6,k:'var(--ok)'},{n:'Task C',p:2,c:1,t:5,k:'var(--hi)'}];let pre=true;const N=30;
  const sim=()=>{const r=T.map(()=>0),R=[],miss=T.map(()=>0);let cur=-1;for(let i=0;i<N;i++){T.forEach((x,j)=>{if(i%x.t===0){if(r[j]>0)miss[j]++;r[j]+=x.c}});const rd=T.map((_,j)=>j).filter(j=>r[j]>0);let pick=-1;if(rd.length){pick=rd.reduce((a,c)=>T[c].p>T[a].p?c:a);const mx=T[pick].p,eq=rd.filter(j=>T[j].p===mx);if(eq.length>1){const a=eq.indexOf(cur);pick=eq[(a+1)%eq.length]}if(!pre&&cur>=0&&r[cur]>0)pick=cur}if(pick>=0)r[pick]--;R.push(pick);cur=pick}return{R,miss}};
  const st=el('<div class="stage"></div>'),s=el('<div class="say"></div>');
  const up=()=>{const {R,miss}=sim(),u=20,x0=74;let g='';T.forEach((x,j)=>{const y=20+(2-j)*40;g+=`<text x="2" y="${y+20}" font-size="14" font-weight="600">${x.n}</text><path d="M${x0} ${y+30}H${x0+N*u}" stroke="var(--line)"/>`;for(let i=0;i<N;i+=x.t)g+=`<path d="M${x0+i*u} ${y-4}V${y+30}" stroke="${x.k}" stroke-width="2" stroke-dasharray="2 2"/>`;R.forEach((v,i)=>{if(v===j)g+=`<rect x="${x0+i*u+1}" y="${y+4}" width="${u-2}" height="26" rx="3" fill="${x.k}"/>`})});
    g+=`<text x="2" y="160" font-size="14" font-weight="600">Idle</text>`;R.forEach((v,i)=>{if(v<0)g+=`<rect x="${x0+i*u+1}" y="146" width="${u-2}" height="20" rx="3" fill="var(--mut)" opacity=".5"/>`;if(i%5===0)g+=`<text x="${x0+i*u}" y="186" font-size="13" class="mu" text-anchor="middle">${i}</text>`});
    st.innerHTML=`<svg viewBox="0 0 690 192" style="--mw:600px">${g}</svg>`;const u2=Math.round(T.reduce((a,x)=>a+x.c/x.t,0)*100);
    const M=T.filter((_,j)=>miss[j]).map(x=>x.n);s.className='say '+(M.length?'bad':'');
    s.innerHTML=(M.length?`<strong>${M.join(', ')} deadline kaçırdı:</strong> yeni periyodu geldiğinde eski işi bitmemişti. RTOS kullanmak tek başına deadline garantisi vermez. `:pre?'Yüksek öncelikli görev hazır olduğu anda düşük öncelikliyi <strong>keser</strong> (preemption), işi bitince kesilen görev kaldığı yerden sürer. ':'<strong>Preemption kapalı:</strong> çalışan görev bitene kadar kimse giremez; acil görev bekler. ')+`İşlemci yükü %${u2}.${u2>100?' %100’ü aşan yük hiçbir öncelikle çözülmez.':''} Kesikli çizgi: görevin hazır olduğu an.`};
  const c=el('<div class="cols"></div>');T.forEach(x=>{const d=el(`<div class="bx"><b style="color:${x.k}">${x.n}</b></div>`);d.append(slider('Öncelik',0,3,1,x.p,v=>{x.p=v;up()}),slider('Çalışma',1,6,1,x.c,v=>{x.c=v;up()},v=>v+' ms'),slider('Periyot',4,15,1,x.t,v=>{x.t=v;up()},v=>v+' ms'));d.querySelectorAll('label').forEach(l=>l.className='sl');c.append(d)});
  b.append(st,s,row(check('Preemption açık (configUSE_PREEMPTION 1)',true,v=>{pre=v;up()})),c);up();
});

/* ---- race condition ---- */
widget('race',{title:'Lost update: 10 + 1 + 1 = 11 mi?',tip:'İki görev de [[sharedCounter++]] yapıyor. Aynı senaryoyu mutex’siz ve mutex’li oynat.'},b=>{
  let mx=false,s;
  const A=[['T1','temp = sharedCounter;',{t1:10},'Task1 değeri okudu: temp = 10.'],['T1','preempt',{},'**Tam burada tick geldi:** Task1 kesildi. temp’i 10, ama henüz geri yazmadı.'],['T2','temp = sharedCounter;',{t2:10},'Task2 de okudu. Task1 yazmadığı için hâlâ 10 görüyor.'],['T2','temp = temp + 1;',{t2:11},'Task2 artırdı: 11.'],['T2','sharedCounter = temp;',{sc:11},'Task2 yazdı: sharedCounter = 11.'],['T1','temp = temp + 1;',{t1:11},'Task1 kaldığı yerden devam ediyor. Elindeki **eski** 10’u artırdı: 11.'],['T1','sharedCounter = temp;',{sc:11},{t:'Task1 de 11 yazdı. İki artırma yapıldı ama sonuç **12 değil 11**. Buna **lost update** denir, sebebi **race condition**.',cls:'bad'}]];
  const B=[['T1','xSemaphoreTake',{own:'Task1'},'Task1 mutex’i aldı. Anahtar artık onda.'],['T1','temp = sharedCounter;',{t1:10},'Task1 okudu: 10.'],['T1','preempt',{},'Tick geldi, Task1 kesildi. Ama mutex **hâlâ Task1’de**.'],['T2','xSemaphoreTake',{bl:1},'Task2 mutex’i istedi, alamadı → **Blocked**. CPU harcamadan bekler (portMAX_DELAY).'],['T1','sharedCounter = temp + 1;',{t1:11,sc:11},'Task1 işini bitirdi: 11 yazdı.'],['T1','xSemaphoreGive',{own:'Task2',bl:0},'Task1 mutex’i verdi. Bekleyen Task2 uyanır ve mutex’i alır.'],['T2','temp = sharedCounter;',{t2:11},'Task2 artık **güncel** değeri okuyor: 11.'],['T2','sharedCounter = temp + 1;',{t2:12,sc:12},'Task2 12 yazdı.'],['T2','xSemaphoreGive',{own:'–'},{t:'Sonuç **12**: doğru. Mutex, oku-değiştir-yaz üçlüsünü bölünmez hâle getirdi.',cls:'ok'}]];
  const Q=()=>mx?B:A;
  b.append(row(check('Mutex kullan',false,v=>{mx=v;s.reset()})));
  s=stepper(b,{n:()=>Q().length,ms:2300,draw:i=>{const v={sc:10,t1:'–',t2:'–',own:'–',bl:0};Q().slice(0,i+1).forEach(q=>Object.assign(v,q[2]));const c=Q()[i];
    const K=(n,k)=>`<div class="bx ${c[0]===k&&c[1]!=='preempt'?'on':''} ${k==='T2'&&v.bl?'err':''}"><b>${n} ${c[0]===k?(c[1]==='preempt'?'(kesildi)':'(çalışıyor)'):k==='T2'&&v.bl?'(Blocked)':''}</b><code>${c[0]===k&&c[1]!=='preempt'?esc(c[1]):'…'}</code><br>temp = <strong>${v[k==='T1'?'t1':'t2']}</strong></div>`;
    return`<div class="cols">${K('Task1','T1')}<div class="bx" style="text-align:center"><b>sharedCounter</b><span class="score">${v.sc}</span>${mx?`<br>Mutex sahibi: <strong>${v.own}</strong>`:''}</div>${K('Task2','T2')}</div>`},cap:i=>Q()[i][3]});
});

/* ---- görev durumları ---- */
widget('states',{title:'Bir görevin hayatı',tip:'Hangi çağrı görevi hangi duruma götürür? Şu anki durumdan yapılabilen çağrılara bas.'},b=>{
  const P={Ready:[330,30],Running:[90,30],Blocked:[90,150],Suspended:[330,150]},A={Running:[['vTaskDelay(pdMS_TO_TICKS(1000))','Blocked','Görev 1000 ms **Blocked**. Bu sürede CPU harcamaz; scheduler başka hazır görevi çalıştırır.'],['xSemaphoreTake(…, portMAX_DELAY)','Blocked','Semaphore/mutex boş değilse görev **Blocked** olur ve verilene kadar süresiz bekler.'],['Daha öncelikli görev hazır oldu','Ready','**Preempt** edildi: iş bitmedi ama daha önemli biri var. Ready’de sırasını bekler.'],['vTaskSuspend(handle)','Suspended','**Suspended**: süresi yok. Biri [[vTaskResume]] demeden asla geri dönmez.']],
    Ready:[['Scheduler seçti','Running','Hazır görevler içinde en yüksek öncelikli olan **Running** olur.'],['vTaskSuspend(handle)','Suspended','Başka bir görev bunu askıya aldı.']],Blocked:[['Süre doldu / veri geldi','Ready','Beklenen şey oldu: görev **Ready**. Hemen çalışmaz, önce scheduler’ın seçmesi gerekir.'],['vTaskSuspend(handle)','Suspended','Blocked görev de askıya alınabilir.']],Suspended:[['vTaskResume(handle)','Ready','Görev yeniden **Ready**. Bunu yapabilmek için TaskManager’ın elinde [[TaskHandle_t]] olmalı.']]};
  let c='Ready',m='Görev [[xTaskCreate]] ile oluşturuldu ve **Ready**.';const st=el('<div class="stage"></div>'),s=el('<div class="say" aria-live="polite"></div>'),r=row();
  const up=()=>{st.innerHTML=`<svg viewBox="0 0 520 215" style="max-width:560px"><path d="M230 44H328M328 62H232M160 78V148M330 150L232 80M400 148V80M232 172H328" stroke="var(--line)" stroke-width="3"/>${Object.entries(P).map(([k,p])=>`<rect x="${p[0]}" y="${p[1]}" width="140" height="48" rx="10" fill="${k===c?'var(--acc)':'var(--card)'}" stroke="var(--mut)" stroke-width="1.5"/><text x="${p[0]+70}" y="${p[1]+30}" text-anchor="middle" font-size="17" font-weight="650" style="fill:${k===c?'var(--card)':'var(--ink)'}">${k}</text>`).join('')}</svg>`;
    s.innerHTML=EE.inl(m);r.innerHTML='';A[c].forEach(a=>r.append(btn(esc(a[0]),()=>{c=a[1];m=a[2];up()})))};b.append(st,s,r);up();
});

/* ---- semaphore ---- */
widget('sem',{title:'Binary semaphore bir zil gibidir',tip:'Task1 zili çalar ([[Give]]), Task2 zili bekler ([[Take]]).'},b=>{
  let tok=0,led=0,busy=false,n=0;const o=el('<div class="stage"></div>'),s=el('<div class="say" aria-live="polite">Task2 <code>xSemaphoreTake(…, portMAX_DELAY)</code> satırında bekliyor: Blocked.</div>');
  const up=()=>o.innerHTML=`<div class="cols"><div class="bx"><b>Task1</b><code>xSemaphoreGive(xSemaphore);</code><br>${n} kez verdi</div><div class="bx ${tok?'on':''}" style="text-align:center"><b>Semaphore</b><span class="score">${tok}</span><br>en fazla 1</div><div class="bx ${busy?'':'err'}"><b>Task2 ${busy?'(başka işle meşgul)':'(Blocked)'}</b><code>LATBbits.LATB0 ^= 1;</code><br>LED: <strong>${led?'yanıyor':'sönük'}</strong></div></div>`;
  b.append(o,s,row(btn('Task1: Give',()=>{n++;if(!busy){led^=1;s.innerHTML='Semaphore verildi → Task2 uyandı, semaphore’u aldı (yine 0) ve LED’i değiştirdi.'}else if(tok){s.innerHTML='<strong>Semaphore zaten 1.</strong> Bu sinyal kayboldu: binary semaphore olay <strong>saymaz</strong>. Kaç kez olduğunu bilmen gerekiyorsa counting semaphore ya da queue kullan.'}else{tok=1;s.innerHTML='Task2 meşgul. Sinyal semaphore’da bekliyor, kaybolmadı.'}up()},'pri'),btn('Task2’yi meşgul et / serbest bırak',()=>{busy=!busy;if(!busy&&tok){tok=0;led^=1;s.innerHTML='Task2 serbest kaldı, bekleyen sinyali aldı ve LED’i <strong>bir kez</strong> değiştirdi.'}else s.innerHTML=busy?'Task2 artık başka bir iş yapıyor.':'Task2 yeniden Take satırında bekliyor.';up()})));up();
});

/* ---- queue ---- */
widget('queue',{title:'Hız kuyruğunu boz ve koru',tip:'Kapasite 5. Arıza düğmelerine bas ve iki örneğin (Example 1 ve 2) nasıl davrandığını karşılaştır.'},b=>{
  let q=[],v=0,safe=true,run=true,dead=false,slow=false,badN=false,err=false,rec=0,t=0,since=0,full=0,msg='Sistem çalışıyor.',cls='';
  const o=el('<div class="stage"></div>'),s=el('<div class="say" aria-live="polite"></div>');
  const up=()=>{o.innerHTML=`<div class="cols"><div class="bx ${dead?'err':full&&!safe?'err':'on'}"><b>Sender ${dead?'(durdu)':full&&!safe?'(Blocked)':''}</b>vehicleSpeed = ${v}</div><div class="bx"><b>Queue ${q.length}/5</b><div class="bits">${[0,1,2,3,4].map(i=>`<span class="${q[i]!=null?(q[i]>250?'x':'a'):''}" style="min-width:40px">${q[i]??''}</span>`).join('')}</div></div><div class="bx ${!dead||safe?'on':'err'}"><b>Receiver ${dead&&!safe&&!q.length?'(sonsuza dek Blocked)':''}</b>receivedSpeed = <strong>${rec}</strong><br>queueError = <strong style="color:${err?'var(--bad)':'var(--ok)'}">${safe?err:'(yok)'}</strong></div></div>`;s.className='say '+cls;s.innerHTML=msg};
  const tick=()=>{if(!run)return;t++;
    if(!dead){let x;if(badN){x=999;badN=false}else{v=v>=120?0:v+10;x=v}if(q.length<5){q.push(x);full=0}else{full++;if(safe){err=true;msg='<strong>Overflow algılandı:</strong> kuyruk 10 ms sonra hâlâ dolu, <code>xQueueSend() != pdPASS</code> → <code>queueError = true</code>. Gönderici kilitlenmedi.';cls='bad'}else{v-=10;msg='<strong>Kuyruk dolu ve <code>portMAX_DELAY</code>:</strong> gönderici süresiz bekliyor. Kimsenin haberi yok.';cls='bad'}}}
    if(!slow||t%4===0){if(q.length){const x=q.shift();since=0;if(safe&&x>250){err=true;rec=0;msg='<strong>Geçersiz veri:</strong> 999 &gt; MAX_VALID_SPEED_KPH → <code>receivedSpeed = 0</code>, <code>queueError = true</code>.';cls='bad'}else{rec=x;if(x>250){msg='<strong>999 km/h kabul edildi.</strong> Example 1’de data validation yok.';cls='bad'}}}else{since++;if(safe&&since>=2){err=true;rec=0;msg='<strong>Receive timeout:</strong> 200 ms veri gelmedi → fallback <code>receivedSpeed = 0</code> ve hata bayrağı.';cls='bad'}else if(!safe&&dead){msg=`<strong>Sessiz arıza:</strong> alıcı sonsuza dek bekliyor, <code>receivedSpeed</code> ${rec} değerinde <strong>donup kaldı</strong>. Araç dursa bile sistem ${rec} km/h sanıyor.`;cls='bad'}}}up()};
  const reset=()=>{q=[];v=0;dead=slow=badN=err=false;rec=0;since=full=0;msg='Sistem çalışıyor. Gönderici 100 ms’de bir hız yolluyor.';cls='';d.classList.remove('on');w.classList.remove('on');up()};
  const d=btn('Göndericiyi öldür',x=>{dead=!dead;x.classList.toggle('on',dead)},'bad'),w=btn('Alıcıyı yavaşlat',x=>{slow=!slow;x.classList.toggle('on',slow)},'bad');
  b.append(row(check('Example 2 (güvenli: finite timeout, kontrol, doğrulama)',true,x=>{safe=x;reset()})),o,s,row(d,w,btn('999 km/h gönder',()=>{badN=true},'bad'),btn('Sıfırla',reset),btn('Duraklat',x=>{run=!run;x.textContent=run?'Duraklat':'Sürdür'})));reset();EE.loop(b,tick,850);
});

/* ---- L12 çağrı zinciri ---- */
widget('chain',{title:'Bir interrupt’ın yolculuğu: _T1Interrupt',tip:'AN0 gerilimini seç ve ISR’ın 5 çağrısını katman katman izle. Sayısal sabitler (5 V referans, 12 bit ADC, ¼ bölücü) örnek değerlerdir.'},b=>{
  let an=2.5,s,ds=0,cd=.4;const C=`void __attribute__((__interrupt__, auto_psv)) _T1Interrupt(void) {
  IFS0bits.T1IF = 0;
  float vout = RTE_IoHwAb_Read_Vout_V();
  RTE_Write_Vin(vout);
  RTE_Call_ASW_Step();
  float duty = RTE_Read_phase1();
  RTE_IoHwAb_SetBuckDuty(duty);
}`;
  const L=[2,3,3,3,4,5,5,6,7,7];
  const val=()=>{const c=Math.round(an/5*4095),va=c*5/4095,vo=va/.25,e=12-vo,raw=cd,dy=Math.min(.95,Math.max(.01,raw)),nx=e*.5+.001*ds;return{c,va,vo,e,dy,nx}};
  b.append(row(slider('AN0 gerilimi',0,4,.05,an,v=>{an=v;s.redraw()},v=>v.toFixed(2)+' V')));
  const Y={'SchM':0,'RTE':1,'ASW':2,'IoHwAb':3,'MCAL':4,'Donanım':5};
  const S=()=>{const v=val(),f=x=>x.toFixed(2);return[
    ['SchM','Timer1 taştı, ISR başladı. İlk iş **interrupt bayrağını temizlemek** ([[T1IF = 0]]). Temizlenmezse ISR biter bitmez yeniden girilir ve [[main]] hiç çalışmaz.'],
    ['RTE','1) SchM doğrudan ADC’ye gitmez, RTE’nin proxy fonksiyonunu çağırır.'],
    ['IoHwAb','RTE → IoHwAb: [[IoHwAb_Read_Vout_V()]]. Donanımı “gerilim” diline çeviren katman.'],
    ['MCAL',`IoHwAb → MCAL: [[Adc_MCAL_ReadCounts(ADC_CH_VOUT)]] = **${v.c}** count. IoHwAb çevirir: ${v.c}·5/4095 = ${f(v.va)} V, bölücü oranına bölünce **Vout = ${f(v.vo)} V**.`],
    ['RTE',`2) [[RTE_Write_Vin(${f(v.vo)})]]: değer RTE’nin [[static float RTE_Vin]] değişkenine yazılır.`],
    ['ASW',`3) [[RTE_Call_ASW_Step()]]: wrapper girişi modele koyar ([[ASW_Buck_SetVin]]), [[step1()]] çalışır. Hata = 12 − ${f(v.vo)} = **${f(v.e)} V**.`],
    ['ASW',`PI: u = 0.5·(${f(v.e)}) + 0.001·integral = ${v.nx.toFixed(3)}. Bu değer **bir sonraki** adımda çıkışa verilir (computational delay) ve [0.01, 0.95] aralığına sınırlanır → sonraki duty **${f(Math.min(.95,Math.max(.01,v.nx)))}**.`],
    ['RTE','4) [[RTE_Read_phase1()]]: ASW çıkışı (duty) RTE’den okunur.'],
    ['IoHwAb','5) [[RTE_IoHwAb_SetBuckDuty(duty)]] → IoHwAb, duty’yi [[DUTY_MIN]]/[[DUTY_MAX]] ile bir kez daha sınırlar.'],
    ['Donanım','MCAL [[Pwm_MCAL_SetDuty_01()]] PWM registerlerini yazar. PWM1H high-side, PWM1L low-side anahtarı **complementary** sürer. ISR biter, [[main]] içindeki [[Nop()]] döngüsüne dönülür.']]};
  s=stepper(b,{n:10,ms:3000,draw:i=>{const c=S()[i][0];return`<div class="bits" style="gap:6px;margin-bottom:12px">${Object.keys(Y).map(k=>`<span class="${k===c?'a':''}" style="font-family:var(--body);font-weight:${k===c?700:400};min-width:78px;height:40px">${k}</span>`).join('')}</div><div class="cb"><pre>${EE.lines(C,n=>n===L[i]?'on':'')}</pre></div>`},cap:i=>S()[i][1]});
});
})();
