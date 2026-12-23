/* Ders 4–6: sıfırdan anlatım. w: kelimeler, a: başlangıç kartları, y: bloğun altına "Yani?" açıklaması (blok sırası), o: özet */
EE.zero({
'4.derleme':{w:['compiler','linker','object file','Flash','debugger'],a:[
`Bilgisayara “x ile y’yi topla” yazınca anlamaz. Çünkü çip yalnızca **0 ve 1** bilir. Senin yazdığın ise insanların okuyabileceği bir metin.

Arada bir çevirmen lazım. Japonca bilmeyen birine Türkçe mektup göndermek gibi: önce tercüme edilir, sonra zarfa konup yollanır.`,
`Bir projede genelde birden çok dosya olur: motor.c, can.c, main.c… Çevirmen (**compiler**) her dosyayı **ayrı ayrı** çevirir.

Ama main.c, motor.c’deki bir fonksiyonu çağırıyor olabilir. Çeviri sırasında o fonksiyonun nerede olduğu henüz belli değildir, yeri boş bırakılır.

Bütün parçaları birleştirip boşlukları dolduran ikinci araç **linker**’dır. Kitabın bölümlerini ciltleyen kişi gibi: “bakınız sayfa …” yazan yerlere sayfa numaralarını o yazar.`],
y:{1:'Yazdığın metin iki aracın elinden geçer: **compiler** çevirir, **linker** birleştirir. Çıkan dosya kabloyla çipin Flash belleğine kopyalanır. Kontağı açınca çip oradan okumaya başlar.',3:'Tek harf değiştirsen bile çipteki eski program kendiliğinden değişmez. Yeniden çevir, yeniden birleştir, yeniden yükle.'},
o:['Compiler tek dosyayı **çevirir**, linker dosyaları **birleştirir**.','Noktalı virgül eksikse hata compiler’dan, fonksiyon bulunamadıysa linker’dan gelir.','Debugger programı durdurup içine bakmanı sağlar.']},
'4.yapi':{w:['fonksiyon','değişken','register','maske'],a:[
`Bir C programına ilk kez bakınca karışık görünür. Oysa her satırın cinsi bellidir. Yalnızca dört işaret öğren:

- [[;]] bir emrin bittiği yer. Cümlenin sonundaki nokta gibi.
- [[{ }]] bir grubun başı ve sonu.
- [[( )]] bir fonksiyona verilen bilgi.
- [[//]] insanlar için not. Çip bunu görmez.`,
`Çip açılınca **main** adlı bölümden başlar. Orada iki şey olur:

1. **Hazırlık:** bir kez yapılır. Pinleri ayarla, sayaçları sıfırla.
2. **Sonsuz döngü:** [[while (1)]]. İçindekiler tekrar tekrar çalışır.

Neden sonsuz? Çünkü fren bilgisayarının “işim bitti, kapanıyorum” deme hakkı yok.`],
y:{1:'Yukarıdan aşağı oku: önce malzemeler, sonra ortak kutu, sonra tarif, en sonda şef. Şef [[while (1)]] içinde durmadan aynı tarifi uyguluyor: [[count]] her turda 4 oluyor.',4:'İki iş yaptık. Önce pini “dinleme” moduna aldık, sonra ne duyduğuna baktık. [[&= ~(...)]] biçimini ezberleme; Ders 4’ün “Tek bir bite dokunmak” durağında adım adım kuracağız.'},
o:['Her gömülü program: hazırlık + [[while (1)]].','Register’a yazarken yalnızca kendi bitlerine dokun.','Register isimlerini değil, **mantığı** öğren; isimler soruda verilir.']},
'4.tip':{w:['değişken','bayt','overflow','RAM'],a:[
`Program bir şeyi aklında tutmak istediğinde **değişken** açar. Değişken, bellekte adı olan bir kutudur.

[[uint8_t hiz = 90;]] satırını parçala:

- [[uint8_t]] kutunun boyu: 8 bit
- [[hiz]] üstündeki etiket
- [[= 90]] ilk konan değer
- [[;]] emir bitti`,
`Neden kutunun boyunu söylemek zorundayız? Çünkü çipte bellek çok az, bazen yalnızca 256 bayt. Küçük sayıya kocaman kutu açarsan yer biter. Büyük sayıya küçük kutu açarsan **sığmaz** ve sayı bozulur.

İsimleri okumak kolay: [[uint16_t]] = **u** (eksi yok) + **int** (tam sayı) + **16** (bit).`],
y:{3:'Tabloyu ezberleme. İki soru sor: **eksi olabilir mi?** (evet ise u yok) ve **en fazla kaç olur?** (255’i geçiyorsa 16 bit, 65 535’i geçiyorsa 32 bit).',7:'Dizi, aynı boyda kutuların yan yana dizilmişi. Beş sıcaklık ölçümünü beş ayrı isimle değil, tek isim ve numarayla tutarsın: n[0], n[1]… Numara 0’dan başlar.'},
o:['Tip = kutunun boyu. u = eksi yok.','Sığmayan sayı başa döner: buna **overflow** denir, hata mesajı çıkmaz.','n elemanlı dizinin son numarası n − 1.']},
'4.islem':{w:['değişken','tick','overflow'],a:[
`Toplama ve çıkarma bildiğin gibi. C’de seni şaşırtacak iki işlem var:

**Bölme virgülü atar.** 7 / 2 = 3,5 değil **3**. İki tam sayı bölünürse sonuç da tam sayıdır, kalan kısım çöpe gider.

**% kalanı verir.** 7 % 2 = **1**. 7 elmayı ikişer poşetlersen elinde 1 tane kalır.`,
`**Kaydırma** ([[<<]] ve [[>>]]) bitleri yana iter. Onluk düzende bir sayının sonuna 0 eklemek onu 10 ile çarpar: 5 → 50. İkilikte sona 0 eklemek **2 ile çarpar**:

- [[0001]] = 1
- [[0010]] = 2
- [[0100]] = 4

Yani [[y << 2]], sona iki sıfır eklemek, yani 4 ile çarpmaktır.`],
y:{1:'Bir kâğıda x, y, z sütunları aç ve her satırdan sonra güncelle. Sınavdaki “son değer kaçtır?” sorularının tek çözüm yolu budur. Aklından yapma, yaz.'},
o:['Tam sayı bölmesi virgülden sonrasını atar.','[[tick % 10 == 0]] = “her 10’da bir”.','Sola 1 kaydırmak × 2, sağa 1 kaydırmak ÷ 2.']},
'4.bit':{w:['bit','maske','register','hex'],a:[
`Önünde 8 düğmeli bir pano var. 4 numaralı düğme sileceği, 3 numaralı düğme farı çalıştırıyor. Sen yalnızca sileceği açmak istiyorsun.

C’de tek düğmeye basmanın kolay bir yolu yok; panonun **tamamına** birden yazabiliyorsun. [[LATB = 0x10]] yazarsan silecek açılır ama öteki yedi düğme kapanır. Farlar da söner.

Çözüm: “şu düğme hariç **hepsi olduğu gibi kalsın**” demek. Bunun için **maske** kullanırız.`,
`Maskeyi kurmak: [[1 << 3]]

1’i al ([[0000 0001]]), 3 adım sola kaydır → [[0000 1000]]. Yalnızca 3 numaralı bit 1.

Şimdi panoyla maskeyi birleştireceğiz:

- **Açmak için** OR: iki taraftan biri 1 ise sonuç 1. Maske 1 olan yer kesin 1 olur, 0 olan yer eski hâliyle kalır.
- **Kapatmak için** AND + ters maske: [[~]] maskeyi [[1111 0111]] yapar. 0 olan yer kesin 0 olur, 1 olan yer eski hâliyle kalır.`],
y:{3:'Dört satırı bir kez ezbere yazabilir hâle gel: aç [[|=]], kapat [[&= ~]], çevir [[^=]], bak [[&]]. Finaldeki hemen her donanım kodunda bunlardan biri var.',6:'Tek [[&]] iki sayının bitlerini alt alta koyar. Çift [[&&]] iki **cümleyi** bağlar: “hız 0’dan büyük **ve** pedal basılı”.',8:'Önce aç, sonra kapat. Pin bir an 1 olup 0’a döner; buna **pulse** (darbe) denir. Öteki yedi bit hiç kıpırdamadı.'},
o:['[[1 << n]] yalnızca n. biti 1 olan maskedir.','Aç: [[|=]]. Kapat: [[&= ~]]. Çevir: [[^=]].','Düz [[=]] bütün biti ezer. “Bir şeyi açınca başkası kapandı” sorusunun cevabı budur.']},
'4.omur':{w:['static','volatile','stack','ISR','linker'],a:[
`Bir fonksiyon çalışırken geçici kutular açar, işi bitince o kutular **silinir**. Bir sonraki çağrıda kutular sıfırdan açılır.

Peki “bu fonksiyon kaç kez çalıştı?” diye saymak istersen? Kutu her seferinde silindiği için hep 1 görürsün. Kutunun silinmemesi gerekir. İşte [[static]] bunu söyler: **bu kutuyu atma**.`,
`Derleyici hız kazanmak için kestirme yapar. Bir değişkenin değişmediğini düşünürse onu bir kez okur ve hep aklındaki değeri kullanır.

Ama gömülü sistemde değişkeni senin görmediğin biri değiştirebilir: bir **interrupt**. Kapı çalar, işlemci araya girip bayrağı 1 yapar, geri döner. Derleyici bunu bilmez ve hâlâ eski 0’a bakar.

[[volatile]], “aklına güvenme, **her seferinde git bak**” demektir.`],
y:{1:'count her çağrıda yeniden doğdu, total ise hayatta kaldı. Aradaki tek fark [[static]] kelimesi.',2:'Hepsini birden öğrenme. Dördü yeter: **static** (silinmesin), **volatile** (hep yeniden oku), **const** (değişmesin), **extern** (aslı başka dosyada).',3:'main “bayrak kalktı mı?” diye dönüp duruyor. Bayrağı kaldıran ISR. İkisi de aynı kutuya baktığı için kutu volatile olmalı.'},
o:['static: fonksiyon bitse de değeri kalır. Sayaç ve PID toplamı için.','volatile: ISR yazıyor, main okuyorsa **şart**.','extern yer açmaz, yalnızca “aslı başka dosyada” der.']},
'4.karar':{w:['değişken','maske'],a:[
`Program karar vermek için soru sorar: “Hız 0’dan büyük mü?” Cevap ya **doğru** ya **yanlış**. C bunu sayıyla tutar: yanlış = 0, doğru = 0 olmayan her şey.

[[if (hiz > 0) { … }]] cümlesi “hız sıfırdan büyük**se** şunları yap” demektir. Yanına [[else]] eklersen “**değilse** bunları yap” dersin.`,
`En sık düşülen tuzak:

- [[x = 5]] → x kutusuna 5 **koy**
- [[x == 5]] → x 5’e **eşit mi?**

[[if (x = 5)]] yazarsan soru sormuş olmazsın, x’i 5 yapmış olursun. C bunu hata saymaz. Araba durur, sen saatlerce ararsın.`],
y:{3:'[[& 0x04]] ile kalabalığın içinden yalnızca 2 numaralı biti seçtik. Sonra “bu 0 mı?” diye sorduk. Parantezi unutursan C önce [[==]] işlemini yapar ve bambaşka bir şey hesaplar.',6:'switch bir santral gibidir: [[gear]] kaçsa o dahiliyi bağlar. [[break]] telefonu kapatır. Kapatmazsan bir alttaki dahiliye de düşersin.'},
o:['[[=]] koyar, [[==]] sorar.','“Ve” = [[&&]], “ya da” = [[||]].','switch’te her case’in sonunda [[break]], en altta [[default]].']},
'4.dongu':{w:['sensör','watchdog'],a:[
`“Sensör cevap verene kadar bekle.” “Dört tekerleği tek tek kontrol et.” İkisi de **tekrar** demek. C’de tekrarın üç biçimi var ve seçmek için tek soru yeter:

- Kaç kez olduğu **belli mi?** → [[for]]
- “Şu olana kadar” mı? → [[while]]
- En az bir kez **mutlaka** yapılacak mı? → [[do-while]]`],
y:{2:'Önce bir kez oku, sonra “geçerli miydi?” diye bak. Geçersizse başa dön. Dikkat: sensör bozuksa bu döngü **hiç bitmez**. Gerçek kodda “en fazla 3 kez dene” sınırı konur.',4:'Döngü bitince i’nin 2 değil **3** olduğuna dikkat et. Koşul bozulsun diye bir fazla sayılması gerekir.',5:'Dizide 100 kutu var, sen 200 kez yazıyorsun. 101. kutu aslında başka bir değişkenin yeri. Ona zarar verdiğini kimse haber vermez.'},
o:['for: kaç kez belli. while: koşul olana dek. do-while: en az bir kez.','N elemanlı dizide koşul [[i < N]].','Boş döngüyle beklemek işlemciyi boşa yorar.']},
'4.fonk':{w:['fonksiyon','parametre','pointer'],a:[
`Aynı işi beş yerde yapacaksan beş kez yazma; bir kez yaz, **isim ver**, ismini söyleyince çalışsın. Buna **fonksiyon** denir.

[[int topla(int a, int b)]] satırını oku:

- baştaki [[int]]: sana bir tam sayı geri verecek
- [[topla]]: adı
- parantez içi: senden istediği bilgiler`,
`Fonksiyona x’i verince C ona x’in **fotokopisini** verir. Fonksiyon fotokopiyi karalasa da senin elindeki asıl temiz kalır.

Bazen asıl kâğıdın değişmesini istersin: “sıcaklığı oku ve **benim** değişkenime yaz.” O zaman fotokopi değil **evinin adresini** verirsin. Fonksiyon gelir, içerideki kutuya kendisi yazar.

- [[&x]] = x’in adresi
- [[*p]] = p’deki adrese git, içindekine dokun`],
y:{1:'k yerine 3, n yerine 7 kondu. İçeride hesap yapıldı, [[return]] sonucu dışarı verdi ve [[result]] kutusuna 5 yazıldı.',4:'y’nin içine 5 değil, k’nin **kapı numarası** kondu. [[*y = …]] o kapıyı açıp içeri yazdı. Bu yüzden main’deki k değişti.'},
o:['Normalde kopya gider, asıl değişmez.','Asıl değişsin istiyorsan: çağırırken [[&]], içeride [[*]].','[[return]] tek değer verir; ikincisi gerekiyorsa adresle.']},
/* ---------- Ders 5 ---------- */
'5.dizi':{w:['değişken','RAM'],a:[
`Dört lastiğin basıncını tutacaksın. Dört ayrı değişken de açabilirsin: basinc1, basinc2… Ama sonra “hepsini kontrol et” demek zorlaşır.

**Dizi** tek isim altında yan yana dizilmiş kutulardır: [[basinc[4]]]. Kutulara numarayla ulaşırsın. Numara bir değişken de olabildiği için döngüyle hepsini gezersin.`],
y:{2:'Köşeli parantezin iki işi var. Tanımlarken **kaç tane** olduğunu, kullanırken **kaçıncı** olduğunu söyler. [[a[10]]] ile 10 kutu açtın ama 10 numaralı kutu yok; sonuncusu 9.'},
o:['Numara 0’dan başlar, n elemanlının sonuncusu n − 1.','C sınırı kontrol etmez, taşarsan komşu değişkeni ezersin.','İki boyutluda önce satır, sonra sütun.']},
'5.pointer':{w:['pointer','NULL','parametre'],a:[
`Bellek, uzun bir sokak. Her evin (kutunun) bir **kapı numarası** ve içinde bir **eşyası** (değeri) var.

Şimdiye kadar hep evin adıyla konuştuk: “x’e 7 koy.” Pointer ise üstünde **kapı numarası yazan bir kâğıttır**. Kâğıdın kendisi de bir kutu, ama içinde eşya değil adres var.`,
`Yalnızca iki işaret var:

- [[&x]] → “x’in kapı numarası kaç?”
- [[*p]] → “p’de yazan numaraya git, **o eve gir**.”

Bir örnek. x = 7 ve kapı numarası 0x0800 olsun.

1. [[int *p = &x;]] → kâğıda 0x0800 yazdık.
2. [[*p]] → 0x0800’e git, içeride 7 var.
3. [[*p = 9;]] → 0x0800’e git, oraya 9 koy. **x artık 9.**

x’in adını hiç anmadan x’i değiştirdik. Bütün pointer konusu bundan ibaret.`,
{mini:'x = 7, [[int *p = &x;]] İçinde 7 yazan hangisi?',o:[['p','p’nin içinde adres var: 0x0800.'],['*p','“p’deki adrese git, içine bak” = 7.'],['&x','Bu x’in adresi.']],a:1}],
y:{4:'Kodda [[x =]] ya da [[y =]] yalnızca baştaki iki satırda var. Sonra ikisini de **kâğıttaki adres üzerinden** değiştirdik. Kâğıda kimin adresi yazılıysa [[*p]] onu değiştirir.',7:'Dördünün ortak yanı: büyük bir şeyi taşımak yerine **nerede olduğunu söylemek**.'},
o:['[[&]] adresi verir, [[*]] adrese gider.','Soruda küçük bir bellek tablosu çiz: ad, adres, değer.','[[*p = 5]] p’yi değil, p’nin gösterdiği kutuyu değiştirir.']},
'5.gezinme':{w:['pointer','bayt'],a:[
`Dizinin kutuları yan yana olduğuna göre ilk kutunun adresini bilmek yeter; gerisi arkasında sıralı.

[[p = x;]] dersen p, dizinin ilk kutusunu gösterir. [[p++]] ise “**bir sonraki kutuya geç**” demektir.`,
`Peki adres kaç artar? Kutunun boyu kadar.

Bellek adresleri **bayt** sayar. Bir int 2 baytsa komşu kutu 2 adım ötededir. Yani [[p++]] adresi 2 artırır. 4 baytlık float’ta 4 artırır.

Trenin vagonlarını düşün: “bir sonraki vagona geç” dersin; kaç metre yürüyeceğin vagonun uzunluğuna bağlıdır.`],
y:{4:'Yalnızca iki şey oldu. Yıldızlı satırlar **kutunun içini** değiştirdi, yıldızsız satırlar **p’nin yerini**. Her adımda “kutu mu değişti, p mi?” diye sor.'},
o:['Dizinin adı = ilk elemanın adresi.','p++ bir **eleman** ilerler, adres sizeof kadar artar.','Yeni adres = eski + adım × sizeof(tip).']},
'5.oncelik':{w:['pointer','değişken'],a:[
`Bir kâğıtta “12 numaralı ev” yazıyor. Sana “bir artır” dediler. Neyi?

- Kâğıttaki **numarayı** artırırsan 13 numaralı eve geçersin.
- Evin **içindeki parayı** artırırsan aynı evde kalırsın, para çoğalır.

[[*p++]] birincisi, [[(*p)++]] ikincisi. Parantez “önce eve gir” der.`,
`İkinci ayrım: ++ önde mi, sonda mı?

- [[p++]] → önce **eskisini kullan**, sonra artır.
- [[++p]] → önce **artır**, sonra yenisini kullan.

Oku ve öyle yap: işaret nerede duruyorsa artırma o sırada olur.`],
o:['Parantez içinde ne varsa o artar.','++ sonda: önce kullan. ++ başta: önce artır.','Emin değilsen iki ayrı satıra böl ve tabloda izle.']},
'5.fonkptr':{w:['fonksiyon','pointer','stack','static'],a:[
`Dizi büyük olabilir. Fonksiyona verirken hepsini kopyalamak yavaş ve yer harcar. C bunun yerine yalnızca **ilk kutunun adresini** yollar.

Bunun bir bedeli var: fonksiyon dizinin **nerede başladığını** bilir ama **nerede bittiğini** bilmez. Bu yüzden eleman sayısını da ayrıca söylersin.`,
`**Function pointer** kulağa korkunç gelir ama fikri basit: fonksiyonlar da bellekte bir yerde durur, demek ki onların da adresi var. O adresi bir değişkende tutabilirsin.

Arabadaki sürüş modu düğmesini düşün. Eco, Normal, Sport için üç ayrı hesap fonksiyonu var. “Şu an hangisi?” bilgisini tek bir değişkende tutar, hep **onu** çağırırsın. Düğmeye basılınca yalnızca o değişken değişir.`],
y:{0:'Fonksiyon dört lastiği tek tek gezdi, 200’ün altındakileri saydı: 180 ve 190. Sonuç 2. Dizi kopyalanmadı, yerinden okundu.',3:'[[calculateTorque = ecoMode;]] satırı fonksiyonu **çalıştırmaz**, yalnızca “bundan sonra bu” der. Çalıştıran satır bir alttaki: isim + parantez.'},
o:['Diziyi verince adresi gider; boyunu ayrıca ver.','Yerel dizinin adresini döndürme, ya static yap ya parametreyle al.','İsim parantezsiz = adres, parantezli = çağrı.']},
'5.bellek':{w:['stack','heap','malloc','NULL','Flash'],a:[
`Değişkenlerin duracağı üç yer var:

- **Stack:** fonksiyonların geçici kutuları. Tabak yığını gibi: fonksiyon başlayınca üste konur, bitince alınır. Kendiliğinden temizlenir.
- **Global alan:** program boyunca duran kutular. Global ve static değişkenler.
- **Heap:** “bana şimdi yer ver” diye istediğin depo. **Geri vermek senin görevin.**`,
`Heap’in derdi ne? Otoparka her gelişinde boş yer aradığını düşün. Bazen hemen bulursun, bazen 20 dakika dolaşırsın, bazen hiç yer yoktur.

Eğlence sistemi için sorun değil. Ama fren yazılımı “bu sefer yer bulamadım” diyemez. Bu yüzden güvenlik yazılımında yerin adı baştan yazılır: [[static uint8_t buf[8];]]`],
y:{2:'Dört adım: iste, **verildi mi bak**, kullan, geri ver. İkinci adımı atlarsan çökebilirsin, dördüncüyü atlarsan bellek yavaş yavaş dolar.'},
o:['Yerel → stack, malloc → heap, static/global → sabit alan, kod → Flash.','malloc: süresi belirsiz, başarısız olabilir, belleği parçalar.','Güvenlik kodunda boyutu belli **static dizi** kullan.']},
'5.struct':{w:['struct','pointer','register'],a:[
`Bir sensörün sıcaklığı, basıncı ve durumu var. Üç ayrı değişken tutarsan on sensör için otuz değişken olur ve hangisi kimin belli değildir.

**struct** bunları tek pakete koyar: [[sensor.temp]], [[sensor.pressure]]. “Sensörün sıcaklığı” der gibi okunur.`,
`Paketten bir şey almanın iki yolu var:

- Paket **elindeyse** nokta: [[s.temp]]
- Elinde yalnızca paketin **adresi** varsa ok: [[p->temp]]

Ok aslında kısaltmadır: “p’deki adrese **git**, oradaki paketin temp’ini al.”`],
y:{2:'Çipin register’ları da bellekte yan yana duran kutulardır. Üretici onlara bir struct kalıbı giydirmiş. [[GPIOA->ODR]] demek “A kapısının paketine git, çıkış kutusunu al” demek.'},
o:['struct = ilgili bilgileri tek isimde toplamak.','Değişkense [[.]], pointer ise [[->]].','Tanımın sonunda noktalı virgül var.']},
'5.hata':{w:['segmentation fault','pointer','NULL'],a:[
`Pointer üstünde adres yazan bir kâğıttı. Peki kâğıt **boşsa** ya da üstünde **rastgele** bir numara varsa? O numaraya gidip bir şey bırakırsan ya kapı yüzüne kapanır (program çöker) ya da bir yabancının evine eşya bırakırsın (başka veri bozulur).

İkincisi daha kötüdür, çünkü kimse fark etmez.`],
y:{1:'Üç hatanın tek ilacı var: yazmadan önce sor. “Bu pointer gerçekten **bir yeri** gösteriyor mu?” ve “Bu numara dizinin **içinde** mi?”'},
o:['Üç klasik: NULL’a yazmak, başlatılmamış pointer, dizi dışı.','Pointer’a önce geçerli adres ver, dışarıdan geliyorsa [[!= NULL]] kontrol et.','Sessiz bozulma, çökmeden tehlikelidir.']},
'5.union':{w:['union','struct','little endian','CAN'],a:[
`struct’ta her üyenin **ayrı** kutusu vardı. **union**’da bütün üyeler **aynı** kutuyu paylaşır.

Ne işe yarar? Aynı baytlara iki farklı gözle bakmaya. CAN hattından veri bayt bayt gelir, sen ise onu tek bir sayı olarak kullanmak istersin. Baytları union’ın dizi tarafından koyar, sayı tarafından okursun. Hesap yapmadan birleşir.`,
`0x1234 iki bayttır: **12** ve **34**. Belleğe hangisi önce yazılır?

Bizim çiplerde **küçük olan önce**: ilk kutuya 34, ikinciye 12. Buna **little endian** denir. Tarihi gün/ay/yıl diye yazmak gibi: en küçük birim başta.`],
y:{2:'Tek bir yazma yaptık ([[messageID]]) ama iki baytı ayrı ayrı okuyabildik. Çünkü ikisi aynı yer.'},
o:['union üyeleri aynı yeri paylaşır; boyutu en büyük üyesi kadar.','Birine yazınca öteki de değişir.','Little endian: düşük bayt düşük adreste.']},
'5.enum':{w:['enum','preprocessor'],a:[
`Kodda [[if (durum == 2)]] görürsen 2’nin ne olduğunu bilemezsin. [[if (durum == FAULT)]] ise kendini anlatır. **enum** sayılara isim verir; çip için değişen bir şey yoktur, okuyan için çok şey değişir.`,
`[[#define]] ise bambaşka bir şey: Word’deki **Bul ve Değiştir**. Derleyici daha işe başlamadan, geçtiği her yere sağdaki metin **aynen** yapıştırılır.

Aynen! Hesap yapılmadan. [[SQR(1+2)]] yazınca 3’ün karesini alacağını sanırsın. Oysa metin olarak [[1+2*1+2]] olur. Çarpma önce yapıldığı için sonuç 5’tir.`],
y:{5:'İlkinde parantez yok, metin yapışınca işlem sırası bozuldu. İkincisinde her parça parantezde, sıra korunuyor. Kural: makroda **her şeyi** paranteze al.'},
o:['enum 0’dan başlar, birer artar.','#define metin yapıştırır, hesap yapmaz.','Makronun parametrelerini ve tamamını paranteze al.']},
/* ---------- Ders 6 ---------- */
'6.fonksiyon':{w:['fonksiyon','stack','overflow'],a:[
`Ders 4’te fonksiyonu gördün: isim verilmiş kod parçası. Burada üç yeni şey var:

1. **Prototype:** “Aşağıda böyle bir fonksiyon gelecek” haberi. Derleyici dosyayı yukarıdan okuduğu için önceden bilmek ister.
2. **Özyineleme (recursion):** fonksiyonun kendini çağırması.
3. **Diziyi değiştiren fonksiyon:** adres gittiği için asıl dizi değişir.`],
y:{3:'Dört kat çıktık, en üstte durduk, cevapları toplayarak indik. Her kat stack’te yer tuttu. Durma koşulu olmasa sonsuza kadar çıkar ve bellek biterdi.',5:'950, 1020, 800, 1100, 1000 dizisinde 1000’i geçenler 1000’e çekildi. Fonksiyon hiçbir şey döndürmedi; asıl diziyi yerinde düzeltti.'},
o:['Prototype sonunda noktalı virgül var.','Recursion’da **durma koşulu** şart, yoksa stack taşar.','Dizi verirsen asıl dizi değişir.']},
'6.gpio':{w:['GPIO','pin','register','pull-up','ADC'],a:[
`Çipin bacağı (pin) boş bir priz gibidir; ne işe yarayacağını sen seçersin. Seçimi register’lara yazarak yaparsın. Her pin için dört soru var:

1. **Yön ne?** Dinleyecek mi, konuşacak mı? → [[TRIS]]
2. **Dijital mi, analog mu?** → [[ANSEL]]
3. Konuşuyorsa **ne diyecek?** → [[LAT]]
4. Dinliyorsa **ne duyuyor?** → [[PORT]]`,
`Yön için ezber: **0** rakamı **O** harfine benzer → **O**utput. **1** rakamı **I** harfine benzer → **I**nput.

Bir tuzak: çip açıldığında pinler **analog** başlar. Butonu bağladın, yönü ayarladın ama hep 0 okuyorsan ANSEL’i 0 yapmayı unutmuşsundur.`],
y:{4:'Üç satır ayar, bir satır iş. Ayar: buton pini dijital giriş, LED pini çıkış. İş: “butonda ne varsa LED’e yaz.”',5:'Yazarken LAT, okurken PORT kullan. Gerisi bunun elektriksel sebebi; şimdilik kural yeter.'},
o:['TRIS: 0 = Output, 1 = Input.','LAT yaz, PORT oku.','Hep 0 okuyorsa ANSEL, rastgele okuyorsa pull-up eksik.']},
'6.adc':{w:['ADC','gerilim','sensör','register'],a:[
`Çip yalnızca sayı bilir ama sıcaklık sensörü volt verir. Arada **ADC** var: gerilimi ölçüp sayıya çevirir.

Nasıl? 0 ile 5 volt arasını eşit basamaklara böler. 8 bitlik ADC’de 256 basamak vardır (0–255). Gerilim hangi basamağa denk geliyorsa o numarayı söyler.`,
`Orantıyı bir kez kur, hep kullan:

En büyük sayı (255) → 5 V. O zaman **1 basamak = 5 / 255 ≈ 0,0196 V**.

ADC 128 okuduysa: 128 × 0,0196 ≈ **2,5 V**. Yarısı, yarısı.

10 bit ise 255 yerine 1023, 12 bit ise 4095 yaz. Gerisi aynı.`],
y:{3:'Ölçüm zaman alır. “Başla” der, bitmesini bekler, sonucu alırsın. Aynı bit hem başlatma düğmesi hem “hâlâ ölçüyorum” ışığıdır.',5:'Aynı şeyi birçok kez ölçüp ortalamasını almak, tek ölçümdeki titremeyi azaltır.'},
o:['Volt = okunan × Vref / en büyük sayı.','8 bit 255, 10 bit 1023, 12 bit 4095.','Başlat → bekle → oku. [[5.0f / 255]] yaz, [[5/255]] sıfırdır.']},
'6.timer':{w:['timer','prescaler','tick','flag','PWM','overflow'],a:[
`“Bir saniye bekle” demek için işlemciyi boşa saydırmak, yemek pişerken saate bakıp hiçbir şey yapmamaktır. **Timer** mutfak saatidir: kurarsın, o sayar, sen başka iş yaparsın.

Timer, her vuruşta 1 artan bir sayaçtır. 8 bitlikse 255’ten sonra 0’a döner ve “**başa döndüm**” diye bir bayrak kaldırır.`,
`Vuruşlar çok hızlıdır: 16 MHz, saniyede 16 milyon. 256’ya kadar saymak yalnızca 16 mikrosaniye sürer. Daha uzun ölçmek için vuruşları **seyreltiriz**. Buna **prescaler** denir: 1024 ise her 1024 vuruşta bir sayar.

Hesap hep iki adım:

1. Bir adım (tick) = prescaler / saat frekansı = 1024 / 16 MHz = **64 µs**
2. Bir tam tur = 64 µs × 256 = **16,4 ms**`,
`Taşmayı beklemek istemiyor, tam **10 ms** istiyorsan? Sayacı 0 yerine **ortadan** başlat. Kaç adım gerekiyorsa taşmaya o kadar kala: buna **preload** denir.

PIC18’de ek bir kural var: bir komut **4** osilatör vuruşu sürer. Yani tick = prescaler × 4 / Fosc. Bu 4’ü unutmak en sık yapılan hatadır.`],
y:{3:'Timer tek seferde en çok 16,4 ms ölçebiliyor. 96 ms için 6 kez dolmasını bekledik. Uzun süre = kısa süre × kaç kez.',4:'Döngü bayrağı bekliyor, bayrak kalkınca indiriyor, sayıyor. 6 olunca LED’i çevirip sayacı sıfırlıyor.'},
o:['Tick = prescaler / frekans (PIC’te × 4).','Uzun süre = taşmaları say.','Preload = 65536 − gereken adım (16 bit).','Timer işlemciyi yormaz; delay yorar.']},
'6.pwm':{w:['PWM','duty cycle','periyot','timer','debounce'],a:[
`Motoru yarı hızda döndürmek istiyorsun ama pin ya 0 ya 5 volt verebiliyor. Çare: çok hızlı aç-kapa. Zamanın yarısında açıksa motor ortalama yarım güç görür. Buna **PWM**, açık kalma oranına **duty** denir.

Bunu iki yolla yapabilirsin: programda “aç, bekle, kapat, bekle” diyerek ya da timer’a bırakarak. Birincisinin sorunu birazdan.`],
y:{1:'Program satırları sırayla çalışır. Araya 3 ms’lik bir iş koyarsan her tur 3 ms uzar. Oran da frekans da bozulur. Timer ise ayrı bir donanım, seni beklemez.',6:'Tek kötü ölçümle motoru durdurmadık, 6 kez üst üste görünce durdurduk. Buna **debounce** denir. Arada düzgün ölçüm gelirse sayaç sıfırlanır.'},
o:['PWM’i donanım (timer) üretsin.','“Kod ekleyince PWM bozuldu” → sebep: yazılım gecikmesi.','Hata sayacı: tek ölçümle karar verme, düzelince sıfırla.']},
'6.isr':{w:['interrupt','ISR','flag','polling','volatile'],a:[
`Paket bekliyorsun. İki yolun var. Her dakika kapıya bakarsın (**polling**), ya da zil takarsın ve kitabını okursun (**interrupt**).

Zil çalınca: kitaba ayraç koyarsın, kapıyı açarsın, dönüp kaldığın satırdan devam edersin. İşlemci de aynısını yapar. Kapıyı açma işini yapan fonksiyona **ISR** denir.`,
`ISR yazarken üç şey hiç unutulmaz:

1. **Zili sustur.** Bayrağı 0 yap. Yoksa kapıyı kapatır kapatmaz yine çalar.
2. **Kısa tut.** Kapıda kargocuyla sohbet etme; paketi al, dön.
3. **Not bırak.** “Paket geldi” diye bir bayrak kaldır, açma işini main yapsın. Bu bayrak [[volatile]] olmalı.`],
y:{2:'Bunların çoğunu donanım yapar. Senin yazdığın tek şey ISR’ın içi. Geri kalan (ayraç koyma, dönme) kendiliğinden.',4:'İki yarısı var. Üstte: zil çalınca ne yapılacak. Altta: zili takmak. [[INTE]] odanın düğmesi, [[GIE]] evin ana şalteri; ikisi de açık olmalı.'},
o:['Bayrağı temizlemezsen main hiç çalışmaz.','ISR kısa, parametresiz, dönüşsüz.','ISR yazıyor, main okuyorsa volatile.','İzin iki katlı: kaynağın izni + GIE.']},
'6.wdt':{w:['watchdog','reset','System Basis Chip'],a:[
`Program bir yerde takılırsa ne olur? Bilgisayarında kapatıp açarsın. Otoyolda giden arabanın fren bilgisayarını kim kapatıp açacak?

**Watchdog** bunu yapan sayaçtır. Geriye sayar. Program sağlıklıysa düzenli olarak “buradayım” deyip sayacı başa alır. Takılırsa sayaç biter ve çip yeniden başlar.`,
`“Buradayım” deme satırını ([[CLRWDT()]]) nereye koyacağın önemli.

Timer interrupt’ının içine koyarsan main donsa bile interrupt çalışmaya devam eder ve “buradayım” der. Yani bekçi uyurken düdüğü bir makine çalar. Kimse sorunu anlamaz.

Doğru yer: ana döngünün **sonu**, bütün işler bittikten sonra.`],
y:{7:'Üç bekçi tipi. İlki “hiç ses gelmezse” der. İkincisi “çok sık ya da çok geç gelirse” der. Üçüncüsü ayrıca **doğru parolayı** ister.'},
o:['Watchdog donan programı yeniden başlatır, hatayı önlemez.','Besleme ana döngünün sonunda; ISR’da değil.','Window modu çok sık beslemeyi de yakalar; otomotivde tercih edilir.','Dış watchdog daha güvenli, kendi saati var.']}
});
