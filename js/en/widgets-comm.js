/* otomatik uretildi: tools/build.py */
/* Ders 7 modelleri: I2C, SPI, UART, CAN, CRC, DBC, DMA */
(function(){
const {widget,stepper,slider,check,btn,row,el,path,esc,tbox}=EE;
const bin=(v,n)=>(v>>>0).toString(2).padStart(n,'0').slice(-n), hex=(v,n)=>'0x'+(v>>>0).toString(16).toUpperCase().padStart(n||2,'0');

/* ---- I2C çerçevesi ---- */
widget('i2c',{title:'Follow the I2C frame step by step',tip:'See what happens on the SDA and SCL lines, and **who** drives the line at that moment.'},b=>{
  let rw=0,present=true,addr=0x50,data=0xA7;
  const parts=()=>{const a=bin(addr,7).split('').map(Number),d=bin(data,8).split('').map(Number);
    const P=[{n:'Start',k:'S'},{n:'Address',bits:a,by:'Host'},{n:'R/W̄',bits:[rw],by:'Host'},{n:'ACK',bits:[present?0:1],by:'Client'}];
    if(present){P.push({n:'Data',bits:d,by:rw?'Client':'Host'},{n:'ACK',bits:[rw?1:0],by:rw?'Host':'Client',last:1})}
    P.push({n:'Stop',k:'P'});return P};
  const draw=i=>{const P=parts();const u=30,W=24*u+60;let x=30,sda=[[x,1]],scl=[[x,1]],marks='';
    const lvl=(arr,xx,v)=>{const l=arr[arr.length-1];if(l[1]!==v){arr.push([xx,l[1]],[xx+3,v])}else arr.push([xx,v])};
    P.forEach((p,k)=>{const x0=x;
      if(p.k==='S'){lvl(scl,x+4,1);lvl(sda,x+12,0);lvl(scl,x+24,0);x+=u}
      else if(p.k==='P'){lvl(sda,x+2,0);lvl(scl,x+8,1);lvl(sda,x+19,1);x+=u;sda.push([x,1]);scl.push([x,1])}
      else p.bits.forEach(v=>{lvl(sda,x+1,v);lvl(scl,x+9,1);lvl(scl,x+22,0);marks+=`<text x="${x+16}" y="26" text-anchor="middle" font-size="13" class="m">${v}</text>`;x+=u;sda.push([x,v])});
      const on=k===i;marks=`<rect x="${x0}" y="8" width="${x-x0}" height="150" rx="5" fill="${on?'var(--accbg)':'transparent'}" stroke="${on?'var(--acc)':'var(--line)'}"/>`+marks+`<text x="${(x0+x)/2}" y="150" text-anchor="middle" font-size="${x-x0<40?12.5:14}" font-weight="${on?700:400}">${p.n}</text>`});
    const pl=(a,y)=>a.map((p,j)=>(j?'L':'M')+p[0]+' '+(y-p[1]*32)).join('');
    return`<svg viewBox="0 0 ${W} 166" style="--mw:620px">${marks}<text x="2" y="58" font-size="13" class="m">SDA</text><text x="2" y="110" font-size="13" class="m">SCL</text><path d="${pl(sda,72)}" fill="none" stroke="var(--hi)" stroke-width="2.5"/><path d="${pl(scl,124)}" fill="none" stroke="var(--lo)" stroke-width="2.5"/></svg>`};
  const cap=i=>{const p=parts()[i];
    if(p.k==='S')return'**Start:** when the bus is idle, SDA=1 and SCL=1. The host **pulls SDA low while SCL is high**. With normal data bits, SDA changes only while SCL is low; because this rule is broken, everyone says “a new frame is starting”.';
    if(p.n==='Address')return`**7-bit client address** (${hex(addr)} = ${bin(addr,7)}), starting with the most significant bit. The host drives it. Every client on the bus compares this address with its own address.`;
    if(p.n==='R/W̄')return`**8th clock pulse, R/W̄:** 1 = Read, 0 = Write. Right now it is ${rw?'**1**, the host will **read** data':'**0**, the host will **write** data'}.`;
    if(p.n==='ACK'&&!p.last)return present?'**9th clock pulse, ACK:** the host releases SDA, and the client that recognizes the address **pulls SDA to 0**. 0 = ACK.':{t:'**NACK:** there is no device at this address. Nobody pulls SDA low, so the pull-up resistor keeps the line **at 1**. The host sees this and ends the transfer.',cls:'bad'};
    if(p.n==='Data')return`**Data byte** (${hex(data)}). ${rw?'This is a read, so the **client** drives SDA.':'This is a write, so the **host** drives SDA.'} This byte can be a register/word address, data to be written, or data that was read.`;
    if(p.last)return rw?'**ACK/NACK is always sent by the receiver.** In a read, the receiver is the host. After the last byte the host sends **NACK**: “I do not want more data”. If it wanted to continue, it would send ACK.':'In a write, the receiver is the client; it reports that it got the byte by pulling SDA to 0 (**ACK**).';
    return'**Stop:** **SDA goes high while SCL is high.** The bus is idle again.'};
  let s;const r1=btn('Write (W)',()=>{rw=0;up()},'on'),r2=btn('Read (R)',()=>{rw=1;up()});
  const up=()=>{r1.classList.toggle('on',!rw);r2.classList.toggle('on',!!rw);s.redraw()};
  b.append(row(r1,r2,check('Client is on the bus and working',true,v=>{present=v;up()})));
  s=stepper(b,{n:()=>parts().length,draw,cap,ms:2600});
});

/* ---- EEPROM adresi ---- */
widget('i2caddr',{title:'Give the 24FC256 EEPROM an address',tip:'We use two of the same chip. Connect the A2, A1, A0 pins to Vcc (1) or GND (0).'},b=>{
  const P=[[0,0,0],[0,0,0]];const o=el('<div class="cols"></div>'),s=el('<div class="say"></div>');b.append(o,s);
  const up=()=>{o.innerHTML='';const A=P.map(p=>0x50|p[0]<<2|p[1]<<1|p[2]);const c=A[0]===A[1];
    P.forEach((p,k)=>{const d=el(`<div class="bx ${c?'err':'on'}"><b>EEPROM ${k+1}</b><div class="bits" style="margin:8px 0">${[1,0,1,0].map(x=>`<span class="b">${x}</span>`).join('')}${p.map((x,i)=>`<button type="button" class="c" aria-label="Change A${2-i}">${x}</button>`).join('')}</div>7-bit address: <span class="mono">${hex(A[k])}</span><br>Write byte <span class="mono">${hex(A[k]<<1)}</span>, read byte <span class="mono">${hex(A[k]<<1|1)}</span></div>`);
      d.querySelectorAll('button').forEach((x,i)=>x.onclick=()=>{p[i]^=1;up()});o.append(d)});
    s.className='say '+(c?'bad':'ok');s.innerHTML=c?'<strong>Address conflict.</strong> Both answer the same address with ACK; during a read both drive SDA at the same time and the data gets corrupted. Change one of the orange bits.':'The addresses are different: the host can talk to the chip it wants, one at a time. There are 3 pins, so one bus can have at most 2³ = 8 of the 24FC256.'};up();
});

/* ---- SPI ---- */
widget('spi',{title:'SPI: two shift registers form a ring',tip:'On every clock pulse one bit goes out on MOSI, and at the same moment one bit comes in on MISO. This is exactly what full duplex means.'},b=>{
  const m0=0b10110010,s0=0b01001101;
  const st=i=>{let m=bin(m0,8).split(''),s=bin(s0,8).split('');for(let k=0;k<Math.max(0,Math.min(8,i-1));k++){const a=m.shift(),c=s.shift();m.push(c);s.push(a)}return[m,s]};
  stepper(b,{n:11,ms:1000,draw:i=>{const [m,s]=st(i),act=i>0&&i<10,mv=i>1&&i<10;const R=(a,x,c,n)=>a.map((v,k)=>`<rect x="${x+k*32}" y="62" width="30" height="34" rx="4" fill="${(c==='h')===(k<8-Math.max(0,Math.min(8,i-1)))?'var(--hibg)':'var(--lobg)'}" stroke="var(--line)"/><text x="${x+15+k*32}" y="85" text-anchor="middle" font-size="16" class="m">${v}</text>`).join('')+`<text x="${x}" y="50" font-size="15" font-weight="700">${n}</text>`;
    const W=(y,n,on,d,c)=>`<path d="M296 ${y}H424" stroke="${on?c:'var(--line)'}" stroke-width="3" marker-end="${d>0?'url(#sa)':''}" marker-start="${d<0?'url(#sa)':''}"/><text x="360" y="${y-6}" font-size="13" text-anchor="middle" class="m">${n}</text>`;
    return`<svg viewBox="0 0 700 180" style="--mw:600px"><defs><marker id="sa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--mut)"/></marker></defs><rect x="10" y="22" width="284" height="150" rx="10" fill="none" stroke="var(--mut)"/><rect x="426" y="22" width="268" height="150" rx="10" fill="none" stroke="${act?'var(--acc)':'var(--line)'}" stroke-width="2"/>${R(m,24,'h','Master (MCU)')}${R(s,434,'l','Slave (EEPROM)')}${W(40,act?'CS = 0':'CS = 1',act,1,'var(--acc)')}${W(74,'SCLK',mv,1,'var(--mut)')}${W(108,'MOSI / SDO',mv,1,'var(--hi)')}${W(142,'MISO / SDI',mv,-1,'var(--lo)')}<text x="24" y="130" font-size="14" class="mu">Orange: bits from the master</text><text x="24" y="150" font-size="14" class="mu">Blue: bits from the slave</text></svg>`},
    cap:i=>i===0?'**CS high:** the slave is not selected, MISO is in high impedance. Nobody is talking on the bus.':i===1?'The master **pulls CS to 0**: only this slave listens. Here the CS pin does the job that the address does in I2C; every slave needs its own CS.':i===10?'**CS is 1 again:** the transfer is finished. Two bytes changed places in 8 clock pulses: the master got the slave’s byte, the slave got the master’s byte.'.replace(/`/g,''):`**Clock pulse ${i-1}:** both registers shifted by one bit. Even if you only want to read, the master must send something (dummy) to generate the clock.`});
});

/* ---- UART ---- */
widget('uart',{title:'UART: with no clock line, how does the receiver know when to look?',tip:'Shift the baud rate of the receiver. The sampling points are counted from the falling edge of the start bit.'},b=>{
  let e=0;const D=[0,1,0,1,1,0,0,1,0,1];const st=el('<div class="stage"></div>'),s=el('<div class="say"></div>');
  const up=()=>{const u=58,x0=60;let p=`M10 40H${x0}`,cur=1,t='',bad=0;D.forEach((v,i)=>{const x=x0+i*u;if(v!==cur)p+=`V${v?40:90}`;p+=`H${x+u}`;cur=v;t+=`<text x="${x+u/2}" y="22" text-anchor="middle" font-size="13" class="mu">${i===0?'Start':i===9?'Stop':'D'+(i-1)}</text>`});p+='H680';
    let k='';D.forEach((v,i)=>{const tt=(i+.5)*(1+e/100);const x=x0+tt*u;const got=tt>=10?1:D[Math.floor(tt)];const ok=Math.floor(tt)===i;if(!ok)bad++;k+=`<path d="M${x} 34V112" stroke="${ok?'var(--ok)':'var(--bad)'}" stroke-width="2" stroke-dasharray="4 3"/><circle cx="${x}" cy="${got?40:90}" r="5" fill="${ok?'var(--ok)':'var(--bad)'}"/><text x="${x}" y="130" text-anchor="middle" font-size="15" class="m" style="fill:${ok?'var(--ok)':'var(--bad)'}">${got}</text>`});
    st.innerHTML=`<svg viewBox="0 0 690 138" style="--mw:560px">${t}<path d="${p}" fill="none" stroke="var(--ink)" stroke-width="2.5"/>${k}</svg>`;
    s.className='say '+(bad?'bad':'ok');s.innerHTML=bad?`<strong>The shift added up:</strong> samples inside the wrong bit: ${bad}. If the receiver does not see 1 at the stop bit, it reports a framing error. The error grows a little with every bit, so the <strong>last bits</strong> go wrong first.`:e?'The samples have shifted but are still inside the correct bit. Every new start bit resets the shift, so a small difference is tolerated.':'The baud rates are equal: every bit is sampled exactly in the middle. The middle is chosen because it is farthest from the edges, so it is the safest place.'};
  b.append(row(slider('Bit time error of the receiver',-10,10,.5,0,v=>{e=v;up()},v=>(v>0?'+':'')+v+'%')),st,s);up();
});

/* ---- kablo sayısı ---- */
widget('wires',{title:'Why CAN was born: the number of wires',tip:'Increase the number of ECUs; imagine that every ECU must talk to every other ECU.'},b=>{
  let n=4;const st=el('<div class="stage"></div>'),s=el('<div class="say"></div>');
  const up=()=>{const P=[...Array(n)].map((_,i)=>[170+115*Math.cos(2*Math.PI*i/n-1.57),118+88*Math.sin(2*Math.PI*i/n-1.57)]);let g='';
    P.forEach((p,i)=>P.slice(i+1).forEach(q=>g+=`<path d="M${p}L${q}" stroke="var(--hi)" stroke-width="2"/>`));P.forEach(p=>g+=`<rect x="${p[0]-22}" y="${p[1]-14}" width="44" height="28" rx="6" fill="var(--card)" stroke="var(--ink)"/><text x="${p[0]}" y="${p[1]+5}" text-anchor="middle" font-size="13">ECU</text>`);
    g+=`<path d="M390 130H690M390 138H690" stroke="var(--acc)" stroke-width="3"/>`;for(let i=0;i<n;i++){const x=410+i*(260/Math.max(1,n-1)),t=i%2;g+=`<path d="M${x} ${t?138:130}V${t?190:78}" stroke="var(--acc)" stroke-width="2"/><rect x="${x-20}" y="${t?190:50}" width="40" height="28" rx="6" fill="var(--card)" stroke="var(--ink)"/><text x="${x}" y="${t?209:69}" text-anchor="middle" font-size="13">ECU</text>`}
    st.innerHTML=`<svg viewBox="0 0 710 262" style="--mw:520px">${g}<text x="170" y="258" text-anchor="middle" font-size="15">Point to point: ${n*(n-1)/2} links</text><text x="540" y="258" text-anchor="middle" font-size="15">CAN: 1 wire pair, ${n} short links</text></svg>`;
    s.textContent=`For ${n} ECUs, one single twisted pair instead of ${n*(n-1)/2} separate links. Adding a new ECU means one more connection to the bus; the wiring of the other ECUs does not change. Weight, cost and the number of possible fault points go down.`};
  b.append(row(slider('Number of ECUs',3,9,1,4,v=>{n=v;up()})),st,s);up();
});

/* ---- controller -> transceiver ---- */
widget('cantx',{title:'The path of a CAN message',tip:'How does the message ID = 0x123, Data = 0xABCD get from the microcontroller to the other ECUs?'},b=>{
  const C=['**1. The CAN Controller builds the message:** ID=0x123, Data=0xABCD. It prepares the frame, the CRC and the bit order. This job is the **Data Link Layer (OSI 2)**.','**2. The digital TX signal goes to the transceiver.** It is still a 0/1 logic level.','**3. The transceiver drives CANH/CANL:** it turns the logic bit into a differential voltage. This job is the **Physical Layer (OSI 1)**.','**4. All transceivers on the bus** read the voltage, turn it into the RX logic signal and give it to their own controller.','**5. The controllers decode it and look at the ID:** “Is this message for me?” The filter of ECU 2 is 0x100–0x1FF: accepted. The filter of ECU 3 is 0x320–0x352: it ignores the message.'];
  stepper(b,{n:5,ms:2600,draw:i=>{const B=(x,y,t,on,c)=>`<rect x="${x}" y="${y}" width="130" height="38" rx="7" fill="${on?(c||'var(--accbg)'):'var(--card)'}" stroke="${on?'var(--acc)':'var(--line)'}" stroke-width="2"/>${tbox(x+65,y+19,130,t,14)}`;
    const E=(x,n,tx)=>{const r=!tx;return`<text x="${x+65}" y="16" text-anchor="middle" font-size="15" font-weight="700">${n}</text>${B(x,26,'CAN Controller',tx?i===0:i===4,!tx&&x>400&&i===4?'var(--badbg)':0)}<path d="M${x+50} 64V94" stroke="${(tx&&i===1)?'var(--hi)':'var(--line)'}" stroke-width="3"/><path d="M${x+80} 64V94" stroke="${(r&&i>=3)?'var(--lo)':'var(--line)'}" stroke-width="3"/><text x="${x+40}" y="84" text-anchor="end" font-size="13" class="m">TX</text><text x="${x+90}" y="84" font-size="13" class="m">RX</text>${B(x,94,'Transceiver',tx?i===2:i===3)}<path d="M${x+45} 132V172M${x+85} 132V186" stroke="${i>=2?'var(--acc)':'var(--line)'}" stroke-width="2.5"/>`};
    return`<svg viewBox="0 0 640 214" style="--mw:520px">${E(20,'ECU 1',true)}${E(250,'ECU 2',false)}${E(480,'ECU 3',false)}<path d="M10 172H630" stroke="${i>=2?'var(--hi)':'var(--line)'}" stroke-width="4"/><path d="M10 186H630" stroke="${i>=2?'var(--lo)':'var(--line)'}" stroke-width="4"/><text x="14" y="166" font-size="13" class="m">CANH</text><text x="14" y="204" font-size="13" class="m">CANL</text></svg>`},cap:i=>C[i]});
});

/* ---- CAN gerilimleri ---- */
widget('canv',{title:'Bus state: why can noise not break CAN?',tip:'Tap the bits to change them, then turn on the noise.'},b=>{
  const B=[1,0,1,1,0,0,1,0];let nz=0;const bt=el('<div class="bits"></div>'),st=el('<div class="stage"></div>'),s=el('<div class="say"></div>');
  const up=()=>{bt.innerHTML='';B.forEach((v,i)=>{const x=el(`<button type="button" class="${v?'b':'c'}" aria-label="bit ${i+1}">${v}</button>`);x.onclick=()=>{B[i]^=1;up()};bt.append(x)});
    const N=x=>nz*(Math.sin(x*.21)*.5+Math.sin(x*.093+1)*.6+(x>290&&x<330?1.1:0));let H='',L='',D='';for(let x=0;x<=640;x+=4){const v=B[Math.min(7,Math.floor(x/80))];const h=(v?2.5:3.5)+N(x),l=(v?2.5:1.5)+N(x);const c=x?'L':'M';H+=c+(50+x)+' '+(150-h*26);L+=c+(50+x)+' '+(150-l*26);D+=c+(50+x)+' '+(236-(h-l)*22)}
    let g='';B.forEach((v,i)=>g+=`<text x="${90+i*80}" y="262" text-anchor="middle" font-size="13" class="mu">${v?'recessive':'dominant'}</text>`);
    st.innerHTML=`<svg viewBox="0 0 700 270" style="--mw:560px">${[1.5,2.5,3.5].map(v=>`<path d="M50 ${150-v*26}H690" stroke="var(--line)"/><text x="6" y="${155-v*26}" font-size="13" class="m">${v} V</text>`).join('')}<path d="${H}" fill="none" stroke="var(--hi)" stroke-width="2.5"/><path d="${L}" fill="none" stroke="var(--lo)" stroke-width="2.5"/><path d="M50 236H690" stroke="var(--line)"/><path d="${D}" fill="none" stroke="var(--acc)" stroke-width="3"/><text x="6" y="196" font-size="13" class="m">2 V</text><text x="6" y="240" font-size="13" class="m">0 V</text></svg>`;
    s.innerHTML=nz?'<strong>The noise is added equally to both wires</strong> (because the twisted pair runs side by side). The receiver looks only at the difference <strong>CANH − CANL</strong>, so the green curve stays completely clean.':'Orange is CANH, blue is CANL, green is the difference (V<sub>diff</sub>). <strong>Dominant = logic 0</strong>: CANH ≈ 3.5 V, CANL ≈ 1.5 V, difference 2 V. <strong>Recessive = logic 1</strong>: both are 2.5 V, difference 0 V.'};
  b.append(bt,row(slider('Common-mode noise',0,1,.1,0,v=>{nz=v;up()},v=>Math.round(v*100)+'%')),st,s);up();
});

/* ---- CAN çerçevesi ---- */
widget('canframe',{title:'Anatomy of the CAN 2.0A frame',tip:'Tap each field. The numbers are the length in bits.'},b=>{
  const F=[['SOF',1,'Start of Frame: dominant **0**. It tells the other ECUs “a message is coming”.'],['ID',11,'Arbitration ID: the **identity and priority** of the message. Standard 11 bits (2.0A), extended 29 bits (2.0B). Small ID = high priority.'],['RTR',1,'Remote Transmission Request: **0** = the frame carries data, **1** = I want the data with this ID.'],['IDE',1,'Shows whether it is base format (11-bit ID) or extended format (29-bit ID).'],['r0',1,'Reserved bit; its new name is **FDF**: is the frame Classic CAN or CAN FD?'],['DLC',4,'Data Length Code: the length of the data in **bytes**.'],['Data','0–64','The actual data. DLC sets its length. In Classic CAN at most 8 bytes = 64 bits.'],['CRC',15,'Error detection code that checks the integrity of the data. The receiver calculates it again.'],['CRC del',1,'CRC delimiter: must be recessive **1**.'],['ACK',1,'ACK slot: the **receivers** whose CRC check is correct make this bit dominant. “At least one node received it correctly.”'],['ACK del',1,'ACK delimiter: must be recessive **1**.'],['EOF',7,'End of Frame: 7 recessive **1** bits.']];
  const w=el('<div class="bits" style="gap:5px"></div>'),s=el('<div class="say" aria-live="polite"></div>');
  const sh=i=>{[...w.children].forEach((c,k)=>c.classList.toggle('a',k===i));s.innerHTML=`<strong>${F[i][0]} (bits: ${F[i][1]}):</strong> `+EE.inl(F[i][2])};
  F.forEach((f,i)=>{const x=el(`<button type="button" style="height:58px;flex:${f[1]==='0–64'?8:Math.max(1.6,Math.min(6,f[1]))} 1 auto;min-width:44px"><span style="font-family:var(--body);font-weight:650">${f[0]}</span><small>${f[1]}</small></button>`);x.onclick=()=>sh(i);w.append(x)});b.append(w,s);sh(1);
});

/* ---- arbitration ---- */
widget('arb',{title:'Arbitration: three ECUs talking at the same time',tip:'Change the IDs and go forward bit by bit. The bus behaves like a **wired-AND**: if there is even one 0, the bus is 0.'},b=>{
  let ID=[0x647,0x6FF,0x65A];const nm=['A','B','C'];let s;
  const inR=row(...ID.map((v,i)=>{const l=el(`<label><span>ECU ${nm[i]} ID (hex)</span><input class="in" value="${v.toString(16).toUpperCase()}" maxlength="3" spellcheck="false"></label>`);l.querySelector('input').oninput=e=>{const x=parseInt(e.target.value,16);if(x>=0&&x<=0x7FF){ID[i]=x;s.reset()}};return l}));b.append(inR);
  const sim=()=>{const B=ID.map(v=>bin(v,11));let al=[1,1,1],H=[],lost=[99,99,99];for(let k=0;k<11;k++){const bus=Math.min(...B.map((x,i)=>al[i]?+x[k]:1));al=al.map((a,i)=>{if(a&&+B[i][k]===1&&bus===0){lost[i]=k;return 0}return a});H.push(bus)}return{B,H,lost,al}};
  s=stepper(b,{n:12,ms:1100,draw:i=>{const {B,H,lost}=sim();const r=(l,a,f)=>`<text x="4" y="${l}" font-size="15" font-weight="700">${a}</text>`+[...Array(11)].map((_,k)=>f(k)).join('');let g='';
    B.forEach((x,n)=>{const y=34+n*46;g+=r(y+5,'ECU '+nm[n],k=>{const sh=k<i,dead=k>lost[n];const L=k===lost[n]&&sh;return`<rect x="${80+k*50}" y="${y-17}" width="44" height="34" rx="6" fill="${!sh?'var(--card)':L?'var(--badbg)':dead?'var(--sunk)':x[k]==='0'?'var(--hibg)':'var(--lobg)'}" stroke="${L?'var(--bad)':'var(--line)'}" stroke-width="${L?2.5:1}"/><text x="${102+k*50}" y="${y+6}" text-anchor="middle" font-size="16" class="m" opacity="${dead&&sh?.35:1}">${dead&&sh?'–':x[k]}</text>`})});
    g+=r(184,'BUS',k=>`<rect x="${80+k*50}" y="162" width="44" height="34" rx="6" fill="${k<i?(H[k]?'var(--lo)':'var(--hi)'):'var(--sunk)'}"/><text x="${102+k*50}" y="185" text-anchor="middle" font-size="16" class="m" style="fill:var(--card)">${k<i?H[k]:''}</text>`);
    return`<svg viewBox="0 0 640 204" style="--mw:560px">${g}</svg>`},
    cap:i=>{const {B,lost,al}=sim();if(!i)return'All three saw the bus idle and sent SOF at the same time. Press **Next** for the first ID bit (ID10).';const k=i-1;const L=nm.filter((_,n)=>lost[n]===k);
      let t=L.length?`Bit ${i}: **ECU ${L.join(' and ')}** sent recessive (1) but read dominant (0) on the bus. It says “someone has higher priority than me”, **goes silent**, and tries again when the bus is idle.`:`Bit ${i}: everyone read back exactly what they sent, the race continues.`;
      if(i===11){const w=nm.filter((_,n)=>al[n]);t+=w.length>1?` Careful: ${w.join(' and ')} use the same ID. Arbitration cannot separate them; every ID must belong to only one ECU.`:` **The winner is ECU ${w[0]}** (smallest ID, 0x${ID[nm.indexOf(w[0])].toString(16).toUpperCase()}). The winner’s message was never corrupted and was not sent again from the start.`;return{t,cls:w.length>1?'bad':'ok'}}return{t,cls:L.length?'bad':''}}});
});

/* ---- partial networking ---- */
widget('pn',{title:'Partial networking: not everyone has to wake up',tip:'The car is parked. Choose a function and compare how many ECUs the two networks wake up.'},b=>{
  const E=['Door','Seat','A/C','Motor','Brake','Camera'],F={'All asleep':[], 'Open the door':[0],'Heat the seat':[1,2],'Run the A/C in advance':[2],'Get in and drive':[0,1,2,3,4,5]};let f='Open the door';
  const o=el('<div></div>'),r=row();Object.keys(F).forEach(k=>r.append(btn(k,()=>{f=k;up()})));b.append(r,o);
  const up=()=>{[...r.children].forEach(c=>c.classList.toggle('on',c.textContent===f));const w=F[f],all=w.length?E.map((_,i)=>i):[];const G=(t,L,x)=>`<div class="bx"><b>${t}</b><div class="bits" style="margin:10px 0">${E.map((e,i)=>`<span class="${L.includes(i)?'c':''}" style="font-family:var(--body)">${e}</span>`).join('')}</div>${L.length} / 6 ECUs awake. ${x}</div>`;
    o.innerHTML=`<div class="cols">${G('Conventional CAN',all,w.length&&w.length<6?`<strong>${6-w.length} ECUs are using power for nothing.</strong>`:'')}${G('Partial CAN network',w,w.length?'Everyone receives and decodes the wake-up frame, but only the transceivers of the selected ones power their ECU. The others stay in ultra low power mode.':'')}</div>`};up();
});

/* ---- CRC ---- */
const xorSteps=(bits,poly)=>{const b=bits.split('').map(Number),P=poly.split('').map(Number),n=P.length,S=[];for(let i=0;i<=b.length-n;i++){const bf=b.slice();if(b[i]){P.forEach((p,j)=>b[i+j]^=p);S.push({i,bf,af:b.slice()})}}return{S,rem:b.slice(-(n-1)).join('')}};
EE.crcRem=(d,p)=>xorSteps(d+'0'.repeat(p.length-1),p).rem;
widget('crc',{title:'CRC division: sender and receiver',tip:'The division uses XOR, there is no carry. Write the polynomial under the leftmost 1, XOR, continue.'},(b,o)=>{
  let d=o.d||'10110011',p=o.p||'10011',rx=false,flip=-1,s;
  const i1=el(`<label><span>Data</span><input class="in" value="${d}" maxlength="12" inputmode="numeric"></label>`),i2=el(`<label><span>Polynomial</span><input class="in" value="${p}" maxlength="6" inputmode="numeric"></label>`);
  const a=btn('Sender',()=>{rx=false;up()}),c=btn('Receiver',()=>{rx=true;up()}),fr=el('<div></div>');
  const up=()=>{a.classList.toggle('on',!rx);c.classList.toggle('on',rx);const z=d+EE.crcRem(d,p);fr.innerHTML='';if(rx){fr.append(el('<p class="tr" style="margin:6px 0">Received frame. Tap a bit: imagine that noise on the cable corrupted it.</p>'));const w=el('<div class="bits"></div>');z.split('').forEach((v,k)=>{const x=el(`<button type="button" class="${k===flip?'x':k>=d.length?'c':'a'}">${k===flip?1-v:v}</button>`);x.onclick=()=>{flip=flip===k?-1:k;up()};w.append(x)});fr.append(w)}if(s)s.reset()};
  const word=()=>{if(!rx)return d+'0'.repeat(p.length-1);const z=(d+EE.crcRem(d,p)).split('');if(flip>=0&&flip<z.length)z[flip]=1-z[flip];return z.join('')};
  const chg=()=>{const x=i1.querySelector('input').value,y=i2.querySelector('input').value;if(/^[01]{2,12}$/.test(x)&&/^1[01]{1,5}$/.test(y)){d=x;p=y;flip=-1;up()}};i1.oninput=i2.oninput=chg;
  b.append(row(i1,i2,a,c),fr);
  s=stepper(b,{n:()=>xorSteps(word(),p).S.length+2,ms:1500,draw:i=>{const {S,rem}=xorSteps(word(),p),W=word(),u=26;let y=26,g='';const ln=(arr,from,to,col,y)=>arr.map((v,k)=>k>=from&&k<to?`<text x="${20+k*u}" y="${y}" font-size="19" class="m" text-anchor="middle" style="fill:${col}">${v}</text>`:'').join('');
    g+=ln(W.split(''),0,d.length,'var(--ink)',y)+ln(W.split(''),d.length,99,'var(--hi)',y);
    S.slice(0,i).forEach((q,k)=>{y+=26;g+=ln([...Array(q.i).fill(''),...p.split('')],q.i,q.i+p.length,'var(--lo)',y)+`<path d="M${20+q.i*u-12} ${y+6}H${20+(q.i+p.length-1)*u+12}" stroke="var(--mut)"/>`;y+=26;const z=q.af.findIndex((v,j)=>j>q.i&&v===1);const st=z<0||z>W.length-p.length+1?W.length-p.length+1:z;g+=ln(q.af,Math.min(st,q.i+1),W.length,'var(--ink)',y)});
    if(i>S.length)g+=`<rect x="${20+(W.length-p.length+1)*u-13}" y="${y-20}" width="${(p.length-1)*u}" height="27" rx="5" fill="none" stroke="${rx&&!/1/.test(rem)?'var(--ok)':'var(--bad)'}" stroke-width="2.5"/>`;
    return`<svg viewBox="0 0 ${Math.max(360,W.length*u+20)} ${Math.max(80,y+14)}" style="max-width:${Math.max(360,W.length*u+20)}px">${g}</svg>`},
    cap:i=>{const {S,rem}=xorSteps(word(),p);if(!i)return rx?`The receiver divides the **whole** incoming frame (data + CRC) by the same polynomial.`:`The polynomial has ${p.length} bits, its degree is ${p.length-1}. So 0s are added to the end of the data, **${p.length-1} in total** (orange).`;
      if(i<=S.length)return`Step ${i}: ${p} is written under the first 1 from the left, then XOR is done (same gives 0, different gives 1).`;
      if(rx)return/1/.test(rem)?{t:`Remainder **${rem} ≠ 0** → **CRC Error**, the frame is discarded.`,cls:'bad'}:{t:'Remainder **0** → the frame is accepted.',cls:'ok'};
      return{t:`Remainder **${rem}** = CRC. (If it is shorter than the degree of the polynomial, 0s are added at the front.) Transmitted frame: **${d}${rem}**. Now switch to “Receiver” and check it.`,cls:'ok'}}});up();
});

/* ---- DBC ---- */
widget('dbc',{title:'Pack with DBC, unpack with DBC',tip:'Move the physical value; watch the raw value, the byte order and the bits.'},b=>{
  let t=90,v=1234;const o=el('<div></div>');
  const up=()=>{const T=t&255,B=[T,v&255,v>>8,0,0,0,0,0];o.innerHTML=`<div class="cols"><div class="bx on"><b>EngineTemp : 0|8@1+ (1,0)</b>raw = (${t} − 0) / 1 = ${t} = <span class="mono">${hex(T)}</span></div><div class="bx" style="background:var(--lobg);border-color:var(--lo)"><b>VehicleSpeed : 8|16@1+ (0.1,0)</b>raw = ${(v/10).toFixed(1)} / 0.1 = ${v} = <span class="mono">${hex(v,4)}</span></div></div>
    <p style="margin:14px 0 6px"><span class="mono">ID 0x123</span>, DLC 8, data:</p><div class="bits">${B.map((x,i)=>`<span class="${i===0?'a':i<3?'b':''}" style="min-width:52px">${hex(x)}</span>`).join('')}</div>
    <div class="say">Little endian (Intel, <code>@1</code>): <strong>low byte first</strong>. ${hex(v,4)} goes onto the bus as <code>${hex(v&255)}</code>, then <code>${hex(v>>8)}</code>. When decoding: (${hex(v>>8)} &lt;&lt; 8) | ${hex(v&255)} = ${v}, × 0.1 = ${(v/10).toFixed(1)} km/h.</div>`};
  b.append(row(slider('EngineTemp',0,125,1,t,x=>{t=x;up()},x=>x+' °C'),slider('VehicleSpeed',0,2500,1,v,x=>{v=x;up()},x=>(x/10).toFixed(1)+' km/h')),o);up();
});

/* ---- DMA ---- */
widget('dma',{title:'Polling or DMA? What is the CPU doing?',tip:'The same 12 ADC samples are collected with two methods.'},b=>{
  let t=0;const st=el('<div class="stage"></div>'),s=el('<div class="say"></div>');const N=12;
  const up=()=>{const X=i=>90+i*44;let g='';const L=(y,n,f)=>{g+=`<text x="4" y="${y+19}" font-size="14" font-weight="600">${n}</text>`;for(let i=0;i<N+1;i++){if(i<t){const r=f(i);if(r)g+=`<rect x="${X(i)}" y="${y}" width="42" height="28" rx="4" fill="${r[1]}"/>${r[0]?`<text x="${X(i)+21}" y="${y+19}" font-size="13" text-anchor="middle" style="fill:${r[2]||'var(--ink)'}">${r[0]}</text>`:''}`}else g+=`<rect x="${X(i)}" y="${y}" width="42" height="28" rx="4" fill="var(--sunk)"/>`}};
    g+=`<text x="4" y="16" font-size="15" font-weight="700">Without DMA (polling)</text>`;L(26,'CPU',i=>i<N?['wait','var(--badbg)']:['process','var(--okbg)']);
    g+=`<text x="4" y="90" font-size="15" font-weight="700">With DMA</text>`;L(100,'CPU',i=>i<N?['ctrl','var(--okbg)']:['process','var(--okbg)']);L(134,'DMA',i=>i<N?['buf['+i+']','var(--lobg)']:['IRQ','var(--warnbg)']);
    st.innerHTML=`<svg viewBox="0 0 670 172" style="--mw:580px">${g}</svg>`;
    s.innerHTML=t<=N?`Samples taken: ${Math.min(t,N)}. In the top row the CPU is in the <code>while(ADC_ready_flag==0)</code> loop; in the bottom row DMA moves the samples and the CPU runs <code>control_loop_step()</code>.`:'The buffer is full: DMA gives <strong>a single</strong> transfer-complete interrupt. The ISR only does <code>dma_done_flag = true</code>, the real processing is in the main loop. That is why the flag is <code>volatile</code>.'};
  b.append(st,s);const a=btn('Start',()=>{t=0;up();a.disabled=true;const stop=EE.loop(b,()=>{t++;up();if(t>N){stop();a.disabled=false;a.textContent='Repeat'}},420)},'pri');b.append(row(a));t=N+1;up();a.textContent='Play from the start';
});
})();
