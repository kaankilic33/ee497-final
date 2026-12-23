/* otomatik uretildi: tools/build.py */
/* Ders 8, 9 ve 12 modelleri: AUTOSAR, RTOS, çağrı zinciri */
(function(){
const {widget,stepper,slider,check,btn,row,el,esc,tbox}=EE;

/* ---- AUTOSAR katmanları ---- */
const LY=[['asw','Application Software (SWC1, SWC2 … SWCn)',10,8,520,46,'var(--lobg)','**ASW:** the part that knows “what the car will do”. It is independent of the hardware; it is usually designed in Simulink. Every feature (window, temperature measurement…) can be a separate SWC.'],
['rte','AUTOSAR Runtime Environment (RTE)',10,60,520,34,'var(--warnbg)','**RTE:** the only thing the SWCs talk to. It provides the communication between SWCs and (through the BSW) between ECUs by using **port**s.'],
['srv','Services Layer',10,100,150,122,'var(--okbg)','**Services Layer:** System, Memory, Crypto, Communication and off-board communication services. DEM, FIM, DCM and NvM live here. On the left side it goes down to just above the microcontroller.'],
['eal','ECU Abstraction Layer',166,100,230,58,'color-mix(in srgb,var(--w9) 22%,var(--card))','**ECU Abstraction Layer:** hides which pin and which ADC channel is used; it gives a hardware-independent interface such as “read the coolant temperature”. Inside, it uses the MCAL.'],
['mcal','MCAL',166,164,230,58,'color-mix(in srgb,var(--w14) 24%,var(--card))','**MCAL:** Microcontroller Abstraction Layer. It directly knows the registers, pins, ADC channels, timers and the CAN controller. **It depends completely on the hardware.**'],
['cdd','Complex Device Drivers',402,100,128,122,'var(--badbg)','**CDD:** special drivers that do not fit into the standard layers. It goes directly from the RTE down to the hardware and is usually coded **by hand**.'],
['mcu','Microcontroller',10,228,520,36,'var(--ink)','**Microcontroller:** the actual hardware.']];
const stack=(on,hot)=>`<svg viewBox="0 0 540 272" style="--mw:0;max-width:660px">${LY.map(l=>{const a=on?on.includes(l[0]):true;return`<g data-l="${l[0]}" style="cursor:pointer" opacity="${a?1:.35}"><rect x="${l[2]}" y="${l[3]}" width="${l[4]}" height="${l[5]}" rx="6" fill="${hot&&hot.includes(l[0])?'var(--hi)':l[6]}" stroke="${on&&a?'var(--ink)':'var(--line)'}" stroke-width="${on&&a?2.5:1}"/>${tbox(l[2]+l[4]/2,l[3]+l[5]/2,l[4],l[1],l[4]<140?14:15).replace(/<text/g,`<text style="fill:${l[0]==='mcu'||(hot&&hot.includes(l[0]))?'var(--card)':'var(--ink)'}"`)}</g>`}).join('')}</svg>`;
widget('layers',{title:'Explore the AUTOSAR layers',tip:'Tap a layer or choose a scenario.'},b=>{
  const st=el('<div class="stage"></div>'),s=el('<div class="say" aria-live="polite"></div>');
  const S={'Infineon MCU instead of NXP':[['mcal','mcu'],['mcal','mcu'],'When the MCU changes, only the **MCAL** (and the CDD, if there is one) changes. The ECU-AL offers the same interface, so **not a single line** of the ASW is touched. This is the reason AUTOSAR exists.'],
  'Temperature reading path':[['asw','rte','eal','mcal','mcu'],[],'SWC → RTE → ECU-AL ([[EcuAb_GetSensorValue(SENSOR_COOLANT_TEMPERATURE)]]) → MCAL ([[Adc_ReadGroup(...)]]) → ADC hardware. The value comes back up the same way.'],
  'Where is the middleware?':[['rte','srv','eal','mcal','cdd'],[],'**Middleware = RTE + BSW.** It provides a standard interface between the SWCs and handles the communication inside an ECU and between ECUs.'],
  'Where is the BSW?':[['srv','eal','mcal','cdd'],[],'**Basic Software** = Services + ECU Abstraction + MCAL + Complex Device Drivers. It depends on the hardware, is written in C, and is usually generated with configuration tools.']};
  const r=row();const sh=(o,h,t)=>{st.innerHTML=stack(o,h);s.innerHTML=EE.inl(t)};Object.keys(S).forEach(k=>r.append(btn(k,x=>{[...r.children].forEach(c=>c.classList.toggle('on',c===x));sh(...S[k])})));
  st.onclick=e=>{const g=e.target.closest('[data-l]');if(!g)return;[...r.children].forEach(c=>c.classList.remove('on'));const l=LY.find(x=>x[0]===g.dataset.l);sh([l[0]],[],l[7])};
  b.append(r,st,s);sh(null,null,'The higher you go, the farther you are from the hardware: the MCAL knows registers, the ASW only knows “the coolant is at 92 °C”.');
});

/* ---- VFB / dağıtım ---- */
widget('vfb',{title:'Distribute the SWCs to ECUs',tip:'Adaptive Cruise Control: radar → decision → brake. Tap an SWC to move it to another ECU.'},b=>{
  const S=[['Sensor SWC',0],['Control SWC',0],['Actuator SWC',0]],o=el('<div></div>');
  const up=()=>{o.innerHTML='';const c=el('<div class="cols"></div>');[0,1,2].forEach(e=>{const d=el(`<div class="bx"><b>ECU ${e+1}</b><div style="min-height:104px;display:grid;gap:6px;align-content:start;margin:8px 0"></div><div class="bx" style="background:var(--warnbg);padding:5px 10px">RTE</div><div class="bx" style="background:var(--sunk);padding:5px 10px;margin-top:4px">BSW</div></div>`);S.forEach((x)=>{if(x[1]===e)d.children[1].append(btn(x[0],()=>{x[1]=(x[1]+1)%3;up()}))});c.append(d)});
    const L=(a,b)=>`<li><strong>${S[a][0]} → ${S[b][0]}:</strong> ${S[a][1]===S[b][1]?'same ECU, inside the RTE':'different ECU: RTE → BSW → <strong>CAN/LIN/Ethernet</strong> → BSW → RTE'}</li>`;
    o.append(c,el(`<div class="say"><ul style="margin:0 0 8px;padding-left:1.2em">${L(0,1)}${L(1,2)}</ul>In both cases the code of the SWC has the same line: <code>Rte_Write_TargetSpeed(v);</code> The SWC <strong>does not notice</strong> where its neighbor is.</div>`))};up();b.append(o);
});

/* ---- Autosar_Simple_Project ---- */
widget('asr1',{title:'Run Autosar_Simple_Project',tip:'Change the RB7 button and follow one round of SchM step by step.'},b=>{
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
  const T=[[1,'The [[while(1)]] in main.c calls [[SchM_Run()]] all the time. There is no operating system; SchM decides the order.'],[7,'**SWC_Button_Reader (Sender):** reads the pin with the MCAL function [[Dio_ReadChannel]].'],[8,'It writes the value to the RTE. It knows nothing about the LED or the UART.'],[11,'**SWC_LED_Handler (Receiver + Client):** **reads** the state from the RTE (Sender-Receiver), then **asks for a service** from the LED driver (Client-Server).'],[15,'**SWC_UART_Logger (Receiver):** reads the same value and sends a message over UART. In the simulation, [[U1TXREG]] changes.'],[1,'The round is finished, the loop goes back to the start. No SWC called another one directly; they all talked only to the RTE.']];
  const a=btn('RB7 = 1 (pressed)',()=>{btnv^=1;a.textContent=btnv?'RB7 = 1 (pressed)':'RB7 = 0 (released)';s.reset()});b.append(row(a));
  s=stepper(b,{n:6,ms:2600,draw:(i,st)=>{const rte=i>=2,led=i>=3,ua=i>=4;st.innerHTML=`<div class="cols"><div class="bx on"><b>RB7 (button)</b>${btnv}</div><div class="bx ${rte?'on':''}"><b>RTE: ButtonState</b>${rte?btnv:'?'}</div><div class="bx ${led&&btnv?'on':''}"><b>RB8 (LED)</b>${led?(btnv?'High, on':'Low, off'):'?'}</div><div class="bx ${ua?'on':''}"><b>UART</b>${ua?(btnv?'Button Pressed':'Button Released'):'–'}</div></div><div class="cb"><pre>${EE.lines(C,n=>n===T[i][0]?'on':'')}</pre></div>`},cap:i=>T[i][1]});
});

/* ---- zamanlayıcı ---- */
widget('sched',{title:'Preemptive scheduler lab',tip:'Change the priority, run time and period of the tasks. Each square is 1 tick = 1 ms. In FreeRTOS, **bigger number = higher priority**.'},b=>{
  const T=[{n:'Task A',p:0,c:4,t:12,k:'var(--lo)'},{n:'Task B',p:1,c:2,t:6,k:'var(--ok)'},{n:'Task C',p:2,c:1,t:5,k:'var(--hi)'}];let pre=true;const N=30;
  const sim=()=>{const r=T.map(()=>0),R=[],miss=T.map(()=>0);let cur=-1;for(let i=0;i<N;i++){T.forEach((x,j)=>{if(i%x.t===0){if(r[j]>0)miss[j]++;r[j]+=x.c}});const rd=T.map((_,j)=>j).filter(j=>r[j]>0);let pick=-1;if(rd.length){pick=rd.reduce((a,c)=>T[c].p>T[a].p?c:a);const mx=T[pick].p,eq=rd.filter(j=>T[j].p===mx);if(eq.length>1){const a=eq.indexOf(cur);pick=eq[(a+1)%eq.length]}if(!pre&&cur>=0&&r[cur]>0)pick=cur}if(pick>=0)r[pick]--;R.push(pick);cur=pick}return{R,miss}};
  const st=el('<div class="stage"></div>'),s=el('<div class="say"></div>');
  const up=()=>{const {R,miss}=sim(),u=20,x0=74;let g='';T.forEach((x,j)=>{const y=20+(2-j)*40;g+=`<text x="2" y="${y+20}" font-size="14" font-weight="600">${x.n}</text><path d="M${x0} ${y+30}H${x0+N*u}" stroke="var(--line)"/>`;for(let i=0;i<N;i+=x.t)g+=`<path d="M${x0+i*u} ${y-4}V${y+30}" stroke="${x.k}" stroke-width="2" stroke-dasharray="2 2"/>`;R.forEach((v,i)=>{if(v===j)g+=`<rect x="${x0+i*u+1}" y="${y+4}" width="${u-2}" height="26" rx="3" fill="${x.k}"/>`})});
    g+=`<text x="2" y="160" font-size="14" font-weight="600">Idle</text>`;R.forEach((v,i)=>{if(v<0)g+=`<rect x="${x0+i*u+1}" y="146" width="${u-2}" height="20" rx="3" fill="var(--mut)" opacity=".5"/>`;if(i%5===0)g+=`<text x="${x0+i*u}" y="186" font-size="13" class="mu" text-anchor="middle">${i}</text>`});
    st.innerHTML=`<svg viewBox="0 0 690 192" style="--mw:600px">${g}</svg>`;const u2=Math.round(T.reduce((a,x)=>a+x.c/x.t,0)*100);
    const M=T.filter((_,j)=>miss[j]).map(x=>x.n);s.className='say '+(M.length?'bad':'');
    s.innerHTML=(M.length?`<strong>${M.join(', ')} missed the deadline:</strong> when the new period came, the old work was not finished. Using an RTOS alone does not guarantee deadlines. `:pre?'As soon as the high-priority task is ready, it <strong>interrupts</strong> the low-priority one (preemption); when it finishes, the interrupted task continues from where it stopped. ':'<strong>Preemption off:</strong> nobody can get in until the running task finishes; the urgent task waits. ')+`CPU load ${u2}%.${u2>100?' No choice of priorities can fix a load above 100%.':''} Dashed line: the moment the task becomes ready.`};
  const c=el('<div class="cols"></div>');T.forEach(x=>{const d=el(`<div class="bx"><b style="color:${x.k}">${x.n}</b></div>`);d.append(slider('Priority',0,3,1,x.p,v=>{x.p=v;up()}),slider('Run time',1,6,1,x.c,v=>{x.c=v;up()},v=>v+' ms'),slider('Period',4,15,1,x.t,v=>{x.t=v;up()},v=>v+' ms'));d.querySelectorAll('label').forEach(l=>l.className='sl');c.append(d)});
  b.append(st,s,row(check('Preemption on (configUSE_PREEMPTION 1)',true,v=>{pre=v;up()})),c);up();
});

/* ---- race condition ---- */
widget('race',{title:'Lost update: is 10 + 1 + 1 = 11?',tip:'Both tasks do [[sharedCounter++]]. Play the same scenario without and with a mutex.'},b=>{
  let mx=false,s;
  const A=[['T1','temp = sharedCounter;',{t1:10},'Task1 read the value: temp = 10.'],['T1','preempt',{},'**The tick came exactly here:** Task1 was interrupted. Its temp is 10, but it has not written it back yet.'],['T2','temp = sharedCounter;',{t2:10},'Task2 read it too. Task1 has not written yet, so it still sees 10.'],['T2','temp = temp + 1;',{t2:11},'Task2 added one: 11.'],['T2','sharedCounter = temp;',{sc:11},'Task2 wrote: sharedCounter = 11.'],['T1','temp = temp + 1;',{t1:11},'Task1 continues from where it stopped. It added one to the **old** 10 in its hand: 11.'],['T1','sharedCounter = temp;',{sc:11},{t:'Task1 also wrote 11. There were two increments but the result is **11, not 12**. This is called a **lost update**, and its cause is a **race condition**.',cls:'bad'}]];
  const B=[['T1','xSemaphoreTake',{own:'Task1'},'Task1 took the mutex. Now it has the key.'],['T1','temp = sharedCounter;',{t1:10},'Task1 read: 10.'],['T1','preempt',{},'The tick came, Task1 was interrupted. But the mutex is **still with Task1**.'],['T2','xSemaphoreTake',{bl:1},'Task2 asked for the mutex and could not get it → **Blocked**. It waits without using the CPU (portMAX_DELAY).'],['T1','sharedCounter = temp + 1;',{t1:11,sc:11},'Task1 finished its work: it wrote 11.'],['T1','xSemaphoreGive',{own:'Task2',bl:0},'Task1 gave the mutex back. The waiting Task2 wakes up and takes the mutex.'],['T2','temp = sharedCounter;',{t2:11},'Task2 now reads the **up-to-date** value: 11.'],['T2','sharedCounter = temp + 1;',{t2:12,sc:12},'Task2 wrote 12.'],['T2','xSemaphoreGive',{own:'–'},{t:'The result is **12**: correct. The mutex made the three steps read-modify-write indivisible.',cls:'ok'}]];
  const Q=()=>mx?B:A;
  b.append(row(check('Use a mutex',false,v=>{mx=v;s.reset()})));
  s=stepper(b,{n:()=>Q().length,ms:2300,draw:i=>{const v={sc:10,t1:'–',t2:'–',own:'–',bl:0};Q().slice(0,i+1).forEach(q=>Object.assign(v,q[2]));const c=Q()[i];
    const K=(n,k)=>`<div class="bx ${c[0]===k&&c[1]!=='preempt'?'on':''} ${k==='T2'&&v.bl?'err':''}"><b>${n} ${c[0]===k?(c[1]==='preempt'?'(interrupted)':'(running)'):k==='T2'&&v.bl?'(Blocked)':''}</b><code>${c[0]===k&&c[1]!=='preempt'?esc(c[1]):'…'}</code><br>temp = <strong>${v[k==='T1'?'t1':'t2']}</strong></div>`;
    return`<div class="cols">${K('Task1','T1')}<div class="bx" style="text-align:center"><b>sharedCounter</b><span class="score">${v.sc}</span>${mx?`<br>Mutex owner: <strong>${v.own}</strong>`:''}</div>${K('Task2','T2')}</div>`},cap:i=>Q()[i][3]});
});

/* ---- görev durumları ---- */
widget('states',{title:'The life of a task',tip:'Which call takes the task to which state? Press the calls that are possible from the state it is in now.'},b=>{
  const P={Ready:[330,30],Running:[90,30],Blocked:[90,150],Suspended:[330,150]},A={Running:[['vTaskDelay(pdMS_TO_TICKS(1000))','Blocked','The task is **Blocked** for 1000 ms. It uses no CPU during this time; the scheduler runs another ready task.'],['xSemaphoreTake(…, portMAX_DELAY)','Blocked','If the semaphore/mutex is not free, the task becomes **Blocked** and waits without a time limit until it is given.'],['A higher-priority task became ready','Ready','It was **preempted**: its work is not finished but there is something more important. It waits for its turn in Ready.'],['vTaskSuspend(handle)','Suspended','**Suspended**: it has no time limit. It never comes back until someone calls [[vTaskResume]].']],
    Ready:[['The scheduler picked it','Running','Among the ready tasks, the one with the highest priority becomes **Running**.'],['vTaskSuspend(handle)','Suspended','Another task suspended this one.']],Blocked:[['Time is up / data arrived','Ready','What it was waiting for happened: the task is **Ready**. It does not run immediately, the scheduler must pick it first.'],['vTaskSuspend(handle)','Suspended','A Blocked task can be suspended too.']],Suspended:[['vTaskResume(handle)','Ready','The task is **Ready** again. To be able to do this, TaskManager must have the [[TaskHandle_t]].']]};
  let c='Ready',m='The task was created with [[xTaskCreate]] and is **Ready**.';const st=el('<div class="stage"></div>'),s=el('<div class="say" aria-live="polite"></div>'),r=row();
  const up=()=>{st.innerHTML=`<svg viewBox="0 0 520 215" style="max-width:560px"><path d="M230 44H328M328 62H232M160 78V148M330 150L232 80M400 148V80M232 172H328" stroke="var(--line)" stroke-width="3"/>${Object.entries(P).map(([k,p])=>`<rect x="${p[0]}" y="${p[1]}" width="140" height="48" rx="10" fill="${k===c?'var(--acc)':'var(--card)'}" stroke="var(--mut)" stroke-width="1.5"/><text x="${p[0]+70}" y="${p[1]+30}" text-anchor="middle" font-size="17" font-weight="650" style="fill:${k===c?'var(--card)':'var(--ink)'}">${k}</text>`).join('')}</svg>`;
    s.innerHTML=EE.inl(m);r.innerHTML='';A[c].forEach(a=>r.append(btn(esc(a[0]),()=>{c=a[1];m=a[2];up()})))};b.append(st,s,r);up();
});

/* ---- semaphore ---- */
widget('sem',{title:'A binary semaphore is like a bell',tip:'Task1 rings the bell ([[Give]]), Task2 waits for the bell ([[Take]]).'},b=>{
  let tok=0,led=0,busy=false,n=0;const o=el('<div class="stage"></div>'),s=el('<div class="say" aria-live="polite">Task2 is waiting at the line <code>xSemaphoreTake(…, portMAX_DELAY)</code>: Blocked.</div>');
  const up=()=>o.innerHTML=`<div class="cols"><div class="bx"><b>Task1</b><code>xSemaphoreGive(xSemaphore);</code><br>given: ${n}×</div><div class="bx ${tok?'on':''}" style="text-align:center"><b>Semaphore</b><span class="score">${tok}</span><br>at most 1</div><div class="bx ${busy?'':'err'}"><b>Task2 ${busy?'(busy with other work)':'(Blocked)'}</b><code>LATBbits.LATB0 ^= 1;</code><br>LED: <strong>${led?'on':'off'}</strong></div></div>`;
  b.append(o,s,row(btn('Task1: Give',()=>{n++;if(!busy){led^=1;s.innerHTML='The semaphore was given → Task2 woke up, took the semaphore (0 again) and toggled the LED.'}else if(tok){s.innerHTML='<strong>The semaphore is already 1.</strong> This signal was lost: a binary semaphore <strong>does not count</strong> events. If you need to know how many times it happened, use a counting semaphore or a queue.'}else{tok=1;s.innerHTML='Task2 is busy. The signal waits in the semaphore, it was not lost.'}up()},'pri'),btn('Make Task2 busy / free',()=>{busy=!busy;if(!busy&&tok){tok=0;led^=1;s.innerHTML='Task2 is free again, it took the waiting signal and toggled the LED <strong>once</strong>.'}else s.innerHTML=busy?'Task2 is now doing other work.':'Task2 is waiting at the Take line again.';up()})));up();
});

/* ---- queue ---- */
widget('queue',{title:'Break and protect the speed queue',tip:'Capacity 5. Press the fault buttons and compare how the two examples (Example 1 and 2) behave.'},b=>{
  let q=[],v=0,safe=true,run=true,dead=false,slow=false,badN=false,err=false,rec=0,t=0,since=0,full=0,msg='The system is running.',cls='';
  const o=el('<div class="stage"></div>'),s=el('<div class="say" aria-live="polite"></div>');
  const up=()=>{o.innerHTML=`<div class="cols"><div class="bx ${dead?'err':full&&!safe?'err':'on'}"><b>Sender ${dead?'(stopped)':full&&!safe?'(Blocked)':''}</b>vehicleSpeed = ${v}</div><div class="bx"><b>Queue ${q.length}/5</b><div class="bits">${[0,1,2,3,4].map(i=>`<span class="${q[i]!=null?(q[i]>250?'x':'a'):''}" style="min-width:40px">${q[i]??''}</span>`).join('')}</div></div><div class="bx ${!dead||safe?'on':'err'}"><b>Receiver ${dead&&!safe&&!q.length?'(Blocked forever)':''}</b>receivedSpeed = <strong>${rec}</strong><br>queueError = <strong style="color:${err?'var(--bad)':'var(--ok)'}">${safe?err:'(none)'}</strong></div></div>`;s.className='say '+cls;s.innerHTML=msg};
  const tick=()=>{if(!run)return;t++;
    if(!dead){let x;if(badN){x=999;badN=false}else{v=v>=120?0:v+10;x=v}if(q.length<5){q.push(x);full=0}else{full++;if(safe){err=true;msg='<strong>Overflow detected:</strong> the queue is still full after 10 ms, <code>xQueueSend() != pdPASS</code> → <code>queueError = true</code>. The sender did not lock up.';cls='bad'}else{v-=10;msg='<strong>Queue full and <code>portMAX_DELAY</code>:</strong> the sender waits without a time limit. Nobody knows about it.';cls='bad'}}}
    if(!slow||t%4===0){if(q.length){const x=q.shift();since=0;if(safe&&x>250){err=true;rec=0;msg='<strong>Invalid data:</strong> 999 &gt; MAX_VALID_SPEED_KPH → <code>receivedSpeed = 0</code>, <code>queueError = true</code>.';cls='bad'}else{rec=x;if(x>250){msg='<strong>999 km/h was accepted.</strong> Example 1 has no data validation.';cls='bad'}}}else{since++;if(safe&&since>=2){err=true;rec=0;msg='<strong>Receive timeout:</strong> no data for 200 ms → fallback <code>receivedSpeed = 0</code> and the error flag.';cls='bad'}else if(!safe&&dead){msg=`<strong>Silent fault:</strong> the receiver waits forever, <code>receivedSpeed</code> is <strong>frozen</strong> at ${rec}. Even if the car stops, the system thinks it is ${rec} km/h.`;cls='bad'}}}up()};
  const reset=()=>{q=[];v=0;dead=slow=badN=err=false;rec=0;since=full=0;msg='The system is running. The sender sends a speed every 100 ms.';cls='';d.classList.remove('on');w.classList.remove('on');up()};
  const d=btn('Kill the sender',x=>{dead=!dead;x.classList.toggle('on',dead)},'bad'),w=btn('Slow down the receiver',x=>{slow=!slow;x.classList.toggle('on',slow)},'bad');
  b.append(row(check('Example 2 (safe: finite timeout, check, validation)',true,x=>{safe=x;reset()})),o,s,row(d,w,btn('Send 999 km/h',()=>{badN=true},'bad'),btn('Reset',reset),btn('Pause',x=>{run=!run;x.textContent=run?'Pause':'Resume'})));reset();EE.loop(b,tick,850);
});

/* ---- L12 çağrı zinciri ---- */
widget('chain',{title:'The journey of an interrupt: _T1Interrupt',tip:'Choose the AN0 voltage and follow the 5 calls of the ISR layer by layer. The numeric constants (5 V reference, 12-bit ADC, ¼ divider) are example values.'},b=>{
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
  b.append(row(slider('AN0 voltage',0,4,.05,an,v=>{an=v;s.redraw()},v=>v.toFixed(2)+' V')));
  const Y={'SchM':0,'RTE':1,'ASW':2,'IoHwAb':3,'MCAL':4,'The hardware':5};
  const S=()=>{const v=val(),f=x=>x.toFixed(2);return[
    ['SchM','Timer1 overflowed, the ISR started. The first job is **clearing the interrupt flag** ([[T1IF = 0]]). If it is not cleared, the ISR is entered again as soon as it ends, and [[main]] never runs.'],
    ['RTE','1) SchM does not go directly to the ADC, it calls the proxy function of the RTE.'],
    ['IoHwAb','RTE → IoHwAb: [[IoHwAb_Read_Vout_V()]]. This is the layer that translates the hardware into the language of “voltage”.'],
    ['MCAL',`IoHwAb → MCAL: [[Adc_MCAL_ReadCounts(ADC_CH_VOUT)]] = **${v.c}** counts. IoHwAb converts it: ${v.c}·5/4095 = ${f(v.va)} V, divided by the divider ratio this gives **Vout = ${f(v.vo)} V**.`],
    ['RTE',`2) [[RTE_Write_Vin(${f(v.vo)})]]: the value is written to the RTE variable [[static float RTE_Vin]].`],
    ['ASW',`3) [[RTE_Call_ASW_Step()]]: the wrapper puts the input into the model ([[ASW_Buck_SetVin]]), then [[step1()]] runs. Error = 12 − ${f(v.vo)} = **${f(v.e)} V**.`],
    ['ASW',`PI: u = 0.5·(${f(v.e)}) + 0.001·integral = ${v.nx.toFixed(3)}. This value goes to the output in the **next** step (computational delay) and is limited to the range [0.01, 0.95] → next duty **${f(Math.min(.95,Math.max(.01,v.nx)))}**.`],
    ['RTE','4) [[RTE_Read_phase1()]]: the ASW output (duty) is read from the RTE.'],
    ['IoHwAb','5) [[RTE_IoHwAb_SetBuckDuty(duty)]] → IoHwAb limits the duty once more with [[DUTY_MIN]]/[[DUTY_MAX]].'],
    ['The hardware','The MCAL function [[Pwm_MCAL_SetDuty_01()]] writes the PWM registers. PWM1H drives the high-side switch and PWM1L the low-side switch, in a **complementary** way. The ISR ends, and we return to the [[Nop()]] loop inside [[main]].']]};
  s=stepper(b,{n:10,ms:3000,draw:i=>{const c=S()[i][0];return`<div class="bits" style="gap:6px;margin-bottom:12px">${Object.keys(Y).map(k=>`<span class="${k===c?'a':''}" style="font-family:var(--body);font-weight:${k===c?700:400};min-width:78px;height:40px">${k}</span>`).join('')}</div><div class="cb"><pre>${EE.lines(C,n=>n===L[i]?'on':'')}</pre></div>`},cap:i=>S()[i][1]});
});
})();
