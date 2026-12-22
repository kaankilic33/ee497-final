EE.lessons.push({id:5,w:'w5',title:'Diziler, pointer’lar, struct ve union',sub:'C’nin en çok korkulan konusu, bellek tablosu üstünde adım adım.',sec:[
{id:'dizi',t:'Dizi: numaralı dolaplar',h:'Neden saymaya 0’dan başlıyoruz?',r:'L5 s.2–8',b:[
{ana:'Spor salonundaki dolap sırası gibi. Hepsi aynı boyda, yan yana ve numaralı. İlk dolabın numarası **0**, çünkü numara “baştan kaç adım uzakta” demek.'},
`- Elemanların hepsi **aynı tipte** olur.
- Boyut tanımlarken verilir ve **sabit** bir tam sayıdır.
- İndeks 0’dan başlar: 10 elemanlı dizinin son indeksi **9**.
- **C sınır kontrolü yapmaz.** a[10]’a yazarsan kimse durdurmaz.`,
{sol:'Tanımla, sıfırla, yaz',code:`int i, ⟦a[10]⟧;
for (i = 0; ⟦i < 10⟧; i++) {
  a[⟦i⟧] = 0;
}
⟦a[4]⟧ = 42;        // besinci eleman`,n:['10 int’lik yer. Köşeli parantez burada **boyut** demek.','Son geçerli indeks 9. [[<= 10]] yazarsan bir fazla gidersin.','Burada köşeli parantez **kaçıncı** demek. i her turda bir artar.','0, 1, 2, 3, **4**: beşinci dolap.']},
{img:'5-7',cap:'3×3 dizi: önce satır, sonra sütun',x:'### İki boyutlu dizi\n\n[[int a[3][3];]] dokuz kutudur. **a[satır][sütun]**.\n\nBellekte yine tek sıra hâlinde dururlar: önce 0. satırın tamamı, sonra 1. satır. İstediğin kadar boyut ekleyebilirsin, pratikte üçten fazlası az kullanılır.'},
{mini:'Resimdeki dizide [[a[1][2]]] kaçtır?',o:[['5','1. satır {3, 4, 5}, 2. sütun: 5.'],['7','Bu a[2][1]: satır ve sütunu karıştırdın.'],['2','Bu a[0][2].']],a:0},
{code:`int a[10] = {0,1,2,3,4,5,6,7,8,9};
int i = 0;
while (i < 10) {
  a[i] = i * 10;
  printf("%d\\n", a[i]);     // 0, 10, 20 ... 90
  i++;
}`,cap:'0’dan 90’a onar onar yazdır'}
]},
{id:'pointer',t:'Pointer: adresi tutan değişken',h:'& ve * işaretlerini bu durakta bir daha unutmamak üzere öğreneceksin.',r:'L5 s.9–23',b:[
{big:'Normal değişken bir **değer** tutar. Pointer başka bir değişkenin **adresini** tutar.'},
{img:'5-9',cap:'x’in değeri 0x0123, adresi 0x0802',x:'Bellek numaralı kutulardan oluşur. Her değişkenin iki özelliği vardır:\n\n- **Değeri:** kutunun içindeki (0x0123)\n- **Adresi:** kutunun numarası (0x0802)\n\nNormalde yalnızca değerle uğraşırız. Bazen kutunun **yerini** söylemek gerekir.'},
{ana:'x bir ev, içindeki eşya onun değeri. **p** ise üstünde evin adresi yazan kâğıt. [[&x]] = “x’in adresi ne?” [[*p]] = “kâğıtta yazan adrese git, kapıyı aç.”'},
{tbl:[['Yazım','Türkçesi'],['[[int *p;]]','p, bir int’in adresini tutacak (buradaki * yalnızca “pointer” demek)'],['[[p = &x;]]','x’in adresini p’ye yaz: p artık x’i **gösteriyor**'],['[[y = *p;]]','p’nin gösterdiği yerdeki değeri al'],['[[*p = 5;]]','p’nin gösterdiği yere 5 yaz: x = 5 ile aynı']]},
{w:'mem',opt:{title:'Slayttaki örneği sen çalıştır',tip:'x ve y’ye bir daha dokunmadan ikisinin de değeri değişecek. Nasıl?',code:`int x, y;
int *p;
x = 0xDEAD;
y = 0xBEEF;
p = &x;
*p = 0x0100;
p = &y;
*p = 0x0200;`,cells:[['x','0x08BC'],['y','0x08BE'],['p','0x08C0']],s:[{l:[1,2],v:['0000','0000','0000'],t:'Üç kutu ayrıldı. p de bir değişken, onun da adresi var.'},{l:3,v:['DEAD','0000','0000'],h:[0],t:'x’in içine 0xDEAD.'},{l:4,v:['DEAD','BEEF','0000'],h:[1],t:'y’nin içine 0xBEEF.'},{l:5,v:['DEAD','BEEF','08BC'],h:[2],p:[[2,0]],t:'p’nin **içine** x’in **adresi** yazıldı. x hiç değişmedi.'},{l:6,v:['0100','BEEF','08BC'],h:[0],p:[[2,0]],t:'[[*p]]: p’deki adrese git (08BC) ve oraya yaz. **x değişti!**'},{l:7,v:['0100','BEEF','08BE'],h:[2],p:[[2,1]],t:'p artık y’yi gösteriyor. Yalnızca kâğıttaki adres değişti.'},{l:8,v:['0100','0200','08BE'],h:[1],p:[[2,1]],t:'Aynı [[*p]] bu kez **y’yi** değiştirdi. x = 0100, y = 0200.'}]}},
{sort:'Her ifade neyi verir? (int x = 7; int *p = &x; x’in adresi 0x0800, p’nin adresi 0x0802)',b:['7','0x0800','0x0802'],i:[['x',0],['&x',1],['p',1,'p’nin içinde x’in adresi var.'],['*p',0,'Adrese git, değeri al.'],['&p',2,'p’nin de kendi adresi var.'],['*&x',0,'Adresini al, sonra o adrese git: yine x.']]},
{key:'Yıldızın iki anlamı var',why:'**Tanımda** ([[int *p;]]) yalnızca “p bir pointer” der. **Kullanımda** ([[*p = 5;]]) “gösterdiği yere git” der. Pointer’ın tipi gösterdiği değişkenin tipiyle aynı olmalı: [[float *]] int’i göstermez.',ex:'Dört satır kod verip “x ve y’nin son değeri?” diye sorar. Küçük bir bellek tablosu çiz, satır satır doldur.'},
{sol:'Pointer nerelerde gerekir?',say:'Slayttaki dört kullanım alanı.',txt:'1. ⟦Fonksiyona adres vermek⟧ (pass by reference)\n\n2. ⟦Birden çok sonuç almak⟧\n\n3. ⟦Dizide gezmek⟧\n\n4. ⟦Çalışma anında bellek ayırmak⟧ (malloc)',n:['Fonksiyon senin değişkenini doğrudan değiştirebilsin.','return tek değer verir; gerisi adreslerle taşınır.','Diziyi kopyalamadan, başlangıç adresiyle ilerlersin.','Yerin ne zaman ve nerede açılacağı belli değildir; elinde yalnızca adresi olur.']}
]},
{id:'gezinme',t:'Dizide pointer’la gezmek',h:'p++ neden adresi 1 değil de 2 ya da 4 artırıyor?',r:'L5 s.24–45',b:[
`**Dizinin adı, ilk elemanının adresidir.** Yani [[p = x;]] ile [[p = &x[0];]] aynı şeydir. Sonra [[p++]] bir sonraki elemana geçer.`,
{fix:'25. slayt “üç yöntemle” diyor ama ikisi görünüyor; eksik olan üçüncüsü [[p = x;]]. Slaytta geçen [[p = &x;]] diziler için derleyici uyarısı verebilir. Güvenli yazım: [[p = x;]] ya da [[p = &x[0];]].'},
{img:'5-30',cap:'ptr++ bir float ilerler: 4 bayt',x:'### p++ bir **eleman** ilerler\n\nPointer kaç bayt atlayacağını tipinden bilir:\n\n- [[char *]] → 1 bayt\n- [[int *]] → 2 bayt (PIC/dsPIC)\n- [[float *]], [[long *]] → 4 bayt\n\n**Yeni adres = eski adres + adım × sizeof(tip)**'},
{mini:'[[int *p]] 0x0800’ü gösteriyor, int 2 bayt. [[p += 3;]] sonrası p?',o:[['0x0803','Bu char pointer için doğru olurdu.'],['0x0806','3 eleman × 2 bayt = 6.'],['0x080C','Bu 4 baytlık tip için.']],a:1},
{w:'mem',opt:{title:'long dizisinde ileri geri',tip:'long 4 bayt, bellek 16 bit genişlikte: her eleman iki satır kaplar.',code:`long x[3] = {1,2,3};
long *p = x;
*p += 4;
p++;
*p = 0xDEADBEEF;
p++;
*p = 0xF1D0F00D;
p -= 2;
*p = 0xBADF00D1;`,cells:[['x[0]','0x0800'],['','0x0802'],['x[1]','0x0804'],['','0x0806'],['x[2]','0x0808'],['','0x080A'],['p','0x080C']],s:[{l:[1,2],v:['0001','0000','0002','0000','0003','0000','0800'],h:[6],p:[[6,0]],t:'p, x[0]’ı gösteriyor. Küçük 16 bit altta (düşük adreste) durur.'},{l:3,v:['0005','0000','0002','0000','0003','0000','0800'],h:[0,1],p:[[6,0]],t:'[[*p += 4]]: **gösterilen değer** 1 + 4 = 5. p yerinde.'},{l:4,v:['0005','0000','0002','0000','0003','0000','0804'],h:[6],p:[[6,2]],t:'[[p++]]: **p** değişti. 0800 → 0804, çünkü long 4 bayt.'},{l:5,v:['0005','0000','BEEF','DEAD','0003','0000','0804'],h:[2,3],p:[[6,2]],t:'x[1] = 0xDEADBEEF. Düşük yarısı BEEF önce.'},{l:6,v:['0005','0000','BEEF','DEAD','0003','0000','0808'],h:[6],p:[[6,4]],t:'Bir eleman daha ileri.'},{l:7,v:['0005','0000','BEEF','DEAD','F00D','F1D0','0808'],h:[4,5],p:[[6,4]],t:'x[2] yazıldı.'},{l:8,v:['0005','0000','BEEF','DEAD','F00D','F1D0','0800'],h:[6],p:[[6,0]],t:'İki eleman geri: 0808 − 2×4 = 0800.'},{l:9,v:['00D1','BADF','BEEF','DEAD','F00D','F1D0','0800'],h:[0,1],p:[[6,0]],t:'x[0] ezildi. Az önceki 5 gitti.'}]}},
{img:'5-31',cap:'PIC12F1571 veri belleği',x:'### Gerçek çipte nasıl duruyor?\n\nLAB 6’da kullanılan PIC12F1571’de her satır **1 bayt**. 0x20–0x6F arası 80 bayt genel RAM, 0x70–0x7F arası 16 bayt ortak RAM.\n\nchar 1 satır, int 2 satır, float 4 satır kaplar. MPLAB’ın **Watches** penceresinde adresleri tek tek görebilirsin.'},
{fix:'33. slayttaki tabloda float olan c = 20, bellekte 0001 0100 (tam sayı 20) gibi gösterilmiş. Gerçekte float, **IEEE 754** ile saklanır (20.0 = 0x41A00000). Slaytın amacı yalnızca 4 baytlık **yer** kapladığını göstermek.'},
{key:'Adres hesabını sizeof ile yap',why:'[[p + n]] her zaman n **eleman** demektir. [[float]] pointer’ına 6 eklersen 24 bayt ilerler (37. slayt).',ex:'“int dizisi 0x0800’de başlıyor, x[3]’ün adresi?” 0x0800 + 3·2 = **0x0806** (int 2 bayt ise). Kaç bayt olduğunu mutlaka soruda ara.'}
]},
{id:'oncelik',t:'*p++ ile (*p)++ farkı',h:'İki parantez, iki bambaşka sonuç.',r:'L5 s.48–59',b:[
{big:'**Kim artıyor?** Pointer mı, gösterdiği değer mi?'},
{tbl:[['Yazım','Artan','Kullanılan değer'],['[[z = *p++;]] = [[*(p++)]]','**p** (sonra)','Eski yerdeki değer'],['[[z = (*p)++;]]','**Değer** (sonra)','Eski değer'],['[[z = *++p;]] = [[*(++p)]]','**p** (önce)','Yeni yerdeki değer'],['[[z = ++(*p);]]','**Değer** (önce)','Yeni değer']]},
`**Ezber kolaylığı:** ++ sonda ise “önce kullan, sonra artır”. ++ başta ise “önce artır, sonra kullan”. Parantez içinde ne varsa artan odur.`,
{w:'mem',opt:{title:'++ sonda (post-increment)',code:`int x[3] = {1,2,3};
int y;
int *p = x;
y = 5 + *(p++);
y = 5 + (*p)++;`,cells:[['x[0]','0x0800'],['x[1]','0x0802'],['x[2]','0x0804'],['p','0x0806'],['y','0x0808']],s:[{l:[1,2,3],v:['1','2','3','0800','0'],h:[3],p:[[3,0]],t:'p, x[0]’ı gösteriyor.'},{l:4,v:['1','2','3','0800','6'],h:[4],p:[[3,0]],t:'Önce kullan: *p = 1, y = 5 + 1 = **6**.'},{l:4,v:['1','2','3','0802','6'],h:[3],p:[[3,1]],t:'Sonra artır: **p** bir eleman ilerledi. Dizi değişmedi.'},{l:5,v:['1','2','3','0802','7'],h:[4],p:[[3,1]],t:'Önce kullan: *p = 2, y = 5 + 2 = **7**.'},{l:5,v:['1','3','3','0802','7'],h:[1],p:[[3,1]],t:'Sonra artır: bu kez **x[1]** arttı, 2 → 3. p yerinde.'}]}},
{w:'mem',opt:{title:'++ başta (pre-increment)',code:`int x[3] = {1,2,3};
int y;
int *p = x;
y = 5 + *(++p);
y = 5 + ++(*p);`,cells:[['x[0]','0x0800'],['x[1]','0x0802'],['x[2]','0x0804'],['p','0x0806'],['y','0x0808']],s:[{l:[1,2,3],v:['1','2','3','0800','0'],h:[3],p:[[3,0]],t:'Aynı başlangıç.'},{l:4,v:['1','2','3','0802','0'],h:[3],p:[[3,1]],t:'Önce artır: p ilerledi.'},{l:4,v:['1','2','3','0802','7'],h:[4],p:[[3,1]],t:'Sonra kullan: y = 5 + 2 = **7**.'},{l:5,v:['1','3','3','0802','7'],h:[1],p:[[3,1]],t:'Önce **değeri** artır: x[1] = 3.'},{l:5,v:['1','3','3','0802','8'],h:[4],p:[[3,1]],t:'Sonra kullan: y = 5 + 3 = **8**.'}]}},
{fix:'54. slaytın tablosunda [[++*p]] “pre-increment pointer” satırında duruyor. C’de [[++*p]] = [[++(*p)]], yani **değeri** artırır. Pointer’ı artıran [[*++p]]’dir; slaytların altındaki “Remember” kutusu bunu doğru yazıyor.'},
{mini:'[[int x[3] = {4,8,9}; int *p = x; int y = (*p)++;]] Sonuç?',o:[['y = 4, x[0] = 5','Önce eski değeri ver, sonra değeri artır.'],['y = 5, x[0] = 5','Bu ++(*p) olurdu.'],['y = 4, p artık x[1]’de','Bu *p++ olurdu.']],a:0}
]},
{id:'fonkptr',t:'Fonksiyonlar ve pointer’lar',h:'Eco, Normal, Sport: tek satırla sürüş modu değiştirmek.',r:'L5 s.46–47, 60',b:[
{sol:'Diziyi fonksiyona vermek: düşük basınçlı lastik say',code:`uint8_t CountLowPressure(⟦const uint16_t *⟧pressures, ⟦uint8_t count⟧) {
  uint8_t lowCount = 0;
  for (uint8_t i = 0; i < ⟦count⟧; i++) {
    if (⟦pressures[i]⟧ < 200) lowCount++;
  }
  return lowCount;
}

uint16_t tires[4] = {220, 180, 190, 225};
uint8_t warn = CountLowPressure(⟦tires⟧, 4);   // 2`,n:['Dizi **kopyalanmaz**, yalnızca ilk elemanın adresi gelir. [[const]]: “okuyacağım, değiştirmeyeceğim” sözü.','Pointer dizinin boyunu **bilmez**; o yüzden ayrıca söylüyoruz.','Sınır, verilen uzunluk. Yanlış verirsen dizi dışını okursun.','Pointer dizi gibi kullanılabilir: [[pressures[i]]] = [[*(pressures + i)]].','Dizinin adı zaten adres, & gerekmez.']},
{sol:'Fonksiyondan dizi döndürmek',code:`const uint16_t *GetTirePressures(void) {
  ⟦static⟧ const uint16_t pressures[4] = {220, 225, 215, 220};
  return ⟦pressures⟧;
}
const uint16_t *tires = GetTirePressures();
uint16_t rearLeft = ⟦tires[2]⟧;       // 215`,n:['**Bu kelime kritik.** Olmazsa dizi stack’te durur ve fonksiyon bitince yok olur; elinde boş evin adresi kalır.','Dizinin tamamı değil, başlangıç adresi döner.','0 ön sol, 1 ön sağ, 2 arka sol, 3 arka sağ.']},
{mini:'Yukarıda [[static]] silinirse ne olur?',o:[['Hiçbir şey, aynı çalışır','Bazen şans eseri çalışıyor görünür, asıl tehlikesi bu.'],['Dönen adres artık geçersiz bir yeri gösterir','Automatic dizi fonksiyonla birlikte silinir. O adresi okumak tanımsız davranıştır.']],a:1},
{sol:'Function pointer: sürüş modu seçimi',code:`int ecoMode(int pedal)    { return pedal * 60 / 100; }
int normalMode(int pedal) { return pedal * 80 / 100; }
int sportMode(int pedal)  { return pedal; }

int main(void) {
  int ⟦(*calculateTorque)(int)⟧;
  int pedalPosition = 50;
  calculateTorque = ⟦ecoMode⟧;
  int torqueRequest = ⟦calculateTorque(pedalPosition)⟧;  // 30
}`,n:['“int alan ve int döndüren bir fonksiyonun adresini tutan değişken.” Parantez şart; yoksa pointer döndüren bir fonksiyon olur.','Parantezsiz isim = fonksiyonun **adresi**. [[ecoMode()]] yazsan çağırmış olurdun.','Hangi moddaysa o çalışır: 50 · 60 / 100 = 30. Mod değişince yalnızca bir üst satır değişir.']},
{key:'Function pointer neden işe yarar?',why:'Uzun if/else zinciri yerine “şu an hangi fonksiyon” bilgisini bir değişkende tutarsın. FreeRTOS’ta [[xTaskCreate(vTask1, …)]] dediğinde de fonksiyonun adresini veriyorsun.',ex:'“sportMode seçilsin ve pedal %50 iken tork?” Atama satırını [[calculateTorque = sportMode;]] yap, sonuç 50.'}
]},
{id:'bellek',t:'Stack ve heap',h:'Güvenlik yazılımında malloc neden istenmez?',r:'L5 s.61–63',b:[
{img:'5-61',cap:'Bellek yerleşimi (linker script ile ayarlanabilir)',x:'- **.text:** program kodu, Flash’ta\n- **Initialized data:** [[int a = 5;]] (global)\n- **.bss:** [[int a;]] (değer verilmemiş global)\n- **Stack:** local değişkenler, kendiliğinden açılır kapanır\n- **Heap:** malloc ile çalışırken istenen yer\n\nStack ve heap birbirine doğru büyür.'},
{sort:'Hangi bölgede durur?',b:['Stack','Heap','Global alan (.data/.bss)','Flash'],i:[['Fonksiyon içinde [[int temp;]]',0],['[[malloc(8)]] ile ayrılan yer',1],['Dışarıda [[int counter = 5;]]',2],['Programın makine kodu',3],['Fonksiyon içinde [[static int n;]]',2,'static olduğu için stack’te değil.']]},
{sol:'Heap’ten yer istemek',code:`void heapExample(void) {
  int *h = (int *)⟦malloc(sizeof(int))⟧;
  if (⟦h != NULL⟧) {
    ⟦*h⟧ = 20;
  }
  ⟦free(h);⟧
}`,n:['Çalışma anında bir int’lik yer ister, adresini döndürür.','Yer yoksa **NULL** döner. Kontrolsüz kullanırsan segmentation fault.','Adresteki yere yaz.','Geri ver. Slayttaki örnekte Watches’ta görülebilsin diye bilerek yapılmıyor.']},
{key:'Otomotivde heap yerine static dizi',why:'malloc’un süresi **belli değildir**, **başarısız olabilir** ve zamanla belleği delik deşik eder (**fragmentation**). [[static float wheelSpeed[4];]] ise yerini baştan ayırır: sürpriz yok. Slayt ayrıca uyarıyor: bu tek başına yazılımı FuSa uyumlu yapmaz, doğrulama yine gerekir.',ex:'“Tekerlek hızları için malloc kullanılmış, güvenlik ekibi reddetti. Üç sebep yaz ve kodu düzelt.”'},
{fix:'62. slaytta [[while(1);]] satırı [[return 0;]]’dan sonra geliyor; oraya **hiç ulaşılmaz**. Programı durdurup bakmak için return’den önce olmalı.'}
]},
{id:'struct',t:'struct: tek kutuda birçok bilgi',h:'GPIOA->ODR yazarken aslında bir struct kullanıyormuşsun.',r:'L5 s.64–70',b:[
{ana:'Kimlik kartı gibi: isim, numara, doğum tarihi farklı tipte bilgiler ama tek kartta. **struct** ilgili değişkenleri tek isim altında toplar.'},
{sol:'Tanımla ve kullan',code:`struct complex {
  float re;
  float im;
}⟦;⟧
struct complex ⟦x, y⟧;

x⟦.re⟧ = 1.25;
x.im = 2.50;
⟦y = x;⟧`,n:['Tanımın sonunda **noktalı virgül** şart. (65. ve 67. slaytta unutulmuş.)','Tanım bir **kalıp**, değişken ise ondan çıkan ürün.','Üyeye **nokta** ile ulaşılır.','Bütün üyeler tek seferde kopyalanır. Dizilerde bunu yapamazsın.']},
{sol:'typedef ve -> : register’lar böyle çalışır',code:`⟦typedef⟧ struct {
  uint32_t ODR;
  uint32_t IDR;
} GPIO_TypeDef;

GPIO_TypeDef GPIOA_instance = {0xABCD, 0x1234};
GPIO_TypeDef *GPIOA = ⟦&GPIOA_instance⟧;

uint32_t in = ⟦GPIOA->IDR⟧;       // 0x1234
⟦GPIOA->ODR⟧ = 0xFFFF;`,n:['Yeni bir tip adı üretir; artık her yerde [[struct]] yazmak gerekmez.','GPIOA bir **pointer**: struct’ın adresini tutar.','Pointer’dan üyeye **ok** ile gidilir. [[(*GPIOA).IDR]] ile aynı şey. İkinci değer 0x1234 IDR’ye gitmişti.','Aynı yolla yazılır. Gerçek çipte bu satır pinleri değiştirir.']},
{key:'Nokta mı, ok mu?',why:'Elinde struct’ın **kendisi** varsa nokta: [[s.x]]. Elinde **adresi** varsa ok: [[p->x]].',ex:'Boşluk doldurmada en sık karıştırılan yer. Değişkenin tanımında [[*]] var mı diye bak.'},
{sort:'Nokta mı, ok mu?',b:['.','->'],i:[['[[SensorData d;]] sonra d _ temp',0],['[[SensorData *p = &d;]] sonra p _ temp',1],['[[void f(SensorData *s)]] içinde s _ temp',1],['[[SensorData arr[4];]] sonra arr[0] _ temp',0,'arr[0] struct’ın kendisi.']]},
{more:'struct içinde yazı (string)',b:[{code:`struct strings {
  char a[4];
  char *b;
} str;

str.a[0] = 'B'; str.a[1] = 'a'; str.a[2] = 'd'; str.a[3] = '\\0';
str.b = "Good";`,cap:'char dizisi ve char pointer farkı'},'[[char a[4]]] dizisine yazı, yalnızca **tanımlarken** doğrudan verilebilir; sonra harf harf doldurulur ve sonuna **\\0** konur. [[char *b]] ise her zaman bir yazının adresini alabilir.']}
]},
{id:'hata',t:'Segmentation fault: üç klasik hata',h:'Program neden durup dururken çöktü?',r:'L5 s.71–74',b:[
{big:'Üçünün de özü aynı: **sana ait olmayan bir adrese** dokunmak.'},
{sol:'Hatalı üç satır',code:`int *p = NULL;
⟦*p = 10;⟧               // 1

int *q;
⟦*q = 42;⟧               // 2

int arr[3] = {1, 2, 3};
⟦arr[5] = 10;⟧           // 3`,n:['**NULL pointer.** p hiçbir yeri göstermiyor. İşletim sistemi yazmayı engeller, program çöker.','**Uninitialized pointer.** q’nun içinde rastgele bir sayı var; oraya yazmak çökme ya da **başka verinin bozulması** demek.','**Out-of-bounds.** Geçerli indeksler 0, 1, 2. Bazen çöker, bazen sessizce komşu belleği bozar.']},
{key:'Sessiz bozulma, çökmeden daha tehlikeli',why:'Çökme hemen görünür. Komşu değişkeni bozan yazma ise saatler sonra bambaşka yerde hata çıkarır ve sebebini bulmak zordur.',ex:'“[[int *p; *p = 42;]] satırındaki sorun ve düzeltmesi?” Pointer’a önce geçerli adres ver: [[int x; int *p = &x;]]. Kullanmadan önce [[if (p != NULL)]].'},
{sol:'Güvenli hâli',code:`int x;
int *p = ⟦&x⟧;
if (p ⟦!= NULL⟧) {
  *p = 10;
}

for (int i = 0; i < ⟦3⟧; i++) arr[i] = 0;`,n:['Pointer daha doğarken gerçek bir yeri göstersin.','Adres dışarıdan geliyorsa her seferinde kontrol et.','Döngü sınırı dizinin boyu kadar. Daha iyisi [[#define N 3]] yazıp ikisinde de N kullanmak.']},
{mini:'[[uint8_t buf[8];]] var. Hangisi güvenli?',o:[['[[buf[8] = 0;]]','Son geçerli indeks 7.'],['[[for (i = 0; i <= 8; i++) buf[i] = 0;]]','i = 8 turunda taşar.'],['[[buf[7] = 0;]]','Sekizinci ve son eleman.']],a:2}
]},
{id:'union',t:'union: aynı yere farklı gözlük',h:'16 bitlik bir sayıyı iki bayta bölmenin en kısa yolu.',r:'L5 s.75–80',b:[
`Yazımı struct ile aynıdır, tek farkla: üyeler **aynı bellek yerini paylaşır**. Boyutu **en büyük üyesi** kadardır.`,
{w:'unionv'},
{sol:'CAN mesajını hem sayı hem bayt olarak gör',code:`⟦union⟧ CANMessage {
  uint16_t messageID;
  uint8_t  ⟦data[2]⟧;
};
union CANMessage msg;
msg.messageID = 0x1234;
uint8_t low  = msg.⟦data[0]⟧;     // 0x34
uint8_t high = msg.data[1];     // 0x12`,n:['struct yazsaydın iki ayrı yer olurdu.','Aynı 2 baytı tek tek görmek için.','**Little-endian** çiplerde düşük bayt önce durur.']},
{key:'Bir üyeye yazınca diğeri ezilir',why:'78. slayt: önce [[pressure = 20]], sonra [[temperature = 75]] yazılırsa pressure artık 20 **değildir**. İkisini aynı anda saklaman gerekiyorsa struct kullan.',ex:'“union { int pressure; long temperature; } — basınç 20 yazıldı, sıcaklık 75 yazıldı, basınç neden 75 okunuyor?” Aynı bellek paylaşılıyor.'},
{mini:'[[union { char a; int b; float c; }]] int 2, float 4 bayt. sizeof?',o:[['7','Bu, dolgusuz bir struct’ın toplamı olurdu.'],['4','En büyük üye: float.'],['1','En küçük üyeye göre değil.']],a:1},
{more:'typedef ile ve typedef’siz',b:[{code:`union EE497 { int intValue; float floatValue; };
union EE497 Module1;            // 'union' kelimesi sart

typedef union { int intValue; float floatValue; } EE497;
EE497 Module1;                  // artik gerek yok`,cap:'İki yazım'},{fix:'80. slayttaki [[send_can()]] uydurma bir fonksiyondur ve mesaj gerçek CAN çerçevesine uymaz; slaytta da böyle belirtilmiş.'}]}
]},
{id:'enum',t:'enum ve #define',h:'SQR(1+2) neden 9 değil de 5 çıktı?',r:'L5 s.81–90',b:[
`### enum: sayılara isim ver

Sabit bir listeden seçim yapıyorsan sayı yerine isim kullan. Değerler 0’dan başlar ve **birer artar**. Birine değer verirsen sonrakiler ondan devam eder.`,
{sol:'Değerleri bul',code:`enum people {t1, t2, t3 = 7, t4, t5};
// t1 = ⟦0⟧, t2 = ⟦1⟧, t3 = 7, t4 = ⟦8⟧, t5 = ⟦9⟧`,n:['İlk etiket hep 0.','Bir öncekinden bir fazla.','7’den devam.','Yine bir fazla.']},
{sol:'Durum makinesinde enum',code:`typedef enum { ⟦IDLE, CHARGING, FAULT⟧ } State;
State s = IDLE;

if (temp > 60) s = ⟦FAULT⟧;
if (s ⟦==⟧ FAULT) stop_charging();`,n:['0, 1, 2 yerine okunur isimler. Arka planda yine int.','[[s = 2;]] de çalışır ama okuyan anlamaz.','Karşılaştırma: çift eşittir.']},
{fix:'84. slaytta [[t5]] iki kez yazılmış (derlenmez). 85. slaytta değişkenin adı temperature_cool ama kod [[temperature = t2]] diyor.'},
`### #define: derlemeden önce bul ve değiştir

**Preprocessor**, derleyiciden önce metni **olduğu gibi** yerine koyar. Hesap yapmaz, tip bilmez.`,
{sol:'Makro tuzağı',code:`#define SQR(a)  a*a
int x = SQR(1+2);        // ⟦1+2*1+2⟧ = ⟦5⟧

#define SQR(a)  ⟦((a)*(a))⟧
int y = SQR(1+2);        // (1+2)*(1+2) = ⟦9⟧`,n:['a yerine **metin** olarak 1+2 kondu.','Çarpma önce: 1 + 2 + 2 = 5. Beklenen 9’du.','Her parametre ayrı, tamamı ayrıca parantezde.','Şimdi doğru.']},
{key:'Makroda her şeyi paranteze al',why:'Makro fonksiyon değildir, yalnızca metin değiştirir. Yan etkili değer verme: [[SQR(i++)]] i’yi iki kez artırır.',ex:'“[[#define Tcy (4 * (1/Fosc))]] hep 0 çıkıyor.” 1/4000000 tam sayı bölmesi = 0. Doğrusu [[4.0/Fosc]]. Bu örnek 88. slaytta aynen duruyor.'},
{w:'mem',opt:{title:'İki kez #define: çıktı neden 5 5?',tip:'6. dersin 29. slaytındaki şaşırtma sorusu.',code:`#define x 2
void test(void) {
#define x 5
  printf("%d", x);
}
void main(void) {
  printf("%d", x);
  test();
}`,cells:[['x →','metin'],['çıktı','UART']],s:[{l:1,v:['2',''],h:[0],t:'Preprocessor dosyayı **yukarıdan aşağı** okur. x = 2.'},{l:3,v:['5',''],h:[0],t:'#define fonksiyonu tanımaz. Buradan sonra dosyada x **her yerde** 5.'},{l:4,v:['5',''],t:'Bu satır printf("%d", 5) oldu.'},{l:7,v:['5',''],h:[0],t:'main dosyada daha aşağıda, o da 5 oldu.'},{l:[7,8],v:['5','5 5'],h:[1],t:'Program çalıştı: önce main 5, sonra test 5. **Çalışma sırası değil, dosya sırası** önemli.'}]}},
{mini:'Farklı çiplere taşınabilirlik için [[#define Fosc 4000000]] neden iyi?',o:[['Program daha hızlı çalışır','Hızla ilgisi yok.'],['Saat değişince tek satır değişir','Sayı kodun 20 yerine dağılmaz. Slayt: “Improves reuse between different platforms.”']],a:1}
]}
]});
