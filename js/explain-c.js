/* Cevap sonrası anlatımlar: Ders 4, 5, 6
   d: sıfırdan anlatım, w: yanlış şıkların sebebi (şık sırasıyla), m: her satırın sebebi, fix: düzeltilmiş kod, bw: boşlukların sebebi, k: aklında kalsın */
(function(){
'use strict';
EE.explain=M=>{const P={};Object.values(EE.pr).flat().forEach(q=>P[q.id.slice(2)]=q);EE.exam.forEach(x=>x.p.forEach((p,i)=>P[x.id+'.'+i]=p));
  for(const id in M){const q=P[id];if(!q){console.error('anlatım: soru yok',id);continue}const{bw,...x}=M[id];q.x=x;if(bw&&!q.bw)q.bw=bw}};
EE.explain({
/* ---------- Ders 4 ---------- */
'4.0':{d:`Sondaki 8, “8 tane bit” demek. Bir bit yalnızca 0 ya da 1 olabilir. Her yeni bit seçenek sayısını **iki katına** çıkarır: 1 bit 2, 2 bit 4, 3 bit 8… 8 bit 256 farklı değer.

Saymaya 0’dan başladığımız için 256 değer 0, 1, 2 … **255** diye gider. Baştaki u “unsigned”, yani eksi sayı yok demek.`,w:{0:'127, **işaretli** olan int8_t’nin sınırı. Onda bitlerden biri eksi işaretine gider.',2:'256, kaç **farklı değer** olduğudur. İlk değer 0 olduğundan sonuncusu 255’te kalır.',3:'65535, 16 bitlik uint16_t’nin sınırı.'},k:'n bitlik unsigned bir tip en fazla 2ⁿ − 1 tutar.'},
'4.1':{d:`[[%]] işareti yüzde değil, **bölmeden kalan** demektir. 7 elman var, 3’erli poşetliyorsun: 2 poşet doldu, elinde **1** elma kaldı. Cevap o kalan elma.`,w:{0:'2, poşet sayısı. O [[7 / 3]]’ün sonucu.',1:'% hiçbir zaman virgüllü sonuç vermez, tam sayı kalan verir.',3:'0 yalnızca tam bölününce çıkar, örneğin [[6 % 3]].'},k:'“Her 5 turda bir yap” demek istediğinde [[if (i % 5 == 0)]] yazılır.'},
'4.2':{d:`C’de tek [[=]] “sağdakini soldaki kutuya **koy**” demek. Çift [[==]] ise “bunlar **eşit mi**?” sorusu.

[[if (x = 5)]] yazarsan önce x’e 5 koyulur, sonra bu 5’e bakılır. C’de sıfır olmayan her şey “doğru” sayılır. Yani koşul hep tutar, üstelik x’in eski değeri de kaybolur.`,k:'Soru soruyorsan iki eşittir, değer koyuyorsan tek eşittir.'},
'4.3':{d:`[[<<]] bitleri sola iter. Sayıyı ikilik yazıp bak:

- [[0001]] = 1
- 1 kez kaydır: [[0010]] = 2
- 2 kez kaydır: [[0100]] = 4
- 3 kez kaydır: [[1000]] = **8**

Her kaydırma 2 ile çarpmaktır. [[1 << 3]] aynı zamanda “yalnızca **3 numaralı bit** 1 olsun” demenin yoludur, register’larda hep bunu kullanacaksın.`,w:{0:'3, kaç kez kaydıracağın. Sonuç değil.',1:'4, iki kez kaydırılmış hâli.',3:'Sayılar yan yana yazılmaz, bitler kaydırılır.'},k:'[[1 << n]] = 2ⁿ = yalnızca n. biti 1 olan sayı.'},
'4.4':{d:`Döngünün koşula **ne zaman** baktığına dikkat et. while ve for kapıdaki görevli gibidir: önce bilete bakar, uymuyorsa içeri almaz. do-while ise önce içeri alır, bileti **çıkışta** sorar. Bu yüzden koşul baştan yanlış olsa bile içi bir kez çalışır.`,w:{0:'while önce koşula bakar. Koşul baştan yanlışsa hiç çalışmaz.',2:'for da önce koşula bakar.',3:'if bir döngü değil. Koşul yanlışsa içi hiç çalışmaz.'},k:'“En az bir kez” gördüysen cevap do-while.'},
'4.5':{d:`Yazdığın C dosyası çipe giderken dört kapıdan geçer. İlk kapı **preprocessor**’dır (ön işlemci). C bilmez, yalnızca metin düzenler: [[#include]] gördüğü yere o dosyanın içini yapıştırır, [[#define]] gördüğü ismi karşılığıyla değiştirir.

Derleyici işe başladığında # satırları çoktan bitmiştir.`,w:{1:'Compiler, # satırları açılmış metni alıp assembly’ye çevirir.',2:'Assembler, assembly’yi makine koduna çevirir. Artık C yazısı kalmamıştır.',3:'Linker en sonda hazır parçaları birleştirir.'},k:'Satır # ile başlıyorsa: preprocessor.'},
'4.6':{d:`[[&&]] “ikisi de **doğru mu**?” diye sorar ve yalnızca 0 ya da 1 verir. [[&]] iki sayının bitlerini alt alta koyup **tek tek** karşılaştırır.

Örnek: 4 ile 2.

- [[4 && 2]] → ikisi de sıfır değil → **1** (doğru)
- [[4 & 2]] → [[100]] ve [[010]] → hiçbir sütunda iki 1 yok → **0**

Aynı sayılar, tam ters sonuç. [[if]] içinde yanlışını kullanmak bu yüzden tehlikelidir.`,k:'Koşul için [[&&]], bit için [[&]].'},
'4.7':{m:['Interrupt ya da donanım bu değişkeni sen fark etmeden değiştirebilir. volatile, derleyiciye “aklındaki eski değere güvenme, git yeniden oku” der.','Normal yerel değişken fonksiyon bitince silinir. static olan silinmez; bir sonraki çağrıda kaldığı yerden devam eder. Sayaçlar bu yüzden static yapılır.','“Bunu kimse değiştirmesin.” Yazmaya kalkarsan derleyici hata verir.','“Bu değişken var ama burada değil, başka .c dosyasında.” Linker ikisini birbirine bağlar.'],k:'volatile = **okuma** ile, static = **ömür** ile, extern = **yer** ile ilgilidir.'},
'4.8':{d:`uint8_t’nin sınırı 255. Araba kilometre sayacı gibi düşün: 999’dan sonra 000’a döner. Burada da 255’ten sonra 0 gelir.

250’den 10 adım say: 251, 252, 253, 254, 255 (5 adım), **0**, 1, 2, 3, **4** (5 adım daha).

Kısa yol: sınırı aşan sonuçtan 256 çıkar. 260 − 256 = 4.`,w:{0:'260, 8 bite sığmaz. O sayı için uint16_t gerekir.',1:'Sayı 255’te durup beklemez, başa döner.',3:'0’a 6. adımda uğrar ama 4 adım daha var.'},k:'Buna **overflow** (taşma) denir. Program hata vermez, sessizce yanlış sayı üretir.'},
'4.9':{d:`C’de iki tam sayıyı bölersen sonuç da **tam sayı** olur. 7 / 2 aslında 3,5 eder ama virgülden sonrası çöpe gider: **3**. Yuvarlama yapılmaz, doğrudan kesilir.

3,5 istiyorsan sayılardan en az birini ondalıklı yap: [[7.0f / 2]].`,w:{0:'Matematikte doğru ama C’de int / int hiçbir zaman virgüllü sonuç vermez.',2:'C yukarı yuvarlamaz, virgülden sonrasını atar.',3:'Bu geçerli bir işlem. Hata çıkmaması zaten tehlikeli olan yanı.'},k:'Ortalama, yüzde, ADC çevirme… Bölme gördüğün her yerde “ikisi de int mi?” diye sor.'},
'4.10':{d:`[[(1 << 3)]] yalnızca 3. biti 1 olan bir **şablondur**: [[0000 1000]]. Üç işlem de bu şablonu kullanır:

- **OR** ([[|=]]): şablonda 1 olan yer 1 olur, gerisi aynı kalır.
- **AND + ters** ([[&= ~]]): [[~]] şablonu [[1111 0111]] yapar. 1 ile AND aynı bırakır, 0 ile AND sıfırlar.
- **XOR** ([[^=]]): şablonda 1 olan yer tersine döner.`,k:'Aç: [[|=]], kapat: [[&= ~]], çevir: [[^=]]. Bu üçlü sınavın en garanti kod kalıbı.'},
'4.11':{d:`Amaç: 4 numaralı biti tek başına görmek. Bitleri sağdan, **0’dan** başlayarak say.

1. [[r >> 4]]: sayıyı 4 basamak sağa it. [[10110100]] → [[1011]]. Artık 4. bit en sağda.
2. [[& 1]]: yalnızca en sağdaki biti bırak, gerisini sil. [[1011 & 0001]] = **1**.`,w:{0:'En sağdaki bit 1; [[& 1]] onu olduğu gibi bırakır.',2:'4, bitin **numarası**. Biz değerini soruyoruz, o da ya 0 ya 1 olur.',3:'11, [[& 1]] yapılmadan önceki hâl (ikilik 1011 = 11).'},k:'Bit okuma kalıbı: [[(reg >> n) & 1]].'},
'4.12':{d:`Dizide 100 eleman var ama numaraları 0’dan başlar: c[0], c[1] … c[**99**]. [[k <= 100]] dersen k = 100 de denenir ve c[100] okunur. Orası dizinin **dışı**: başka bir değişkenin yeri. Program çökmeyebilir ama toplam yanlış çıkar.`,fix:`uint16_t sum(uint8_t c[100]) {
  uint16_t s = 0;
  for (int k = 0; k < 100; k++) {   // 0..99
    s += c[k];
  }
  return s;
}`,k:'N elemanlı dizide döngü hep [[k < N]] olur. [[<=]] görürsen şüphelen.'},
'4.13':{d:`switch doğru case’i bulunca oraya **atlar** ve aşağı doğru çalışmaya başlar. Alttaki [[case]] yazısı duvar değildir, onu durduran tek şey [[break]]’tir. Break yoksa sonraki case’in kodu da çalışır. Buna **fall-through** (aşağı düşme) denir.

Örnek: “cam in” case’inde break unutulursa hemen altındaki “motoru durdur” da çalışır ve cam hiç inmez.`,w:{0:'Dil kuralına uygundur, derlenir. Bu yüzden fark etmesi zordur.',2:'switch bir döngü değil, başa dönmez.',3:'default yalnızca hiçbir case uymazsa ya da düşe düşe oraya varılırsa çalışır.'},k:'Her case’in sonunda break var mı diye bak. Hocanın sevdiği “hatayı bul” sorusu.'},
'4.14':{d:`static değişken fonksiyon bitince silinmez. [[= 0]] kısmı yalnızca program başlarken **bir kez** uygulanır. [[++n]] de “önce artır, sonra ver” demektir.

- 1. çağrı: n 0’dan 1’e çıkar, 1 döner
- 2. çağrı: 2 döner
- 3. çağrı: **3** döner`,w:{0:'++ önde olduğu için daha ilk çağrıda bile 1 döner.',1:'static olmasaydı doğruydu: n her çağrıda yeniden 0 olurdu.',3:'static’in başlangıç değeri de ömrü de bellidir, belirsizlik yok.'},k:'static = fonksiyonun defteri. Çıkarken kapanır ama içindekiler silinmez.'},
'4.15':{d:`Fonksiyona x verdiğinde C, x’in **fotokopisini** gönderir. ekle() fotokopinin üstüne 6 yazar, sonra fotokopi çöpe gider. Senin elindeki asıl x hâlâ 5’tir.

Aslını değiştirmek istiyorsan evin adresini vermelisin: [[void ekle(int *a) { *a = *a + 1; }]] ve [[ekle(&x);]].`,w:{1:'6 olan a’ydı, yani kopya. O da fonksiyon bitince yok oldu.',2:'x’e hiç dokunulmadı.',3:'x’e hiç dokunulmadı.'},k:'Fonksiyon senin değişkenini değiştirecekse **adresini** ver.'},
'4.16':{d:`“1 ile 5 arasında” aslında iki cümledir: n 1’den büyük **ve** n 5’ten küçük. İkisi birden doğru olmalı, bu yüzden araya [[&&]] (ve) girer.`,w:{0:'[[||]] “veya” demek. 100 sayısı 1’den büyük olduğu için bu koşuldan geçer. Her sayı geçer.',2:'C bunu soldan sağa yapar: önce [[1 < n]] sorulur, sonuç 0 ya da 1 olur. Sonra o 0/1, 5 ile karşılaştırılır: hep doğru.',3:'[[==]] önce yapılır: [[(n == 1) & 5]]. Yalnızca n tam 1 iken doğru olur.'},k:'Aralık kontrolü: [[(x > alt) && (x < üst)]]. Aralık **dışı** ise [[||]].'},
'4.17':{m:['Önce metin işleri: dosyalar yapıştırılır, #define isimleri açılır.','Temiz C metni, işlemcinin komutlarına yakın bir dile (assembly) çevrilir.','Assembly 0 ve 1’lere çevrilir. Ama her dosya hâlâ ayrı bir parçadır.','Parçalar tek programda birleşir. Hangi fonksiyon hangi adreste, burada belli olur.','Bitmiş HEX dosyası kabloyla çipin flash belleğine yazılır.'],k:'Pre → Compile → Assemble → Link → Flash. “undefined reference” hatası **linker**’dan gelir.'},
'4.18':{k:'Kalıp: sınırlı döngü + başarı olunca hemen [[return]] + döngüden çıkınca hata döndür.'},
'4.19':{d:`Bir baytın içinde üç bilgi yan yana paketlenmiş. Her birini çıkarmanın tarifi hep aynı: **kaydır**, sonra **maskele**.

- Kaydırma, istediğin parçayı en sağa getirir.
- Maske, o parçanın dışında kalanları siler. Parça 3 bitlikse maske [[111]] = 0x07, 4 bitlikse [[1111]] = 0x0F.`,k:'n bitlik parça için maske 2ⁿ − 1: 1 bit → 0x01, 3 bit → 0x07, 4 bit → 0x0F.'},
'4.20':{d:`İki adım var. Önce C toplamayı geniş bir alanda (int) yapar: 200 + 100 = 300, sorun yok. Sonra bu 300’ü 8 bitlik s kutusuna koymaya çalışır. Kutu en fazla 255 alır, sığmayan kısım kesilir: 300 − 256 = **44**.

Yani hata toplamada değil, **kutunun küçüklüğünde**.`,w:{0:'300’ü tutmak için en az 9 bit gerekir. uint8_t’de 8 bit var.',2:'C sınırda durmaz, taşan biti atar.',3:'100 yalnızca b’nin değeri.'},k:'Toplam ya da çarpım yapacaksan sonuç değişkenini bir boy büyük seç.'},
'4.21':{d:`Derleyici tembel ama zekidir. Döngünün içine bakar ve “burada flag’i değiştiren kimse yok, her turda bellekten okumak boşuna” der. Bir kez okur (0) ve hep o eski değere bakar. Interrupt’ın değeri 1 yaptığını hiç görmez.

[[volatile]], “bu değişkeni senin görmediğin biri değiştirebilir, **her turda git yeniden oku**” demektir.`,w:{1:'for da aynı eski değere bakardı. Döngünün türü önemli değil.',2:'ISR’ın hızı değil, main’in yeniden okumaması sorun.',3:'static ömürle ilgilidir, yeniden okumayı sağlamaz.'},k:'ISR yazıyor, main okuyor → volatile. Bu cümleyi ezberle, neredeyse kesin gelir.'},
'4.22':{d:`Kodu bilgisayar gibi oku, girintilere aldanma.

1. [[if (pedal = 1)]]: soru sormuyor, pedal’a 1 koyuyor. 1 “doğru” olduğu için fren hep açılır.
2. [[else;]]: noktalı virgül “else’in işi bitti” demek. Alttaki süslü parantez artık else’e ait değil, **her seferinde** çalışır. Fren açılır açılmaz kapanır.`,fix:`void brake(uint8_t pedal, uint8_t speed) {
  if (pedal == 1) {
    if (speed > 0) {
      BRAKE_ON();
      LIGHT_ON();
    }
  } else {
    BRAKE_OFF();
  }
}`,k:'Hata ararken önce üç şeye bak: tek [[=]], yanlış yerde [[;]], eksik [[{ }]].'},
'4.23':{k:'Kalıp: en sağdaki bite bak ([[x & 1]]), say, sağa kaydır ([[x >>= 1]]), bitene kadar tekrarla.'},
/* ---------- Ders 5 ---------- */
'5.0':{d:`[[a[5]]] tanımlarken yazılan 5, “kaç tane kutu istiyorum” demek. Kutuların numarası ise **0’dan** başlar: a[0], a[1], a[2], a[3], a[4]. Say: tam 5 kutu. Sonuncusu **a[4]**.`,w:{0:'a[5] altıncı kutu olurdu, yok. Okursan başka bir değişkenin belleğini okursun.',2:'a[1] ikinci eleman.',3:'a[6] dizinin iyice dışında.'},k:'Son eleman = boyut − 1.'},
'5.1':{d:`Belleği numaralı dolaplar gibi düşün. x bir dolap: **içinde** değeri var, **kapısında** numarası (adresi) var. [[x]] içindekini, [[&x]] kapıdaki numarayı verir.`,w:{0:'Değer için sadece [[x]] yazarsın.',2:'C’de kare alma işareti yoktur, [[x * x]] yazılır.',3:'Bitleri tersine çeviren işaret [[~]]’dir.'},k:'[[&]] = “adresi”. [[scanf("%d", &x)]] içindeki & de bu yüzden var.'},
'5.2':{d:`p’nin içinde bir dolap **numarası** yazılı. [[*p]] “o numaralı dolaba git ve içine bak” demek. x = 7 ve p = &x ise *p de 7’dir. Üstelik [[*p = 9;]] yazarsan x de 9 olur, çünkü aynı dolap.`,w:{0:'p’nin kendi adresi [[&p]] ile bulunur.',2:'Çarpma için iki sayı gerekir: [[a * b]]. Tek başına öndeki yıldız “git bak” demektir.',3:'Boyut için [[sizeof]] kullanılır.'},k:'[[&]] adresi verir, [[*]] adrese gider. İkisi birbirinin tersi.'},
'5.3':{d:`Dizi, yan yana dizilmiş kutular. İlk kutunun yerini bilmek yeterli, diğerleri zaten arkasında sıralı. Bu yüzden C, dizinin adını gördüğünde “ilk kutunun adresi” diye okur.

Fonksiyona [[a]] verdiğinde bütün dizi kopyalanmaz, yalnızca bu adres gider.`,k:'[[a]] ile [[&a[0]]] aynı adres.'},
'5.4':{d:`struct, birkaç bilgiyi tek pakete koyar. Paket **elindeyse** nokta ile açarsın: [[d.hiz]]. Elinde yalnızca paketin **adresi** varsa önce oraya gitmen gerekir. Ok işareti bu iki işi birden yapar: [[p->hiz]] = [[(*p).hiz]].`,w:{0:'Nokta paketin kendisi içindir. p paket değil, adres.',2:'Nokta yıldızdan önce çalışır: [[*(p.hiz)]] anlamına gelir. Parantezle [[(*p).hiz]] olsaydı doğruydu.',3:'& burada bit işlemi olur, alan seçmez.'},k:'Pointer varsa ok ([[->]]), değişken varsa nokta ([[.]]).'},
'5.5':{m:['Fonksiyon başlayınca açılan, bitince silinen geçici alan. Yemek masasındaki tabaklar gibi: yemek bitince kalkar.','Çalışırken “bana 10 bayt ver” diye istediğin depo. [[free]] demezsen geri verilmez.','static fonksiyon içinde yazılsa da stack’te durmaz. Program boyunca aynı yerde bekler, değeri de bu yüzden kaybolmaz.'],k:'Yerel → stack, malloc → heap, global ve static → sabit bölge, program kodu → flash.'},
'5.6':{d:`enum, sayılara isim vermenin yolu. Sen değer yazmazsan ilki **0** olur, sonrakiler birer artar: OFF = 0, ON = 1, FAULT = **2**. Kodda 2 yerine FAULT yazınca okuyan ne demek istediğini anlar.`,w:{0:'1, ON’un değeri.',2:'3 çıkması için ilkinin 1’den başlaması gerekirdi ([[OFF = 1]]).',3:'C’nin kuralı kesin: 0’dan başla, birer artır.'},k:'enum 0’dan başlar. Durum makinesi (switch) sorularında hep karşına çıkar.'},
'5.7':{d:`[[p = a]] ile p ilk kutuyu gösterir (10). [[p++]] “adrese 1 ekle” değil, “**bir sonraki kutuya** geç” demektir. Artık ikinci kutudayız: 20.`,w:{0:'11, **değeri** artırsaydın çıkardı: [[(*p)++]].',2:'30’a varmak için iki kez ilerlemek gerekir.',3:'10, ilerlemeden önceki eleman.'},k:'Pointer’da ++ bir **eleman** ilerletir.'},
'5.8':{d:`Her int16_t kutusu 2 bayt yer kaplar. Bellek adresleri ise baytları sayar. Bir kutu ilerlemek 2 bayt ilerlemektir: 0x100 + 2 = **0x102**.

C bunu senin yerine yapar, çünkü p’nin hangi tipi gösterdiğini bilir.`,w:{0:'+1 yalnızca 1 baytlık tiplerde (uint8_t, char) olur.',2:'+4, 4 baytlık tiplerde (int32_t, float) olur.',3:'p++ çalıştı, artık başlangıçta değil.'},k:'p++ adresi [[sizeof(tip)]] kadar artırır.'},
'5.9':{d:`İki bardaktaki suyu değiştirmek için boş bir **üçüncü bardak** gerekir. tmp o bardak. Yoksa [[*a = *b]] dediğin anda a’nın eski değeri yok olur.

Yıldızlar da şart: fonksiyon kopyaları değil, verdiğin adreslerdeki **asıl** değişkenleri değiştirmeli.`,k:'swap üç parçadır: adres al ([[*]]), geçici değişken kullan, çağırırken [[&]] koy.'},
'5.10':{d:`[[*p++]] iki iş yapar. ++ sonda olduğu için “önce **şimdiki** değeri ver, sonra ilerle” demektir.

1. y’ye p’nin şu an gösterdiği değer gider: **5**
2. p bir kutu ilerler
3. Artık [[*p]] ikinci kutu: **6**`,w:{1:'y = 6 için ++ önde olmalıydı: [[*++p]].',2:'p ilerledi, artık 5’i göstermiyor.',3:'İki kez ilerleme yok.'},k:'[[*p++]]: al, sonra ilerle. Diziyi baştan sona gezmenin en kısa yolu.'},
'5.11':{d:`Matematikteki gibi: parantez içi önce yapılır. [[(*p)]] → kutunun içine git. Sonra [[++]] → o değeri bir artır. p’nin kendisi yerinden kıpırdamaz.

x = 7, p = &x ise [[(*p)++]]’tan sonra x = 8 olur.`,w:{0:'Pointer’ı ilerleten yazım, parantezsiz [[*p++]].',2:'Tek ++ tek şeyi artırır.',3:'Değer kesinlikle değişir.'},k:'Parantez varsa **değer**, yoksa **pointer** artar.'},
'5.12':{d:`#define akıllı değildir, hesap yapmaz. Yalnızca “x gördüğün yere yazılanı **yapıştır**” der.

[[x*x]] → [[1+2*1+2]]. Şimdi C hesaplar; çarpma önce gelir: 1 + (2·1) + 2 = **5**.

Parantez koysaydık: [[((1+2)*(1+2))]] = 9.`,w:{0:'Beklenen 9’du ama yalnızca parantezli yazınca çıkar.',2:'6 için arada başka bir işlem olmalıydı.',3:'3 yalnızca 1+2.'},k:'Macro yazarken her parametreyi ve bütün ifadeyi paranteze al.'},
'5.13':{d:`0x1234 iki bayttır: **12** (büyük kısım) ve **34** (küçük kısım). Little-endian “**küçük uç önce**” demek: ilk adrese küçük kısım yazılır.

- b[0] = **0x34**
- b[1] = 0x12

union’da w ile b aynı bellek yerini paylaşır. Yani aynı iki bayta iki farklı isimle bakıyoruz.`,w:{0:'0x12, big-endian’da b[0] olurdu. Burada b[1]’dedir.',2:'İki baytta da veri var, sıfır yok.',3:'b[0] tek bayt, 4 hex basamak ona sığmaz.'},k:'Little-endian: küçük bayt küçük adreste.'},
'5.14':{d:`Yerel değişken v, fonksiyon bitince **yıkılan** bir odadır. Bu fonksiyon sana yıkılmış odanın adresini veriyor. Gidip bakarsan bazen eski değeri, bazen başkasının eşyasını görürsün. Buna **dangling pointer** (boşta kalmış pointer) denir.`,fix:`int make(void) {      // en temizi: degeri dondur
  int v = 42;
  return v;
}

int *make2(void) {    // adres sartsa: static silinmez
  static int v = 42;
  return &v;
}`,k:'Yerel değişkenin adresini asla döndürme.'},
'5.15':{d:`Function pointer, “hangi fonksiyonu çalıştıracağımı” tutan değişkendir. Okurken içeriden başla:

- [[(*f)]] → f bir pointer
- [[(void)]] → parametresiz bir fonksiyonu gösteriyor
- baştaki [[void]] → o fonksiyon bir şey döndürmüyor

Parantez olmazsa * soldaki void’e yapışır ve anlam tamamen değişir.`,w:{0:'Bu, “void pointer döndüren f adlı **fonksiyon**” demek. Değişken değil.',2:'Yıldızın yeri yanlış, derlenmez.',3:'Böyle bir yazım yok.'},k:'[[dönüş (*isim)(parametre)]]. Parantez pointer’ı kurtarır.'},
'5.16':{k:'En büyüğü bulma: ilk elemanı “şimdilik en büyük” say, sonra tek tek karşılaştır. 0’dan başlarsan eksi sıcaklıklarda yanlış çıkar.'},
'5.17':{d:`Üç fonksiyonun adresini bir diziye koyuyoruz: modes[0] eco, modes[1] normal, modes[2] sport. Artık uzun if-else yazmaya gerek yok, numarayı verip o kutudaki fonksiyonu çağırıyoruz.

En önemli satır [[if (m < 3)]]: m yanlışlıkla 7 gelirse program rastgele bir adrese atlar ve çöker.`,k:'Fonksiyon tablosu kullanıyorsan önce numaranın sınır içinde olduğunu kontrol et.'},
'5.18':{d:`Hattan iki ayrı bayt geliyor ama biz tek bir 16 bitlik sayı istiyoruz. union’da raw ile b[2] **aynı iki baytı** paylaşır. Baytları b’ye koyunca raw kendiliğinden oluşur.

Little-endian olduğu için küçük bayt (lo) b[0]’a gider. Son olarak 0,01 ile çarpıp km/h’ye çeviririz.`,k:'union = aynı belleğe iki farklı gözlükle bakmak.'},
'5.19':{d:`Tırnak içindeki “MOTOR” yazısı programla birlikte **salt okunur** bellekte durur. [[char *s]] yalnızca oranın adresini tutar. Yazmaya kalkınca ne olacağını C söylemez: çökebilir ya da hiçbir şey olmayabilir. Buna “tanımsız davranış” denir.

[[char s[] = "MOTOR";]] ise harfleri senin kendi dizine **kopyalar**. Onu değiştirebilirsin.`,w:{0:'Dizi olarak tanımlansaydı bu olurdu.',2:'Birçok derleyici bunu kabul eder. Hata çalışırken çıkar, bu daha kötüdür.',3:'Garanti yok, çökebilir de.'},k:'Değiştireceksen [[char s[]]], yalnızca okuyacaksan [[const char *s]].'},
'5.20':{d:`malloc ile alınan belleğin üç altın kuralı var, kod üçünü de çiğniyor:

1. Aldıktan sonra **NULL mu** diye bak. Yer yoksa NULL gelir.
2. Aldığın kadarını kullan. 8 bayt aldıysan 0…7.
3. free’den sonra **dokunma**. Anahtarı teslim ettiğin eve girmek gibi.`,fix:`void log_frame(void) {
  uint8_t *buf = malloc(8);
  if (buf == NULL) return;      // yer yok
  buf[7] = 0;                   // son eleman
  read_can(buf);
  if (buf[0] == 0x10) alarm();  // once kullan
  free(buf);                    // sonra birak
  buf = NULL;
}`,k:'malloc → NULL kontrolü → sınır içinde kullan → free → NULL yap.'},
'5.21':{k:'Struct’ın adresi geldiyse alanlara [[->]] ile ulaşırsın. “A **ya da** B” gördüğün yerde [[||]] yaz.'},
/* ---------- Ders 6 ---------- */
'6.0':{d:`Her pinin yönünü TRIS register’ı belirler. Ezberi kolay: 0 rakamı **O** harfine benzer → **O**utput. 1 rakamı **I** harfine benzer → **I**nput.

Buradaki satır B portunun 0 numaralı pinini çıkış yapar. LED yakmak için ayrıca [[LATBbits.LATB0 = 1;]] gerekir.`,w:{0:'Giriş için 1 yazılır.',2:'Gerilimi TRIS değil **LAT** belirler. TRIS yalnızca yönü seçer.',3:'Interrupt INTCON gibi başka register’lardan açılır.'},k:'TRIS yön, LAT yaz, PORT oku.'},
'6.1':{d:`10 bit = 2¹⁰ = 1024 farklı basamak. Saymaya 0’dan başlandığı için en alt basamak 0 (0 V), en üst basamak **1023** (5 V) olur.`,w:{1:'1024 basamak **sayısı**, en büyük değer değil.',2:'512 yaklaşık yarısıdır, yani 2,5 V.',3:'255, 8 bitlik ADC’nin üst sınırı.'},k:'En büyük okuma = 2ⁿ − 1.'},
'6.2':{d:`Normal fonksiyonu sen çağırırsın. Interrupt fonksiyonu ise **kapı zili** gibi: zil çalınca (timer doldu, bayt geldi) donanım işlemciyi durdurur, ISR’a götürür, bitince kaldığı yere geri bırakır. Kodda hiçbir yerde [[isr();]] satırı göremezsin.`,w:{0:'main’in içinde ISR’ı çağıran satır yoktur.',2:'Linker program çalışmadan çok önce, bilgisayarda işini bitirmiştir.',3:'Scheduler görevleri (task) yönetir, interrupt’ı donanım başlatır.'},k:'ISR’ı donanım çağırır, bu yüzden parametre almaz, değer döndürmez.'},
'6.3':{d:`PWM bir şeyi çok hızlı açıp kapatmaktır. **Duty cycle**, bir turun yüzde kaçında açık kaldığıdır. %25 = 4 ms’lik turun 1 ms’sinde açık, 3 ms’sinde kapalı.

Gözün bu hızı göremez, LED’i dörtte bir parlaklıkta görür.`,w:{1:'Frekans, saniyede kaç tur olduğudur. Duty’den bağımsızdır.',2:'Duty volt değil orandır. 5 V’ta %25 duty ortalama 1,25 V gibi davranır.',3:'Hız değişmez, açık kalma payı değişir.'},k:'Duty = açık süre / toplam periyot.'},
'6.4':{d:`Watchdog, sürekli geri sayan bir bomba gibidir. Program sağlamsa düzenli olarak “ben buradayım” der ([[CLRWDT()]]) ve sayaç başa döner. Program bir döngüde takılırsa kimse sıfırlayamaz, süre dolar ve çip **resetlenir**.`,k:'Watchdog hatayı önlemez, donan sistemi yeniden başlatır.'},
'6.5':{m:['1 giriş, 0 çıkış. Pine dokunmadan önce ilk ayar budur.','“Bu pini 1 yap, 0 yap” dediğin yer.','Butona basıldı mı diye baktığın yer: pinin şu anki gerçek hâli.','Pin gerilim mi ölçecek (analog) yoksa 0/1 mi okuyacak (dijital), buradan seçilir.'],k:'Buton okurken TRIS = 1 ve pin **dijital** olmalı. Dijital yapmayı unutmak klasik hatadır.'},
'6.6':{d:`ADC sana volt değil, 0–1023 arası bir **basamak numarası** verir. Volta çevirmek orantıdır: 1023 basamak 5 V ise 614 basamak kaç volt?

614 × 5 / 1023 = 3070 / 1023 ≈ **3,0 V**

Kabaca kontrol et: 614, 1023’ün yaklaşık %60’ı. 5 V’un %60’ı 3 V.`,w:{1:'2,5 V tam yarı, yani yaklaşık 512 okunurdu.',2:'Sonuç Vref’i (5 V) geçemez.',3:'0,6 oranın kendisi. 5 ile çarpmayı unutmuşsun.'},k:'V = okunan × Vref / (2ⁿ − 1).'},
'6.7':{d:`Timer’ın bir adımı (tick) kaç saniye, iki şeye bağlı:

1. PIC18’de bir komut **4 osilatör vuruşu** sürer: 8 MHz / 4 = saniyede 2 milyon komut, yani 0,5 µs.
2. Prescaler 1:8, “her 8 komutta bir say” demek: 0,5 × 8 = **4 µs**.

Tek formül: prescaler × 4 / Fosc = 8 × 4 / 8 000 000 = 4 µs.`,w:{0:'1 µs, 4’le çarpmayı unutunca çıkar.',2:'8 µs için prescaler 16 olmalıydı.',3:'0,125 µs tek osilatör vuruşu.'},k:'Tick = prescaler × 4 / Fosc. PIC’te 4’ü unutmak en sık hesap hatası.'},
'6.8':{d:`Timer yukarı doğru sayar ve 65536’da taşıp zili çalar. “10 ms sonra çalsın” istiyorsak yolun ortasından başlatırız.

1. 10 ms kaç adım? 10 000 µs / 4 µs = **2500** adım.
2. Taşmaya 2500 adım kala başla: 65536 − 2500 = **63036**.

Bu başlangıç değerine **preload** denir.`,w:{0:'2500 atılacak adım sayısı. Bunu yazarsan taşmaya 63 036 adım kalır, yaklaşık 252 ms sürer.',2:'65286, 250 adım kala başlatır: 1 ms olur.',3:'60000, 5536 adım kala başlatır: yaklaşık 22 ms.'},k:'Preload = 65536 − (süre / tick).'},
'6.9':{d:`ISR’ın üç görevi var: bayrağı indir, sayacı yeniden kur, main’e haber ver.

- Bayrağı 0 yapmazsan işlemci zili hâlâ çalıyor sanır, ISR’a tekrar tekrar girer.
- flag main’de okunuyor, bu yüzden [[volatile]] olmalı.`,k:'ISR iskeleti: bayrağı kontrol et → temizle → preload’u yeniden yükle → kendi flag’ini 1 yap → çık.'},
'6.10':{d:`Bayrak (TMR0IF gibi) çalan zildir. ISR kapıya bakıp geri dönse bile zili **sen** susturmazsan çalmaya devam eder. İşlemci main’e tek adım atamadan ISR’a geri döner. Dışarıdan bakınca program donmuş görünür.`,w:{0:'Tam tersi: durmadan gelir.',2:'Timer saymaya devam eder, bayrak onu durdurmaz.',3:'Reset’i bayrak atmaz. Watchdog açıksa beslenemediği için dolaylı olarak reset gelebilir.'},k:'“main hiç çalışmıyor, LED titriyor” → ilk şüphe: temizlenmeyen bayrak.'},
'6.11':{d:`Butona basılınca pin toprağa bağlanır: 0. Basılmayınca hiçbir yere bağlı değildir, boşta sallanır. Elini yaklaştırman bile 0/1 okutabilir.

**Pull-up** direnç pini hafifçe 5 V’a çeker: basılmadığında kesin 1. Basınca buton daha güçlü çeker: kesin 0.`,w:{1:'Diyot pini belli bir seviyede tutmaz.',2:'Daha hızlı okumak yalnızca gürültüyü daha hızlı okur.',3:'volatile yazılım konusu, buradaki sorun elektriksel.'},k:'Boştaki pin = rastgele değer. Çözüm pull-up ya da pull-down.'},
'6.12':{m:['Pin dijitalde kalırsa ADC gerçek gerilimi göremez.','ADC tek, kanal çok. Hangi pini ölçeceğini söylemelisin.','“Ölçmeye başla” düğmesi.','Ölçüm zaman alır. Beklemezsen bir önceki sonucu okursun.','10 bit tek bayta sığmaz, iki parçada gelir: [[(ADRESH << 8) | ADRESL]].'],k:'Hazırla → seç → GO → bekle → oku.'},
'6.13':{d:`Yazılımla PWM: “aç, bekle, kapat, bekle”. İşlemci bütün zamanı kendi sayar. Araya 3 ms’lik iş girerse o aşama 3 ms **uzar**.

Örnek: 5 ms açık + 5 ms kapalı = %50. Kapalı kısma 3 ms eklenirse 5 / 13 = %38. Hem oran hem frekans bozuldu.

Donanım PWM’i kendi sayacıyla çalışır, işlemci ne yaparsa yapsın bozulmaz.`,w:{1:'Bekleme işlemciyle yapıldığı için her ek iş zamana eklenir.',2:'Süre eklenince periyot uzar, yani yavaşlar.',3:'ADC çalışır, bozulan zamanlamadır.'},k:'“Başka iş ekleyince PWM bozuldu” → donanım PWM’i ya da timer interrupt.'},
'6.14':{d:`ISR çalışırken main bekler, çoğu zaman öteki interrupt’lar da bekler. printf milisaniyeler sürebilir. Bu sırada gelen bayt ya da timer olayı kaçar.

Doğrusu: ISR yalnızca [[flag = 1;]] der. main bu bayrağı görünce uzun işi rahatça yapar.`,k:'ISR not alır, işi main yapar.'},
'6.15':{bw:['8 × 4 / 8 000 000 = 4 µs. Prescaler 8, komut başına 4 vuruş.','50 ms = 50 000 µs. 50 000 / 4 = 12 500 adım.','Taşmaya 12 500 adım kala başlat: 65 536 − 12 500.','En baştan (0’dan) sayarsa 65 536 × 4 µs ≈ 262 ms. Daha uzun süre için ISR’da ayrıca sayaç tutman gerekir.'],k:'Önce tick, sonra adım sayısı, sonra 65536’dan çıkar.'},
'6.16':{k:'Uzun süreyi kısa interrupt’tan üretmek: her gelişte sayacı artır, 500 olunca işi yap ve sayacı **sıfırla**.'},
'6.17':{d:`Satır 4 en sinsi olanı: bayrağı temizlemek “1 yaz” değil **0 yaz** demek. 1 yazınca zil susmaz.

Satır 1’de de volatile yok. main bir kez flag = 0 okur ve sonra hiç yeniden bakmaz.`,fix:`volatile uint8_t flag = 0;
void __interrupt() isr(void) {
  if (PIR1bits.TMR1IF) {
    PIR1bits.TMR1IF = 0;    // zili sustur
    TMR1 = 53036;
    flag = 1;
  }
}`,k:'ISR hata avı listesi: volatile var mı, bayrak 0’lanıyor mu, preload yenileniyor mu, GIE açık mı?'},
'6.18':{k:'Önce arıza aralığını ele, sonra hesapla. Çarpma büyükse önce [[(unsigned long)]] ile genişlet, yoksa 16 bit taşar.'},
'6.19':{d:`Kapı zili 12 saniyede bir çalıyor ama her ziyaretçiyle konuşmak 20 saniye sürüyor. Bir ziyaretçiyle işin bitmeden yenisi kapıda. Yemeğe (main) dönecek bir saniyen bile kalmaz.

Kural: ISR süresi, interrupt aralığından **çok daha kısa** olmalı.`,w:{0:'Yavaşlaması için arada boşluk kalmalıydı. 20 µs, 12 µs’den büyük, boşluk yok.',2:'Interrupt main’i hiçbir zaman hızlandırmaz.',3:'main çalışamadığı için watchdog da beslenmez, sistem resetlenir.'},k:'ISR süresi < interrupt aralığı. Değilse main aç kalır.'}
});
})();
