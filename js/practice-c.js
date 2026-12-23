/* Ders 4, 5, 6 antrenmanı. k: kolay, o: orta, z: zor */
EE.practice(4,{k:[
['[[uint8_t]] en fazla kaç tutar?',['127','255','256','65535'],1,'8 bit, 2⁸ = 256 farklı değer: 0’dan 255’e.','L4 s.10–12'],
['[[7 % 3]] kaçtır?',['2','2.33','1','0'],2,'% kalanı verir: 7 = 2·3 + **1**.','L4 s.15'],
['[[if (x = 5)]] ile [[if (x == 5)]] aynı şeydir.',false,'Tek [[=]] atamadır: x 5 olur ve koşul **her zaman doğru** sayılır.','L4 s.27'],
['[[1 << 3]] kaçtır?',['3','4','8','13'],2,'1’i üç kez sola kaydır: 1 → 2 → 4 → 8.','L4 s.17'],
['Hangisi en az bir kez **mutlaka** çalışır?',['while','do-while','for','if'],1,'do-while koşula **sonda** bakar.','L4 s.38'],
['[[#include <xc.h>]] satırını derlemenin hangi aşaması işler?',['Preprocessor','Compiler','Assembler','Linker'],0,'# ile başlayan her satır preprocessor’ındır.','L4 s.2–5'],
['[[&&]] ile [[&]] aynı işi yapar.',false,'[[&&]] doğru/yanlış sorusudur, [[&]] bitleri tek tek işler.','L4 s.17, 27'],
{t:'match',q:'Kelimeyi görevine bağla.',p:[['[[volatile]]','Her seferinde bellekten oku'],['[[static]] (fonksiyon içinde)','Çağrılar arasında değerini koru'],['[[const]]','Değiştirilemez'],['[[extern]]','Başka dosyada tanımlı']],ref:'L4 s.21–26'}
],o:[
['[[uint8_t x = 250; x += 10;]] sonrası x kaç?',['260','255','4','0'],2,'260 − 256 = 4. Taşınca baştan başlar.','L4 s.10–12'],
['[[7 / 2]] C’de kaçtır? (ikisi de int)',['3.5','3','4','Hata'],1,'Tam sayı bölmede kesir **atılır**. 3.5 için [[7.0f / 2]] yaz.','L4 s.15'],
{t:'fill',q:'PORTB’nin 3. bitiyle oyna. Öteki bitler bozulmasın.',code:`PORTB ⟦|=⟧ (1 << 3);      // 1 yap
PORTB ⟦&=⟧ ⟦~⟧(1 << 3);     // 0 yap
PORTB ⟦^=⟧ (1 << 3);      // tersine cevir`,bw:['OR: 1 olan bit kesin 1 olur, 0’la OR’lananlar aynı kalır.','AND: 0’la AND’lenen kesin 0 olur.','Maskeyi ters çevirir: 0000 1000 → 1111 0111. Böylece yalnız 3. bit 0’lanır.','XOR 1 tersine çevirir, XOR 0 dokunmaz.'],ref:'L4 s.30–33'},
['[[uint8_t r = 0b10110100;]] iken [[(r >> 4) & 1]] kaçtır?',['0','1','4','11'],1,'4 kaydırınca 0b1011 kalır, son biti 1.','L4 s.17'],
{t:'bug',q:'100 örneğin toplamını almak istiyor. Hatalı satırı bul.',code:`uint16_t sum(uint8_t c[100]) {
  uint16_t s = 0;
  for (int k = 0; k <= 100; k++) {
    s += c[k];
  }
  return s;
}`,bad:{3:'[[k <= 100]] ile c[100]’e de bakılır. Son eleman c[**99**]’dur. [[k < 100]] olmalı.'},hints:['100 elemanlı dizinin son indeksi kaçtır?'],ref:'L4 s.41'},
['switch içinde bir [[case]]’in sonunda [[break]] unutulursa?',['Derleme hatası olur','Sonraki case de çalışır','switch baştan başlar','default çalışır'],1,'**Fall-through:** alt satıra düşer. Slayttaki 34. sayfa örneğinde de bu eksik.','L4 s.34'],
['Bu fonksiyon üçüncü çağrısında ne döndürür?\n\n[[int f(void) { static int n = 0; return ++n; }]]',['0','1','3','Belirsiz'],2,'static bir kez 0’lanır ve sonra yaşamaya devam eder.','L4 s.21'],
['Fonksiyonda [[void ekle(int a) { a = a + 1; }]] var. [[int x = 5; ekle(x);]] sonrası x kaç?',['5','6','0','1'],0,'**Kopya** değişti, x değil. Değişmesi için adresini vermelisin.','L4 s.43–47'],
['n’nin 1 ile 5 **arasında** olmasını kontrol eden hangisi?',['[[(n > 1) || (n < 5)]]','[[(n > 1) && (n < 5)]]','[[1 < n < 5]]','[[n == 1 & 5]]'],1,'[[||]] ile her sayı geçer. [[1 < n < 5]] ise önce 0/1 üretir, sonra onu 5 ile karşılaştırır: hep doğru.','L4 s.29'],
{t:'order',q:'Kaynak koddan çipe giden yolu sırala.',s:['Preprocessor: #include ve #define açılır','Compiler: C, assembly’ye çevrilir','Assembler: object dosyası oluşur','Linker: parçalar birleşir, adresler verilir','Programlayıcı HEX’i flash’a yazar'],ref:'L4 s.2–5'}
],z:[
{t:'write',q:'Lastik basıncı sensörü bazen cevap vermiyor. [[int read_sensor(void)]] hata olursa −1 döndürüyor. **En fazla 3 kez** dene; başarılı değeri döndür, olmazsa −1 döndür.',starter:`int read_with_retry(void) {

}`,checks:[['Döngü var',/for\(|while\(|do\{/],['3 deneme sınırı',/<3|<=3|>=3|==3|<=2|=3/],['Sensörü okuyor',/read_sensor\(\)/],['−1 kontrolü',/[!=]=-1|>=0|>-1|<0/],['Değeri döndürüyor',/return[a-z]\w*;/],['Olmazsa −1',/return-1;/]],sol:`int read_with_retry(void) {
  for (int i = 0; i < 3; i++) {
    int v = read_sensor();
    if (v != -1) {
      return v;
    }
  }
  return -1;
}`,walk:[['Ne isteniyor?','Bir işi **birkaç kez** yapacağız. Tekrar varsa **döngü** gerekir. Kaç kez olduğu belli (3), o zaman [[for]].'],['Döngüyü kur','i 0’dan başlar; 0, 1, 2 olunca tam 3 tur döner.','for (int i = 0; i < 3; i++) {\n\n}'],['İçeride oku','Sonucu bir değişkende sakla, çünkü iki kez kullanacağız: kontrol ve döndürme.','int v = read_sensor();'],['Başarılı mı?','−1 değilse iş bitti. [[return]] hem değeri verir hem **fonksiyondan çıkar**; kalan denemelere gerek kalmaz.','if (v != -1) {\n  return v;\n}'],['Hiçbiri olmazsa','Döngüden çıktıysak üç deneme de başarısız. O yüzden bu satır döngünün **dışında**.','return -1;']],ref:'L4 s.35–42'},
{t:'fill',q:'Durum register’ından üç bilgiyi çıkar: bit 7 hata, bit 4–6 mod, bit 0–3 kanal.',code:`uint8_t err  = (reg >> ⟦7⟧) & ⟦1¦0x01⟧;
uint8_t mode = (reg >> ⟦4⟧) & ⟦0x07¦7¦0b111⟧;
uint8_t ch   = reg & ⟦0x0F¦15¦0xF¦0b1111⟧;`,bw:['7. biti en sağa getir.','Yalnız o biti bırak.','Alanın en sağdaki bitini 0. sıraya getir.','3 bit genişlik: 0b111.','4 bit genişlik: 0b1111. Zaten en sağda, kaydırma gerekmez.'],ref:'L4 s.30–33'},
['[[uint8_t a = 200, b = 100;]] iken [[uint8_t s = a + b;]] kaç olur?',['300','44','255','100'],1,'Toplama int’te yapılır (300) ama 8 bite yazılırken 300 − 256 = 44 kalır. Çözüm: [[uint16_t s]].','L4 s.10–12'],
['Interrupt bir bayrağı 1 yapıyor. [[while (flag == 0) { }]] döngüsü optimizasyon açılınca hiç bitmiyor. Neden?',['Bayrak volatile değil','while yerine for gerekir','ISR çok hızlı','flag static olmalı'],0,'Derleyici döngüde flag’i değiştiren kod görmez, bir kez okuyup saklar. volatile “her seferinde bak” der.','L4 s.22'],
{t:'bug',q:'Fren pedalı mantığı. İki hatalı satır var.',code:`void brake(uint8_t pedal, uint8_t speed) {
  if (pedal = 1) {
    if (speed > 0)
      BRAKE_ON();
      LIGHT_ON();
  }
  else;
  {
    BRAKE_OFF();
  }
}`,bad:{2:'[[=]] atama. Pedala basılmasa da fren açılır. [[==]] olmalı.',7:'[[else;]] noktalı virgülle bitti: alttaki blok **her zaman** çalışır ve fren hemen kapanır.'},hints:['Karşılaştırma mı, atama mı?','else’in sonunda ne var?'],why:'5. satır da göz aldatıyor: girinti var ama süslü parantez yok; LIGHT_ON hızdan bağımsız çalışır. Belki istenen budur, belki değil. Parantez kullan.',ref:'L4 s.27–28'},
{t:'write',q:'Bir baytta kaç tane 1 olduğunu sayan fonksiyonu yaz.',starter:`uint8_t count_ones(uint8_t v) {

}`,checks:[['Sayaç var',/=0[;,]/],['Döngü',/for\(|while\(/],['En sağdaki bite bakıyor',/&1|&0x01|%2|&\(1<</],['Kaydırıyor',/>>=?1|>>\w|<<\w|\/=?2/],['Sayacı artırıyor',c=>/\+\+|\+=|(\w+)=\1\+1/.test(c.replace(/for\([^)]*\)/g,''))],['Döndürüyor',/return\w+;/]],sol:`uint8_t count_ones(uint8_t v) {
  uint8_t n = 0;
  for (uint8_t i = 0; i < 8; i++) {
    if (v & 1) n++;
    v >>= 1;
  }
  return n;
}`,walk:[['Elle nasıl sayarsın?','Bitlere tek tek bakar, 1 gördükçe parmağını kaldırırsın. Kod da aynısını yapacak: **bak, say, kaydır**.'],['Parmak: sayaç','Başta 0.','uint8_t n = 0;'],['8 bit, 8 tur','Kaç kez belli, for.','for (uint8_t i = 0; i < 8; i++) {\n}'],['En sağdakine bak','[[v & 1]] yalnızca son biti bırakır. 1 ise if doğru olur.','if (v & 1) n++;'],['Sıradakini getir','Sağa kaydırınca bir sonraki bit en sağa gelir.','v >>= 1;'],['Sonucu ver','Döngü bitince.','return n;']],ref:'L4 s.17–18'}
]});
EE.practice(5,{k:[
['[[int a[5];]] dizisinin son elemanı hangisi?',['a[5]','a[4]','a[1]','a[6]'],1,'Saymaya 0’dan başlanır: 0, 1, 2, 3, 4.','L5 s.2'],
['[[&x]] ne demek?',['x’in değeri','x’in adresi','x’in karesi','x’in tersi'],1,'“x nerede duruyor?”','L5 s.9'],
['[[*p]] ne demek?',['p’nin adresi','p’nin gösterdiği yerdeki değer','p çarpı','p’nin boyutu'],1,'“O adrese git, oradakini al.”','L5 s.9'],
['Dizinin adı, ilk elemanın adresidir.',true,'[[p = a;]] ile [[p = &a[0];]] aynıdır.','L5 s.24'],
['Bir struct’ın **pointer’ı** varsa alana nasıl ulaşırsın?',['[[p.hiz]]','[[p->hiz]]','[[*p.hiz]]','[[p&hiz]]'],1,'Kutunun kendisi varsa nokta, adresi varsa ok.','L5 s.64–70'],
{t:'match',q:'Nerede yaşar?',p:[['Fonksiyon içindeki [[int x]]','Stack'],['[[malloc(10)]]','Heap'],['[[static int n]]','Program boyunca duran sabit bölge']],ref:'L5 s.61–63'},
['[[enum {OFF, ON, FAULT};]] içinde FAULT kaçtır?',['1','2','3','Belirsiz'],1,'0’dan başlar: OFF 0, ON 1, FAULT 2.','L5 s.81']
],o:[
['[[int16_t a[3] = {10, 20, 30}; int16_t *p = a; p++;]] — [[*p]] kaç?',['11','20','30','10'],1,'p bir **eleman** ilerler.','L5 s.24–45'],
['Önceki soruda a’nın adresi 0x100 ise p şimdi hangi adreste?',['0x101','0x102','0x104','0x100'],1,'int16_t 2 bayt; p++ adresi 2 artırır.','L5 s.24'],
{t:'fill',q:'İki değişkeni yer değiştir.',code:`void swap(int ⟦*⟧a, int *b) {
  int tmp = ⟦*a⟧;
  *a = ⟦*b⟧;
  *b = ⟦tmp⟧;
}
swap(⟦&x⟧, &y);`,bw:['Adres alacak, o yüzden pointer.','a’nın gösterdiği **değeri** sakla. Saklamazsan üstüne yazınca kaybolur.','b’nin değerini a’nın yerine koy.','Baştaki a değeri.','Değer değil adres ver; yoksa kopyalar yer değiştirir, asıllar kalır.'],ref:'L5 s.46–47'},
['[[int a[3] = {5, 6, 7}; int *p = a; int y = *p++;]] sonrası y ve [[*p]]?',['y = 5, *p = 6','y = 6, *p = 6','y = 5, *p = 5','y = 6, *p = 7'],0,'Önce değeri ver, **sonra** pointer’ı ilerlet.','L5 s.48–59'],
['[[(*p)++]] neyi artırır?',['Pointer’ı','Gösterilen değeri','İkisini','Hiçbirini'],1,'Parantez önce “değere git” der.','L5 s.48–59'],
['[[#define SQR(x) x*x]] ile [[SQR(1+2)]] kaç olur?',['9','5','6','3'],1,'Metin olarak açılır: 1+2*1+2 = 5. Doğrusu [[((x)*(x))]].','L5 s.85'],
['[[union { uint16_t w; uint8_t b[2]; } u; u.w = 0x1234;]] Little-endian’da [[u.b[0]]]?',['0x12','0x34','0x00','0x1234'],1,'Küçük anlamlı bayt önce durur.','L5 s.75–80'],
{t:'bug',q:'Bellekle ilgili bir hata var.',code:`int *make(void) {
  int v = 42;
  return &v;
}`,bad:{3:'v fonksiyon bitince yok olur. Döndürülen adres geçersizdir (**dangling pointer**). Değeri döndür ya da static yap.'},hints:['Fonksiyon bitince v’ye ne olur?'],ref:'L5 s.71–74'},
['Function pointer bildirimi hangisi?',['[[void *f(void);]]','[[void (*f)(void);]]','[[void f*(void);]]','[[*void f(void);]]'],1,'Parantez olmazsa “pointer döndüren fonksiyon” olur.','L5 s.60']
],z:[
{t:'write',q:'Bir dizideki en büyük sıcaklığı bulan fonksiyonu yaz.',starter:`int16_t max_temp(const int16_t *t, uint8_t n) {

}`,checks:[['İlk elemanla başlıyor',/=t\[0\]|=\*t/],['Döngü n’e kadar',/<n|<=n-1|n--/],['Karşılaştırıyor',/>/],['Büyüğü saklıyor',/if\([^;]*\)\{?\w+=(t\[\w+\]|\*)|=[^;]*\?/],['Döndürüyor',/return\w+;/]],sol:`int16_t max_temp(const int16_t *t, uint8_t n) {
  int16_t m = t[0];
  for (uint8_t i = 1; i < n; i++) {
    if (t[i] > m) m = t[i];
  }
  return m;
}`,walk:[['Elle nasıl yaparsın?','İlk sayıyı “şimdilik en büyük” sayarsın. Sonra sırayla bakar, daha büyüğünü görünce fikrini değiştirirsin.'],['Başlangıç','Neden 0 değil de t[0]? Çünkü bütün sıcaklıklar **eksi** olabilir; 0 yazarsan sonuç yanlış 0 çıkar.','int16_t m = t[0];'],['Diğerlerini gez','0. elemana baktık, 1’den başla. Son indeks n − 1, o yüzden [[i < n]].','for (uint8_t i = 1; i < n; i++) {\n}'],['Fikrini değiştir','Daha büyüğünü görünce sakla.','if (t[i] > m) m = t[i];'],['Söyle','Hepsine bakınca.','return m;']],why:'Dizi fonksiyona verilince **adresi** gider, boyutu gitmez. Bu yüzden n ayrıca veriliyor.',ref:'L5 s.46'},
{t:'fill',q:'Sürüş modu tablosu: fonksiyonları diziyle seç.',code:`void eco(void);  void normal(void);  void sport(void);

void (⟦*⟧modes[3])(void) = { eco, normal, ⟦sport⟧ };

void run_mode(uint8_t m) {
  if (m ⟦<⟧ 3) {
    modes[⟦m⟧]⟦()⟧;
  }
}`,bw:['Dizinin elemanları fonksiyon **adresi**.','Sıra önemli: indeks 2 = sport.','Dizi dışına çıkma! m = 7 gelirse rastgele adrese atlar ve çöker.','Seçilen sıra.','Parantez çağırır. Olmazsa yalnızca adrese bakılmış olur.'],ref:'L5 s.60'},
{t:'fill',q:'CAN ile gelen iki baytı union ile hıza çevir (little-endian).',code:`typedef ⟦union⟧ {
  uint16_t raw;
  uint8_t  b[⟦2⟧];
} Speed_t;

float decode(uint8_t lo, uint8_t hi) {
  Speed_t s;
  s.b[0] = ⟦lo⟧;
  s.b[1] = ⟦hi⟧;
  return s.⟦raw⟧ * 0.01f;
}`,bw:['Aynı yere iki gözle bakacağız. struct olsaydı ayrı yerler olurdu.','16 bit = 2 bayt.','Little-endian: küçük bayt önce.','Büyük bayt sonra.','Baytları yazdık, 16 bit olarak okuyoruz.'],ref:'L5 s.75–80'},
['[[char *s = "MOTOR"; s[0] = ‘R’;]] ne olur?',['"ROTOR" olur','Tanımsız davranış, çökebilir','Derleme hatası kesin','Hiçbir şey'],1,'String literal salt okunur bellektedir. [[char s[] = "MOTOR";]] yazarsan kopyası değiştirilebilir.','L5 s.71–74'],
{t:'bug',q:'Üç satırda bellek hatası var.',code:`void log_frame(void) {
  uint8_t *buf = malloc(8);
  buf[8] = 0;
  read_can(buf);
  free(buf);
  if (buf[0] == 0x10) alarm();
}`,bad:{2:'malloc NULL dönebilir, **kontrol yok**. (Araç yazılımında malloc yerine static dizi istenir.)',3:'8 elemanın son indeksi 7. [[buf[8]]] başkasının yerine yazar.',6:'free’den **sonra** okunuyor: dangling pointer.'},hints:['Yer bulunamazsa?','Son indeks kaç?','free’den sonra bu yer kimin?'],ref:'L5 s.61–63, 71–74'},
{t:'write',q:'Motor bilgisi struct’ı pointer ile geliyor. Sıcaklık 90’ı ya da devir 4000’i geçerse [[warn]] alanını 1, yoksa 0 yap.',starter:`typedef struct {
  float   temp;
  int     rpm;
  uint8_t warn;
} Motor_t;

void check(Motor_t *m) {

}`,checks:[['Ok operatörü kullanıyor',/m->temp/],['90 sınırı',/>90/],['4000 sınırı',/m->rpm>4000/],['VEYA',/\|\|/],['warn = 1',/m->warn=1|m->warn=\(/],['Aksi hâlde 0',/m->warn=0|:0|m->warn=\(/]],sol:`void check(Motor_t *m) {
  if (m->temp > 90.0f || m->rpm > 4000) {
    m->warn = 1;
  } else {
    m->warn = 0;
  }
}`,walk:[['m nedir?','Kutunun kendisi değil, **adresi**. O yüzden nokta değil ok: [[m->temp]].'],['Şart','“Ya da” dediği için [[||]]. Biri bile aşsa yeter.','if (m->temp > 90.0f || m->rpm > 4000)'],['Uyarıyı yak','Adres üzerinden yazdığımız için **gerçek** motor değişir, kopya değil.','m->warn = 1;'],['Söndürmeyi unutma','else olmazsa bir kez yanan uyarı motor soğusa da yanık kalır.','else {\n  m->warn = 0;\n}']],ref:'L5 s.64–70'}
]});
EE.practice(6,{k:[
['PIC18’de [[TRISBbits.TRISB0 = 0;]] ne yapar?',['Pini input yapar','Pini output yapar','Pini 0 V yapar','Interrupt açar'],1,'0 = **O**utput, 1 = **I**nput. Çıkış değerini ise LATB belirler.','L6 s.33–40'],
['10 bit ADC, Vref 5 V. 5 V okununca kaç görürsün?',['1023','1024','512','255'],0,'0’dan 1023’e, 1024 basamak.','L6 s.41'],
['Interrupt fonksiyonunu kim çağırır?',['main','Donanım','Linker','Scheduler her zaman'],1,'Olay olunca donanım. Kodda çağıran satır yoktur.','L6 s.63'],
['Duty cycle %25 ne demek?',['Sinyal periyodun çeyreğinde yüksek','Frekans 25 Hz','Gerilim 25 V','Sinyal çeyrek hızda'],0,'Açık kalma süresi / periyot.','L6 s.58'],
['Watchdog’u düzenli beslemezsen sistem resetlenir.',true,'Zaten amacı bu: donan yazılım besleyemez.','L6 s.79'],
{t:'match',q:'PIC18 register’ını işine bağla.',p:[['TRISx','Yön: giriş mi çıkış mı'],['LATx','Çıkışa yazılan değer'],['PORTx','Pindeki gerçek seviye'],['ADCON1','Pin analog mu dijital mi']],ref:'L6 s.33–45'}
],o:[
['10 bit ADC, Vref 5 V, okunan 614. Gerilim yaklaşık?',['3.0 V','2.5 V','6.1 V','0.6 V'],0,'614 · 5 / 1023 = 3.0 V.','L6 s.41–45'],
['Fosc = 8 MHz, prescaler 1:8. PIC18’de bir timer tick’i?',['1 µs','4 µs','8 µs','0.125 µs'],1,'8 · 4 / 8 MHz = 4 µs. Bir komut 4 osilatör vuruşudur.','L6 s.46–57'],
['16 bit timer, tick 4 µs. 10 ms için preload?',['2500','63036','65286','60000'],1,'10 ms / 4 µs = 2500 tick. 65536 − 2500 = 63036.','L6 s.46–57'],
{t:'fill',q:'ISR’ı tamamla.',code:`⟦volatile⟧ uint8_t flag = 0;

void __interrupt() isr(void) {
  if (INTCONbits.TMR0IF) {
    INTCONbits.TMR0IF = ⟦0⟧;
    TMR0 = PRELOAD;
    ⟦flag⟧ = 1;
  }
}`,bw:['ISR yazıyor, main okuyor.','Bayrağı temizle, yoksa ISR’dan çıkılmaz.','Uzun iş yapma, işaret bırak.'],ref:'L6 s.63–78'},
['ISR’da bayrak temizlenmezse ne olur?',['Interrupt bir daha gelmez','ISR’a tekrar tekrar girilir, main çalışmaz','Timer durur','Reset atar'],1,'Zil hâlâ çalıyor sanılır.','L6 s.70'],
['Butona bağlı pin havada (floating). Ne eklersin?',['Pull-up/pull-down direnç','Kondansatörsüz diyot','Daha hızlı saat','volatile'],0,'Basılmadığında pinin belli bir seviyede durması gerekir.','L6 s.35'],
{t:'order',q:'ADC okuma sırası',s:['Pini input ve analog yap','ADC’yi aç, kanalı seç','GO bitini 1 yap','GO 0 olana kadar bekle','ADRESH ve ADRESL’yi birleştir'],ref:'L6 s.43–45'},
['Yazılımla PWM [[__delay_ms]] kullanıyor. Döngüye 3 ms süren ADC eklendi. Ne olur?',['Duty ve frekans kayar','Hiçbir şey','PWM hızlanır','ADC çalışmaz'],0,'Ek süre alçak ya da yüksek zamana eklenir. Çözüm: donanım PWM’i ya da timer interrupt.','L6 s.58–62'],
['Interrupt’ta [[printf]] ya da uzun hesap yapmak iyi fikirdir.',false,'ISR **kısa** olmalı. Bayrak koy, işi main yapsın.','L6 s.72']
],z:[
{t:'fill',q:'Timer1 ile 50 ms’de bir interrupt. Fosc = 8 MHz, prescaler 1:8, 16 bit.',txt:'Tick = ⟦4⟧ µs\n\nGereken tick = ⟦12500⟧\n\nPreload = 65536 − tick = ⟦53036⟧\n\nEn uzun tek taşma = 65536 × 4 µs ≈ ⟦262¦262.1¦262,1¦262.144⟧ ms',bw:['prescaler × 4 / Fosc = 32 / 8 MHz.','50 000 µs / 4 µs.','Timer’ı bu sayıdan başlatırsan 12500 adım sonra taşar.','Preload 0 iken. Bundan uzun süre için taşmaları **sayman** gerekir.'],ref:'L6 s.46–57'},
{t:'write',q:'1 ms’de bir çağrılan [[tick_1ms()]] fonksiyonunu yaz: LED (LATB0) her **500 ms**’de bir değişsin.',starter:`void tick_1ms(void) {

}`,checks:[['Kalıcı sayaç',/static(volatile)?(u?int\d+_t|unsignedint|int|unsigned)\w+/],['Sayacı artırıyor',/\+\+|\+=1/],['500 kontrolü',/>=500|==500|>499/],['Sıfırlıyor',/=0;[\s\S]*=0;|=0;.*LATB|if\([^)]*\)\{[^}]*=0;/],['LED’i ters çeviriyor',/LATB0\^=1|LATB0=!|LATB0=~|LATB\^=/]],sol:`void tick_1ms(void) {
  static uint16_t ms = 0;
  ms++;
  if (ms >= 500) {
    ms = 0;
    LATBbits.LATB0 ^= 1;
  }
}`,walk:[['Süreyi nasıl ölçeceğiz?','Bu fonksiyon her 1 ms’de çağrılıyor. O zaman **çağrıları sayarsak** milisaniyeyi saymış oluruz.'],['Sayaç','Fonksiyon bitince ölmesin: **static**. 500’ü tutabilsin: uint8_t en çok 255 tutar, yetmez; **uint16_t**.','static uint16_t ms = 0;'],['Her çağrıda bir artır','','ms++;'],['500 oldu mu?','','if (ms >= 500) {\n}'],['Yeniden başlat','Sıfırlamazsan bundan sonra her ms’de LED değişir.','ms = 0;'],['LED’i çevir','XOR 1: 0 ise 1, 1 ise 0.','LATBbits.LATB0 ^= 1;']],ref:'L6 s.46–57'},
{t:'bug',q:'Timer interrupt kurulumu. LED hiç yanıp sönmüyor. İki satır sorunlu.',code:`uint8_t flag = 0;
void __interrupt() isr(void) {
  if (PIR1bits.TMR1IF) {
    PIR1bits.TMR1IF = 1;
    TMR1 = 53036;
    flag = 1;
  }
}`,bad:{1:'[[volatile]] yok: main eski değeri kullanmaya devam edebilir.',4:'Bayrak **0** yapılarak temizlenir. 1 yazınca interrupt hiç bitmez.'},hints:['ISR ile main arasında paylaşılan değişken?','Zili susturmak için hangi değer?'],ref:'L6 s.63–78'},
{t:'write',q:'Pedal ADC değeri (0–1023) geliyor. 50’den küçük ya da 970’ten büyükse sensör arızası: −1 döndür. Değilse yüzdeye (0–100) çevir.',starter:`int pedal_percent(uint16_t adc) {

}`,checks:[['Alt sınır',/adc<50|adc<=49/],['Üst sınır',/adc>970|adc>=971/],['Arıza değeri',/return-1;/],['Ölçekliyor',/\*100/],['1023’e bölüyor',/\/1023/],['Taşmayı önlüyor',/\(uint32_t\)|\(unsignedlong\)|\(long\)|100UL|100L|\(float\)|100\.0/]],sol:`int pedal_percent(uint16_t adc) {
  if (adc < 50 || adc > 970) {
    return -1;
  }
  return (int)(((uint32_t)adc * 100) / 1023);
}`,walk:[['Neden sınır var?','Sağlam pedal hiç tam 0 V ya da 5 V vermez. Verirse **kablo kopmuş ya da kısa devre** olmuştur.'],['Önce arızayı ele','Biri bile doğruysa arıza: [[||]].','if (adc < 50 || adc > 970) {\n  return -1;\n}'],['Yüzdeye çevir','1023 → 100 olsun. Orantı: adc × 100 / 1023.'],['Taşmaya dikkat','970 × 100 = 97 000. 16 bit en çok 65 535 tutar. Çarpmadan **önce** 32 bite büyüt.','return (int)(((uint32_t)adc * 100) / 1023);'],['Sıra neden önemli?','Önce bölseydin adc / 1023 tam sayı bölmede **0** çıkardı.']],why:'Hocanın duty projesinde de aynı [[(unsigned long)]] numarası var.',ref:'L6 s.41–45'},
['Interrupt her 12 µs’de geliyor, ISR 20 µs sürüyor. main’e ne olur?',['Yavaşlar ama çalışır','Hiç sıra gelmez','Hızlanır','Watchdog’u besler'],1,'ISR biter bitmez yenisi bekliyordur. Hocanın duty projesinde preload 253 ile tam bu risk var.','Proje: duty']
]});
