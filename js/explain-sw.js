/* Cevap sonrası anlatımlar: Ders 7, 8, 9 */
EE.explain({
/* ---------- Ders 7 ---------- */
'7.0':{d:`I2C’nin amacı az tel kullanmaktır. İki hat yeter:

- **SDA**: veri buradan gider gelir
- **SCL**: saat, yani “şimdi oku” ritmi

Bütün cihazlar aynı iki tele bağlanır. Kiminle konuşulduğunu **adres** belirler.`,w:{0:'Tek telle hem veri hem saat taşınamaz.',2:'UART’ta TX, RX ve toprak sayılırsa 3 olur ama o I2C değil.',3:'4 hat SPI’dadır: SCK, MOSI, MISO, CS.'},k:'I2C 2 hat, SPI 4 hat, UART 2 hat (TX/RX), CAN 2 hat (CANH/CANL).'},
'7.1':{d:`Saat hattı olsaydı alıcı ne zaman bakacağını oradan bilirdi. UART’ta böyle bir tel yok. Bunun yerine iki taraf baştan “saniyede 9600 bit konuşacağız” diye **sözleşir**. Buna baud rate denir. Biri 9600, öteki 19200 ayarlıysa ekranda anlamsız karakterler görürsün.`,k:'UART’taki A “asynchronous”, yani ortak saat yok.'},
'7.2':{d:`CAN’de iki cihaz aynı anda farklı bit yazarsa **0 kazanır**. Bir ipi düşün: kimse çekmezse ip yukarıda durur (1, recessive). Tek bir kişi bile aşağı çekerse ip iner (0, dominant). Yukarıda durmak isteyenler bunu engelleyemez.`,w:{1:'1 recessive’dir, yani çekingen. Birisi 0 yazınca geri çekilir.',2:'İkisi de dominant olsaydı çakışmada kazanan belli olmazdı.',3:'Hızla ilgisi yok, bütün düğümler aynı hızda konuşur.'},k:'0 = dominant = kazanan. Küçük ID’nin öncelikli olması da buradan gelir.'},
'7.3':{d:`Hızlı sinyal telin ucuna varınca duvara çarpan dalga gibi **geri yansır** ve bitleri bozar. Uçlara koyulan 120 Ω direnç dalgayı yutar.

İki uçta birer tane var. Multimetreyle ölçersen ikisi paralel göründüğünden 60 Ω okursun. 120 okuyorsan biri kopmuş demektir.`,w:{1:'Pull-up direnci I2C’ye aittir.',2:'Küçük kondansatörler kristalin yanında olur.',3:'Diyot yansımayı yutmaz.'},k:'60 Ω sağlam, 120 Ω bir sonlandırma eksik.'},
'7.4':{d:`SPI’da adres yoktur. Master’dan her slave’e ayrı bir **CS** (chip select) teli gider. Öğretmenin öğrencinin omzuna dokunması gibi: kimin CS’i 0 yapıldıysa yalnızca o dinler ve cevap verir. İş bitince CS tekrar 1 yapılır.`,w:{0:'Adresle seçme I2C’nin yöntemidir.',2:'ID, CAN mesajlarında olur.',3:'Baud, UART’ın hız ayarıdır.'},k:'SPI: hızlı ama her yeni slave bir pin daha ister.'},
'7.5':{d:`Classical CAN çerçevesi küçük bir zarftır: içine en fazla **8 bayt** sığar. Kısa mesaj hattı az meşgul eder, böylece acil bir fren mesajı uzun süre beklemez.`,w:{0:'4 bayt da gönderebilirsin ama üst sınır 8.',2:'16 bayt için iki mesaj gerekir.',3:'64 bayt, yeni nesil CAN FD’nin sınırı.'},k:'Classical 8, CAN FD 64 bayt.'},
'7.6':{d:`CRC, paketin üstüne yazılan bir **kontrol toplamı** gibidir. Alıcı aynı hesabı yapar. Sonuç tutmazsa paketin bozulduğunu anlar ama **hangi bitin** bozulduğunu bilemez. O yüzden düzeltmez, atar ve yeniden gönderilmesini ister.

Hatayı bulup düzeltebilen yöntem ECC’dir.`,k:'CRC “bozuk” der. ECC “şu bit bozuk, düzelttim” der.'},
'7.7':{d:`Normalde ADC’den gelen her örneği işlemci kendi eliyle belleğe taşır. DMA bir **taşıyıcı işçidir**: “şuradan şuraya 100 tane taşı, bitince haber ver” dersin. İşlemci bu sırada motor kontrolü gibi asıl işini yapar.`,w:{1:'Bellek aynı kalır, yalnızca doldurma işini başkası yapar.',2:'CAN hızı bit zamanlamasıyla ayarlanır.',3:'DMA taşır, içeriğe bakmaz.'},k:'DMA = Direct Memory Access: işlemcisiz taşıma.'},
'7.8':{d:`Her satırda üç soru sor: **kaç cihaz, ne kadar hızlı, ne kadar uzak?**`,m:['Az pin, çok cihaz, yavaş veri. I2C’de 5 sensör de aynı iki tele bağlanır.','Tek öncelik hız. SPI hattı aktif sürer ve saat hızlıdır.','Yalnızca iki cihaz konuşuyor, saat teli bile gereksiz.','Uzun mesafe, gürültülü ortam, çok ECU. Fark sinyali ve öncelik sistemi yalnızca CAN’de var.']},
'7.9':{bw:['24FC256’nın üst 4 biti fabrikada sabit: 1010. Alt 3 bit pinlerden gelir: A2 A1 A0 = 0 1 1. Yan yana yaz: 1010 011.','7 biti hex yapmak için sağdan dörtlü ayır: 101 | 0011 → 5 | 3.','Adres bir basamak sola kayar, en sağa yön biti gelir. Yazma = 0: 1010 0110 = A6.','Okuma = 1: 1010 0111 = A7.'],k:'İlk bayt = (adres << 1) | yön. Yazma 0, okuma 1.'},
'7.10':{m:['“Dikkat, konuşmaya başlıyorum.” Bütün cihazlar kulak kesilir.','“Sana diyorum, 0x53.” Yalnızca adresi tutan devam eder.','0 = sana yazacağım, 1 = senden okuyacağım.','Slave “buradayım” der. Hat 1’de kalsaydı kimse yok demekti.','Asıl bilgi şimdi gider.','“Aldım.” Her bayttan sonra onay gelir.','“Bitti, hat boş.”'],k:'Start → adres → yön → ACK → veri → ACK → Stop. Telefon görüşmesi gibi.'},
'7.11':{d:`ACK’i her zaman **baytı alan** taraf verir. Okuma yaparken veriyi alan master’dır, yani “aldım” diyecek olan da odur.

Master son baytı alınca “tamam, başka istemiyorum” demek için ACK vermez, hattı 1’de bırakır (**NACK**). Bu bir hata değil, normal bitiştir.`,w:{1:'Sensör iki baytı da gönderdi, demek ki çalışıyor.',2:'Pull-up kopsaydı hat 1’e çıkamazdı. Burada 1 görüyoruz.',3:'Okumada bu biti sensör değil master yazar.'},k:'Yazmada slave onaylar, okumada master onaylar. Son bayta NACK normaldir.'},
'7.12':{d:`I2C hattında cihazlar teli yalnızca **aşağı** çekebilir. Yukarı çıkarma işi pull-up direncine kalır ve direnç bunu yavaş yapar: kabloyu bir kova gibi doldurur (RC süresi).

SPI’da ise sürücü teli hem aşağı hem yukarı kendi gücüyle iter. Kova yerine musluk ve pompa.`,w:{1:'I2C’de saat vardır: SCL.',2:'I2C şifreleme yapmaz.',3:'SPI’da adres diye bir şey yok.'},k:'Open-drain = yavaş yükseliş. Pull-up direnci küçültülürse hızlanır ama akım artar.'},
'7.13':{bw:['UART’ta yalnızca TX ve RX var, ortak clock teli yok.','Hat boşken 1’dir. İlk 0, “mesaj başlıyor” demektir.','1’den 0’a **düşüş** anı alıcının kronometresini başlatır.','Kenarlarda sinyal hâlâ değişiyor olabilir. En güvenli yer bitin ortası.','Sonda hat yeniden 1 olmalı. Olmazsa “framing error” verilir, genelde baud uyuşmuyordur.'],k:'Boş = 1, start = 0, 8 veri biti, stop = 1.'},
'7.14':{d:`8N1 demek: 8 veri biti, parity yok, 1 stop biti. Başta bir de **start** biti var. Yani 1 bayt için hatta 1 + 8 + 1 = **10 bit** gider.

Saniyede 9600 bit gidiyorsa 10 bit = 10 / 9600 s = 0,00104 s = **1,04 ms**.`,w:{0:'0,83 yalnızca 8 veri biti sayılınca çıkar.',2:'9600 sayısını doğrudan süreye çevirmek olmaz.',3:'0,104 ms tek bir bitin süresi.'},k:'8N1’de bir bayt = 10 bit.'},
'7.15':{m:['Mesajın **içeriğini** hazırlar: ID, uzunluk, veri, CRC. Mantık işi.','0 ve 1’i telin anlayacağı **gerilimlere** çevirir. Elektrik işi.','Hattın iki ucundaki dirençler, dalganın geri dönmesini önler.','Hızlı ve yavaş ağlar arasında tercüman gibi mesaj taşır.'],k:'Controller mektubu yazar, transceiver postalar.'},
'7.16':{d:`ID’ler ikilik olarak en baştaki bitten gönderilir ve 0 dominant olduğu için kazanır. Bu, “**sayısı en küçük olan** kazanır” demektir.

0x0F0 = 240, 0x120 = 288, 0x300 = 768. En küçüğü **0x0F0**. Kaybedenler hiçbir şey bozulmadan susar ve sırasını bekler.`,w:{0:'288, 240’tan büyük.',2:'768 en büyüğü, yani en düşük öncelikli.',3:'Bağlanma sırasının önemi yok, ID’ye bakılır.'},k:'Küçük ID = yüksek öncelik.'},
'7.17':{d:`Arbitration sırasında herkes aynı anda konuşur ve hattı dinler: “Ben 1 yazdım ama hat 0, demek ki kaybettim.” Bunun için sinyalin hattın **öbür ucuna gidip dönmesi** gerekir, yani bit yeterince uzun sürmeli.

Kazanan belli olunca yalnızca bir kişi konuşur. Artık kimseyi beklemeye gerek yok, veri kısmında hız artırılabilir.`,w:{1:'CRC hızdan bağımsız bir hesaptır.',2:'CAN FD transceiver’ları veri fazında çok daha hızlı çalışır.',3:'DLC uzunluk bilgisidir, hız sınırı koymaz.'}},
'7.18':{d:`DBC satırını parçala: [[8|16@1+]]

- **8**: veri 8. bitten başlıyor. Bir bayt 8 bit, yani 0. bayt bitti, **1. bayttayız**.
- **16**: 16 bit uzunluğunda = 2 bayt. O hâlde **1 ve 2. baytlar**.
- @1: little-endian, +: işaretsiz.`,w:{0:'0’dan başlasaydı [[0|16]] yazardı.',2:'8 bit numarası, bayt numarası değil.',3:'2. bayttan başlasaydı [[16|16]] yazardı.'},k:'Bayt no = başlangıç biti / 8.'},
'7.19':{d:`CAN bilgiyi iki telin **farkıyla** taşır. Teller sarılı olunca ikisi hep aynı yerden geçer ve dışarıdan gelen gürültü ikisine de aynı miktarda biner.

Örnek: 3,5 V ve 1,5 V, fark 2 V. İkisine de 1 V gürültü ekle: 4,5 ve 2,5. Fark hâlâ **2 V**. Alıcı gürültüyü hiç görmez.`,w:{1:'Sarmak hızı artırmaz, güvenilirliği artırır.',2:'Akımla ilgisi yok.',3:'Renkler yalnızca montaj kolaylığı içindir.'},k:'Fark (differential) sinyali + twisted pair = gürültüye dayanıklılık.'},
'7.20':{m:['Eski turun “bitti” işareti silinir, yoksa bu tur bitmiş sanılır.','Taşıyıcı işçi kapıya geçer, bekler.','Artık örnekler gelmeye başlar, işçi hazır.','Asıl kazanç burada: işlemci boş beklemez.','“100 tane taşındı” haberi interrupt’la gelir.','Veri tamam olduğuna göre güvenle işlenir.']},
'7.21':{d:`CRC, ikilik **bölme** yapıp kalanı bulmaktır. Çıkarma yerine XOR kullanılır (aynıysa 0, farklıysa 1). Polinomu her seferinde baştaki 1’in altına hizala:

- [[1101000]] XOR [[1011000]] = [[0110000]]
- [[0110000]] XOR [[0101100]] = [[0011100]]
- [[0011100]] XOR [[0010110]] = [[0001010]]
- [[0001010]] XOR [[0001011]] = [[0000001]]

Son 3 basamak kalan: **001**.`,bw:['Kaç sıfır? Polinom uzunluğu − 1 = 4 − 1.','Verinin sonuna 3 sıfır eklenir: kalana yer açılır.','Bölmeden kalan son 3 bit.','Eklediğin sıfırların yerine kalanı yaz.','Bozulma yoksa bölme tam çıkar.'],k:'Sıfır ekle → XOR’la böl → kalanı sona yaz → alıcıda kalan 0 olmalı.'},
'7.22':{bw:['Her hex rakamı 4 bit: 6 = 110, 4 = 0100, 7 = 0111. (11 bit olduğu için en baştaki 0 yazılmaz.)','6 = 110, F = 1111, F = 1111.','Soldan karşılaştır: 1=1, 1=1, 0=0, sonra A’da 0, B’de 1. İlk fark 4. bitte.','Farkın olduğu yerde 0 yazan kazanır. A 0 yazmış.'],k:'Alt alta yaz, soldan ilk farkı bul, 0 yazan kazanır.'},
'7.23':{d:`CAN’de ID yalnızca isim değil, **öncelik sırasıdır**: küçük ID önce geçer. Ekip bunu düşünmeden dağıtmış. Ambulans kuyruğun sonunda, müzik kamyonu en önde.

Doğrusu, güvenlik mesajlarına en küçük ID’leri vermek.`,fix:`#define ID_AIRBAG_CRASH     0x010  // en kucuk: en once gider
#define ID_BRAKE_PRESSURE   0x050
#define ID_ENGINE_RPM       0x120
#define ID_SEAT_POSITION    0x600
#define ID_RADIO_VOLUME     0x7F0  // en sonda beklesin`,k:'ID dağıtırken sor: “Hat doluyken önce hangisi gitmeli?”'},
'7.24':{d:`Sıra hep aynı: mesajı bul → baytları birleştir → factor ile çarp.`,bw:['2 × 16² = 2 × 256. DBC’de mesajlar onluk sayıyla yazılır.','Little-endian: ilk gelen bayt (D0) küçük kısım. Bu yüzden 07 önce, D0 sonra yazılır.','7 × 256 + 208 = 1792 + 208.','2000 × 0,05 (DBC’deki factor) + 0.','16. bit = 2. baytın ilk biti. O bayt 0x01, yani bit 1: frene basılmış.'],k:'Fiziksel değer = ham × factor + offset.'},
'7.25':{k:'CS = 0 → komut → adres → dummy gönderip veriyi al → CS = 1.'},
'7.26':{d:`Elle yaptığın bölmenin aynısı: baştaki bit 1 ise polinomu onun altına getir ve XOR’la, sonra bir sağdaki bite geç. Döngü 11’den 4’e iner, çünkü 8 bit veri + 4 sıfır = 12 bit ve son 4 bit kalan için ayrılmıştır.`,k:'“Baştaki bit 1 mi? XOR’la. Değilse geç.” CRC’nin tamamı bu.'},
'7.27':{d:`Kod bir iş bölümü anlatır: DMA taşır, işlemci [[control_loop_step()]] ile kontrol yapar, interrupt “bitti” der. Bayrak ISR’da yazılıp main’de okunduğu için yine [[volatile]] şart.`,k:'DMA üç bilgi ister: nereden, nereye, kaç tane.'},
'7.28':{k:'İki baytı birleştir: [[(yüksek << 8) | düşük]]. Sonra factor ile çarp. Eksi olabilen değerde işaretli tipe çevir.'},
'7.29':{k:'Okumada son bayta NACK ver, sonra Stop. Hata yolunda da Stop göndermeyi unutma, yoksa hat kilitli kalır.'},
'7.30':{d:`Formülü n için çöz: baud = Fosc / (4 · (n + 1)) → n = Fosc / (4 · baud) − 1.

8 000 000 / 38 400 = 208,3 → 1 çıkar: **207**.`,w:{0:'51, bölen 16 olduğunda (BRG16 = 0) doğrudur. Bu ayarda yaklaşık 38 400 baud verir.',2:'103, yaklaşık 19 200 baud verir.',3:'12, yaklaşık 154 000 baud verir.'},k:'Önce BRG16 ve BRGH’ye bak: bölen 4 mü, 16 mı? n ona göre değişir.'},
/* ---------- Ders 8 ---------- */
'8.0':{d:`Eskiden her araba yazılımı tek bir çipe göre yazılırdı. Çip değişince her şey baştan yazılırdı. AUTOSAR araya **standart katmanlar** koyar. Uygulama “sıcaklık kaç?” diye sorar, hangi çipten okunduğunu bilmez.

Telefon şarjındaki USB-C gibi: fiş standart olunca hangi marka olduğu önemini kaybeder.`,w:{1:'Tam tersi, katmanlar kod miktarını artırabilir. Kazanç taşınabilirliktir.',2:'AUTOSAR bir dil değil, mimari. Kod yine çoğunlukla C.',3:'İşletim sistemi AUTOSAR’ın içinde, BSW’de yer alır.'},k:'Tek cümle: “Uygulama donanımı bilmez, bu yüzden başka çipe taşınır.”'},
'8.1':{d:`Üç büyük parça var: üstte uygulama (**ASW**), altta donanım işleri (**BSW**), arada **RTE**. Uygulama aşağıyla konuşmak için hep RTE’den geçer. Garson gibi: müşteri mutfağa girmez, siparişi garsona verir.`,w:{0:'MCAL en alttadır, yalnızca register’larla uğraşır.',2:'VFB tasarım aşamasındaki hayalî hattır, çalışan araçta yoktur.',3:'DCM teşhis isteklerine cevap veren modüldür.'},k:'ASW ↔ **RTE** ↔ BSW.'},
'8.2':{d:`Register’lar çipten çipe değişir. Bu yüzden onlara dokunan kod **tek bir yerde** toplanır: MCAL. Çip değişince yalnızca bu katman değişir.

Adı da söylüyor: Microcontroller Abstraction Layer, yani mikrodenetleyiciyi saklayan katman.`,w:{0:'ASW’nin register’a dokunması yasak. Bütün fikir bu.',1:'RTE mesaj taşır, donanıma dokunmaz.',3:'Services; bellek, haberleşme, işletim sistemi gibi hizmetler sunar.'},k:'Register = MCAL.'},
'8.3':{d:`VFB (Virtual Functional Bus) tasarımcının kâğıt üstündeki haritasıdır: “hangi parça hangisiyle konuşacak?”. O aşamada hangi ECU’da duracakları bile belli değildir. Araç üretildiğinde bu hayalî bağlantıları gerçekte **RTE ve BSW** kurar.`,k:'V = Virtual. Sanal olan şey ECU’nun içinde bulunmaz.'},
'8.4':{d:`İki konuşma biçimi var:

- **Sender-Receiver**: biri panoya yazar, isteyen okur. “Hız = 80.” → **veri**
- **Client-Server**: biri diğerinden iş ister. “LED’i yak!” → **hizmet**`,w:{1:'Hizmet isteyen Client-Server’dır.',2:'Portlar yazılım kavramıdır, elektrik taşımaz.',3:'Kod taşınmaz, yalnızca değerler taşınır.'},k:'İsim taşıyorsa (hız, sıcaklık) sender-receiver; fiil ise (yak, kilitle) client-server.'},
'8.5':{d:`Register adları çipe özeldir. Uygulamanın içinde [[PORTB = 1]] gibi satırlar varsa, başka markanın çipinde bu satırların hiçbiri anlamlı olmaz. Araya bir **soyutlama katmanı** konsaydı yalnızca o katman değişirdi.`,w:{1:'Haberleşme hızı, kodun çipe bağımlı olmasını açıklamaz.',2:'RTOS görevleri paylaştırır, register bağımlılığını çözmez.',3:'Simulink kullanmak da kullanmamak da tek başına sebep değil.'},k:'“MCU değişince her şey baştan” → sebep: soyutlama yok. Çözüm: MCAL + RTE.'},
'8.6':{m:['Uygulama yalnızca **ne yapılacağını** bilir: karar verir.','Aşçı ile mutfak tesisatı birbirini görmez, garson taşır.','En altta, görünmeyen ama her şeyin üstünde durduğu gerçek donanım işi.','Daha bina yokken çizilen plan. Restoran açılınca plan duvarda asılı durmaz.']},
'8.7':{m:['Önce “hangi parçalar var, ne konuşuyorlar” çizilir.','Daha ECU yokken mantık denenir, hata ucuzken bulunur.','Artık “bu parça hangi kutuda çalışsın?” sorusu cevaplanır.','Kâğıttaki oklar gerçek fonksiyon çağrılarına ve CAN mesajlarına dönüşür.'],k:'Modelle → sanal test et → ECU’lara dağıt → gerçek iletişim.'},
'8.8':{d:`Fonksiyonun **önekine** bak, katmanı ele verir.`,m:['[[Adc_]], çipin ADC’sine doğrudan dokunan sürücü.','“Yağ sıcaklığı” diyor, hangi ADC kanalı olduğunu saklıyor. Kartı bilir, uygulamayı bilmez.','[[Rte_]] ile başlayan her çağrı uygulamanın kapıdan geçişidir.','Hangi iş ne zaman çalışacak, onu yönetir.'],k:'Adc_/Dio_/Pwm_ → MCAL, EcuAb_ → ECU Abstraction, Rte_ → RTE.'},
'8.9':{d:`Yukarıdan aşağı, “karar”dan “donanım”a doğru inersin.`,m:['En üstte: aracın ne yapacağına karar veren kod.','Uygulamayı alt kattan ayıran tek kapı.','İşletim sistemi, bellek, haberleşme, teşhis hizmetleri.','“Hangi pine bağlı?” bilgisini saklar.','En altta, register’lara dokunan sürücüler.','Yanda dikey durur: çok hızlı ya da özel donanım işleri katmanları atlayıp doğrudan iner.'],k:'ASW → RTE → Services → ECU Abstraction → MCAL → donanım. CDD yandan iner.'},
'8.10':{d:`SWC yalnızca “bana hızı ver” der. Hızın aynı ECU’dan mı yoksa CAN’den mi geldiğini **bilmez**. Taşınınca RTE yeniden ayarlanır, uygulama satırı aynı kalır.`,w:{1:'CAN ID’leri BSW konfigürasyonundadır, SWC kodunda değil.',2:'Register adresi SWC’de zaten yoktur.',3:'Çağrılar aynı kalır, arkalarındaki yol değişir.'},k:'“SWC taşındı, ne değişir?” → Uygulama kodu hiç, RTE/BSW ayarı evet.'},
'8.11':{d:`Bugün hızlı çalışıyor olabilir. Ama o register adı yalnızca **bu çipte** var. Yarın çip değişince uygulamayı baştan yazarsın. Ayrıca bilgisayarda ADC olmadığı için kodu donanımsız test edemezsin.`,w:{1:'Doğrudan erişim kodu genelde kısaltır. Sorun uzunluk değil.',2:'RTE bozulmaz, atlanmış olur.',3:'CAN’in bununla ilgisi yok.'},k:'Kısayolun bedeli: taşınabilirlik ve test edilebilirlik.'},
'8.12':{d:`SWC uygulamadır, yalnızca RTE’yi tanımalı. Projede ise SWC içinden [[Dio_…]] ve [[Uart_…]] çağrılıyor. Bunlar MCAL fonksiyonları. Garsonu atlayıp mutfağa girmek gibi.`,w:{1:'RTE’den okumak tam da doğru yöntem.',2:'SchM’nin işi zaten sırayla çağırmak.',3:'RTE değerleri tutar, bu normaldir.'},k:'SWC içinde Dio_, Adc_, Uart_ gördüysen: katman ihlali.'},
'8.13':{d:`Üç cümlelik iskelet kullan:

1. **Sebep:** uygulama register’a doğrudan bağlıydı.
2. **AUTOSAR’da:** ASW yalnızca RTE’yi görür, register yalnızca MCAL’dadır.
3. **Sonuç:** çip değişince MCAL değişir, ASW aynı kalır.

Katman **adlarını** yazmak puanı getiren kısımdır.`},
'8.14':{d:`Önce fiilleri say: **oku**, **karar ver**, **uygula**. Her fiil bir SWC olur. Sonra aralarına ok çiz: mesafe → karar → fren isteği. Veri akıyorsa sender-receiver, “şunu yap” deniyorsa client-server de.`},
'8.15':{m:['Gerçek dünya: birkaç voltluk bir gerilim.','Gerilim sayıya çevrilir, örneğin 612. Henüz anlamı yok.','612 → 85 °C. Sayı anlam kazanır.','Değer kapıya konur, uygulama buradan alır.','“85 °C fazla, fanı aç.”'],k:'Volt → sayı → fiziksel değer → port → karar.'},
/* ---------- Ders 9 ---------- */
'9.0':{d:`Gerçek zamanlı “çok hızlı” demek değildir, “**sözünde duran**” demektir. Hava yastığı 30 ms içinde açılmalı. 5 ms’de de açılsa olur ama bazen 5, bazen 200 ms olursa sistem işe yaramaz.

Son teslim süresine **deadline** denir.`,w:{0:'Hızlı bilgisayar da bazen donabilir. Garanti yoksa gerçek zamanlı değildir.',2:'İnternetle ilgisi yok.',3:'Tek çekirdekli bir PIC de gerçek zamanlı olabilir.'},k:'Gerçek zamanlı = zamanında ve öngörülebilir.'},
'9.1':{d:`vTaskDelay “beni 500 ms sonra uyandır” demektir. Görev uykuya geçer (**Blocked**) ve işlemciyi başkalarına bırakır. Süre dolunca kendiliğinden Ready olur.

Boş döngüyle beklemekten farkı bu: bekleyen görev işlemciyi meşgul etmez.`,w:{0:'Running o an çalışan görevdir. Bekleyen çalışmaz.',2:'Suspended’dan yalnızca birisi [[vTaskResume]] derse çıkılır, süreyle çıkılmaz.',3:'Silinmez, geri dönecek.'},k:'Bir şey **bekliyorsa** Blocked, birisi **durdurduysa** Suspended.'},
'9.2':{d:`Mutex tek anahtarlı tuvalet gibidir. Anahtarı kim aldıysa **o** geri verir. Başkası senin yerine kapıyı açamaz. Bu kurala sahiplik (ownership) denir.`,w:{0:'Herkes verebilseydi içeridekini koruyamazdı. Bu serbestlik semaphore’da vardır.',2:'Scheduler anahtarlara karışmaz.',3:'ISR’da mutex kullanılmaz, çünkü ISR bir görev değildir ve bekleyemez.'},k:'Mutex’in sahibi var, semaphore’un yok.'},
'9.3':{d:`İşlemci hiçbir zaman “hiçbir şey” yapamaz, mutlaka bir komut çalıştırır. Bütün görevler uykudaysa FreeRTOS kendi oluşturduğu en düşük öncelikli (0) **Idle task**’ı çalıştırır. Bu görev silinen görevlerin belleğini temizler, istenirse güç tasarrufuna geçer.`,w:{1:'Scheduler başladıktan sonra main’e dönülmez.',2:'CPU kendiliğinden kapanmaz.',3:'Watchdog bir donanım sayacıdır, görev değildir.'},k:'Boş zaman = Idle task.'},
'9.4':{d:`FreeRTOS’ta sayı büyüdükçe önem artar. Priority 3 hazır olduğu anda 1’in elinden işlemciyi alır. Buna **preemption** denir.

Dikkat: CAN’de tam tersi, küçük ID önceliklidir. Sınavda ikisini karıştırmak kolay.`,k:'FreeRTOS: büyük sayı önce. CAN: küçük sayı önce.'},
'9.5':{m:['Anahtarı al. Başkasındaysa bekle.','Artık içeride yalnızsın, güvenle değiştir.','İşin biter bitmez anahtarı bırak.','Uykuya **anahtarsız** geç. Elinde anahtarla uyursan herkes kapıda bekler.'],k:'Take → iş → Give → sonra bekle.'},
'9.6':{d:`Kendine sor: **koruma** mı, **haber** mi, **veri** mi, **sayı** mı?`,m:['Ortak bir şeyi korumak: aynı anda tek kişi.','“Oldu, uyan!” Yalnızca haber, içinde veri yok.','Değerin kendisi taşınacak, sırası da korunacak.','3 park yeri olan otopark: sayaç 3’ten geriye iner, 0’da bekletir.'],k:'Koru → mutex, haber ver → binary semaphore, veri taşı → queue, say → counting semaphore.'},
'9.7':{bw:['Saniyede 1000 vuruş varsa her vuruş 1000 ms / 1000 = 1 ms.','250 ms / 1 ms = 250 vuruş.','Saniyede 100 vuruş varsa her vuruş 1000 / 100 = 10 ms.','250 ms / 10 ms = 25 vuruş.','Çıplak 500, “500 vuruş” demek: 500 × 10 ms.'],k:'vTaskDelay tick ister, ms değil. Hep [[pdMS_TO_TICKS()]] yaz.'},
'9.8':{d:`[[counter++]] tek satır ama işlemci için **üç adım**: oku, 1 ekle, geri yaz. Araya öteki görev girerse:

1. Task1 okur: 5
2. Task2 de okur: 5
3. Task1 yazar: 6
4. Task2 yazar: 6 (7 olmalıydı)

Bir artış kayboldu. Buna **race condition** denir.`,w:{1:'Derleyici doğru kod üretir, sorun zamanlamada.',2:'5 gibi küçük bir sayıda taşma olmaz.',3:'Tick hızı sorunu sıklaştırabilir ama sebep o değil.'},k:'İki görev aynı değişkeni değiştiriyorsa mutex koy.'},
'9.9':{k:'Tip → Create → Take → iş → Give → Delay → Start. Bu sırayı kâğıda ezbere yazabiliyor olmalısın.'},
'9.10':{d:`Mutex’ten farkına dikkat et: burada bir görev **veriyor**, öteki **alıyor**. Kapı zili gibi: Task1 zile basar (Give), Task2 zili bekler (Take) ve duyunca LED’i çevirir. Task2 beklerken hiç işlemci harcamaz.`,k:'Semaphore: Give bir görevde, Take başka görevde. Mutex: ikisi de aynı görevde.'},
'9.11':{d:`Bir görevi dışarıdan durdurmak için elinde onun **kumandası** olmalı. Kumanda TaskHandle_t’dir ve xTaskCreate’in son parametresiyle alınır. Kumandaya bir şey yazılacağı için adresi verilir: [[&motorHandle]].

Denetçinin önceliği yüksek olmalı, yoksa motor görevi ona sıra vermeyebilir.`,k:'Durdur 150’de, başlat 100’de: arada boşluk bırakmak sürekli aç-kapa yapmayı önler (hysteresis).'},
'9.12':{d:`Satır 5: [[continue]] döngünün başına atlar, alttaki Give’e **hiç uğramaz**. Anahtar cebinde kaldı. Bir sonraki turda kendi elindeki anahtarı bekler ve sonsuza dek kilitlenir.

Satır 12: Kilit yalnızca herkes kullanırsa işe yarar. Task2 pencereden giriyor.`,fix:`void vTask1(void *pvParameters) {
  for (;;) {
    xSemaphoreTake(xMutex, portMAX_DELAY);
    if (sharedCounter < 100) sharedCounter++;
    xSemaphoreGive(xMutex);             // her yolda verilir
    vTaskDelay(pdMS_TO_TICKS(500));
  }
}
void vTask2(void *pvParameters) {
  for (;;) {
    xSemaphoreTake(xMutex, portMAX_DELAY);
    sharedCounter++;
    xSemaphoreGive(xMutex);
    vTaskDelay(pdMS_TO_TICKS(1000));
  }
}`,k:'Take ile Give arasında [[continue]], [[return]], [[break]] görürsen alarm çalsın.'},
'9.13':{d:`[[vTaskStartScheduler()]] kontrolü görevlere devreder ve **geri dönmez**. Altındaki satıra gelinmişse bir şeyler ters gitmiş demektir: genelde Idle task için yer kalmamıştır.

Bu yüzden oraya “motoru kapat, hata lambasını yak” gibi güvenli duruş kodu yazılır.`,w:{1:'Her tick’te çalışan şey scheduler’ın kendisidir, bu satır değil.',2:'Bütün görevler uykudaysa Idle task çalışır.',3:'main artık çalışmaz, paralellik yok.'},k:'Bu satırın altı = “başlatamadım” köşesi.'},
'9.14':{d:`Son parametre “yer yoksa ne kadar bekleyeyim?” demek. **0** = hiç bekleme. Kuyruk doluysa fonksiyon hemen “olmadı” der ([[pdPASS]] dönmez) ve verin kuyruğa girmez.

Kodun hata vermeden devam eder. Dönen değere bakmazsan veri kaybını hiç fark etmezsin.`,w:{1:'Sonsuz bekleme için [[portMAX_DELAY]] yazılmalıydı.',2:'xQueueSend eskiyi silmez. Üstüne yazan [[xQueueOverwrite]]’tır.',3:'Çökmez, sessizce kaybeder.'},k:'xQueueSend’in sonucunu hep kontrol et: [[if (… != pdPASS)]].'},
'9.15':{d:`[[xSemaphoreCreateBinary()]] **boş** bir kutu verir, içinde jeton yok. Take jeton bekler, bu yüzden biri Give yapana kadar uyur.

Mutex ise tam tersi: **dolu** (alınabilir) doğar. Binary semaphore’u kilit gibi kullanıp başta Give yapmayı unutmak, bütün görevlerin sonsuza dek beklemesine yol açar.`,w:{0:'Hemen geçen, mutex’in ilk Take’idir.',2:'Hata vermez, bekler. Timeout koyduysan süre sonunda [[pdFALSE]] döner.',3:'Türü değişmez.'},k:'Binary semaphore boş doğar, mutex dolu doğar.'},
'9.16':{m:['Görevi listeye yazar. Henüz çalıştırmaz.','Düğmeye basar, listedeki görevler sırayla çalışmaya başlar.','Kuyrukta veri yoksa uyur, gelince verdiğin değişkene kopyalar.','Süre vermeden durdurur. Yalnızca vTaskResume geri getirir.']},
'9.17':{d:`Aynı görev kodunu iki kez kullanıyoruz, yalnızca hızları farklı. Hızı **adresle** gönderiyoruz. pvParameters “ne olduğu belli olmayan adres” (void *) olduğundan önce tipini söylemek, sonra içine bakmak gerekir: [[*(TickType_t *)pvParameters]].

fastDelay ve slowDelay global. Yerel olsalardı görev okuduğunda yerlerinde olmayabilirlerdi.`,k:'Göreve parametre: göndermede [[&deger]], almada [[*(Tip *)pvParameters]].'},
'9.18':{k:'Queue’ya verinin **adresini** verirsin, o kopyalar. Oluştururken iki soru: kaç tane, tanesi kaç bayt?'},
'9.19':{k:'Güvenli alıcı: sınırlı bekle → geldi mi? → makul mü? → değilse güvenli değer yaz ve hata bayrağını kaldır.'},
'9.20':{k:'Give yalnızca Take **başarılıysa** yapılır. Bu yüzden Give, if’in içinde durur.'},
'9.21':{d:`Olayları sırayla oynat: görev kaydedildi → scheduler başladı → görev q’ya yazmaya çalıştı → ama q **daha oluşturulmadı**. Oluşturma satırına hiç gelinmeyecek.

Ayrıca queue değerin kendisini değil, **nerede durduğunu** ister ([[&v]]).`,fix:`QueueHandle_t q;
void vSend(void *p) {
  uint16_t v = 0;
  for (;;) {
    v++;
    if (xQueueSend(q, &v, pdMS_TO_TICKS(10)) != pdPASS) {
      queueError = true;
    }
    vTaskDelay(pdMS_TO_TICKS(100));
  }
}
int main(void) {
  q = xQueueCreate(5, sizeof(uint16_t));   // once kuyruk
  xTaskCreate(vSend, "S", 128, NULL, 1, NULL);
  vTaskStartScheduler();                   // en son
}`,k:'main’de sıra: queue/mutex oluştur → görevleri oluştur → scheduler’ı başlat.'}
});
