EE.lessons.push({id:4,w:'w4',title:'C’ye giriş',sub:'Derleme, değişkenler, bit işlemleri, karar ve döngüler. Hiç kod yazmamış olsan da olur.',sec:[
{id:'derleme',t:'Yazdığın kod çipe nasıl ulaşır?',h:'C dosyasını çipe kopyalayamazsın. Arada ne oluyor?',r:'L4 s.2–5',b:[
{big:'Mikrodenetleyici C bilmez. Yalnızca **0 ve 1’lerden oluşan makine kodunu** bilir.',x:'C, 1969–1973 arasında Dennis Ritchie’nin AT&T Bell Labs’de geliştirdiği genel amaçlı bir dildir. Sen C yazarsın, araçlar onu çipin diline çevirir.'},
{flow:[['Kaynak kod: main.c','Senin yazdığın metin. Örneğin [[z = x + y;]]'],['Compiler','C’yi **belirli bir işlemci** için makine komutlarına çevirir. Çıktısı **object file**: kod hazır ama diğer dosyalara giden bağlantılar henüz boş.'],['Linker','Object file’ları ve kütüphaneleri **birleştirir**, adresleri doldurur. Çıktısı çalıştırılabilir program.'],['Firmware (hex)','Çipin flash belleğine yüklenen dosya.'],['Debugger','Çalışan programı durdurup içine bakmanı sağlar.']]},
{mini:'Aynı C kodunu PIC yerine STM32 için derliyorsun. Makine kodu aynı mı çıkar?',o:[['Aynı çıkar','Her işlemcinin komutları farklıdır.'],['Farklı çıkar','Compiler çıktısı işlemciye, derleyiciye ve optimizasyon ayarına bağlıdır.']],a:1},
`### Kodu değiştirince

Değişen dosya **yeniden derlenir**, program **yeniden link’lenir**. Keil uVision’da [[Project → Build Target]] ikisini birden yapar.`,
{img:'4-4',cap:'Lauterbach debugger ve logic analyzer',x:`### Debugger neye yarar?

Sistemin doğru çalıştığını kanıtlamak için kullanılan donanım ve yazılım araçlarıdır. İyi bir debugger’ın iki özelliği vardır:

- **Control:** programı durdurabilir, adım adım yürütebilirsin.
- **Observability:** değişkenleri ve registerleri görebilirsin.

Çipe JTAG, SWD, DAP, ETK ya da Aurora ile bağlanır. Diğer örnek: PE Micro.`},
{key:'Compiler hatası mı, linker hatası mı?',why:'**Compiler** tek dosyaya bakar: noktalı virgül, yanlış tip. **Linker** dosyalar arasına bakar: “bu fonksiyonu hiçbir yerde bulamadım” ya da “iki tane [[main]] var”.',ex:'“Dosyalar tek tek hatasız derleniyor ama program oluşmuyor.” Cevap: linker aşaması. Ders 12’de [[ert_main.c]] ile aynısı karşına çıkacak.'},
{fix:'3. slaytta “An assembler is” cümlesi yarım kalmış, linker tanımıyla birleşmiş. Assembler, assembly dilini makine koduna çeviren araçtır.'}
]},
{id:'yapi',t:'Bir C programının iskeleti',h:'Her gömülü program aynı dört parçadan oluşur. Bir kez gör, hep tanı.',r:'L4 s.7–9',b:[
{ana:'Lokanta düşün. **#include** malzeme listesi, **global değişkenler** ortak dolap, **fonksiyonlar** tarifler, **main** ise şef. Şef önce mutfağı hazırlar, sonra akşama kadar aynı işi tekrar eder: [[while(1)]].'},
{sol:'İskeleti parça parça oku',say:'Renkli yerler programın dört ana parçası.',code:`⟦#include "STM32L1xx.h"⟧     // register adlari

⟦int count;⟧                  // global degisken: RAM'de

⟦int function1(char x) {⟧     // fonksiyon tanimi
  int i;                    // local degisken
  i = x + 1;
  return i;
}

int main(void) {
  ⟦count = 0;⟧                // baslangic ayarlari
  ⟦while (1) {⟧               // sonsuz dongu
    count = function1(3);
  }
}`,n:['Bu dosyada çipin register adresleri ve isimleri yazar. Olmazsa derleyici [[GPIOA]] nedir bilmez.','Fonksiyonların **dışında** tanımlandı, yani herkes görebilir.','Dönüş tipi [[int]], girdisi bir [[char]]. İçi bir kez yazılır, istediğin kadar çağrılır.','**Initialization:** değişkenleri, pinleri, çevre birimlerini hazırla. Yalnızca bir kez çalışır.','Gömülü programın bitmesi yoktur; arabanın fren kontrolü “program bitti” diyemez. [[for(;;)]] de aynı işi yapar.']},
{img:'4-7',cap:'Slayttaki iskelet: üç bölüm sağda işaretli',x:'Slaytta main’in içi üç bölüme ayrılıyor:\n\n1. **Declare local variables**\n2. **Initialize variables/devices**\n3. **Body of the program** (sonsuz döngü)\n\nSınavda boş bir main verilirse bu üç başlığı yazıp altını doldurmaya başla.'},
`### Register’a nasıl dokunulur?

Çipteki her pinin ayarı bir **register**’da, yani özel bir bellek hücresinde durur. Header file o adrese isim verir.`,
{sol:'PA0 pinini giriş yap ve oku',code:`void main(void) {
  uint16_t PAval;
  GPIOA->MODER ⟦&=⟧ ⟦~(0x00000003)⟧;   // PA0 = input
  PAval = ⟦GPIOA->IDR⟧;              // pinleri oku
}`,n:['“Var olan değeri al, AND’le, geri yaz.” Böylece diğer pinlerin ayarı **bozulmaz**.','0x3 = ikili 11. [[~]] onu tersine çevirir: son iki bit 0, gerisi 1. AND’leyince yalnızca PA0’ın iki biti 00 olur, 00 da **Input** demektir.','IDR = **Input Data Register**. 16 pinin o anki durumunu tek seferde verir.']},
{tbl:[['PA0 bitleri','Mod'],['00','Input'],['01','Output'],['10','Timer'],['11','Analog']]},
{key:'Register isimlerini ezberleme',why:'Hoca slaytta açıkça yazmış: isimler ve adımlar çipten çipe değişir. Önemli olan **mantık**: hangi biti neden 0 ya da 1 yapıyorsun. İsimler soruda verilir ya da notta vardır.',ex:'Bir register tablosu verip “RA2’yi çıkış yap” der. Tabloyu oku, doğru biti maskele.'}
]},
{id:'tip',t:'Değişkenler ve tipler',h:'Neden int yetmiyor da uint8_t, int16_t diye uğraşıyoruz?',r:'L4 s.10–12',b:[
{ana:'Değişken bir **kutudur**. Tip, kutunun **boyunu** söyler. Ayakkabı kutusuna buzdolabı sığmaz; 8 bitlik kutuya da 300 sığmaz.'},
`Her değişken kullanılmadan önce tanımlanır: **tip + isim**. Tanım, kaç bayt yer ayrılacağını ve bitlerin nasıl okunacağını belirler.`,
{code:`int  x, y, z;      // uc tane int
char a, b;         // iki tane char`,cap:'Tanımlama'},
{tbl:[['Tip','Bit','Aralık'],['[[uint8_t]] / unsigned char','8','0 … 255'],['[[int8_t]] / signed char','8','−128 … +127'],['[[uint16_t]] / unsigned short','16','0 … 65 535'],['[[int16_t]] / short','16','−32 768 … +32 767'],['[[uint32_t]] / unsigned int*','32','0 … 4 294 967 295'],['[[int32_t]] / int*','32','−2 147 483 648 … +2 147 483 647']]},
{key:'[[int]] her çipte aynı boyda değil',why:'STM32’de 4 bayt, PIC ve dsPIC’te **2 bayt**. Bu yüzden gömülü kodda boyu isminde yazan tipler kullanılır: [[uint16_t]] her yerde 16 bittir. Baştaki **u** “unsigned”, yani negatif yok demektir.',ex:'“Kod STM32’de çalışıyordu, dsPIC’e geçince sayaç 32 767’den sonra negatife düştü.” Sebep: orada int 16 bit. Çözüm: [[int32_t]].'},
{mini:'[[uint8_t t = 250; t = t + 10;]] çalıştı. t kaç oldu?',o:[['260','260, 8 bite sığmaz; en büyük değer 255.'],['255','C durmaz, başa sarar.'],['4','255’ten sonra 0 gelir: 250 + 10 = 260, 260 − 256 = 4. Buna **overflow** denir.']],a:2},
{sort:'Bu değer için en küçük yeterli tip hangisi?',b:['uint8_t','int16_t','uint32_t'],i:[['Pedal konumu, %0–100',0,'0–100, 255’in altında.'],['Sıcaklık, −40 … +150 °C',1,'Negatif var ve 127’yi aşıyor: int8_t yetmez.'],['Kilometre sayacı, 300 000 km',2,'65 535’i aşıyor.'],['8 LED’in durumu',0,'Her LED bir bit.'],['Motor torku, −400 … +400 Nm',1,'İşaretli olmalı.']]},
{img:'4-12',cap:'Dizi: arka arkaya duran aynı tipte kutular',x:`### Dizi (array)

Aynı tipte birçok değeri **yan yana** tutar.

[[int n[5];]] beş kutu ayırır: [[n[0]]] … [[n[4]]]. **İlk indeks her zaman 0’dır**, bu yüzden dördüncü eleman [[n[3]]]’tür.

Her int 4 baytsa adresler n, n+4, n+8 diye gider.`},
`**Değişken nerede durur?** Register’da, RAM’de ya da sabitse ROM/Flash’ta. Ömrü bakımından **automatic** ya da **static** olur; bunu iki durak sonra göreceğiz.`
]},
{id:'islem',t:'Toplama, kalan ve kaydırma',h:'% işareti yüzde değil. << da “çok küçük” demek değil.',r:'L4 s.6, 15–16',b:[
{tbl:[['Yazım','Anlamı','Örnek (y = 7)'],['[[+ - * /]]','Dört işlem. Tam sayıda bölme **aşağı keser**','7 / 2 = 3'],['[[%]]','Bölümden **kalan**','7 % 2 = 1'],['[[x++]] / [[x--]]','Bir artır / bir azalt','x = x + 1'],['[[y += 2]]','Kendisine ekle: y = y + 2','9'],['[[y << 2]]','2 bit sola kaydır = **× 4**','28'],['[[y >> 2]]','2 bit sağa kaydır = **÷ 4**','1'],['[[a ? b : c]]','a doğruysa b, değilse c','Kısa if/else']]},
{sol:'Değerleri takip et',say:'x = 1, y = 2 ile başlıyoruz. Her satırdan sonra ne oluyor?',code:`x = 1;  y = 2;
z = x + 4*y;     // z = ⟦9⟧
x++;             // x = ⟦2⟧
y--;             // y = ⟦1⟧
x = y << 2;      // x = ⟦4⟧
z = y >> 2;      // z = ⟦0⟧
y += 2;          // y = ⟦3⟧`,n:['Çarpma önce yapılır: 4·2 = 8, sonra 1 + 8.','++ bir artırır.','−− bir azaltır.','y = 1. Bir bit sola kaydırmak 2 ile çarpmaktır, iki bit 4 ile.','1 / 4 = 0,25 ama tam sayı yalnızca 0’ı tutar.','1 + 2.']},
{fix:'16. slayttaki yorumda [[z = y>>2]] için “same as x=y/4” yazıyor; doğrusu **z = y/4**.'},
{mini:'Bir görev her 10 tick’te bir çalışsın istiyorsun. Hangi koşul?',o:[['[[tick / 10 == 0]]','Bu, tick 0–9 arasındayken hep doğrudur; sonra hiç.'],['[[tick % 10 == 0]]','Kalan 0 ise 10’a tam bölünüyor: 0, 10, 20… Ders 8’deki scheduler tam bunu yapıyor.'],['[[tick % 10 = 0]]','Tek = atamadır, karşılaştırma değil.']],a:1},
{key:'Tam sayı bölmesi sessizce sıfır üretir',why:'[[1/4]] sonucu 0’dır, çünkü ikisi de tam sayı. [[1.0f/4]] yazınca 0,25 olur. Yüzde hesaplarken önce **çarp**, sonra böl: [[pedal * 60 / 100]].',ex:'“Tork isteği hep 0 çıkıyor: [[torque = pedal * (60/100);]]” Sebep 60/100 = 0.'}
]},
{id:'bit',t:'Tek bir bite dokunmak',h:'LED’i yakmak, bir byte’ın içindeki tek bir biti 1 yapmaktır.',r:'L4 s.17–18, 30–31',b:[
{big:'Gömülü C’nin yarısı şu dört hareket: biti **1 yap, 0 yap, ters çevir, kontrol et.**'},
{tbl:[['Operatör','Kural','Akılda kalsın'],['[[&]] AND','İkisi de 1 ise 1','0 olan yer **silinir**'],['[[|]] OR','En az biri 1 ise 1','1 olan yer **yanar**'],['[[^]] XOR','Farklıysa 1','1 olan yer **ters döner**'],['[[~]] NOT','Hepsini çevir','Maskenin negatifi']]},
{w:'bitlab'},
{sol:'Dört hareketin kalıbı',say:'Bit 3 için. Başka bit için yalnızca 3’ü değiştirirsin.',code:`PORTA ⟦|=⟧ (1 << 3);       // 1 yap
PORTA ⟦&= ~⟧(1 << 3);      // 0 yap
PORTA ⟦^=⟧ (1 << 3);       // ters cevir
if (PORTA ⟦&⟧ (1 << 3))    // 1 mi?`,n:['OR eklemek gibidir: 1 << 3 = 0000 1000, yalnızca o bit yanar.','[[~]] maskeyi 1111 0111 yapar. AND’leyince yalnızca o bit söner.','XOR 1 ile ters çevirir. LED yanıp söndürmenin en kısa yolu.','Diğer bitleri siler. Kalan sıfır değilse bit 1’dir. Burada = yok: PORTA değişmez.']},
{img:'4-18',cap:'Maskeyle bit temizle, seç, kur, çevir',x:'**Maske**, hangi bitlere dokunacağını gösteren kalıptır.\n\n- [[A & 0xFE]] → bit 0’ı sil\n- [[A & 0x01]] → bit 0 dışında hepsini sil\n- [[A | 0x01]] → bit 0’ı 1 yap\n- [[A ^ 0x01]] → bit 0’ı çevir\n\n0xFE = 1111 1110, 0x01 = 0000 0001.'},
{fix:'18. slaytta ikinci örnekte işlem [[A & 0x01]] ama altta maske adı 0xFE yazılmış; bitleri (0000 0001) doğru, isim 0x01 olmalı.'},
{key:'& ile && aynı şey değil',why:'[[&]] **bitleri** karşılaştırır, sonuç bir sayıdır. [[&&]] **koşulları** birleştirir, sonuç yalnızca 0 ya da 1’dir. Bit testinde &, koşul birleştirmede &&.',ex:'“[[1 & 2]] ve [[1 && 2]] sonuçları nedir?” 0001 & 0010 = **0**. İki sayı da sıfır değil, yani 1 && 2 = **1**. Aynı if, iki farklı sonuç.'},
{mini:'[[10 & 12]] kaçtır?',o:[['1','Bu [[10 && 12]] olurdu.'],['8','1010 & 1100 = 1000 = 8.'],['14','Bu [[10 | 12]] olurdu: 1110.']],a:1},
{sol:'PORTA’nın 0. bitinde pulse üret',say:'Pulse: kısa süre 1, sonra yine 0. (31. slayttaki alıştırma)',code:`PORTA = PORTA ⟦| 0x01⟧;
PORTA = PORTA ⟦& 0xFE⟧;`,n:['Bit 0’ı 1’e zorla, diğer yedi bit aynen kalsın.','0xFE = 1111 1110: yalnızca bit 0’ı 0’a indir.']}
]},
{id:'omur',t:'static, volatile, const, extern',h:'Fonksiyon bitince değişkene ne olur? Dört kelime cevabı değiştirir.',r:'L4 s.13–14, 19–26',b:[
{ana:'**Automatic** değişken otel odasındaki not kâğıdıdır: çıkınca atılır, yeni müşteri boş kâğıt bulur. **Static** değişken lobideki kasadır: sen gitsen de içindeki durur.'},
{w:'mem',opt:{title:'Aynı fonksiyon üç kez çağrılıyor',tip:'count normal, total ise static. Farkı izle.',code:`void counterFunc(void) {
  int count = 0;
  static int total = 0;
  count++;
  total++;
}`,cells:[['count','stack'],['total','RAM (sabit)']],s:[{l:1,v:['–','0'],t:'Program açıldı. **total** daha fonksiyon çağrılmadan RAM’de hazır ve 0. **count** ise henüz yok.'},{l:2,v:['0','0'],h:[0],t:'1. çağrı: count için stack’te yer açıldı ve 0 yazıldı.'},{l:[4,5],v:['1','1'],h:[0,1],t:'İkisi de 1 oldu.'},{l:6,v:['–','1'],h:[0],t:'Fonksiyon bitti: count **yok oldu**. total yerinde duruyor.'},{l:2,v:['0','1'],h:[0],t:'2. çağrı: count yeniden 0’dan başladı. total’in [[= 0]] satırı **tekrar çalışmaz**.'},{l:[4,5],v:['1','2'],h:[0,1],t:'count yine 1, total 2.'},{l:[4,5],v:['1','3'],h:[0,1],t:'3. çağrı: count hâlâ 1, total 3. Sayaç tutmak istiyorsan **static** gerekir.'}]}},
{tbl:[['Kelime','Ne yapar?','Ne zaman kullanırsın?'],['(hiçbiri), fonksiyon içinde','**Local, automatic.** Girişte oluşur, çıkışta silinir','Geçici hesap'],['(hiçbiri), fonksiyon dışında','**Global.** Her yerden görünür, hep yaşar','Paylaşılan durum'],['[[static]] içeride','Local ama **değerini korur**','Sayaç, önceki hata (PID)'],['[[static]] dışarıda','Yalnızca **o .c dosyasından** görünür','Modülün özel verisi'],['[[extern]]','“Bu değişken **başka dosyada** tanımlı”','Dosyalar arası paylaşım'],['[[const]]','Değiştirilemez; global/static ise çoğu zaman **Flash**’ta durur','Tablo, pi, sınırlar'],['[[volatile]]','Her seferinde **bellekten oku**, optimize etme','ISR’ın değiştirdiği bayrak, register'],['[[register]]','“CPU register’ında tutsan iyi olur.” Derleyici dinlemeyebilir, adresi alınamaz','Kısa döngü sayacı']]},
{sol:'ISR’ı bekleyen program',code:`⟦volatile⟧ uint8_t flag = 0;

void ISR(void) { flag = 1; }

int main(void) {
  while (⟦flag == 0⟧);     // ISR'i bekle
  // devam
}`,n:['Derleyici main’e bakınca “bu döngüde flag’i kimse değiştirmiyor” sanır ve değeri bir kez okuyup saklar. volatile, **her turda bellekten yeniden oku** der.','Bayrak 0 oldukça dön. Sondaki noktalı virgül “gövde boş” demek.']},
{key:'volatile unutulursa program sonsuza dek bekler',why:'Debug ayarında çalışır, optimizasyon açılınca donar. Bu yüzden sinsi bir hatadır. ISR’ın yazdığı, main’in okuduğu her değişken volatile olmalı.',ex:'“Bayrak ISR’da 1 oluyor ama main döngüden çıkmıyor.” Cevap: volatile eksik. Dikkat: volatile, mutex’in işini yapmaz (Ders 9).'},
{sol:'İki dosya aynı değişkeni kullansın',code:`// globals.h
⟦extern⟧ int speed;

// main.c
#include "globals.h"
⟦int speed = 0;⟧
void loop(void) { speed++; }`,n:['Yer **ayırmaz**, yalnızca haber verir: “speed adında bir int var, nerede olduğunu linker bulacak.”','Asıl tanım. Projede **tam bir kez** yazılır; iki kez yazılırsa linker hata verir.']},
{sort:'Hangi kelime gerekir?',b:['static','volatile','const','extern'],i:[['ISR’da artan, main’de okunan sayaç',1],['PID’nin önceki hatası, fonksiyon içinde',0,'Çağrılar arasında yaşamalı.'],['Sıcaklık düzeltme tablosu, hiç değişmez',2],['motor.c’de tanımlı hızı can.c’de kullanmak',3],['Timer’ın değiştirdiği donanım register’ı',1]]}
]},
{id:'karar',t:'Karar vermek: if ve switch',h:'Tek eksik “=” işareti bir freni açık bırakabilir.',r:'L4 s.27–34',b:[
{img:'4-27',cap:'if akışı',x:'**if**, parantezdeki koşul doğruysa süslü parantezin içini çalıştırır.\n\nC’de doğru/yanlış aslında sayıdır: **0 = yanlış, 0 olmayan her şey = doğru**. Bu yüzden [[if (m)]] “m sıfır değilse” demektir.'},
{tbl:[['Koşul','Doğru olduğu an'],['[[m == b]]','eşitse'],['[[m != b]]','eşit değilse'],['[[m < b]], [[m <= b]], [[m > b]], [[m >= b]]','küçük / küçük eşit / büyük / büyük eşit'],['[[a && b]]','ikisi de doğruysa'],['[[a || b]]','en az biri doğruysa'],['[[!a]]','a yanlışsa']]},
{key:'= atar, == karşılaştırır',why:'[[if (x = 5)]] x’e 5 **yazar** ve sonuç 5, yani hep doğru olur. Derleyici hata vermez.',ex:'“Motor hızdan bağımsız hep duruyor: [[if (fault = 1) stop();]]” Sebep: atama. Doğrusu [[fault == 1]].'},
{sol:'PB2’ye göre Port A’yı ayarla',say:'Slayttaki örnek: PB2 sıfırsa Port A = 0, değilse 0x20.',code:`void CheckPB2(void) {
  if ((GPIO_PORTB_DATA_R ⟦& 0x04⟧) ⟦== 0⟧) {
    GPIO_PORTA_DATA_R = 0;
  } ⟦else⟧ {
    GPIO_PORTA_DATA_R = 0x20;
  }
}`,n:['0x04 = 0000 0100, yani yalnızca **bit 2**. Diğer pinler silinir.','Sonuç 0 ise PB2 sıfırdır. Parantez şart: [[==]] işlemi [[&]]’den **önce** yapılır.','Koşul tutmazsa burası. İkisinden tam biri çalışır.']},
{mini:'n 1 ile 5 **arasında** mı diye bakmak istiyorsun. Hangisi?',o:[['[[(n > 1) || (n < 5)]]','Her sayı ya 1’den büyük ya 5’ten küçüktür: bu koşul hep doğru!'],['[[(n > 1) && (n < 5)]]','İki sınır birden tutmalı: AND.'],['[[1 < n < 5]]','C bunu matematikteki gibi okumaz: önce 1<n (0 ya da 1), sonra <5, hep doğru.']],a:1},
`### Çok seçenek varsa: switch

Tek bir değişken **sabit değerlerle** karşılaştırılıyorsa else-if zinciri yerine switch daha derli topludur.`,
{sol:'Vites seçici',code:`switch (⟦gear⟧) {
  case 0:  torque = 0;          ⟦break;⟧
  case 1:  torque = pedal * 3;  break;
  case 2:  torque = pedal * 2;  break;
  ⟦default:⟧ torque = 0;          break;
}`,n:['Test edilen değişken bir kez yazılır.','“Buradan çık.” Yazmazsan program **bir sonraki case’e düşer** (fall-through) ve torque’u ezer.','Beklenmeyen değerler buraya gelir. Güvenlikte altın kural: tanımadığın durumda güvenli değeri seç.']},
{fix:'34. slayttaki switch örneğinde [[break]] satırları yok. O haliyle n = 0 iken dört satırın **hepsi** çalışır. Ayrıca “önceki slaytla eşdeğer” denmiş ama orada 1, 2, 3; burada 0, 1, 2 test ediliyor.'}
]},
{id:'dongu',t:'Tekrar etmek: while, do-while, for',h:'Lastik basıncı sensörü ilk seferde cevap vermezse ne yaparsın?',r:'L4 s.35–42',b:[
{tbl:[['Döngü','Önce mi sonra mı bakar?','Ne zaman?'],['[[while (koşul)]]','**Önce** bakar; hiç çalışmayabilir','“Şu olana kadar bekle”'],['[[do { } while (koşul);]]','**Sonra** bakar; en az bir kez çalışır','“Dene, olmazsa tekrar dene”'],['[[for (başla; koşul; adım)]]','Önce bakar, sayacı içinde','“N kez yap”']]},
{img:'4-39',cap:'PA0 = 1 olana kadar bekle, sonra Port B’yi oku',x:'**Bekleme döngüsü** gömülü kodun klasiğidir. Gövdesi boştur: koşul bozulana kadar aynı yerde döner.\n\nBir şey mutlaka koşulu bozmalı. PA0 hiç 1 olmazsa program **burada kalır**. Watchdog bu yüzden var (Ders 6).'},
{sol:'TPMS: geçerli veri gelene kadar oku',say:'Lastik basıncı mesajı geçersizse tekrar denenir.',code:`⟦do {⟧
  valid = readTPMS(⟦&pressure_kPa⟧);
} while (⟦!valid⟧);`,n:['En az bir okuma zaten şart. while ile yazsaydın ilk okumayı döngüden önce bir kez daha yazman gerekirdi.','Fonksiyon basıncı bu değişkene **yazacak**, o yüzden adresini veriyoruz. (Ders 5’in konusu.)','“Geçerli **değilse** tekrar et.”']},
{img:'4-42',cap:'for’un üç parçası',x:'[[for (m = 0; m < 200; m++)]]\n\n1. **Başla:** m = 0, yalnızca bir kez.\n2. **Koşul:** her turdan **önce** bakılır.\n3. **Adım:** her turun **sonunda** çalışır.\n\n0’dan 199’a kadar 200 tur döner.'},
{w:'mem',opt:{title:'for döngüsünü yavaş çekimde izle',code:`int i, sum = 0;
for (i = 0; i < 3; i++) {
  sum += i;
}
// sonrasi`,cells:[['i',''],['sum','']],s:[{l:1,v:['?','0'],h:[1],t:'sum sıfırlandı. i’nin içinde henüz çöp var.'},{l:2,v:['0','0'],h:[0],t:'Başla: i = 0. Koşul 0 < 3 doğru, içeri gir.'},{l:3,v:['0','0'],h:[1],t:'sum = 0 + 0.'},{l:2,v:['1','0'],h:[0],t:'Adım: i = 1. Koşul 1 < 3 doğru.'},{l:3,v:['1','1'],h:[1],t:'sum = 0 + 1.'},{l:2,v:['2','1'],h:[0],t:'i = 2. Koşul hâlâ doğru.'},{l:3,v:['2','3'],h:[1],t:'sum = 1 + 2 = 3.'},{l:2,v:['3','3'],h:[0],t:'i = 3. Koşul 3 < 3 **yanlış**, döngü biter.'},{l:5,v:['3','3'],t:'Döngüden sonra i = **3**, 2 değil. Sınavda sorulur.'}]}},
{key:'100 elemanlık diziye 200 kez yazmak',why:'41. slaytta [[uint16_t c[100];]] var ama döngü [[k < 200]] diyor. c[100] ve sonrası dizinin **dışındaki belleği ezer**. C sınır kontrolü yapmaz, hata vermez.',ex:'“Find the bug” sorusu için biçilmiş kaftan. Doğrusu [[k < 100]]. Aynı hata Ders 5’te segmentation fault olarak geri geliyor.'},
{mini:'[[for (i = 0; i < 100; i++) for (j = 0; j < 1000; j++) {}]] ne işe yarar?',o:[['Hiçbir işe yaramaz, silinmeli','Zaman geçirir; slaytta “time delay” örneği.'],['Bekleme yapar, bu sırada CPU meşguldür','100 × 1000 boş tur. CPU bu sürede başka iş yapamaz; timer ve vTaskDelay bunun için var.']],a:1}
]},
{id:'fonk',t:'Fonksiyon: değer mi, adres mi?',h:'Fonksiyona verdiğin değişken neden değişmedi?',r:'L4 s.43–47',b:[
`Fonksiyon büyük işi küçük parçalara böler: tasarlaması ve hata ayıklaması kolay olur, **tekrar kullanılır**, başkasının kütüphanesi de böyle çağrılır.`,
{sol:'Bir fonksiyonun anatomisi',code:`⟦int⟧ math_func(⟦int k, int n⟧) {
  int j;
  j = n + k - 5;
  ⟦return j;⟧
}

result = ⟦math_func(3, 7)⟧;     // 5`,n:['**Dönüş tipi:** çağırana int verilecek. Hiçbir şey dönmeyecekse [[void]].','**Parametreler.** Her birinin tipi ayrı yazılır, virgülle ayrılır.','Sonucu çağırana gönderir ve fonksiyonu **bitirir**.','**Çağrı:** k = 3, n = 7. Sonuç 7 + 3 − 5 = 5.']},
{fix:'44. slaytta parametreler [[(int k; int n)]] diye noktalı virgülle ayrılmış; C’de **virgül** olmalı, yoksa derlenmez.'},
{ana:'**Pass by value:** arkadaşına ödevinin fotokopisini verirsin; o karalasa da seninki temiz kalır. **Pass by reference:** evinin adresini verirsin; gelip duvarı boyayabilir.'},
{w:'mem',opt:{title:'Pass by reference: square(n, &k)',code:`void square(int x, int *y) {
  *y = x * x;
}
int main(void) {
  int k, n;
  n = 5;
  square(n, &k);
}`,cells:[['k','0x0800'],['n','0x0802'],['x','0x0804'],['y','0x0806']],s:[{l:5,v:['?','?','–','–'],t:'main’in iki değişkeni oluştu, içlerinde çöp var.'},{l:6,v:['?','5','–','–'],h:[1],t:'n = 5.'},{l:7,v:['?','5','5','0x0800'],h:[2,3],p:[[3,0]],t:'Çağrı: x’e n’in **değeri** (5), y’ye k’nin **adresi** (0x0800) kopyalandı.'},{l:2,v:['25','5','5','0x0800'],h:[0],p:[[3,0]],t:'[[*y]] = “y’nin gösterdiği yer” = k. 25 doğrudan main’in değişkenine yazıldı.'},{l:8,v:['25','5','–','–'],t:'square bitti, x ve y silindi. k’de **25** kaldı.'}]}},
{sort:'Değer mi, adres mi vermelisin?',b:['Değer','Adres (&)'],i:[['Fonksiyon sıcaklığa bakıp alarm verecek mi karar verecek',0,'Okumak için kopya yeter.'],['Fonksiyon sensör değerini senin değişkenine yazacak',1],['Fonksiyon iki sonucu birden geri verecek',1,'return tek değer döner; ikincisi adresle.'],['5’in karesini hesaplayıp döndürecek',0]]},
{key:'Bir fonksiyon senin değişkenini nasıl değiştirir?',why:'Yalnızca **adresini** verirsen. Çağırırken [[&]], fonksiyonun içinde [[*]]. FreeRTOS’ta [[xQueueReceive(q, &data, …)]] ile gördüğün [[&]] de bu yüzden var.',ex:'“swap(a, b) çağrıldı ama a ve b değişmedi.” Sebep pass by value. Çözüm: [[void swap(int *a, int *b)]] ve [[swap(&a, &b)]].'}
]}
]});
