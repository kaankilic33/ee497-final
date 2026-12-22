EE.lessons.push({id:6,w:'w6',title:'Çipin dünyayla teması',sub:'Fonksiyonlar, GPIO, ADC, timer, interrupt ve watchdog. Final kodlarının çoğu buradan beslenir.',sec:[
{id:'fonksiyon',t:'Fonksiyonlar, daha yakından',h:'Fonksiyon kendini çağırırsa ne olur? Ya diziyi eline alırsa?',r:'L6 s.2–32',b:[
{img:'6-6',cap:'Fonksiyonun yapısı',x:'### Hatırlatma\n\n**Header:** dönüş tipi, isim, parametreler. **Body:** tanımlar, komutlar, [[return]].\n\nBir şey döndürmeyen fonksiyon [[void]]. Parametre almayan da [[(void)]] yazılır.\n\n[[return]] satırına gelince fonksiyon **hemen biter**; altındaki satırlar çalışmaz.'},
{sol:'Prototype neden yazılır?',say:'Derleyici dosyayı yukarıdan aşağı okur.',code:`⟦int maximum(int x, int y);⟧     // prototype

int main(void) {
  int m = ⟦maximum(3, 8)⟧;       // 8
}

int maximum(int x, int y) {
  return ⟦(x >= y) ? x : y⟧;
}`,n:['“Aşağıda böyle bir fonksiyon gelecek” haberi. Yazmazsan derleyici main’deki çağrıyı tanımaz. Sonunda **noktalı virgül** var.','Fonksiyon henüz yazılmadı ama tipi biliniyor, sorun yok.','x büyük ya da eşitse x, değilse y.']},
{fix:'17. slaytta prototype satırının sonundaki noktalı virgül unutulmuş. 5. slaytta 7² “72” gibi basılmış; sonuç olan 80 (= 2·7² − 3·7 + 3) doğru.'},
{w:'mem',opt:{title:'Özyineleme: factorial(4)',tip:'Fonksiyon kendini çağırdıkça stack’e yeni bir kat çıkılır.',code:`long factorial(int n) {
  if (n <= 1)
    return 1;
  else
    return n * factorial(n - 1);
}`,cells:[['f(1)','stack üstü'],['f(2)',''],['f(3)',''],['f(4)','ilk çağrı']],s:[{l:1,v:['','','','n = 4'],h:[3],t:'factorial(4) çağrıldı.'},{l:5,v:['','','n = 3','4 × ?'],h:[2],t:'4 × factorial(3) lazım. f(4) **bekliyor**, f(3) açıldı.'},{l:5,v:['','n = 2','3 × ?','4 × ?'],h:[1],t:'Aynı şey: f(3) de bekliyor.'},{l:5,v:['n = 1','2 × ?','3 × ?','4 × ?'],h:[0],t:'f(1) açıldı. Dört kat stack dolu.'},{l:3,v:['1','2 × ?','3 × ?','4 × ?'],h:[0],t:'n ≤ 1: **durma koşulu**. 1 döner.'},{l:5,v:['–','2','3 × ?','4 × ?'],h:[1],t:'2 × 1 = 2.'},{l:5,v:['–','–','6','4 × ?'],h:[2],t:'3 × 2 = 6.'},{l:5,v:['–','–','–','24'],h:[3],t:'4 × 6 = **24**. Bütün katlar kapandı.'}]}},
{key:'Durma koşulu olmayan recursion stack’i taşırır',why:'Her çağrı stack’ten yer yer. Gömülü sistemde RAM küçüktür; bu yüzden güvenlik yazılımında recursion’dan kaçınılır.',ex:'“if satırı silinirse ne olur?” Sonsuz çağrı, **stack overflow**, çökme ya da reset.'},
{sol:'Sensör dizisini sınırla: limitSensorValues',code:`void limitSensorValues(⟦uint16_t *⟧values, uint8_t length) {
  for (uint8_t i = 0; i < ⟦length⟧; i++) {
    if (values[i] ⟦> 1000⟧) values[i] = 1000;
  }
}

uint16_t s[5] = {950, 1020, 800, 1100, 1000};
limitSensorValues(s, ⟦sizeof(s) / sizeof(s[0])⟧);
// 950 1000 800 1000 1000`,n:['Dizinin adresi gelir, yani fonksiyon **asıl diziyi** değiştirir. Dönüş gerekmez.','Pointer boyu bilmez, ayrıca veriyoruz.','Sınırı aşanı sınıra çek. Buna **saturation** denir; PID’de yine göreceksin.','Toplam bayt / bir elemanın baytı = 10 / 2 = **5** eleman. Yalnızca dizinin tanımlandığı yerde doğru sonuç verir; fonksiyonun içinde değil.']},
{mini:'Fonksiyon içinde [[int x = 10;]] tanımlı, dışarıda da [[int x = 5;]] var. Fonksiyon içindeki x?',o:[['10','İçerideki tanım dışarıdakini **gölgeler**. Dışarıdaki x değişmeden kalır.'],['5','En yakın tanım kazanır.'],['Derleme hatası','Farklı scope’larda aynı isim serbesttir.']],a:0}
]},
{id:'gpio',t:'GPIO: pine söz geçirmek',h:'Butona basıyorsun, kod görmüyor. Suçlu tek bir register.',r:'L6 s.33–40',b:[
{hot:'6-34',cap:'dsPIC kartı',pts:[[59,50,'16 bit dsPIC33','Kartın beyni. Yazdığın kod burada çalışır.'],[52,35,'Pinler','Çipin dışarıyla tek teması. Her birinin görevini **sen** ayarlarsın.'],[62,15,'ANA, PWM, DIGI','Kart, analog giriş, PWM çıkışı ve digital girişi bu üç pine taşımış.'],[33,72,'CAN tarafı','CANH ve CANL hatları bu küçük entegreye gidiyor: MCU’nun 0/1’ini iki tele çeviren transceiver olmalı (Ders 7).'],[89,50,'Programlama ve SPI','MCLR, PGEC, PGED kodu yüklemek içindir; CLK, MISO, MOSI ise SPI.']]},
`**GPIO** = General Purpose Input/Output. PIC10F320 gibi küçük bir çipte bile bir pinin birçok görevi olabilir: digital giriş, digital çıkış, analog giriş, PWM, interrupt. Hangisi olacağını register’lar belirler.`,
{tbl:[['Register','Soru','0','1'],['[[TRIS]]','Yön?','Output (0 = O)','Input (1 = I)'],['[[ANSEL]]','Analog mu?','Digital','Analog (**reset’teki hâli!**)'],['[[LAT]]','Çıkışa ne yazayım?','0 V','VDD'],['[[PORT]]','Pinde şu an ne var?','Düşük','Yüksek'],['[[WPU]]','İçeriden zayıf pull-up?','Kapalı','Açık']]},
{w:'gpio'},
{sol:'RA0’a buton, RA1’e LED',code:`ANSELAbits.ANSA0 = ⟦0⟧;      // RA0 digital
TRISAbits.TRISA0 = ⟦1⟧;      // RA0 giris
TRISAbits.TRISA1 = ⟦0⟧;      // RA1 cikis

while (1) {
  ⟦LATAbits.LATA1⟧ = ⟦PORTAbits.RA0⟧;
}`,n:['Reset’ten sonra pin analogdur ve digital giriş kapalıdır. Kapatmazsan hep 0 okursun.','1 = Input.','0 = Output.','**Yazarken LAT.** Çıkış tutucusuna yazar.','**Okurken PORT.** Pindeki gerçek seviyeyi verir.']},
{img:'6-37',cap:'Bir pinin iç yapısı',x:'### Neden iki ayrı register?\n\nTRIS, **tri-state buffer**’ı açar kapatır. Kapalıyken pin **high-Z** olur: çip pini ne yukarı ne aşağı çeker, dışarıyı dinler.\n\nLAT, son yazdığın değeri tutar. PORT ise pinin kendisine bakar. Pine bağlı büyük bir kapasite yüzünden seviye geç yükselirse, PORT’u oku-değiştir-yaz yapmak yanlış değer yazdırabilir; LAT bu yüzden güvenlidir.'},
{key:'Boşta kalan giriş rastgele okunur',why:'Buton açıkken pine hiçbir şey bağlı değildir; gürültüyle 0 ve 1 arasında gezer. **Pull-up** onu 1’e, **pull-down** 0’a sabitler. Çipin içindeki weak pull-up ile dış dirence gerek kalmaz.',ex:'“Buton bağlı, TRIS doğru ama PORTA hep 0 okunuyor.” → ANSEL temizlenmemiş. “Rastgele değişiyor.” → pull-up yok.'},
{sort:'Hangi register’a dokunursun?',b:['TRIS','ANSEL','LAT','PORT'],i:[['LED’i yak',2],['Butonu oku',3],['Pini çıkış yap',0],['Pini digital yap',1],['Pini sensör için ADC girişine çevir',1]]}
]},
{id:'adc',t:'ADC: gerilimi sayıya çevirmek',h:'Pedal 2,5 V veriyor. Kodda hangi sayıyı görürsün?',r:'L6 s.41–45',b:[
{ana:'Bir cetvel düşün. 0 ile 5 V arasını eşit çizgilere bölersin. 8 bitlik ADC’de **256** çizgi vardır; ADC en yakın alt çizginin numarasını söyler.'},
{w:'adc'},
{img:'6-42',cap:'ADC blok şeması',x:'### İçeride ne oluyor?\n\n1. **Mux** hangi kanalın okunacağını seçer (AN0, AN1, AN2).\n2. **Sample & hold** gerilimi küçük bir kapasitede dondurur.\n3. **Successive approximation:** en büyük bitten başlayıp “yarısından büyük mü?” diye sorar. 8 bit için 8 soru.\n4. Sonuç **ADRES**’e yazılır.'},
{sol:'ADC oku',code:`uint8_t ADC_Read(void) {
  ADCONbits.GO_nDONE = ⟦1⟧;
  while (⟦ADCONbits.GO_nDONE⟧);
  return ⟦ADRES⟧;
}
float volt = ADC_Read() * ⟦5.0f / 255⟧;`,n:['“Başla.” Aynı bit hem başlatır hem durumu gösterir. (Öncesinde ADON = 1 ve kanal seçilmiş olmalı.)','Çevrim bitince **donanım** bunu 0 yapar. O ana kadar bekle.','Sonuç burada hazır.','Koddan volta dönüş. 5/255 yazsan tam sayı bölmesi 0 verirdi.']},
{mini:'5 V referanslı 8 bit ADC, FEh sonucunu verdi. Gerilim yaklaşık kaç?',o:[['4,98 V','FEh = 254. 254 × 5/255 ≈ 4,98 V.'],['2,5 V','2,5 V yaklaşık 80h olurdu.'],['0,06 V','Bu 03h için: 3 × 5/255.']],a:0},
{key:'Oversampling: aynı şeyi çok ölç, ortala',why:'Gürültü rastgeledir, ortalayınca küçülür. **Her ek bit için 4 kat örnek** gerekir: 4 örnek +1 bit, 16 örnek +2 bit. Şart: sinyalde en az bir basamaklık gürültü olması ve sinyalin bu sırada fazla değişmemesi.',ex:'45. slaytta tartışma sorusu olarak duruyor: “Oversampling and resolution improvement?” 10 bitten 12 bite çıkmak için 4² = **16** örnek.'},
{more:'ADC’nin elektrik modeli',b:[{img:'6-43',cap:'ADRES ve giriş modeli'},'Sample kapasitesinin dolması zaman ister. Sensörün direnci büyükse kapasite tam dolmadan ölçüm yapılır ve değer **düşük** çıkar. Çözüm: daha uzun örnekleme süresi ya da araya bir buffer (op-amp).']}
]},
{id:'timer',t:'Timer: çipin kol saati',h:'96 ms’de bir LED yakacağız. Kaç taşma beklemeliyiz?',r:'L6 s.46–57',b:[
{big:'Timer, CPU’dan **bağımsız** sayan bir sayaçtır. Sen başka iş yaparken o saymaya devam eder.'},
{flow:[['Clock','İşlemcinin saati, örneğin 16 MHz.'],['Prescaler','Saati 1, 8, 64, 256 ya da 1024’e böler. Sayaç yavaşlar, daha uzun süre ölçersin.'],['TCNT','Asıl sayaç. Her tick’te 1 artar. 8 bit ise 255’ten sonra 0’a döner.'],['TOV','Taşma bayrağı: “başa döndüm”.'],['OCF','Karşılaştırma bayrağı: “TCNT, OCR’daki sayıya ulaştı”.']]},
{w:'timer'},
{sol:'96 ms hesabı',say:'16 MHz, prescaler 1024, 8 bit timer.',txt:'Tick süresi = 1024 / 16 MHz = ⟦64 µs⟧\n\nBir taşma = 64 µs × 256 = ⟦16,4 ms⟧\n\nTaşma sayısı = 96 / 16 ≈ ⟦6⟧',n:['Prescaler saati 15 625 Hz’e indirir. 1 / 15 625 = 64 µs.','0’dan 255’e ve tekrar 0’a 256 adım var. Slayt 255 ile hesaplayıp 16 ms diye yuvarlıyor.','6 × 16,4 = **98 ms**. Tam 96 ms istersen sayacı 0 yerine **6’dan** başlatırsın: 250 × 64 µs = 16,000 ms.']},
{sol:'LED’i timer ile değiştir (56. slayt)',code:`uint8_t count = 0;
TCNT0 = 0;
TCCR0 = ⟦(1<<CS02) | (1<<CS00)⟧;

while (1) {
  while (⟦(TIFR & 0x01) == 0⟧);
  TCNT0 = 0;
  TIFR = ⟦0x01⟧;
  count++;
  if (⟦count >= 6⟧) {
    PORTD ⟦^=⟧ (1 << LED);
    count = 0;
  }
}`,n:['Tablodan: CS02 CS01 CS00 = 1 0 1 → clk/1024. Bu yazma timer’ı **başlatır**.','TOV0 biti 0 olduğu sürece bekle. Taşınca döngüden çıkar.','Bayrağı temizle. AVR’de bayrak **1 yazılarak** silinir; aşağıdaki nota bak.','6 taşma ≈ 98 ms.','XOR: yanıyorsa söndür, sönükse yak.']},
{fix:'54–56. slaytlar: (1) [[TIFR = 0x00]] yazılmış; ATmega gerçekte bayrağı **1** yazınca siler, 0 yazınca bayrak kalır ve sayaç hemen 6’ya koşar. (2) Adımlarda “OCR register timer’ı başlatır” deniyor, kodda başlatan TCCR0. (3) LED “RA0” deniyor, kod PORTD kullanıyor. Sınavda slayttaki gibi verilirse mantığı anlat, bu notu da ekle.'},
{img:'6-50',cap:'OCR eşiği PWM’in genişliğini belirler',x:'### Timer’dan PWM\n\nSayaç başlayınca pin **1**. TCNT = OCR olunca pin **0**. Taşınca tekrar 1.\n\nOCR = 127 → **%50 duty**. Duty değişince motorun gördüğü ortalama gerilim ve torku değişir; bunu Ders 11’de kullanacağız.'},
{key:'Timer’ın dört faydası',why:'1) main’i yormadan PWM üretir. 2) İki olay arasındaki süreyi ölçer. 3) Görev zamanlar (scheduler, RTOS tick). 4) Interrupt üretir.',ex:'57. slayttaki liste. “What is the advantage of using a timer?” sorusunun verbatim cevabı.'}
]},
{id:'pwm',t:'delay ile PWM neden bozulur?',h:'ADC satırını ekledin, motor sesi değişti.',r:'L6 s.58–62',b:[
{imgs:[['6-59','Yanlış: ADC süresi periyoda ekleniyor'],['6-60','Doğru: PWM’i timer üretiyor']]},
{sol:'Neden bozuldu?',txt:'ADC’siz periyot: x + x = ⟦2x⟧\n\nADC eklenince: ⟦2x + y⟧\n\nÇözüm: PWM’i ⟦timer⟧ üretsin, main yalnızca ADC okusun.',n:['1 iken x ms, 0 iken x ms.','Bütün satırlar sırayla çalışır. ADC’nin süresi (y) de periyoda katılır; frekans düşer, duty kayar.','Timer donanımdır, main ne yaparsa yapsın PWM bozulmaz. Daha da iyisi ADC’yi bir interrupt ile tetiklemek.']},
{fix:'58–59. slaytlarda [[GPIO_x = 1]] satırının sonunda noktalı virgül yok.'},
{key:'Yazılım gecikmesi her şeyi durdurur',why:'delay_ms CPU’yu boş yere oyalar. Bu sırada buton, CAN mesajı, watchdog beslemesi, hepsi bekler.',ex:'“Bir fonksiyon eklendikten sonra PWM frekansı değişti. Neden ve çözüm?” Tam bu soru.'},
`### Periyodik timer ve hata sayacı

Timer her 100 ms’de bir “kontrol et” diye dürter. Tek bir gürültülü ölçümde motoru durdurmamak için hatalar **sayılır**.`,
{img:'6-62',cap:'Hata sayacı akış şeması',x:'Akım ya da sıcaklık sınırı aşıldı mı?\n\n- Evet → sayaç artar\n- Sayaç **5’i geçerse** → PWM kapanır, motor durur\n\nBuna **debouncing** denir: gürültü yüzünden boş yere durmayı önler. Karşılığı, gerçek hatada 6 × 100 ms gecikmedir. Bu süre FTTI’dan kısa olmalı (Ders 14).'},
{sol:'Hata sayacını yaz',code:`uint8_t errorCounter = 0;

void Task_100ms(void) {
  if (⟦readTemperature() > T_MAX⟧) {
    ⟦errorCounter++;⟧
  } else {
    ⟦errorCounter = 0;⟧
  }
  if (⟦errorCounter > 5⟧) {
    ⟦PWM_Off();⟧
  }
}`,n:['Her 100 ms’de bir bakılır.','Bir kötü ölçüm daha.','Arada düzgün ölçüm geldiyse gürültüydü, baştan say. Slayttaki şemada bu adım **yok**; eklemezsen aralıklı gürültüler aylar içinde birikip motoru durdurur.','Eşik: altıncı kötü ölçümde.','**Safe state:** tork üretme.']},
{fix:'62. slaytta kutuda “overtemperature”, yazıda “overcurrent” deniyor; mantık ikisi için de aynı.'}
]},
{id:'isr',t:'Interrupt: kapı zili',h:'Kapıya her dakika bakmak mı, zil takmak mı?',r:'L6 s.63–78',b:[
{ana:'**Polling:** misafir geldi mi diye sürekli kapıya bakmak. **Interrupt:** zil takmak. Kitap okursun; zil çalar, ayracı koyarsın, kapıyı açarsın, kaldığın satırdan devam edersin.'},
{w:'isr'},
{flow:[['Olay','Buton, timer taşması, UART’a gelen bayt…'],['Flag = 1','Donanım “oldu” der. Örneğin [[INTF = 1]].'],['Context save','O anki registerler saklanır (ayraç).'],['ISR','Senin yazdığın kısa fonksiyon çalışır.'],['Restore','Registerler geri yüklenir, main kaldığı yerden sürer.']]},
{tbl:[['Tür','Kim tetikler?','Örnek'],['Hardware interrupt','Dış donanım, pin seviyesi','Buton, CAN mesajı'],['Software interrupt','Programın kendisi, özel komutla','Motor devri aniden artınca yakıt rutini'],['Exception','İç donanım bir hata bulur','Segmentation fault; watchdog reset’iyle kurtulunur']]},
{sol:'Buton kesmesiyle LED (PIC16, 76–78. slaytlar)',code:`void ⟦__interrupt()⟧ ISR(⟦void⟧) {
  if (⟦INTCONbits.INTF⟧) {
    ⟦INTCONbits.INTF = 0;⟧
    LED2 = ⟦~LED2⟧;
  }
}

int main(void) {
  ANSEL = 0x00;                  // pinler digital
  TRISCbits.TRISC7 = 0;          // LED2 cikis
  OPTION_REGbits.INTEDG = ⟦1⟧;
  INTCONbits.INTE = ⟦1⟧;
  INTCONbits.GIE  = ⟦1⟧;
  while (1) { /* LED1 yanip soner */ }
}`,n:['Derleyiciye “bu fonksiyon interrupt handler” der. Eski yazım: [[void interrupt isr()]].','ISR **parametre almaz, değer döndürmez**. Onu sen çağırmazsın, donanım çağırır; kim parametre verecek, kim sonucu alacak?','Bu çipte tek ISR var. Kim çaldı zili? Bayraklara tek tek bakılır.','**Bayrağı temizle.** Yoksa ISR biter bitmez yeniden girer, main hiç ilerleyemez.','Tersine çevir.','1 = yükselen kenar, 0 = düşen kenar.','Yalnızca bu kaynağın izni.','**Ana şalter.** Kapalıysa hiçbir interrupt çalışmaz. En sona yazılır ki ayarlar bitmeden kesme gelmesin.']},
{key:'İzinler iki katmanlı',why:'Evin ana şalteri (**GIE**) ve odanın düğmesi (**INTE, TMR0IE…**) ikisi de açık olmalı. Timer, ADC, UART gibi çevre birimleri için bir de **PEIE** gerekir. INT pini çevre birimi sayılmaz, PEIE istemez.',ex:'“Butona basılıyor, INTF 1 oluyor ama ISR çalışmıyor.” → INTE ya da GIE açılmamış.'},
{key:'ISR kısa olmalı',why:'ISR çalışırken main ve aynı ya da düşük öncelikli kesmeler bekler. İçinde delay, printf, uzun döngü olmaz. Yap: bayrağı temizle, veriyi kap, **volatile** bir bayrak kaldır. İşin gerisini main ya da bir task yapsın.',ex:'“ISR’ın içine [[__delay_ms(500)]] yazılmış, UART baytları kayboluyor. Neden?”'},
{img:'6-68',cap:'Tek vektör ve iki vektör',x:'### Vektör: ISR’ın adres levhası\n\nKesme gelince işlemci bellekte **sabit bir adrese** zıplar; orada ISR’a giden bir jump vardır.\n\n- Tek vektör (PIC16): bütün kaynaklar aynı ISR’a gelir, içeride bayrakla ayrılır.\n- İki vektör (PIC18): **yüksek** ve **düşük** öncelik.\n- Büyük çipler: her kaynağa ayrı vektör. AURIX, RH850, MPC56xx’te vektörün içine ISR’ın ilk komutları bile konabilir; gecikme kısalır, inverter hatası gibi işlerde önemlidir.'},
{sol:'Öncelikli iki ISR (PIC18)',code:`⟦volatile⟧ uint16_t timer_counter = 0;
volatile uint8_t  received_byte = 0;

void __interrupt(⟦high_priority⟧) HighISR(void) {
  if (INTCONbits.TMR0IF) {
    INTCONbits.TMR0IF = 0;
    timer_counter++;
  }
}
void __interrupt(⟦low_priority⟧) LowISR(void) {
  if (PIR1bits.RCIF) {
    received_byte = ⟦RCREG⟧;
  }
}`,n:['ISR yazıyor, main okuyor. (Ders 4’teki kural.)','Zaman kritik: timer taşması.','Acelesi yok: UART baytı.','Baytı okumak **RCIF’i kendiliğinden temizler**; bu yüzden ayrıca temizleme satırı yok.']},
{fix:'70. slaytta UART ayarlarının yanındaki kutuda “Timer1 Settings” yazıyor; o satırlar UART ayarıdır.'},
{sort:'ISR’ın içine girer mi?',b:['Girer','Girmez'],i:[['Bayrağı temizlemek',0],['[[delay_ms(200)]]',1],['Gelen baytı bir değişkene almak',0],['Bütün diziyi CRC’lemek',1],['[[data_ready = 1;]]',0],['UART’a uzun bir yazı basmak',1]]}
]},
{id:'wdt',t:'Watchdog: sistemi uyandıran bekçi',h:'Program donarsa reset düğmesine kim basacak?',r:'L6 s.79–91',b:[
{ana:'Gece bekçisi her saat başı düdük çalar. Düdük gelmezse merkez “başına bir şey geldi” deyip yardım yollar. **MCU** bekçi, düdük **clrwdt()**, merkez **watchdog**, yardım **reset**.'},
{img:'6-81',cap:'İç ve dış watchdog',x:'- **Internal:** MCU’nun içinde. Ucuz ama aynı çipin arızasından etkilenebilir.\n- **External:** ayrı bir çip, örneğin **SBC** (System Basis Chip). Kendi saati ve beslemesi vardır, bu yüzden **daha güvenlidir**.'},
{sol:'Watchdog’u besle',code:`#pragma config WDTE = ⟦ON⟧

void main(void) {
  init();
  while (1) {
    read_sensors();
    control_motor();
    ⟦CLRWDT();⟧
  }
}`,n:['Configuration bit: watchdog açık.','Sayaç sıfırlanır. Döngünün **sonunda**, bütün işler bittikten sonra. Bir iş takılırsa buraya gelinmez ve reset atılır.']},
{fix:'82. slayttaki örnekte döngüde [[__delay_ms(1000)]] var, yorumda ise zaman aşımı 72 ms (0b00000010) gösteriliyor. O ayarla watchdog **her turda reset atar**. Zaman aşımı döngünün en uzun süresinden büyük olmalı.'},
{sort:'Program neden takılır? (83. slayt)',b:['Takılır','Takılmaz'],i:[['[[while(1);]] yanlış yerde',0],['Hiç gelmeyecek sensör cevabını beklemek',0],['İki görevin birbirini beklemesi (deadlock)',0],['[[for (i = 0; i < 10; i++)]]',1],['NULL pointer’a yazmak',0],['Zaman aşımı olan bir bekleme',1]]},
{key:'clrwdt nereye yazılır?',why:'**ISR’ın içine değil.** main donsa bile timer ISR’ı çalışmayı sürdürür ve watchdog’u besler: hata gizlenir. Bir koşulun içine de değil: 83. slaytta [[if (data_ready)]] içinde, veri gelmezse sağlam program boşuna reset yer.',ex:'“Program dondu ama watchdog reset atmadı. Neden?” → besleme bir timer ISR’ındaydı.'},
{w:'wdtmode'},
{imgs:[['6-88','Time-out: sinyal gelmezse reset'],['6-89','Time-out’un kör noktası: çift sinyal'],['6-90','Window: tam bir sinyal, doğru aralıkta'],['6-91','Functional: doğru veri de gerekli']]},
{tbl:[['Mod','Ne bekler?','Neyi kaçırır?'],['Time-out','Süre dolmadan **en az bir** sinyal','Çok hızlı besleme'],['Window','Aralıkta **tam bir** sinyal; otomotivde tercih','Zamanı doğru, içeriği bozuk program'],['Functional','Önceden belli **doğru veri**, zamanında','En sıkı mod; yüksek güvenlik']]},
{hot:'6-86',cap:'Bir ECU kartında SBC ve MCU',pts:[[43,59,'Mikrodenetleyici','Kontrol yazılımı burada. SBC’ye SPI’dan ya da WDI pininden “yaşıyorum” der.'],[47,42,'System Basis Chip','MCU’yu, sensörleri ve CAN’i besler **ve** dış watchdog’dur. Örnek: Infineon TLF35584. Sorun görürse RSTB hattıyla MCU’yu resetler.'],[11,47,'Araç konnektörü','ECU’nun araç kablolarına bağlandığı yer.']]},
{mini:'MCU bir döngüde takılmış ve sürekli CLRWDT çalıştırıyor. Hangi mod yakalar?',o:[['Time-out','Sinyal geldiği sürece mutlu; 89. slayttaki kör nokta.'],['Window','Aralıkta birden çok sinyal → reset.'],['Hiçbiri','Window ve functional yakalar.']],a:1}
]}
]});
