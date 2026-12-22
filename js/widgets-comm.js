/* Ders 7 modelleri: I2C, SPI, UART, CAN, CRC, DBC, DMA */
(function(){
const {widget,stepper,slider,check,btn,row,el,path,esc,tbox}=EE;
const bin=(v,n)=>(v>>>0).toString(2).padStart(n,'0').slice(-n), hex=(v,n)=>'0x'+(v>>>0).toString(16).toUpperCase().padStart(n||2,'0');

/* ---- I2C çerçevesi ---- */
widget('i2c',{title:'I2C çerçevesini adım adım izle',tip:'SDA ve SCL hatlarında ne olduğunu ve o an hattı **kimin** sürdüğünü gör.'},b=>{
  let rw=0,present=true,addr=0x50,data=0xA7;
  const parts=()=>{const a=bin(addr,7).split('').map(Number),d=bin(data,8).split('').map(Number);
    const P=[{n:'Start',k:'S'},{n:'Adres',bits:a,by:'Host'},{n:'R/W̄',bits:[rw],by:'Host'},{n:'ACK',bits:[present?0:1],by:'Client'}];
    if(present){P.push({n:'Veri',bits:d,by:rw?'Client':'Host'},{n:'ACK',bits:[rw?1:0],by:rw?'Host':'Client',last:1})}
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
    if(p.k==='S')return'**Start:** Hat boşta iken SDA=1, SCL=1. Host, **SCL yüksekken SDA’yı düşürür**. Normal veri bitlerinde SDA yalnızca SCL düşükken değişir; bu kural bozulduğu için herkes “yeni çerçeve başlıyor” der.';
    if(p.n==='Adres')return`**7 bit client adresi** (${hex(addr)} = ${bin(addr,7)}), en değerli bitten başlar. Host sürer. Hattaki her client bu adresi kendi adresiyle karşılaştırır.`;
    if(p.n==='R/W̄')return`**8. saat darbesi R/W̄:** 1 = Read, 0 = Write. Şu an ${rw?'**1**, host veri **okuyacak**':'**0**, host veri **yazacak**'}.`;
    if(p.n==='ACK'&&!p.last)return present?'**9. saat darbesi ACK:** Host SDA’yı bırakır, adresi tanıyan client SDA’yı **0’a çeker**. 0 = ACK.':{t:'**NACK:** Bu adreste cihaz yok. Kimse SDA’yı çekmediği için pull-up direnci hattı **1’de** tutar. Host bunu görür ve aktarımı bitirir.',cls:'bad'};
    if(p.n==='Veri')return`**Veri baytı** (${hex(data)}). ${rw?'Okuma olduğu için SDA’yı **client** sürer.':'Yazma olduğu için SDA’yı **host** sürer.'} Bu bayt bir register/kelime adresi, yazılacak veri ya da okunan veri olabilir.`;
    if(p.last)return rw?'**ACK/NACK’i her zaman alıcı gönderir.** Okumada alıcı host’tur. Son bayttan sonra host **NACK** gönderir: “başka veri istemiyorum”. Devam isteseydi ACK gönderirdi.':'Yazmada alıcı client’tır; baytı aldığını SDA’yı 0’a çekerek (**ACK**) bildirir.';
    return'**Stop:** **SCL yüksekken SDA yükselir.** Hat tekrar boşta.'};
  let s;const r1=btn('Yazma (W)',()=>{rw=0;up()},'on'),r2=btn('Okuma (R)',()=>{rw=1;up()});
  const up=()=>{r1.classList.toggle('on',!rw);r2.classList.toggle('on',!!rw);s.redraw()};
  b.append(row(r1,r2,check('Client hatta ve çalışıyor',true,v=>{present=v;up()})));
  s=stepper(b,{n:()=>parts().length,draw,cap,ms:2600});
});

/* ---- EEPROM adresi ---- */
widget('i2caddr',{title:'24FC256 EEPROM’a adres ver',tip:'Aynı entegreden iki tane koyuyoruz. A2, A1, A0 bacaklarını Vcc (1) ya da GND’ye (0) bağla.'},b=>{
  const P=[[0,0,0],[0,0,0]];const o=el('<div class="cols"></div>'),s=el('<div class="say"></div>');b.append(o,s);
  const up=()=>{o.innerHTML='';const A=P.map(p=>0x50|p[0]<<2|p[1]<<1|p[2]);const c=A[0]===A[1];
    P.forEach((p,k)=>{const d=el(`<div class="bx ${c?'err':'on'}"><b>EEPROM ${k+1}</b><div class="bits" style="margin:8px 0">${[1,0,1,0].map(x=>`<span class="b">${x}</span>`).join('')}${p.map((x,i)=>`<button type="button" class="c" aria-label="A${2-i} değiştir">${x}</button>`).join('')}</div>7 bit adres: <span class="mono">${hex(A[k])}</span><br>Yazma baytı <span class="mono">${hex(A[k]<<1)}</span>, okuma baytı <span class="mono">${hex(A[k]<<1|1)}</span></div>`);
      d.querySelectorAll('button').forEach((x,i)=>x.onclick=()=>{p[i]^=1;up()});o.append(d)});
    s.className='say '+(c?'bad':'ok');s.innerHTML=c?'<strong>Adres çakışması.</strong> İkisi de aynı adrese ACK verir; okurken ikisi birden SDA’yı sürer ve veri bozulur. Turuncu bitlerden birini değiştir.':'Adresler farklı: host istediği çiple tek başına konuşabilir. 3 bacak olduğu için aynı hatta en fazla 2³ = 8 tane 24FC256 olabilir.'};up();
});

/* ---- SPI ---- */
widget('spi',{title:'SPI: iki kaydırma registeri bir halka oluşturur',tip:'Her saat darbesinde bir bit MOSI’den çıkar, aynı anda bir bit MISO’dan girer. Full duplex tam olarak budur.'},b=>{
  const m0=0b10110010,s0=0b01001101;
  const st=i=>{let m=bin(m0,8).split(''),s=bin(s0,8).split('');for(let k=0;k<Math.max(0,Math.min(8,i-1));k++){const a=m.shift(),c=s.shift();m.push(c);s.push(a)}return[m,s]};
  stepper(b,{n:11,ms:1000,draw:i=>{const [m,s]=st(i),act=i>0&&i<10,mv=i>1&&i<10;const R=(a,x,c,n)=>a.map((v,k)=>`<rect x="${x+k*32}" y="62" width="30" height="34" rx="4" fill="${(c==='h')===(k<8-Math.max(0,Math.min(8,i-1)))?'var(--hibg)':'var(--lobg)'}" stroke="var(--line)"/><text x="${x+15+k*32}" y="85" text-anchor="middle" font-size="16" class="m">${v}</text>`).join('')+`<text x="${x}" y="50" font-size="15" font-weight="700">${n}</text>`;
    const W=(y,n,on,d,c)=>`<path d="M296 ${y}H424" stroke="${on?c:'var(--line)'}" stroke-width="3" marker-end="${d>0?'url(#sa)':''}" marker-start="${d<0?'url(#sa)':''}"/><text x="360" y="${y-6}" font-size="13" text-anchor="middle" class="m">${n}</text>`;
    return`<svg viewBox="0 0 700 180" style="--mw:600px"><defs><marker id="sa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--mut)"/></marker></defs><rect x="10" y="22" width="284" height="150" rx="10" fill="none" stroke="var(--mut)"/><rect x="426" y="22" width="268" height="150" rx="10" fill="none" stroke="${act?'var(--acc)':'var(--line)'}" stroke-width="2"/>${R(m,24,'h','Master (MCU)')}${R(s,434,'l','Slave (EEPROM)')}${W(40,act?'CS = 0':'CS = 1',act,1,'var(--acc)')}${W(74,'SCLK',mv,1,'var(--mut)')}${W(108,'MOSI / SDO',mv,1,'var(--hi)')}${W(142,'MISO / SDI',mv,-1,'var(--lo)')}<text x="24" y="130" font-size="14" class="mu">Turuncu: master’dan gelen bitler</text><text x="24" y="150" font-size="14" class="mu">Mavi: slave’den gelen bitler</text></svg>`},
    cap:i=>i===0?'**CS yüksek:** slave seçili değil, MISO yüksek empedansta. Hatta kimse konuşmuyor.':i===1?'Master **CS’yi 0’a çeker**: yalnızca bu slave dinler. I2C’deki adresin görevini burada CS bacağı yapar; her slave için ayrı bir CS gerekir.':i===10?'**CS tekrar 1:** aktarım bitti. 8 saat darbesinde iki bayt yer değiştirdi: master `slave’inkini`, slave `master’ınkini` aldı.'.replace(/`/g,''):`**${i-1}. saat darbesi:** her iki register birer bit kaydı. Yalnızca okumak istesen bile master’ın saat üretmek için bir şey (dummy) göndermesi gerekir.`});
});

/* ---- UART ---- */
widget('uart',{title:'UART: saat hattı yoksa alıcı ne zaman bakacağını nasıl bilir?',tip:'Alıcının baud hızını kaydır. Örnekleme noktaları start bitinin düşen kenarından itibaren sayılır.'},b=>{
  let e=0;const D=[0,1,0,1,1,0,0,1,0,1];const st=el('<div class="stage"></div>'),s=el('<div class="say"></div>');
  const up=()=>{const u=58,x0=60;let p=`M10 40H${x0}`,cur=1,t='',bad=0;D.forEach((v,i)=>{const x=x0+i*u;if(v!==cur)p+=`V${v?40:90}`;p+=`H${x+u}`;cur=v;t+=`<text x="${x+u/2}" y="22" text-anchor="middle" font-size="13" class="mu">${i===0?'Start':i===9?'Stop':'D'+(i-1)}</text>`});p+='H680';
    let k='';D.forEach((v,i)=>{const tt=(i+.5)*(1+e/100);const x=x0+tt*u;const got=tt>=10?1:D[Math.floor(tt)];const ok=Math.floor(tt)===i;if(!ok)bad++;k+=`<path d="M${x} 34V112" stroke="${ok?'var(--ok)':'var(--bad)'}" stroke-width="2" stroke-dasharray="4 3"/><circle cx="${x}" cy="${got?40:90}" r="5" fill="${ok?'var(--ok)':'var(--bad)'}"/><text x="${x}" y="130" text-anchor="middle" font-size="15" class="m" style="fill:${ok?'var(--ok)':'var(--bad)'}">${got}</text>`});
    st.innerHTML=`<svg viewBox="0 0 690 138" style="--mw:560px">${t}<path d="${p}" fill="none" stroke="var(--ink)" stroke-width="2.5"/>${k}</svg>`;
    s.className='say '+(bad?'bad':'ok');s.innerHTML=bad?`<strong>Kayma birikti:</strong> ${bad} örnek yanlış bitin içine düştü. Stop bitinde 1 görülmezse alıcı framing error verir. Hata her bitte biraz daha büyür, o yüzden önce <strong>son bitler</strong> bozulur.`:e?'Örnekler kaydı ama hâlâ doğru bitin içinde. Her yeni start biti kaymayı sıfırlar, bu yüzden küçük fark tolere edilir.':'Baud hızları eşit: her bit tam ortasından örneklenir. Orta nokta seçilir çünkü kenarlara en uzak, en güvenli yerdir.'};
  b.append(row(slider('Alıcının bit süresi hatası',-10,10,.5,0,v=>{e=v;up()},v=>(v>0?'+':'')+v+'%')),st,s);up();
});

/* ---- kablo sayısı ---- */
widget('wires',{title:'CAN neden doğdu: kablo sayısı',tip:'ECU sayısını artır; her ECU’nun her ECU ile konuşması gerektiğini düşün.'},b=>{
  let n=4;const st=el('<div class="stage"></div>'),s=el('<div class="say"></div>');
  const up=()=>{const P=[...Array(n)].map((_,i)=>[170+115*Math.cos(2*Math.PI*i/n-1.57),118+88*Math.sin(2*Math.PI*i/n-1.57)]);let g='';
    P.forEach((p,i)=>P.slice(i+1).forEach(q=>g+=`<path d="M${p}L${q}" stroke="var(--hi)" stroke-width="2"/>`));P.forEach(p=>g+=`<rect x="${p[0]-22}" y="${p[1]-14}" width="44" height="28" rx="6" fill="var(--card)" stroke="var(--ink)"/><text x="${p[0]}" y="${p[1]+5}" text-anchor="middle" font-size="13">ECU</text>`);
    g+=`<path d="M390 130H690M390 138H690" stroke="var(--acc)" stroke-width="3"/>`;for(let i=0;i<n;i++){const x=410+i*(260/Math.max(1,n-1)),t=i%2;g+=`<path d="M${x} ${t?138:130}V${t?190:78}" stroke="var(--acc)" stroke-width="2"/><rect x="${x-20}" y="${t?190:50}" width="40" height="28" rx="6" fill="var(--card)" stroke="var(--ink)"/><text x="${x}" y="${t?209:69}" text-anchor="middle" font-size="13">ECU</text>`}
    st.innerHTML=`<svg viewBox="0 0 710 262" style="--mw:520px">${g}<text x="170" y="258" text-anchor="middle" font-size="15">Noktadan noktaya: ${n*(n-1)/2} bağlantı</text><text x="540" y="258" text-anchor="middle" font-size="15">CAN: 1 çift tel, ${n} kısa bağlantı</text></svg>`;
    s.textContent=`${n} ECU için ${n*(n-1)/2} ayrı bağlantı yerine tek bir bükümlü çift. Yeni ECU eklemek hatta bir bağlantı daha demek; diğer ECU’ların kablosu değişmez. Ağırlık, maliyet ve arıza noktası azalır.`};
  b.append(row(slider('ECU sayısı',3,9,1,4,v=>{n=v;up()})),st,s);up();
});

/* ---- controller -> transceiver ---- */
widget('cantx',{title:'Bir CAN mesajının yolu',tip:'ID = 0x123, Data = 0xABCD mesajı mikrodenetleyiciden diğer ECU’lara nasıl gider?'},b=>{
  const C=['**1. CAN Controller mesajı oluşturur:** ID=0x123, Data=0xABCD. Çerçeveyi, CRC’yi ve bit sırasını o hazırlar. Bu iş **Data Link Layer (OSI 2)**.','**2. Dijital TX sinyali transceiver’a gider.** Hâlâ 0/1 lojik seviye.','**3. Transceiver CANH/CANL’yi sürer:** lojik biti diferansiyel gerilime çevirir. Bu iş **Physical Layer (OSI 1)**.','**4. Hattaki tüm transceiver’lar** gerilimi okur, RX lojik sinyaline çevirip kendi controller’ına verir.','**5. Controller’lar çözer ve ID’ye bakar:** “Bu mesaj beni ilgilendiriyor mu?” ECU 2’nin filtresi 0x100–0x1FF: kabul. ECU 3’ün filtresi 0x320–0x352: yok sayar.'];
  stepper(b,{n:5,ms:2600,draw:i=>{const B=(x,y,t,on,c)=>`<rect x="${x}" y="${y}" width="130" height="38" rx="7" fill="${on?(c||'var(--accbg)'):'var(--card)'}" stroke="${on?'var(--acc)':'var(--line)'}" stroke-width="2"/>${tbox(x+65,y+19,130,t,14)}`;
    const E=(x,n,tx)=>{const r=!tx;return`<text x="${x+65}" y="16" text-anchor="middle" font-size="15" font-weight="700">${n}</text>${B(x,26,'CAN Controller',tx?i===0:i===4,!tx&&x>400&&i===4?'var(--badbg)':0)}<path d="M${x+50} 64V94" stroke="${(tx&&i===1)?'var(--hi)':'var(--line)'}" stroke-width="3"/><path d="M${x+80} 64V94" stroke="${(r&&i>=3)?'var(--lo)':'var(--line)'}" stroke-width="3"/><text x="${x+40}" y="84" text-anchor="end" font-size="13" class="m">TX</text><text x="${x+90}" y="84" font-size="13" class="m">RX</text>${B(x,94,'Transceiver',tx?i===2:i===3)}<path d="M${x+45} 132V172M${x+85} 132V186" stroke="${i>=2?'var(--acc)':'var(--line)'}" stroke-width="2.5"/>`};
    return`<svg viewBox="0 0 640 214" style="--mw:520px">${E(20,'ECU 1',true)}${E(250,'ECU 2',false)}${E(480,'ECU 3',false)}<path d="M10 172H630" stroke="${i>=2?'var(--hi)':'var(--line)'}" stroke-width="4"/><path d="M10 186H630" stroke="${i>=2?'var(--lo)':'var(--line)'}" stroke-width="4"/><text x="14" y="166" font-size="13" class="m">CANH</text><text x="14" y="204" font-size="13" class="m">CANL</text></svg>`},cap:i=>C[i]});
});

/* ---- CAN gerilimleri ---- */
widget('canv',{title:'Bus state: gürültü neden CAN’i bozamaz?',tip:'Bitlere dokunup değiştir, sonra gürültüyü aç.'},b=>{
  const B=[1,0,1,1,0,0,1,0];let nz=0;const bt=el('<div class="bits"></div>'),st=el('<div class="stage"></div>'),s=el('<div class="say"></div>');
  const up=()=>{bt.innerHTML='';B.forEach((v,i)=>{const x=el(`<button type="button" class="${v?'b':'c'}" aria-label="bit ${i+1}">${v}</button>`);x.onclick=()=>{B[i]^=1;up()};bt.append(x)});
    const N=x=>nz*(Math.sin(x*.21)*.5+Math.sin(x*.093+1)*.6+(x>290&&x<330?1.1:0));let H='',L='',D='';for(let x=0;x<=640;x+=4){const v=B[Math.min(7,Math.floor(x/80))];const h=(v?2.5:3.5)+N(x),l=(v?2.5:1.5)+N(x);const c=x?'L':'M';H+=c+(50+x)+' '+(150-h*26);L+=c+(50+x)+' '+(150-l*26);D+=c+(50+x)+' '+(236-(h-l)*22)}
    let g='';B.forEach((v,i)=>g+=`<text x="${90+i*80}" y="262" text-anchor="middle" font-size="13" class="mu">${v?'recessive':'dominant'}</text>`);
    st.innerHTML=`<svg viewBox="0 0 700 270" style="--mw:560px">${[1.5,2.5,3.5].map(v=>`<path d="M50 ${150-v*26}H690" stroke="var(--line)"/><text x="6" y="${155-v*26}" font-size="13" class="m">${v} V</text>`).join('')}<path d="${H}" fill="none" stroke="var(--hi)" stroke-width="2.5"/><path d="${L}" fill="none" stroke="var(--lo)" stroke-width="2.5"/><path d="M50 236H690" stroke="var(--line)"/><path d="${D}" fill="none" stroke="var(--acc)" stroke-width="3"/><text x="6" y="196" font-size="13" class="m">2 V</text><text x="6" y="240" font-size="13" class="m">0 V</text></svg>`;
    s.innerHTML=nz?'<strong>Gürültü iki tele de aynı biniyor</strong> (bükümlü çift yan yana olduğu için). Alıcı yalnızca <strong>CANH − CANL</strong> farkına baktığından yeşil eğri tertemiz kalıyor.':'Turuncu CANH, mavi CANL, yeşil fark (V<sub>diff</sub>). <strong>Dominant = lojik 0</strong>: CANH ≈ 3,5 V, CANL ≈ 1,5 V, fark 2 V. <strong>Recessive = lojik 1</strong>: ikisi de 2,5 V, fark 0 V.'};
  b.append(bt,row(slider('Ortak mod gürültüsü',0,1,.1,0,v=>{nz=v;up()},v=>Math.round(v*100)+'%')),st,s);up();
});

/* ---- CAN çerçevesi ---- */
widget('canframe',{title:'CAN 2.0A çerçevesinin anatomisi',tip:'Her alana dokun. Sayılar bit uzunluğudur.'},b=>{
  const F=[['SOF',1,'Start of Frame: dominant **0**. Diğer ECU’lara “mesaj geliyor” der.'],['ID',11,'Arbitration ID: mesajın **kimliği ve önceliği**. Standart 11 bit (2.0A), extended 29 bit (2.0B). Küçük ID = yüksek öncelik.'],['RTR',1,'Remote Transmission Request: **0** = çerçeve veri taşıyor, **1** = bu ID’li veriyi istiyorum.'],['IDE',1,'Base format (11 bit ID) mi extended format (29 bit ID) mi olduğunu gösterir.'],['r0',1,'Reserved bit; yeni adıyla **FDF**: çerçeve Classic CAN mı CAN FD mi?'],['DLC',4,'Data Length Code: verinin **bayt** cinsinden uzunluğu.'],['Data','0–64','Asıl veri. Uzunluğunu DLC belirler. Classic CAN’de en fazla 8 bayt = 64 bit.'],['CRC',15,'Verinin bütünlüğünü denetleyen hata sezme kodu. Alıcı yeniden hesaplar.'],['CRC del',1,'CRC delimiter: recessive **1** olmak zorunda.'],['ACK',1,'ACK slot: CRC’si doğru çıkan **alıcılar** bu biti dominant yapar. “En az bir kişi doğru aldı.”'],['ACK del',1,'ACK delimiter: recessive **1** olmak zorunda.'],['EOF',7,'End of Frame: 7 tane recessive **1**.']];
  const w=el('<div class="bits" style="gap:5px"></div>'),s=el('<div class="say" aria-live="polite"></div>');
  const sh=i=>{[...w.children].forEach((c,k)=>c.classList.toggle('a',k===i));s.innerHTML=`<strong>${F[i][0]} (${F[i][1]} bit):</strong> `+EE.inl(F[i][2])};
  F.forEach((f,i)=>{const x=el(`<button type="button" style="height:58px;flex:${f[1]==='0–64'?8:Math.max(1.6,Math.min(6,f[1]))} 1 auto;min-width:44px"><span style="font-family:var(--body);font-weight:650">${f[0]}</span><small>${f[1]}</small></button>`);x.onclick=()=>sh(i);w.append(x)});b.append(w,s);sh(1);
});

/* ---- arbitration ---- */
widget('arb',{title:'Arbitration: aynı anda konuşan üç ECU',tip:'ID’leri değiştir ve bit bit ilerle. Hat bir **wired-AND** gibi davranır: tek bir 0 bile varsa hat 0 olur.'},b=>{
  let ID=[0x647,0x6FF,0x65A];const nm=['A','B','C'];let s;
  const inR=row(...ID.map((v,i)=>{const l=el(`<label><span>ECU ${nm[i]} ID (hex)</span><input class="in" value="${v.toString(16).toUpperCase()}" maxlength="3" spellcheck="false"></label>`);l.querySelector('input').oninput=e=>{const x=parseInt(e.target.value,16);if(x>=0&&x<=0x7FF){ID[i]=x;s.reset()}};return l}));b.append(inR);
  const sim=()=>{const B=ID.map(v=>bin(v,11));let al=[1,1,1],H=[],lost=[99,99,99];for(let k=0;k<11;k++){const bus=Math.min(...B.map((x,i)=>al[i]?+x[k]:1));al=al.map((a,i)=>{if(a&&+B[i][k]===1&&bus===0){lost[i]=k;return 0}return a});H.push(bus)}return{B,H,lost,al}};
  s=stepper(b,{n:12,ms:1100,draw:i=>{const {B,H,lost}=sim();const r=(l,a,f)=>`<text x="4" y="${l}" font-size="15" font-weight="700">${a}</text>`+[...Array(11)].map((_,k)=>f(k)).join('');let g='';
    B.forEach((x,n)=>{const y=34+n*46;g+=r(y+5,'ECU '+nm[n],k=>{const sh=k<i,dead=k>lost[n];const L=k===lost[n]&&sh;return`<rect x="${80+k*50}" y="${y-17}" width="44" height="34" rx="6" fill="${!sh?'var(--card)':L?'var(--badbg)':dead?'var(--sunk)':x[k]==='0'?'var(--hibg)':'var(--lobg)'}" stroke="${L?'var(--bad)':'var(--line)'}" stroke-width="${L?2.5:1}"/><text x="${102+k*50}" y="${y+6}" text-anchor="middle" font-size="16" class="m" opacity="${dead&&sh?.35:1}">${dead&&sh?'–':x[k]}</text>`})});
    g+=r(184,'BUS',k=>`<rect x="${80+k*50}" y="162" width="44" height="34" rx="6" fill="${k<i?(H[k]?'var(--lo)':'var(--hi)'):'var(--sunk)'}"/><text x="${102+k*50}" y="185" text-anchor="middle" font-size="16" class="m" style="fill:var(--card)">${k<i?H[k]:''}</text>`);
    return`<svg viewBox="0 0 640 204" style="--mw:560px">${g}</svg>`},
    cap:i=>{const {B,lost,al}=sim();if(!i)return'Üçü de hattı boş gördü ve aynı anda SOF gönderdi. İlk ID biti (ID10) için **İleri**’ye bas.';const k=i-1;const L=nm.filter((_,n)=>lost[n]===k);
      let t=L.length?`Bit ${i}: **ECU ${L.join(' ve ')}** recessive (1) gönderdi ama hatta dominant (0) okudu. “Benden öncelikli biri var” deyip **susar** ve hat boşalınca yeniden dener.`:`Bit ${i}: herkes gönderdiğinin aynısını okudu, yarış sürüyor.`;
      if(i===11){const w=nm.filter((_,n)=>al[n]);t+=w.length>1?` Dikkat: ${w.join(' ve ')} aynı ID’yi kullanıyor. Arbitration ayıramaz; her ID tek bir ECU’ya ait olmalı.`:` **Kazanan ECU ${w[0]}** (en küçük ID, 0x${ID[nm.indexOf(w[0])].toString(16).toUpperCase()}). Kazananın mesajı hiç bozulmadı ve baştan gönderilmedi.`;return{t,cls:w.length>1?'bad':'ok'}}return{t,cls:L.length?'bad':''}}});
});

/* ---- partial networking ---- */
widget('pn',{title:'Partial networking: herkes uyanmasın',tip:'Araç park hâlinde. Bir işlev seç, iki ağın kaç ECU uyandırdığını karşılaştır.'},b=>{
  const E=['Kapı','Koltuk','Klima','Motor','Fren','Kamera'],F={'Hepsi uykuda':[], 'Kapıyı aç':[0],'Koltuk ısıt':[1,2],'Klimayı önceden çalıştır':[2],'Araca bin, sür':[0,1,2,3,4,5]};let f='Kapıyı aç';
  const o=el('<div></div>'),r=row();Object.keys(F).forEach(k=>r.append(btn(k,()=>{f=k;up()})));b.append(r,o);
  const up=()=>{[...r.children].forEach(c=>c.classList.toggle('on',c.textContent===f));const w=F[f],all=w.length?E.map((_,i)=>i):[];const G=(t,L,x)=>`<div class="bx"><b>${t}</b><div class="bits" style="margin:10px 0">${E.map((e,i)=>`<span class="${L.includes(i)?'c':''}" style="font-family:var(--body)">${e}</span>`).join('')}</div>${L.length} / 6 ECU uyanık. ${x}</div>`;
    o.innerHTML=`<div class="cols">${G('Conventional CAN',all,w.length&&w.length<6?`<strong>${6-w.length} ECU boşuna güç çekiyor.</strong>`:'')}${G('Partial CAN network',w,w.length?'Wake-up frame’i herkes alıp çözer, yalnızca seçilenlerin transceiver’ı ECU’yu besler. Diğerleri ultra low power modda kalır.':'')}</div>`};up();
});

/* ---- CRC ---- */
const xorSteps=(bits,poly)=>{const b=bits.split('').map(Number),P=poly.split('').map(Number),n=P.length,S=[];for(let i=0;i<=b.length-n;i++){const bf=b.slice();if(b[i]){P.forEach((p,j)=>b[i+j]^=p);S.push({i,bf,af:b.slice()})}}return{S,rem:b.slice(-(n-1)).join('')}};
EE.crcRem=(d,p)=>xorSteps(d+'0'.repeat(p.length-1),p).rem;
widget('crc',{title:'CRC bölmesi: gönderen ve alıcı',tip:'Bölme XOR ile yapılır, elde yoktur. En soldaki 1’in altına polinomu yaz, XOR’la, devam et.'},(b,o)=>{
  let d=o.d||'10110011',p=o.p||'10011',rx=false,flip=-1,s;
  const i1=el(`<label><span>Veri</span><input class="in" value="${d}" maxlength="12" inputmode="numeric"></label>`),i2=el(`<label><span>Polinom</span><input class="in" value="${p}" maxlength="6" inputmode="numeric"></label>`);
  const a=btn('Gönderen',()=>{rx=false;up()}),c=btn('Alıcı',()=>{rx=true;up()}),fr=el('<div></div>');
  const up=()=>{a.classList.toggle('on',!rx);c.classList.toggle('on',rx);const z=d+EE.crcRem(d,p);fr.innerHTML='';if(rx){fr.append(el('<p class="tr" style="margin:6px 0">Alınan çerçeve. Bir bite dokun: kabloda gürültü bozdu say.</p>'));const w=el('<div class="bits"></div>');z.split('').forEach((v,k)=>{const x=el(`<button type="button" class="${k===flip?'x':k>=d.length?'c':'a'}">${k===flip?1-v:v}</button>`);x.onclick=()=>{flip=flip===k?-1:k;up()};w.append(x)});fr.append(w)}if(s)s.reset()};
  const word=()=>{if(!rx)return d+'0'.repeat(p.length-1);const z=(d+EE.crcRem(d,p)).split('');if(flip>=0&&flip<z.length)z[flip]=1-z[flip];return z.join('')};
  const chg=()=>{const x=i1.querySelector('input').value,y=i2.querySelector('input').value;if(/^[01]{2,12}$/.test(x)&&/^1[01]{1,5}$/.test(y)){d=x;p=y;flip=-1;up()}};i1.oninput=i2.oninput=chg;
  b.append(row(i1,i2,a,c),fr);
  s=stepper(b,{n:()=>xorSteps(word(),p).S.length+2,ms:1500,draw:i=>{const {S,rem}=xorSteps(word(),p),W=word(),u=26;let y=26,g='';const ln=(arr,from,to,col,y)=>arr.map((v,k)=>k>=from&&k<to?`<text x="${20+k*u}" y="${y}" font-size="19" class="m" text-anchor="middle" style="fill:${col}">${v}</text>`:'').join('');
    g+=ln(W.split(''),0,d.length,'var(--ink)',y)+ln(W.split(''),d.length,99,'var(--hi)',y);
    S.slice(0,i).forEach((q,k)=>{y+=26;g+=ln([...Array(q.i).fill(''),...p.split('')],q.i,q.i+p.length,'var(--lo)',y)+`<path d="M${20+q.i*u-12} ${y+6}H${20+(q.i+p.length-1)*u+12}" stroke="var(--mut)"/>`;y+=26;const z=q.af.findIndex((v,j)=>j>q.i&&v===1);const st=z<0||z>W.length-p.length+1?W.length-p.length+1:z;g+=ln(q.af,Math.min(st,q.i+1),W.length,'var(--ink)',y)});
    if(i>S.length)g+=`<rect x="${20+(W.length-p.length+1)*u-13}" y="${y-20}" width="${(p.length-1)*u}" height="27" rx="5" fill="none" stroke="${rx&&!/1/.test(rem)?'var(--ok)':'var(--bad)'}" stroke-width="2.5"/>`;
    return`<svg viewBox="0 0 ${Math.max(360,W.length*u+20)} ${Math.max(80,y+14)}" style="max-width:${Math.max(360,W.length*u+20)}px">${g}</svg>`},
    cap:i=>{const {S,rem}=xorSteps(word(),p);if(!i)return rx?`Alıcı, gelen çerçevenin **tamamını** (veri + CRC) aynı polinoma böler.`:`Polinom ${p.length} bit, derecesi ${p.length-1}. O yüzden verinin sonuna **${p.length-1} tane 0** eklenir (turuncu).`;
      if(i<=S.length)return`${i}. adım: soldaki ilk 1’in altına ${p} yazılır, XOR yapılır (aynıysa 0, farklıysa 1).`;
      if(rx)return/1/.test(rem)?{t:`Kalan **${rem} ≠ 0** → **CRC Error**, çerçeve atılır.`,cls:'bad'}:{t:'Kalan **0** → çerçeve kabul edilir.',cls:'ok'};
      return{t:`Kalan **${rem}** = CRC. (Polinom derecesinden kısaysa başına 0 eklenir.) Gönderilen çerçeve: **${d}${rem}**. Şimdi “Alıcı”ya geçip kontrol et.`,cls:'ok'}}});up();
});

/* ---- DBC ---- */
widget('dbc',{title:'DBC ile paketle, DBC ile çöz',tip:'Fiziksel değeri kaydır; ham değeri, bayt sırasını ve bitleri izle.'},b=>{
  let t=90,v=1234;const o=el('<div></div>');
  const up=()=>{const T=t&255,B=[T,v&255,v>>8,0,0,0,0,0];o.innerHTML=`<div class="cols"><div class="bx on"><b>EngineTemp : 0|8@1+ (1,0)</b>ham = (${t} − 0) / 1 = ${t} = <span class="mono">${hex(T)}</span></div><div class="bx" style="background:var(--lobg);border-color:var(--lo)"><b>VehicleSpeed : 8|16@1+ (0.1,0)</b>ham = ${(v/10).toFixed(1)} / 0,1 = ${v} = <span class="mono">${hex(v,4)}</span></div></div>
    <p style="margin:14px 0 6px"><span class="mono">ID 0x123</span>, DLC 8, data:</p><div class="bits">${B.map((x,i)=>`<span class="${i===0?'a':i<3?'b':''}" style="min-width:52px">${hex(x)}</span>`).join('')}</div>
    <div class="say">Little endian (Intel, <code>@1</code>): <strong>düşük bayt önce</strong>. ${hex(v,4)} hatta <code>${hex(v&255)}</code>, sonra <code>${hex(v>>8)}</code> olarak gider. Çözerken: (${hex(v>>8)} &lt;&lt; 8) | ${hex(v&255)} = ${v}, × 0,1 = ${(v/10).toFixed(1)} km/h.</div>`};
  b.append(row(slider('EngineTemp',0,125,1,t,x=>{t=x;up()},x=>x+' °C'),slider('VehicleSpeed',0,2500,1,v,x=>{v=x;up()},x=>(x/10).toFixed(1)+' km/h')),o);up();
});

/* ---- DMA ---- */
widget('dma',{title:'Polling mi DMA mı? CPU ne yapıyor?',tip:'Aynı 12 ADC örneği iki yöntemle toplanıyor.'},b=>{
  let t=0;const st=el('<div class="stage"></div>'),s=el('<div class="say"></div>');const N=12;
  const up=()=>{const X=i=>90+i*44;let g='';const L=(y,n,f)=>{g+=`<text x="4" y="${y+19}" font-size="14" font-weight="600">${n}</text>`;for(let i=0;i<N+1;i++){if(i<t){const r=f(i);if(r)g+=`<rect x="${X(i)}" y="${y}" width="42" height="28" rx="4" fill="${r[1]}"/>${r[0]?`<text x="${X(i)+21}" y="${y+19}" font-size="13" text-anchor="middle" style="fill:${r[2]||'var(--ink)'}">${r[0]}</text>`:''}`}else g+=`<rect x="${X(i)}" y="${y}" width="42" height="28" rx="4" fill="var(--sunk)"/>`}};
    g+=`<text x="4" y="16" font-size="15" font-weight="700">Without DMA (polling)</text>`;L(26,'CPU',i=>i<N?['bekle','var(--badbg)']:['işle','var(--okbg)']);
    g+=`<text x="4" y="90" font-size="15" font-weight="700">With DMA</text>`;L(100,'CPU',i=>i<N?['kontrol','var(--okbg)']:['işle','var(--okbg)']);L(134,'DMA',i=>i<N?['buf['+i+']','var(--lobg)']:['IRQ','var(--warnbg)']);
    st.innerHTML=`<svg viewBox="0 0 670 172" style="--mw:580px">${g}</svg>`;
    s.innerHTML=t<=N?`${Math.min(t,N)} örnek alındı. Üstte CPU <code>while(ADC_ready_flag==0)</code> döngüsünde; altta örnekleri DMA taşıyor, CPU <code>control_loop_step()</code> çalıştırıyor.`:'Buffer doldu: DMA <strong>tek bir</strong> transfer-complete interrupt’ı verir. ISR yalnızca <code>dma_done_flag = true</code> yapar, asıl işlem ana döngüde. Bu yüzden bayrak <code>volatile</code>.'};
  b.append(st,s);const a=btn('Başlat',()=>{t=0;up();a.disabled=true;const stop=EE.loop(b,()=>{t++;up();if(t>N){stop();a.disabled=false;a.textContent='Tekrar'}},420)},'pri');b.append(row(a));t=N+1;up();a.textContent='Baştan oynat';
});
})();
