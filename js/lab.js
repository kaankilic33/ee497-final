/* Proje laboratuvarı: LMS'e yüklenen MPLAB projeleri, simülatördeki gibi satır satır */
(function(){
'use strict';
const {el,inl,md,esc,hl}=EE,old=EE.block;
/* {run:'başlık',code,s:[[satır,açıklama,{izlenen:değer}]]}  MPLAB'daki Step Over + Watches benzetimi */
const run=(b,id)=>{
  const src=b.code.replace(/^\n+|\s+$/g,''),W=[...new Set(b.s.flatMap(s=>Object.keys(s[2]||{})))];
  const r=el(`<section class="run"><header><div><span class="tag">Simülatör</span><h4>${inl(b.run)}</h4></div><span class="sn"></span></header><div class="rg"><pre tabindex="0" aria-label="Kod">${EE.lines(src)}</pre><div class="rr"><div class="say" aria-live="polite"></div><table class="wt"><caption>Watches</caption><tbody>${W.map(w=>`<tr><th><code>${esc(w)}</code></th><td>?</td></tr>`).join('')}</tbody></table></div></div><div class="steps"><button type="button" class="btn" data-a="0">Baştan</button><button type="button" class="btn" data-a="p">Geri</button><button type="button" class="btn pri" data-a="n">Step Over</button></div></section>`);
  const L=[...r.querySelectorAll('.ln')],P=r.querySelector('pre'),T=[...r.querySelectorAll('.wt td')];let i=0;
  const st=k=>{const o={};for(let j=0;j<=k;j++)Object.assign(o,b.s[j][2]||{});return o};
  const draw=()=>{const s=b.s[i],now=st(i),pr=i?st(i-1):{};L.forEach((x,k)=>x.classList.toggle('on',k+1===s[0]));
    const a=L[s[0]-1];if(a)P.scrollTo({top:a.offsetTop-P.clientHeight/2,behavior:EE.anim()?'smooth':'instant'});
    r.querySelector('.say').innerHTML=inl(s[1]);T.forEach((t,k)=>{const v=now[W[k]];t.textContent=v==null?'?':v;t.classList.toggle('ch',v!==pr[W[k]]&&v!=null)});
    r.querySelector('.sn').textContent=`${i+1} / ${b.s.length}`;r.querySelector('[data-a=p]').disabled=!i;const n=r.querySelector('[data-a=n]');n.disabled=i===b.s.length-1;
    if(i===b.s.length-1&&id){EE.win('m.'+id,1,n);r.classList.add('done')}};
  r.querySelector('.steps').onclick=e=>{const a=e.target.dataset.a;if(!a)return;i=a==='0'?0:a==='p'?Math.max(0,i-1):Math.min(b.s.length-1,i+1);draw()};
  if(EE.getScore('m.'+id)>=1)r.classList.add('done');
  setTimeout(draw,0);return r};
EE.block=(b,id)=>b.run?run(b,id):old(b,id);

EE.labs=[
{id:'pointer',l:5,w:'w5',t:'Pointer nereyi gösteriyor?',h:'Pointer iki kez yazdı. x neden hiç değişmedi?',f:'PIC18F / 6_Pointers ve 6_Pointer_Array',b:[
`Hocanın en kısa projesi. Program ekrana bir şey yazmaz; değişkenleri **Watches** penceresinden izlersin. Aşağıda aynısını yapıyoruz: **Step Over** de, değerlere bak.`,
{run:'6_Pointers',code:`int x;
int y;
int *p;
int main(void)
{
  x = 0xDEAD;
  y = 0xBEEF;
  p = &y;
  *p = 0x0100;
  p = &y;
  *p = 0x0200;
}`,s:[[3,'[[p]] bir adres tutacak. Henüz hiçbir yeri göstermiyor.',{x:'0x0000',y:'0x0000',p:'0'}],[6,'x’e doğrudan yazdık.',{x:'0xDEAD'}],[7,'y’ye doğrudan yazdık.',{y:'0xBEEF'}],[8,'[[&y]] = “y’nin adresi”. p artık y’yi gösteriyor. y’nin değeri değişmedi.',{p:'&y'}],[9,'[[*p]] = “p’nin gösterdiği yer”. Yani **y’ye** yazdık. Kodda y adı geçmiyor bile.',{y:'0x0100'}],[10,'Yine y. Bir şey değişmedi.',{}],[11,'Yine y’ye yazıldı. **x’e hiç dokunulmadı**, çünkü p hiçbir zaman x’i göstermedi.',{y:'0x0200'}]]},
{mini:'10. satır [[p = &x;]] olsaydı son durumda ne olurdu?',o:[['x = 0x0200, y = 0x0100','p artık x’i gösterir, son yazma x’e gider.'],['x = 0xDEAD, y = 0x0200','Bu, projenin şimdiki hâli.'],['İkisi de 0x0200','Tek satır tek yere yazar.']],a:0},
{run:'6_Pointer_Array',code:`long x[3];

int main(void)
{
  x[0] = 1;  x[1] = 2;  x[2] = 3;
  long *p = x;
  *p += 4;
  p++;
  *p = 0xDEADBEEF;
  p++;
  *p = 0xF1D0F00D;
  p -= 2;
  *p = 0xBADF00D1;
}`,s:[[5,'Dizi dolduruldu.',{'x[0]':'1','x[1]':'2','x[2]':'3',p:'?'}],[6,'Dizinin adı, **ilk elemanın adresidir**. [[&x[0]]] yazmakla aynı.',{p:'&x[0]'}],[7,'Gösterilen yere 4 ekle: 1 + 4.',{'x[0]':'5'}],[8,'p bir **eleman** ilerler. long 4 bayt olduğu için adres 4 artar.',{p:'&x[1]'}],[9,'Artık x[1]’e yazıyoruz.',{'x[1]':'0xDEADBEEF'}],[10,'Bir eleman daha.',{p:'&x[2]'}],[11,'x[2].',{'x[2]':'0xF1D0F00D'}],[12,'İki eleman geri: başa döndük.',{p:'&x[0]'}],[13,'x[0]’daki 5’in üstüne yazıldı.',{'x[0]':'0xBADF00D1'}]]},
{key:'[[*p += 4]] ile [[p += 4]] aynı değil',why:'Yıldızlı olan **değeri** 4 artırır. Yıldızsız olan pointer’ı 4 eleman ileri götürür; 3 elemanlı dizide bu, dizinin **dışına** yazmak demektir.',ex:'Bu programı verip “son durumda x[0], x[1], x[2] kaçtır?” diye sormak çok kolay.'},
{fix:'Projede hem global [[long *p;]] hem main içinde [[long *p = x;]] var. İçerideki, dışarıdakini **gölgeler**: global p hiç kullanılmaz ve 0 kalır.'}
]},
{id:'struct',l:5,w:'w5',t:'Dört uyarı lambalı gösterge',h:'Sıcaklık 95, devir 3500, yakıt %8, yağ 180. Hangi LED’ler yanar?',f:'PIC18F / 6_Structures_Union / LAB_8_a, LAB_8_b',b:[
{run:'LAB_8_a: struct kopyalanır',code:`struct complex { float re; float im; } x, y;

int main(void)
{
  x.re = 1.25;
  x.im = 2.50;
  y = x;
  x.re = 1.5;
}`,s:[[1,'İki kutu: x ve y. Her birinde iki çekmece.',{'x.re':'0','x.im':'0','y.re':'0','y.im':'0'}],[5,'Nokta ile çekmeceyi seçiyoruz.',{'x.re':'1.25'}],[6,'Öteki çekmece.',{'x.im':'2.5'}],[7,'Kutunun **tamamı kopyalandı**.',{'y.re':'1.25','y.im':'2.5'}],[8,'x değişti, y **değişmedi**. Kopya bağımsızdır.',{'x.re':'1.5'}]]},
`### LAB_8_b: motor durumu

Dört ölçüm tek bir [[struct]] içinde. Her ölçüm için bir kontrol fonksiyonu 1 ya da 0 döndürüyor, main de ilgili LED’i yakıyor.`,
{sol:'Bir kontrol fonksiyonu ve main’in özü',code:`struct MotorStatus {
  float engineTemperature;   // C
  int   engineRPM;
  float fuelLevel;           // %
  int   oilPressure;         // kPa
};

int checkEngineTemperature(⟦struct MotorStatus⟧ motor) {
  if (motor⟦.⟧engineTemperature > 90.0) return ⟦1⟧;
  return 0;
}

struct MotorStatus myCarMotor = {⟦95.0, 3500, 8.0, 180⟧};
int tempStatus = checkEngineTemperature(⟦myCarMotor⟧);
if (tempStatus) turnOnWarningLED(1);     // LATA0 = 1`,n:['Parametrenin tipi struct’ın kendisi. Fonksiyon bir **kopya** alır.','Elimizde kutunun kendisi var, o yüzden nokta. Adresi olsaydı [[->]] yazardık.','1 = “evet, sorun var”. if bunu doğru sayar.','Sıra, tanımdaki sırayla aynı olmalı.','Bütün kutuyu veriyoruz.']},
{tbl:[['Ölçüm','Değer','Şart','LED'],['Sıcaklık','95','> 90','**LED1 yanar** (LATA0)'],['Devir','3500','> 4000','LED2 sönük'],['Yakıt','8','< 10','**LED3 yanar** (LATA2)'],['Yağ basıncı','180','< 200','**LED4 yanar** (LATA3)']]},
{mini:'LATA’nın alt 4 biti ne olur?',o:[['0b1101 (0x0D)','LATA3, LATA2 ve LATA0 bir; LATA1 sıfır.'],['0b1011 (0x0B)','Sırayı ters okudun: LATA0 **en sağdaki** bittir.'],['0b0111 (0x07)','Bu 1., 2. ve 3. LED olurdu.']],a:0},
{key:'Bu programın gizli kusuru',why:'Kontroller [[while(1)]]’den **önce** bir kez yapılıyor, döngünün içi boş. Motor sonradan ısınırsa hiçbir LED yanmaz. Düzelteni: sensörü oku, kontrol et, LED’i yak ya da **söndür**, hepsi döngünün içinde.',ex:'“Araç çalıştıktan 10 dakika sonra motor ısındı ama lamba yanmadı. Kodda neyi değiştirirsin?”'},
{more:'Kopya yerine adres versek?',b:['Struct 12 bayt (iki float, iki int). Her çağrıda 12 bayt kopyalanıyor. Adresini verirsen 2–3 bayt taşınır.',{code:`int checkOil(const struct MotorStatus *m) {
  return m->oilPressure < 200;
}
checkOil(&myCarMotor);`,cap:'Aynı iş, pointer ile'},'[[const]] “sadece okuyacağım, değiştirmeyeceğim” sözüdür.']}
]},
{id:'union',l:5,w:'w5',t:'Bir CAN kimliğini iki bayta bölmek',h:'0x1234 yazdın, ilk bayt neden 0x34?',f:'PIC18F / 6_Structures_Union / LAB_8_d',b:[
{ana:'Struct’ta herkesin kendi çekmecesi var. **Union**’da tek çekmece var, üstünde iki etiket: “bütün olarak oku” ve “parça parça oku”.'},
{run:'LAB_8_d',code:`union CANMessage {
  unsigned int  messageID;   // 16 bit
  unsigned char data[2];     // ayni 2 bayt
};
void main() {
  union CANMessage msg;
  msg.messageID = 0x1234;
  msg.data[0] = 0x01;
  msg.data[1] = 0x02;
  while (1);
}`,s:[[6,'Toplam 2 bayt yer ayrıldı, 4 değil.',{messageID:'?','data[0]':'?','data[1]':'?'}],[7,'16 biti yazdık. PIC **little-endian**: küçük anlamlı bayt (0x34) önce durur.',{messageID:'0x1234','data[0]':'0x34','data[1]':'0x12'}],[8,'İlk baytı değiştirdik. Aynı yer olduğu için **messageID de değişti**.',{messageID:'0x1201','data[0]':'0x01'}],[9,'İkinci bayt üst bayttır.',{messageID:'0x0201','data[1]':'0x02'}]]},
{mini:'Aynı kod **big-endian** bir işlemcide çalışsaydı 7. satırdan sonra [[data[0]]] ne olurdu?',o:[['0x34','Bu little-endian cevabı.'],['0x12','Big-endian’da büyük anlamlı bayt başta durur.']],a:1},
{key:'Bu yüzden sınavda endianness ile birlikte gelir',why:'Bir ECU little, diğeri big-endian ise aynı iki baytı farklı sayı okurlar: 0x0201 = 513, 0x0102 = 258. DBC dosyasındaki [[@1]] ve [[@0]] işareti bunu söyler.',ex:'“İki ECU aynı CAN mesajından farklı hız okuyor. Hat sağlam. Sebep?”'}
]},
{id:'heap',l:5,w:'w5',t:'Stack ve heap’i gözünle gör',h:'Fonksiyon bitti. Değişken nereye gitti?',f:'PIC18F / 6_Heap_Stack',b:[
{ana:'**Stack** tepsi yığınıdır: fonksiyona girince tepsi konur, çıkınca kaldırılır. **Heap** depodur: yer istersin (malloc), işin bitince **sen** geri verirsin (free).'},
{run:'6_Heap_Stack',code:`void stackExample1() {
  int stackVariable1 = 10;
  stackVariable1 = 20;
}
void heapExample() {
  int *heapVariable = (int *)malloc(sizeof(int));
  if (heapVariable != NULL) {
    *heapVariable = 20;
  }
  free(heapVariable);
  heapVariable = NULL;
}
int main() {
  stackExample1();
  heapExample();
  return 0;
}`,s:[[14,'İlk fonksiyon çağrıldı.',{stackVariable1:'yok',heapVariable:'yok','heap’te yer':'boş'}],[2,'Stack’te yer açıldı.',{stackVariable1:'10'}],[3,'Aynı yere yeni değer.',{stackVariable1:'20'}],[4,'Fonksiyon bitti, değişken **yok oldu**. Kimse free yazmadı.',{stackVariable1:'yok'}],[6,'malloc heap’ten yer ister ve **adresini** verir. Pointer’ın kendisi stack’tedir.',{heapVariable:'bir adres','heap’te yer':'?'}],[7,'Yer bulunamazsa NULL gelir. **Kullanmadan önce** bakılır.',{}],[8,'O adrese 20 yaz.',{'heap’te yer':'20'}],[10,'Yeri iade et. Unutursan **memory leak**.',{'heap’te yer':'boş'}],[11,'Eski adresi unut. Unutmazsan **dangling pointer**: artık senin olmayan yeri gösterir.',{heapVariable:'NULL'}]]},
{sort:'Hangisi hangi hata?',b:['Memory leak','Dangling pointer','NULL kullanımı'],i:[['free hiç çağrılmadı, heap yavaşça doldu',0],['free’den sonra [[*p = 5;]] yazıldı',1],['malloc başarısız oldu ama kontrol edilmeden yazıldı',2],['Fonksiyon yerel değişkeninin adresini döndürdü',1,'Fonksiyon bitince o yer de geçersiz olur.']]},
{key:'Araçta neden static?',why:'malloc’un ne kadar süreceği ve başarılı olacağı belli değil. Heap parçalanır. MISRA/güvenlik yazılımında bellek baştan ayrılır: [[static uint8_t buf[8];]].',ex:'“ECU 6 saat sonra CAN alamaz oluyor.” Kod verilir, sebep ve düzeltme istenir.'}
]},
{id:'timer',l:6,w:'w6',t:'Timer1 ile LED: yorumdaki sayı neden tutmuyor?',h:'Yorumda 17,15 ms yazıyor. Kod aslında ne yapıyor?',f:'PIC18F / 6_no_of_PWM',b:[
`LED’i [[__delay_ms]] ile değil, **timer interrupt** ile yakıp söndürüyoruz. main boş kalıyor, başka iş yapabilir.`,
{sol:'Programın çekirdeği',code:`#define TIMER1_PERIOD 65300
⟦volatile⟧ unsigned char toggle_flag = 0;

void ⟦__interrupt()⟧ ISR() {
  TMR1 = ⟦TIMER1_PERIOD⟧;
  ⟦TMR1IF = 0;⟧
  toggle_flag = !toggle_flag;
}

void main() {
  OSCCON = 0x42;                 // dahili 1 MHz
  TRISDbits.TRISD0 = ⟦0⟧;
  T1CONbits.T1CKPS = ⟦0b11⟧;
  T1CONbits.TMR1CS = 0;
  TMR1 = TIMER1_PERIOD;
  T1CONbits.TMR1ON = 1;
  ⟦PIE1bits.TMR1IE = 1;⟧
  INTCONbits.PEIE = 1;
  ⟦INTCONbits.GIE = 1;⟧
  while (1) {
    PORTDbits.RD0 = toggle_flag ? 1 : 0;
  }
}`,n:['ISR değiştiriyor, main okuyor. volatile olmazsa derleyici eski değeri kullanabilir.','“Bu fonksiyonu sen çağırmayacaksın, donanım çağıracak.”','Timer taşınca **0’dan** başlar. Aynı süreyi istiyorsan her seferinde yeniden yükle.','Zili sustur. Yoksa ISR biter bitmez tekrar girilir, main hiç çalışmaz.','0 = output. (0’ı **O**utput diye hatırla.)','1:8 prescaler: 8 komutta bir say.','1. anahtar: Timer1 interrupt’ı.','3. anahtar: genel şalter. (2.’si PEIE, çevre birimleri.) Üçü de açık olmalı.']},
`### Süreyi hesapla: hep aynı üç adım`,
{sol:'65300 ile gerçek süre',txt:`1. Tick = prescaler × 4 / Fosc = 8 × 4 / 1 MHz = ⟦32 µs⟧

2. Kaç tick? 65536 − 65300 = ⟦236⟧

3. Süre = 236 × 32 µs = ⟦7.55 ms⟧

LED’in tam periyodu = ⟦15.1 ms⟧, yani yaklaşık 66 Hz`,n:['PIC18’de bir komut 4 osilatör vuruşudur, 4 oradan geliyor.','16 bitlik sayaç 65536’da taşar. Baştan yüklediğin kadarı zaten “geçmiş” sayılır.','Bir interrupt aralığı.','Bir interrupt’ta yanıyor, ötekinde sönüyor: **iki** interrupt bir periyot.']},
{fix:'Dosyanın başındaki yorum 65000 için hesap yapıyor (536 tick, 17,15 ms). Kodda ise **65300** yazıyor. Ayrıca [[OSCCON = 0x42]] satırının yorumu “PLL enabled” diyor, oysa değer **dahili 1 MHz** seçiyor. Sınavda her zaman **koda** bak, yoruma değil.'},
{mini:'LED daha **yavaş** yanıp sönsün istiyorsun. TIMER1_PERIOD’u ne yaparsın?',o:[['Büyütürüm','Başlangıç 65536’ya yaklaşır, taşma çabuklaşır: hızlanır.'],['Küçültürüm','Sayacak daha çok tick kalır, süre uzar.']],a:1},
{mini:'[[INTCONbits.PEIE = 1]] satırı silinirse?',o:[['LED hiç değişmez','Üç anahtardan biri kapalı: interrupt kapıdan geçemez.'],['LED daha yavaş yanar','Süreyi prescaler ve yükleme belirler.'],['Derleme hatası olur','Kod kusursuz derlenir; hatayı bulmak bu yüzden zordur.']],a:0},
{key:'Sınavda ne istenir?',why:'“X ms’de bir LED” → prescaler seç, preload hesapla, ISR’ı yaz. Kontrol listesi: **yeniden yükle, bayrağı temizle, üç izin biti, volatile**.',ex:'Kodun ISR’ı ve preload’u boş bırakılır. Sonra “bayrak temizlenmezse ne olur?” diye sorulur.'}
]},
{id:'gorev',l:6,w:'w6',t:'Üç işi tek timer’la yürütmek',h:'1 ms, 4 ms ve 6 ms’lik işler. RTOS yok.',f:'PIC18F / 6_Task_Scheduling',b:[
{ana:'Mutfakta tek bir saat her dakika çalıyor. Her çalışta çorbayı karıştır; 4 çalışta bir fırına bak; 6 çalışta bir çöpü çıkar. Üç saat gerekmez, **saymak** yeter.'},
{sol:'Timer0 ISR',code:`void __interrupt() Timer0_ISR(void)
{
  if (⟦INTCONbits.TMR0IF⟧) {
    INTCONbits.TMR0IF = 0;
    ⟦TMR0H = 0xFF;⟧
    TMR0L = 0x06;

    Task1();                       // her 1 ms

    task2_divider++;
    if (task2_divider ⟦>= 4⟧) {
      ⟦task2_divider = 0;⟧
      Task2();                     // her 4 ms
    }
    adc_divider++;
    if (adc_divider >= 6) {
      adc_divider = 0;
      ⟦adc_pending = 1;⟧           // ADC'yi main yapacak
    }
  }
}`,n:['Gerçekten Timer0 mı çaldı? Birden çok interrupt varsa bu şart.','Önce **yüksek** bayt. Düşük bayt yazılınca ikisi birden timer’a geçer.','4 kez 1 ms = 4 ms.','Sıfırlamazsan 4’ten sonra hep “büyük eşit” olur ve Task2 her ms çalışır.','ISR kısa kalmalı. Uzun işi yapma, yalnızca **not bırak**.']},
{sol:'Preload hesabı',txt:`Fosc = 8 MHz, prescaler 1:8 → tick = 8 × 4 / 8 MHz = ⟦4 µs⟧

1 ms için ⟦250⟧ tick

Preload = 65536 − 250 = 65286 = ⟦0xFF06⟧`,n:['Aynı formül: prescaler × 4 / Fosc.','1000 / 4.','Üst bayt FF, alt bayt 06. Koddaki iki satır tam olarak bu.']},
{run:'İlk 6 milisaniye',code:`Task1();
task2_divider++;
if (task2_divider >= 4) { task2_divider = 0; Task2(); }
adc_divider++;
if (adc_divider >= 6)   { adc_divider = 0; adc_pending = 1; }
/* main: */
if (adc_pending) { adc_pending = 0; digital = ADC_Read(0); }`,s:[[1,'**1. ms.** Task1 RB0’ı çevirir.',{ms:'1',RB0:'1',RB1:'0',task2_divider:'1',adc_divider:'1',adc_pending:'0',digital:'0'}],[1,'**2. ms.**',{ms:'2',RB0:'0',task2_divider:'2',adc_divider:'2'}],[1,'**3. ms.**',{ms:'3',RB0:'1',task2_divider:'3',adc_divider:'3'}],[3,'**4. ms.** Bölücü 4 oldu: Task2 çalışır, sayaç sıfırlanır.',{ms:'4',RB0:'0',RB1:'1',task2_divider:'0',adc_divider:'4'}],[1,'**5. ms.**',{ms:'5',RB0:'1',task2_divider:'1',adc_divider:'5'}],[5,'**6. ms.** ISR yalnızca bayrağı kaldırır ve çıkar.',{ms:'6',RB0:'0',task2_divider:'2',adc_divider:'0',adc_pending:'1'}],[7,'main bayrağı görür, ADC’yi okur. AN0’da 2 V varsa 2 / 5 × 1023 ≈ 409.',{adc_pending:'0',digital:'409'}]]},
{key:'ADC neden ISR’ın içinde değil?',why:'[[ADC_Read]] dönüşüm bitene kadar **bekler**. ISR içinde beklersen Task1 gecikir, zamanlama kayar. Kural: ISR’da işaret bırak, işi main yapsın.',ex:'“Öğrenci ADC_Read’i ISR’a taşıdı, LED zamanlaması bozuldu. Neden, nasıl düzeltirsin?”'},
{mini:'RB0 her 1 ms’de bir **değişiyor**. Frekansı kaç?',o:[['1000 Hz','Bir periyot yanma + sönme, yani 2 ms.'],['500 Hz','Periyot 2 ms → 500 Hz. RB1 de 8 ms, 125 Hz.']],a:1}
]},
{id:'duty',l:6,w:'w6',t:'Potansiyometre LED’i kısıyor: yazılımla PWM',h:'Yorumda 100 µs yazıyor. Kod 12 µs yapıyor.',f:'PIC18F / 6_Task_scheduling_duty_cycle',b:[
`Projede iki iş var: **hızlı** iş RB0’da PWM üretir (interrupt), **yavaş** iş potansiyometreyi okuyup duty’yi günceller (main).`,
{sol:'PWM’in kalbi',code:`#define PWM_MAX_STEPS 100

/* ISR icinde */
pwm_counter++;
if (pwm_counter >= PWM_MAX_STEPS) pwm_counter = 0;

if (pwm_counter ⟦<⟧ pwm_duty) LATBbits.LATB0 = ⟦1⟧;
else                        LATBbits.LATB0 = 0;

/* main icinde */
if (adc_task_flag) {
  ⟦adc_task_flag = 0;⟧
  unsigned int adc_val = ADC_Read(0);
  pwm_duty = (unsigned char)(((⟦unsigned long⟧)adc_val * PWM_MAX_STEPS) / ⟦1023⟧);
}`,n:['Sayaç 0’dan 99’a çıkıyor. Duty 30 ise 0–29 arası, yani 30 adım.','O adımlarda pin yüksek, kalanında alçak.','Not okundu, sil. Silmezsen ADC her turda okunur.','1023 × 100 = 102300. 16 bit en çok 65535 tutar: **taşar**. Çarpmadan **önce** büyütmek gerekir.','10 bit ADC’nin en büyük değeri. 1023 → %100.']},
{run:'Duty = 3, 10 adımlık küçük örnek',code:`pwm_counter++;
if (pwm_counter >= 10) pwm_counter = 0;
if (pwm_counter < 3) RB0 = 1;
else                 RB0 = 0;`,s:[[3,'Sayaç 0: 3’ten küçük, pin **yüksek**.',{pwm_counter:'0',pwm_duty:'3',RB0:'1'}],[3,'1 < 3',{pwm_counter:'1'}],[3,'2 < 3',{pwm_counter:'2'}],[4,'3 artık küçük değil: pin **alçak**.',{pwm_counter:'3',RB0:'0'}],[4,'… 9’a kadar alçak kalır. 10 adımın 3’ü yüksek = **%30**.',{pwm_counter:'9'}],[2,'10’a ulaştı, başa dön. Yeni periyot.',{pwm_counter:'0',RB0:'1'}]]},
{fix:'Yorumlar “preload 231, 100 µs” diyor; kodda **[[TMR0 = 253]]** yazıyor. 256 − 253 = 3 tick × 4 µs = **12 µs**. O zaman PWM periyodu 10 ms değil 1,2 ms (≈ 833 Hz), ADC okuması da 5 ms değil 0,6 ms olur. Büyük ihtimalle simülatörde çabuk görmek için değiştirilmiş.'},
{key:'12 µs gerçek kartta sorun olur mu?',why:'8 MHz’de bir komut 0,5 µs. 12 µs’ye yalnızca **24 komut** sığar. ISR bundan uzun sürerse çıkar çıkmaz yeniden girilir ve **main hiç çalışmaz**: duty güncellenmez.',ex:'“Interrupt periyodu kısaltılınca potansiyometre LED’i etkilemez oldu. Neden?”'},
{mini:'AN0’da 2,5 V var, ADC 512 okudu. Duty kaç?',o:[['25','2,5 V’un yarısı değil; 5 V’un yarısı.'],['50','512 × 100 / 1023 = 50 (tam sayı bölme).'],['512','Bu ham değer, henüz ölçeklenmedi.']],a:1},
{mini:'[[(unsigned long)]] silinirse, tam açık potansiyometrede (1023) ne olur?',o:[['Duty yine 100','102300, 16 bite sığmaz.'],['Duty yanlış, küçük bir sayı çıkar','102300 − 65536 = 36764; / 1023 = 35. LED tam açılması gerekirken %35 yanar.']],a:1}
]},
{id:'adc',l:6,w:'w6',t:'Motorun ateşini ölçmek',h:'Volttan dirence, dirençten dereceye.',f:'PIC18F / ANA_Read',b:[
{flow:[['ADC','0–5 V, 0–1023 arası sayıya döner.'],['Volt','sayı × 5 / 1023'],['Direnç','R_NTC = V_o · R_p / (V_DD − V_o)'],['Derece','T = (35000 − R_NTC) / 925, yalnızca **0–35 °C** için']]},
{sol:'Okuma ve çevirme',code:`#define ADC_RES (5.0/1023.0)

float ADCResult(void) {
  ADCON0bits.GODONE = ⟦1⟧;
  while (⟦ADCON0bits.GODONE⟧);
  float raw = (⟦ADRESH << 8⟧) | (ADRESL);
  return raw * ADC_RES;
}

float calc_Temperature(float Rp, float VDD, float Vo) {
  Rntc = Vo * Rp / (⟦VDD - Vo⟧);
  return (35000 - Rntc) / 925;
}`,n:['“Ölçmeye başla.”','Donanım işi bitirince bu biti kendisi 0 yapar. O ana kadar bekle.','Sonuç iki register’a bölünmüş. Üst baytı 8 bit sola it, alt baytla birleştir.','Voltage divider formülünden R_NTC çekildi: NTC altta, R_p üstte.']},
{sol:'Sayıyla: V_o = 2.5 V',txt:`R_NTC = 2.5 × 10000 / (5 − 2.5) = ⟦10000 Ω⟧

T = (35000 − 10000) / 925 = ⟦27 °C⟧`,n:['Gerilim tam ortada: iki direnç eşit.','Slayttaki “27 °C’de 10 kΩ” ile tutuyor.']},
{key:'Kablo koparsa kod ne yapar?',why:'NTC kopunca V_o = 5 V olur. **VDD − Vo = 0**, sıfıra bölme. Sonuç anlamsız: eksi sonsuz derece. Önce aralık kontrolü yap: V_o 4,8 V’tan büyük ya da 0,2 V’tan küçükse **sensör arızası** de.',ex:'“Bu fonksiyona eksik güvenlik kontrolünü ekleyin.” Tek if yeter ama sebebini yaz.'},
{mini:'Yazar yanına not düşmüş: “volatile daha uygun olurdu.” Hangi durumda **şart** olur?',o:[['Değer interrupt içinde güncelleniyorsa','main’in haberi olmadan değişen her değişken volatile olmalı.'],['Değer float ise','Tip ile ilgisi yok.'],['Global ise her zaman','Yalnızca main kullanıyorsa gerek yok.']],a:0}
]},
{id:'wdt',l:6,w:'w6',t:'Programı bilerek dondur',h:'Altıncı turda takılıyor. Kim kurtarıyor?',f:'PIC18F / 6_Watchdog_Timer_PIC18F',b:[
{run:'watchdog_timer.c',code:`#pragma config WDT = ON
#pragma config WDTPS = 256
int count;

void main(void) {
  TRISDbits.RD0 = 0;
  OSCCON = 0x72;
  if (!RCONbits.TO)
    MSdelay(500);
  count = 0;
  while (1) {
    PORTDbits.RD0 ^= 1;
    MSdelay(500);
    CLRWDT();
    count++;
    if (count > 5)
      Dummy_Stuck();      // while(1);
  }
}`,s:[[1,'Köpek uyanık. Süresi: 4 ms × 256 ≈ **1 s**.',{count:'?',RD0:'0','RCON.TO':'1','WDT süresi':'0 s'}],[8,'TO = 1: son açılış köpek yüzünden değil. Normal başlangıç.',{}],[10,'Sayaç sıfır.',{count:'0'}],[13,'LED değişti, yaklaşık yarım saniye geçti. Köpek hâlâ bekliyor.',{RD0:'1','WDT süresi':'0,5 s'}],[14,'**Köpek beslendi**, süre baştan.',{'WDT süresi':'0 s'}],[15,'Bu tur beş kez daha tekrarlanır. Her seferinde zamanında beslenir.',{count:'1'}],[16,'count 6 oldu: 5’ten büyük.',{count:'6',RD0:'0'}],[17,'Sonsuz döngü. Program **dondu**. Artık CLRWDT’ye ulaşılamıyor.',{'WDT süresi':'1 s doldu'}],[5,'**Reset.** Program baştan başlar.',{count:'?','RCON.TO':'0','WDT süresi':'0 s'}],[8,'TO = 0: “beni köpek resetledi.” Kod bunu görüp ek bekleme yapıyor.',{}]]},
{key:'Watchdog iyileştirmez, yeniden başlatır',why:'Bu program 6 tur sonra yine takılır, yine reset yer. Gerçek üründe TO bitini görünce **arıza kaydı** tut ve hatanın kendisini düzelt.',ex:'“Sistem her 4 saniyede bir yeniden başlıyor. Ne oluyor ve bunu kodda nasıl anlarsın?” → RCON.TO.'},
{mini:'[[CLRWDT()]] satırı yorum yapılırsa ne olur?',o:[['Program hiç resetlenmez','Tam tersi: köpek aç kalır.'],['Yaklaşık 1 saniyede bir reset','Döngü sağlıklı bile olsa besleyen yok.']],a:1},
{mini:'CLRWDT’yi bir timer ISR’ının içine koymak neden kötü fikir?',o:[['main donsa bile ISR çalışır ve köpeği besler','Koruma yok olur. Köpeği, sağlığını izlediğin kod beslemeli.'],['ISR’da makro çağrılamaz','Çağrılabilir; sorun mantıkta.']],a:0},
{fix:'Proje sunusu “256 cycles” sonra reset olacağını söylüyor. 256, komut sayısı değil **postscaler**’dır: yaklaşık 4 ms × 256 ≈ 1 saniye.'}
]},
{id:'uart',l:7,w:'w7',t:'UART’tan bir harf: ‘A’',h:'Tek harf, on bit. Ve bir baud hatası.',f:'PIC18F / 7_UART_Communication',b:[
{sol:'Kur ve gönder',code:`void UART_Init(void) {
  TXSTAbits.BRGH = 1;
  BAUDCTLbits.BRG16 = 1;
  SPBRG = 51;
  SPBRGH = 0;
  RCSTAbits.⟦SPEN⟧ = 1;
  TXSTAbits.⟦TXEN⟧ = 1;
}

void UART_Write(char data) {
  while (⟦!PIR1bits.TXIF⟧);
  ⟦TXREG = data;⟧
}

void main(void) {
  UART_Init();
  UART_Write(⟦'A'⟧);
  while (1) { }
}`,n:['Serial Port ENable: RC6 ve RC7 bacaklarını UART’a ver.','Göndericiyi aç.','TXIF = 1 “kutu boş” demek. Boş değilse bekle, yoksa önceki harfi ezersin.','Baytı kutuya bırak. Gerisini donanım bit bit yollar.','Tek tırnak: ASCII kodu **0x41**.']},
`### Hatta ne görünür?

8N1: 1 start + 8 data (**LSB first**) + 1 stop = **10 bit**. 9600 baud’da bir bit 104 µs, harf 1,04 ms.`,
`<svg viewBox="0 0 640 120" role="img" aria-label="A harfinin UART çerçevesi: start 0, 1 0 0 0 0 0 1 0, stop 1"><g font-size="15" text-anchor="middle"><path d="M10 30H60V80H110V30H160V80H410V30H460V80H510V30H620" fill="none" stroke="var(--acc)" stroke-width="3"/>${['start','1','0','0','0','0','0','1','0','stop'].map((t,i)=>`<text x="${85+i*50}" y="104" class="${i&&i<9?'':'mu'}">${t}</text>`).join('')}</g></svg>`,
{mini:'Hatta gördüğün sıra 1,0,0,0,0,0,1,0. Bu hangi sayı?',o:[['0x82','Soldan okudun. İlk gelen bit **en küçük** bittir.'],['0x41','Ters çevir: 0100 0001 = 0x41 = ‘A’.']],a:1},
{fix:'Yorumda [[SPBRG = 51]] için “9600 baud” yazıyor. Ama [[BRG16 = 1]] ve [[BRGH = 1]] iken formül Fosc / (4 · (n + 1)): 8 MHz / (4 · 52) ≈ **38 460 baud**. 9600 için ya n = 207 olmalı ya da BRG16 = 0 yapılmalı (o zaman Fosc / (16 · 52) = 9615). Simülatörde fark edilmez, gerçek kartta karşı taraf anlamsız harf görür.'},
{key:'“Ekranda anlamsız karakterler” sorusunun tam örneği',why:'İki taraf farklı hızda örnekliyor. Kod derlenir, TXREG’de 0x41 görünür, ama karşıda başka harf çıkar.',ex:'Kodu ve formülü verip “terminal 9600’de, neden bozuk karakter var? n’i düzelt” diye sorabilir.'},
{sort:'Bu satır neyi engelliyor?',b:['Veri ezilmesi','Yanlış hız','Hiç göndermeme'],i:[['[[while (!PIR1bits.TXIF);]]',0],['[[SPBRG = …]]',1],['[[TXEN = 1]]',2],['[[SPEN = 1]]',2]]}
]},
{id:'can',l:7,w:'w7',t:'CANLab: beş ECU aynı anda konuşursa',h:'Hocanın tarayıcıda çalışan CAN simülatörü ve bir DBC dosyası.',f:'CANLabStudio ve Simulink / 7_CAN_BUS_1',b:[
{flow:[['Database','Mesaj ekle: ID, uzunluk, sinyaller. DBC olarak dışa aktar.'],['Network','Her ECU’ya bir mesaj ata; periyot ve başlangıç gecikmesi ver.'],['Send simultaneously','Hepsi aynı anda konuşsun, **arbitration**’ı izle.'],['Trace','Hangi çerçeve ne zaman geçti?'],['Signals','Ham baytlar gerçek değere çevrilmiş hâlde.']]},
{mini:'ID’ler 100, 200, 300, 400. Hepsi aynı anda başlıyor. Kim kazanır?',o:[['400','Büyük ID’nin ilk 1’i (recessive) daha erken ezilir.'],['100','En küçük ID en öncelikli. Dominant 0’ı en uzun o sürdürür.'],['Çarpışma olur, hepsi kaybolur','CAN’de kaybeden **susar ve bekler**, veri bozulmaz.']],a:1},
{code:`BO_ 100 Message_A: 4 Vector__XXX
 SG_ Signal_Step_Counter : 16|16@1+ (1,0) [0|65535] "N"
 SG_ Signal_PWM          :  0|16@1+ (1,0) [0|65535] "N"
BO_ 400 Message_D: 2 Vector__XXX
 SG_ Signal_Triangle : 8|8@1- (1,0) [-128|127] ""
 SG_ Signal_Random   : 0|8@1+ (1,0) [0|255] "degC"`,cap:'CANExplorerDatabase.dbc (kısaltıldı)'},
{sol:'Baytları oku',txt:`ID 100, baytlar: F4 01 0A 00

PWM: 0. bitten 16 bit, little-endian → 0x01F4 = ⟦500⟧

Step_Counter: 16. bitten 16 bit → 0x000A = ⟦10⟧

ID 400, baytlar: 14 FE

Random = 0x14 = ⟦20 degC⟧, Triangle = 0xFE = ⟦−2⟧`,n:['[[@1]] little-endian: küçük bayt önce gelir, birleştirirken ters çevir.','2. ve 3. baytlar.','[[@1+]] işaretsiz.','[[@1-]] **işaretli**: 0xFE, two’s complement ile −2.']},
{key:'İşaret karakterini atlama',why:'Aynı 0xFE, [[+]] ile 254, [[-]] ile −2’dir. Tek karakter bütün anlamı değiştirir.',ex:'“Gösterge −2 yerine 254 gösteriyor.” → sinyal unsigned tanımlanmış/okunmuş.'}
]},
{id:'rtos',l:9,w:'w9',t:'FreeRTOS’un dört örneği',h:'Demo, mutex, semaphore, queue: farkı tek satırda.',f:'dSPIC33 / OS_Examples / Demo',b:[
`Dört projenin iskeleti aynı. Önce onu bil, sonra yalnızca **farka** bak.`,
{sol:'Hepsinde ortak iskelet',code:`void vTask1(void *pvParameters) {
  ⟦for (;;)⟧ {
    LATBbits.LATB0 ⟦^=⟧ 1;
    ⟦vTaskDelay(pdMS_TO_TICKS(500));⟧
  }
}
int main(void) {
  TRISBbits.TRISB0 = 0;
  TRISBbits.TRISB1 = 0;
  ⟦xTaskCreate⟧(vTask1, "Task1", 128, NULL, 1, NULL);
  xTaskCreate(vTask2, "Task2", 128, NULL, 1, NULL);
  ⟦vTaskStartScheduler();⟧
  while (1);
}`,n:['Görev hiç bitmez. return ederse sistem çöker.','XOR 1: tersine çevir.','500 ms **uyu**, CPU’yu başkasına bırak.','Görevi kaydet; henüz çalışmaz.','Kontrolü FreeRTOS’a ver. Altındaki [[while(1)]]’e normalde hiç gelinmez.']},
{tbl:[['Proje','İskelete eklenen','Ne kazandırıyor?'],['**demo**','Hiçbir şey','İki LED, 500 ve 1000 ms, bağımsız'],['**mutex**','[[Take → sharedCounter++ → Give]]','Sayaç bozulmaz'],['**semaphore**','Aynısı, ama binary semaphore ile','Çalışır; koruma için asıl araç mutex’tir'],['**queue**','[[xQueueSend / xQueueReceive]]','Veri güvenle taşınır, Task2 veri gelince uyanır'],['**queue_automotive**','Aynı kod, rpm verisi','AUTOSAR karşılığı: IOC queue mode, ARXML’de sabit']]},
{run:'semaphore projesi: unutulan ilk Give',code:`xSemaphore = xSemaphoreCreateBinary();
// xSemaphoreGive(xSemaphore);   <-- silindi
vTaskStartScheduler();

/* Task1 */ xSemaphoreTake(xSemaphore, portMAX_DELAY);
            sharedCounter++;
            xSemaphoreGive(xSemaphore);
/* Task2 */ xSemaphoreTake(xSemaphore, portMAX_DELAY);`,s:[[1,'Binary semaphore **boş** doğar.',{semaphore:'boş',Task1:'-',Task2:'-',sharedCounter:'0'}],[2,'Projede burada bir Give var. Sildik, bakalım ne olacak.',{}],[3,'Görevler başladı.',{Task1:'Ready',Task2:'Ready'}],[5,'Alacak bir şey yok. Task1 bekler.',{Task1:'Blocked'}],[8,'Task2 de bekler.',{Task2:'Blocked'}],[7,'Give’i yalnızca Take’i geçen görev çağırabilir. Kimse geçemedi. **Sonsuza dek kilit.** Sayaç 0’da kalır, LED’ler bir kez değişip durur.',{}]]},
{mini:'Aynı satırı **mutex** projesinde yazmak gerekiyor mu?',o:[['Evet','Mutex dolu doğar, hazır gelir.'],['Hayır','[[xSemaphoreCreateMutex()]] alınabilir hâlde oluşturur.']],a:1},
{sort:'Kod parçasını projesine koy',b:['mutex','queue','semaphore'],i:[['[[xSemaphoreCreateMutex()]]',0],['[[xQueueCreate(5, sizeof(int))]]',1],['[[xSemaphoreCreateBinary()]]',2],['[[&msg]] ile adres veriyor',1],['Başlangıçta bir Give şart',2]]},
{key:'Projelerde eksik olan ne?',why:'Hiçbirinde [[xMutex]] ya da [[xQueue]] için **NULL kontrolü** yok ve hepsi [[portMAX_DELAY]] kullanıyor. Öğretmek için iyi, araç için değil. Slayttaki “güvenli queue” örneği tam da bu eksikleri kapatır.',ex:'Queue projesini verip “otomotiv için eksiklerini listele ve düzelt” demesi çok olası.'}
]},
{id:'dem',l:14,w:'w14',t:'Arıza sayacı: DEM ve FIM',h:'3 ms’de açılan arıza neden 3 ms’de kapanmıyor?',f:'dSPIC33 / DEM_FIM',b:[
`Program 1 saniye sağlıklı, 1 saniye arızalı bir sensörü taklit ediyor. **DEM** arızaya karar verir, **FIM** hangi fonksiyonun çalışacağını seçer.`,
{run:'Arıza geldi, sonra gitti',code:`if (fault) {
  if (debounce < 255) debounce++;
  if (!active && debounce >= DEM_UP_TH) {   // 3
    active = 1;  dtc = 1;
  }
} else {
  if (debounce > 0) debounce--;
  if (active && debounce == 0) {
    active = 0;  dtc = 0;
  }
}
allow_fan    = (dtc == 0);
allow_backup = (dtc == 1);`,s:[[7,'Her şey yolunda.',{ms:'999',fault:'0',debounce:'0',dtc:'0',allow_fan:'1',allow_backup:'0'}],[2,'İlk arızalı örnek. Belki parazit, henüz inanma.',{ms:'1000',fault:'1',debounce:'1'}],[2,'İkinci.',{ms:'1001',debounce:'2'}],[4,'Üçüncü: artık **arıza**. DTC yazıldı.',{ms:'1002',debounce:'3',dtc:'1'}],[12,'FIM: soğutma fanı **yasak**, yedek pompa **serbest**.',{allow_fan:'0',allow_backup:'1'}],[2,'Arıza 1 saniye sürüyor. Sayaç tırmanmaya devam edip 255’te duruyor.',{ms:'1999',debounce:'255'}],[7,'Sensör düzeldi. Sayaç geri iniyor ama **255’ten**.',{ms:'2000',fault:'0',debounce:'254'}],[9,'Sıfıra varması 255 ms sürdü. DTC ancak şimdi silindi.',{ms:'2254',debounce:'0',dtc:'0'}],[12,'İzinler eski hâline döndü.',{allow_fan:'1',allow_backup:'0'}]]},
{fix:'Yorumda “3 sağlıklı örnekte sil, simetrik” yazıyor ve [[DEM_DOWN_TH 3]] tanımlı, ama bu sabit **hiçbir yerde kullanılmıyor**. Sayaç 255’e tırmandığı için silinme 255 ms sürüyor. Gerçekten simetrik olması için sayaç [[DEM_UP_TH]]’de durdurulmalı: [[if (debounce < DEM_UP_TH) debounce++;]]'},
{mini:'[[if (debounce < 255)]] kontrolü olmasaydı ne olurdu?',o:[['Sayaç 256 olurdu','uint8_t en fazla 255 tutar.'],['255’ten sonra 0’a döner','Taşma. Arıza sürerken sayaç sıfırlanır, mantık şaşar.']],a:1},
{key:'Debounce neden var?',why:'Araçta gürültü çoktur. Tek hatalı örnekle lambayı yakarsan sürücü lambaya inanmaz olur. Ama fazla beklersen **FTTI**’ı aşarsın. Eşik ikisinin arasında seçilir.',ex:'Bu kodu verip “FTTI 10 ms, örnekleme 5 ms. Eşik 3 uygun mu?” → 3 × 5 = 15 ms, hayır.'}
]},
{id:'entegre',l:8,w:'w8',nc:1,t:'AUTOSAR tarzı projeler ve test',h:'Buton, LED, UART: kim kiminle konuşuyor?',f:'dSPIC33 / 8_Autosar…, 11_DCDC…, Unit_Testing…',b:[
`Duyuruya göre bu projelerden **kod yazdırılmaz**. Ne anlattıklarını bilmen yeter.`,
{flow:[['SWC_Button_Reader','Butonu okur, RTE’ye yazar: **sender**.'],['RTE','[[buttonState]] burada durur. Yazılımın postanesi.'],['SWC_LED_Handler','RTE’den okur (**receiver**), LED sürücüsünü çağırır (**client-server**).'],['SWC_UART_Logger','Aynı değeri okur, seri porta bildirir.'],['SchM','Üç runnable’ı sırayla çağırır.']]},
{key:'Hocanın koda yazdığı itiraf',why:'Button_Reader ve UART_Logger, MCAL/BSW fonksiyonunu **doğrudan** çağırıyor. Yorumda açıkça yazıyor: gerçek AUTOSAR’da SWC bunu yapamaz, her şey RTE’den geçmeli.',ex:'“Bu mimaride hangi oklar kurala aykırı? Neden sakıncalı?”'},
{more:'TaskScheduler: function pointer’ın güzel bir kullanımı',b:['Bu kısım C dersini (function pointer + struct) pekiştirir.',{code:`typedef struct {
  TaskFunction task;          // hangi fonksiyon?
  unsigned int period_ms;     // kac ms'de bir?
  unsigned int counter_ms;    // kac ms gecti?
} TaskControlBlock;

if (taskList[i].counter_ms >= taskList[i].period_ms) {
  taskList[i].counter_ms = 0;
  taskList[i].task();         // tablodaki fonksiyonu cagir
}`,cap:'TaskScheduler.c (kısaltıldı)'},'Buton ve LED 10 ms’de, UART 100 ms’de bir çalışır. Yeni görev eklemek tabloya bir satır eklemektir. Projede [[DelayMs]] hiç çağrılmıyor; yani “1 ms tick” gerçekte döngü hızında ilerliyor.']},
`### Unit test projesi`,
{img:'12-38',cap:'Test edilen: PWM duty',x:'[[Pwm_MCAL_SetDuty_01]]’e 0,25 / 0,0 / 1,0 verilir, sonuç **assert** ile kontrol edilir.\n\n0 ve 1 sınırda 0,01 ve 0,95’e **kırpılmalı**.'},
{mini:'Neden özellikle 0,0 ve 1,0 deneniyor?',o:[['Yuvarlak sayılar kolay','Kolaylık değil, risk aranıyor.'],['Hatalar sınırlarda çıkar','Boundary test: clamp çalışmazsa high-side hiç kapanmaz.']],a:1},
{fix:'main.c’de 100 µs, SchM.c’de 200 kHz, Autosar_Cfg.h’de ise [[PWM_FREQ_HZ = 100000]] (100 kHz, 10 µs) yazıyor. Yalnızca sonuncusu çalışan değerdir.'}
]}
];
EE.labIds=l=>l.b.map((x,i)=>x.run||x.mini||x.sort?`m.lab.${l.id}.${i}`:0).filter(Boolean);
})();
