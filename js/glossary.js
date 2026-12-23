/* Sözlük: metinde geçen terimler dokununca açılır.
   Satır: Terim | başka yazılışları (sonunda * varsa Türkçe ek alabilir) | sade tanım | benzetme ya da örnek */
(function(){
'use strict';
EE.G=`
ECU|ECU'lar,ECU’lar,Electronic Control Unit|Electronic Control Unit. Arabanın içindeki küçük, kapalı bilgisayar kutusu. Tek bir işi yönetir: motoru, freni, camı.|Bir binadaki görevliler gibi: biri kapıya, biri asansöre bakar. Bir arabada onlarca ECU vardır.
MCU|mikrodenetleyici*,microcontroller,mikroişlemci*|Microcontroller. ECU kutusunun içindeki çip. İşlemcisi, belleği ve dışarıya açılan bacakları tek parçada.|ECU bir ofisse MCU içindeki çalışandır.
CPU|işlemci çekirdeği*|Çipin komutları tek tek çalıştıran kısmı. Toplar, karşılaştırır, taşır.|Mutfaktaki aşçı: tarifi satır satır uygular.
sensör|sensör*,sensor|Gerçek dünyadaki bir şeyi (sıcaklık, hız, basınç) elektriğe çeviren parça.|Arabanın gözü ve kulağı.
aktüatör|aktüatör*,actuator|Elektrik komutunu harekete çeviren parça: motor, röle, enjektör, valf.|Arabanın eli ve kolu.
pin|pin*,GPIO pini|Çipin dışarıya uzanan metal bacağı. Üzerindeki gerilim ya düşüktür (0) ya yüksek (1).|Prizdeki deliğin çipteki karşılığı: kablo buraya bağlanır.
GPIO|General Purpose Input/Output|Ne iş yapacağını senin seçtiğin genel amaçlı pin. Giriş de olabilir, çıkış da.|İstersen kapı zili, istersen lamba bağladığın boş bir buat.
register|register*,registerler*|Çipin içinde, donanımı ayarlayan özel bellek hücresi. İçindeki her bit bir düğme gibidir.|Elektrik panosu: 8 şalterli bir kutu. Şalteri kaldırırsan bir şey açılır.
bit|bit*|Tek bir 0 ya da 1. Bilgisayardaki en küçük bilgi.|Bir ışık anahtarı: ya açık ya kapalı.
bayt|bayt*,byte,byte*|Yan yana 8 bit. 0 ile 255 arasında bir sayı tutar.|8 anahtarlı bir pano.
hex|hexadecimal,onaltılık|Sayıyı 16’lık düzende yazmak. 0x ile başlar. Bir hex rakamı tam 4 bit eder.|0x1F = ikilik 0001 1111 = onluk 31.
RAM|RAM*|Program çalışırken değişkenlerin durduğu bellek. Elektrik gidince silinir.|Çalışma masanın üstü: akşam toplanır.
Flash|flash bellek*,Flash*|Programın kendisinin yazılı olduğu kalıcı bellek. Elektrik gitse de durur.|Kitaplıktaki tarif kitabı.
NVM|non-volatile memory,NvM,EEPROM|Elektrik gidince de silinmeyen küçük kayıt alanı. Arıza kayıtları, ayarlar burada durur.|Arabanın günlüğü.
firmware|firmware*|Çipin içine yüklenen yazılım.|Çamaşır makinesinin içindeki program.
compiler|derleyici*,compiler*|Yazdığın C metnini çipin anladığı 0 ve 1’lere çeviren program.|Türkçe mektubu Japoncaya çeviren tercüman.
linker|linker*|Ayrı ayrı çevrilmiş parçaları tek programda birleştiren araç.|Bölümleri ayrı yazılmış kitabı ciltleyen kişi.
preprocessor|preprocessor*|Derleyiciden önce çalışıp # ile başlayan satırları işleyen basit “bul ve değiştir” aracı.|Word’deki Bul ve Değiştir.
object file|object file*|Tek bir C dosyasının makine koduna çevrilmiş, ama henüz birleştirilmemiş hâli.|Yapbozun hazır ama takılmamış parçası.
debugger|debugger*|Çalışan programı istediğin satırda durdurup değişkenlere bakmanı sağlayan araç.|Filmi durdurup kareye bakmak.
fonksiyon|fonksiyon*|İsim verilmiş kod parçası. İsmini yazınca içindekiler çalışır.|Tarif kartı: “kek yap” dersin, karttaki adımlar uygulanır.
parametre|parametre*,argüman*|Fonksiyona dışarıdan verdiğin bilgi.|“Kek yap, **4 kişilik**” derken 4.
değişken|değişken*|İçinde bir değer duran, ismi olan bellek kutusu.|Üstünde “hız” yazan kutu, içinde 90 var.
overflow|overflow*,taşma*|Sayının, tutulduğu kutuya sığmayıp başa dönmesi.|999.999’dan sonra 000.000 gösteren kilometre sayacı.
maske|maske*,mask|Hangi bitlere dokunacağını gösteren 0-1 kalıbı.|Boya yaparken yapıştırdığın bant: yalnızca açık yer boyanır.
pointer|pointer*,pointer’lar|Değer değil, bir değişkenin **adresini** tutan değişken.|Evin kendisi değil, üstünde adres yazan kâğıt.
struct|struct*|Birbiriyle ilgili değişkenleri tek paket yapan yapı.|Kimlik kartı: isim, numara, tarih bir arada.
union|union*|Üyeleri aynı bellek yerini paylaşan yapı. Aynı bitlere farklı gözle bakarsın.|Tek oda: bazen salon, bazen yatak odası.
enum|enum*|Sayılara isim verme yolu. 0, 1, 2 yerine OFF, ON, FAULT.|Forma numarası yerine oyuncunun adı.
stack|stack*|Fonksiyonların geçici değişkenlerinin durduğu bellek. Fonksiyon bitince boşalır.|Üst üste konan tabaklar: en son konan ilk alınır.
heap|heap*|Program çalışırken malloc ile istediğin yerin ayrıldığı bellek.|Sıra bekleyip yer aradığın otopark.
malloc|malloc*|Çalışma anında “bana şu kadar bayt ver” diyen fonksiyon. Yer yoksa NULL döner.|Restorana rezervasyonsuz gitmek.
NULL|NULL*|“Hiçbir yeri göstermiyor” anlamındaki pointer değeri.|Üstünde adres yazmayan zarf.
segmentation fault|segfault|Program, kendisine ait olmayan bir belleğe dokunduğu için durdurulur.|Başkasının evine girmeye çalışmak.
volatile|volatile*|Derleyiciye “bu değişkeni başka biri de değiştirebilir, her seferinde bellekten yeniden oku” der.|Kapıdaki nota sabah bir kez değil, her geçişte bakmak.
static|static*|Fonksiyon içindeki değişken, fonksiyon bitse de değerini korur.|Otel odasındaki kâğıt değil, lobideki kasa.
timer|timer*,zamanlayıcı*|Çipin içinde kendi kendine sayan sayaç. Süre ölçer, zamanı gelince haber verir.|Mutfak saati: kurarsın, sen başka iş yaparken o sayar.
prescaler|prescaler*|Timer’a giden vuruşları seyrelten bölücü. 1:8 ise her 8 vuruşta bir sayar.|Her saniye değil, her 8 saniyede bir çizik atmak.
preload|preload*|Timer’ın saymaya 0 yerine başlayacağı sayı. Süreyi kısaltmak için yazılır.|10 dakikalık kum saatini yarısı dolu çevirmek.
tick|tick*|Sayacın tek bir adımı. RTOS’ta genelde 1 ms.|Saniye ibresinin bir “tık”ı.
clock|clock*,osilatör*|Çipin kalp atışı. Her vuruşta işlemci bir adım ilerler.|Kürekçilere tempo veren davul.
interrupt|interrupt*,kesme*|Bir olay olunca donanımın işlemciyi durdurup özel bir fonksiyona göndermesi.|Kitap okurken kapı zilinin çalması.
ISR|Interrupt Service Routine,ISR*|Interrupt gelince çalışan kısa fonksiyon. Sen çağırmazsın, donanım çağırır.|Zil çalınca kapıyı açma hareketi.
flag|flag*,bayrak*,bayrağı,bayrağın,bayrağa|“Oldu” haberini tutan tek bir 0/1. Donanım ya da ISR 1 yapar, sen okuyup 0’larsın.|Posta kutusunun kalkık kırmızı kolu.
polling|polling*|Bir şey oldu mu diye sürekli dönüp bakmak.|Yemek geldi mi diye her dakika kapıya çıkmak.
ADC|ADC*,Analog-to-Digital Converter|Gerilimi sayıya çeviren devre. 10 bit ise 0 V → 0, en üst gerilim → 1023.|Boyunu cetvelle ölçüp sayı söylemek.
PWM|PWM*,Pulse Width Modulation|Pini çok hızlı açıp kapatarak ortalama gücü ayarlama yöntemi.|Musluğu hızlı hızlı açıp kapatarak ılık akış elde etmek.
duty cycle|duty*|PWM’in bir turunda pinin açık kaldığı yüzde.|Bir dakikanın 15 saniyesi açık: %25.
periyot|periyot*|Bir turun tamamının süresi. Frekansın tersidir.|Sarkacın gidip gelme süresi.
frekans|frekans*|Saniyede kaç tur olduğu. Birimi hertz (Hz).|100 Hz = saniyede 100 kez.
watchdog|watchdog*|Program düzenli “yaşıyorum” demezse çipi yeniden başlatan sayaç.|Her saat düdük çalmasını beklediğin gece bekçisi.
reset|reset*|Çipin programa en baştan başlaması.|Kapatıp açmak.
pull-up|pull-up*|Boştaki hattı 1’e çeken direnç. Hat rastgele değer okumasın diye konur.|Kapıyı kapalı tutan yay: itmezsen hep aynı yerde.
open-drain|open-drain*|Çip hattı yalnızca 0’a çekebilir, 1’e çıkaramaz. 1’i pull-up direnci yapar.|Yalnızca aşağı çekebildiğin, yayla yukarı çıkan perde.
protokol|protokol*|İki cihazın konuşma kuralları: kim başlar, bilgi hangi sırayla gider.|Telefonda “alo” deyip sırayla konuşmak.
I2C|I2C*,I²C|İki telle birçok çipi konuşturan hat. Herkesin bir adresi vardır. Kart üzerinde kullanılır.|Aynı koridordaki odalar: kapı numarasını söylersin, o oda cevap verir.
SPI|SPI*|Dört telli, çok hızlı, kart üstü haberleşme. Konuşulacak çip CS teliyle seçilir.|Omzuna dokunduğun kişi dinler.
UART|UART*|İki cihazın saat teli olmadan, önceden anlaştıkları hızda konuşması.|Aynı tempoda konuşmak üzere sözleşen iki kişi.
CAN|CAN*,CAN bus,CAN-bus,Controller Area Network|Arabadaki ECU’ların ortak konuştuğu iki telli hat. Herkes her mesajı duyar.|Apartmanın anons sistemi ya da telsiz kanalı.
CAN FD|CAN FD*|CAN’in yeni hâli: tek mesajda 8 yerine 64 bayt ve daha hızlı veri kısmı.|Aynı yol, daha büyük kamyon.
baud rate|baud*|UART’ta saniyede giden bit sayısı.|Konuşma hızı.
master|master*,host|Haberleşmeyi başlatan ve saati üreten taraf. Genelde MCU.|Derste söz veren öğretmen.
slave|slave*,client*|Sorulunca cevap veren taraf. Genelde sensör ya da bellek.|Söz verilince konuşan öğrenci.
ACK|ACK*|“Aldım” demek. Alıcı hattı 0’a çeker.|Telefonda “tamam” demek.
NACK|NACK*|“Almadım” ya da “artık istemiyorum” demek.|Telefonda karşıdan ses gelmemesi.
CRC|CRC*|Mesajın sonuna eklenen kontrol sayısı. Alıcı aynı hesabı yapar; tutmazsa mesaj bozuktur.|Zarfın mum mührü.
arbitration|arbitration*|CAN’de iki ECU aynı anda konuşursa kimin süreceğini belirleyen yarış. Küçük ID kazanır.|Kavşakta ambulansın önce geçmesi.
dominant|dominant*|CAN’de 0 biti. Çakışmada her zaman kazanır.|İpi aşağı çeken kişi.
recessive|recessive*|CAN’de 1 biti. Kimse 0 yazmıyorsa görünür.|Kimse çekmeyince yukarıda duran ip.
transceiver|transceiver*|Çipin 0/1’ini kablodaki gerilime çeviren, geri de çeviren çip.|Konuşmayı radyo dalgasına çeviren telsiz.
termination|termination*,sonlandırma*|Hattın iki ucuna konan 120 Ω direnç. Sinyalin geri yansımasını önler.|Havuzun kenarındaki dalga kıran.
DBC|DBC*|CAN mesajındaki baytların ne anlama geldiğini yazan sözlük dosyası.|Haritanın köşesindeki açıklama kutusu.
little endian|little-endian*,Little-endian,Little endian|Çok baytlı sayıda küçük bayt önce gelir. 0x1234 → 34 12.|Tarihi gün/ay/yıl yazmak: küçük birim önce.
DMA|DMA*|Veriyi işlemciye uğramadan bir yerden bir yere taşıyan donanım.|Kolileri sen çalışırken taşıyan yardımcı.
AUTOSAR|AUTOSAR*|Araba yazılımının ortak kuralları. Uygulamayı donanımdan ayırır ki çip değişince kod çöpe gitmesin.|USB-C gibi: fiş aynı, cihazın markası fark etmez.
SWC|SWC*,Software Component|Software Component. Uygulamanın tek işi olan bir parçası. Örneğin yalnızca “fren gerekiyor mu?” kararını veren kod.|Lego parçası: tek başına durur, başkalarına takılır.
ASW|ASW*,Application Software,Application Layer|Application Software. Aracın ne yapacağına karar veren üst katman; SWC’lerden oluşur.|Lokantada sipariş veren müşteri.
RTE|RTE*,Runtime Environment|Runtime Environment. SWC’ler ile alttaki yazılım arasındaki tek kapı. Bütün bilgi buradan geçer.|Garson: müşteri mutfağa girmez.
BSW|BSW*,Basic Software|Basic Software. Donanımla uğraşan alt katmanların hepsi: haberleşme, bellek, işletim sistemi, sürücüler.|Lokantanın mutfağı.
MCAL|MCAL*,Microcontroller Abstraction Layer|Çipin register’larına dokunan en alt yazılım katmanı. Çip değişince yalnızca burası değişir.|Ocağın düğmesine dokunan el.
ECU Abstraction|ECU-AL*,ECU Abstraction Layer|“Yağ sıcaklığı hangi pine bağlı?” bilgisini saklayan katman. Yukarıya yalnızca sensörün adını gösterir.|Rehberde isim aramak: numarayı bilmen gerekmez.
VFB|VFB*,Virtual Functional Bus,Virtual Function Bus|Daha ECU yokken SWC’lerin birbirine bağlandığı hayalî hat. Tasarımda mantığı denemek için.|Binanın yapılmadan önceki planı.
middleware|middleware*|Uygulama ile donanım arasındaki aracı yazılım. AUTOSAR’da RTE + BSW.|İki tarafın arasındaki tercüman.
runnable|runnable*|SWC’nin içindeki, belli aralıklarla çalıştırılan fonksiyon.|“Her 10 ms’de bir bak” denilen iş.
port|port’*|AUTOSAR’da SWC’nin veri alıp verdiği kapı. Donanımda ise 8 pinlik grup (PORTB).|Lego’nun çıkıntısı.
sürücü|driver*,driver|Belirli bir donanımı çalıştıran küçük yazılım. Elektronikte “gate driver” ise güç veren çiptir.|Yazıcının bilgisayara kurduğun programı.
RTOS|RTOS*,FreeRTOS*,Real-Time Operating System|Görevleri önem sırasına göre ve zamanında çalıştıran küçük işletim sistemi.|Acil servisteki hemşire: kimin önce gireceğine karar verir.
task|task*|RTOS’ta tek başına çalışan görev. Kendi sonsuz döngüsü vardır.|Mutfakta yalnızca salata yapan kişi.
scheduler|scheduler*|Şu an hangi görevin çalışacağını seçen parça.|Sıradaki hastayı çağıran görevli.
priority|öncelik*,priority*|Görevin önem numarası. FreeRTOS’ta büyük sayı önce çalışır.|Kalp krizi, nezleden önce alınır.
Blocked|Blocked*|Görev bir süre ya da bir olay bekliyor, işlemciyi kullanmıyor.|Randevu saatini bekleyen hasta.
mutex|mutex*|Ortak bir şeye aynı anda tek görevin dokunmasını sağlayan anahtar. Alan geri verir.|Kafedeki tek tuvaletin anahtarı.
semaphore|semaphore*|Görevler arası “oldu” haberi ya da sayaç. Veren ile alan farklı olabilir.|Aşçının çaldığı zil, garsonun duyması.
queue|queue*,kuyruk*,kuyruğ*|Görevler arasında veriyi sırayla taşıyan kutu. İlk giren ilk çıkar.|Bant üstünde sırayla ilerleyen koliler.
race condition|race condition*|İki görev aynı veriyi aynı anda değiştirince sonucun şansa kalması.|İki kişinin aynı kâğıda aynı anda yazması.
deadlock|deadlock*|Görevlerin birbirini sonsuza dek beklemesi.|Dar kapıda “önce siz buyurun” diyen iki kişi.
timeout|timeout*,zaman aşımı*|Beklemeye konan üst süre. Dolunca vazgeçip başka bir şey yaparsın.|“10 dakika beklerim, gelmezse giderim.”
deadline|deadline*|İşin en geç bitmesi gereken an.|Ödevin teslim saati.
PID|PID*|Hatanın şimdisine (P), geçmişine (I) ve değişimine (D) bakıp komut üreten denetleyici.|Duş suyunu eliyle yoklayıp ayarlayan kişi.
plant|plant*|Kontrol etmeye çalıştığın şeyin kendisi: motor, araba, ısıtıcı.|Direksiyondaki kişi için araba.
setpoint|setpoint*,referans değer*|İstediğin hedef değer.|Klimaya yazdığın 22 °C.
overshoot|overshoot*|Hedefi aşıp geri dönmek.|Fren geç basılınca çizgiyi geçmek.
wind-up|integral wind-up,wind-up*|Çıkış sınırdayken I teriminin boşuna büyümeye devam etmesi.|Kilitli kapıya abanıp açılınca içeri uçmak.
Simulink|Simulink*|Kod yazmak yerine kutuları okla bağlayarak sistem çizdiğin ve denediğin program.|Lego’yla makine tasarlamak.
MBD|MBD*,Model-Based Design,model-based design,model-based development|Önce bilgisayarda modeli çizip denemek, kodu araca ürettirmek.|Binayı yapmadan maketini depremde denemek.
MIL|MIL*,Model-in-the-Loop|Model-in-the-Loop. Yalnızca modelin bilgisayarda denenmesi.|Uçağı simülatörde uçurmak.
SIL|SIL*,Software-in-the-Loop|Software-in-the-Loop. Üretilen C kodunun bilgisayarda denenmesi.|Tarifi gerçek mutfağa girmeden bir kez uygulamak.
HIL|HIL*,Hardware-in-the-Loop|Hardware-in-the-Loop. Gerçek ECU’nun, sahte sensör ve motorla denenmesi.|Gerçek pilotu simülatöre oturtmak.
BLDC|BLDC*,fırçasız motor*|Fırçası olmayan elektrik motoru. Akımı hangi bobine vereceğine elektronik karar verir.|Önündeki havucu elektronikle ilerletilen eşek.
rotor|rotor*|Motorun dönen parçası.|Atlıkarıncanın dönen tablası.
stator|stator*|Motorun duran parçası. Bobinler buradadır.|Atlıkarıncanın sabit gövdesi.
commutation|commutation*|Akımı sıradaki bobine geçirmek. Rotor böylece dönmeye devam eder.|Havucu bir adım ileri almak.
Hall sensörü|Hall sensör*|Mıknatısın yerini algılayıp rotorun konumunu söyleyen sensör.|Kapının açık olduğunu anlayan alarm mıknatısı.
back-EMF|back-EMF*|Dönen motorun ters yönde ürettiği gerilim. Hız arttıkça akımı kısar.|Rüzgâra karşı koşmak: hızlandıkça zorlaşır.
inverter|inverter*|Akünün doğru akımını, motorun istediği değişen akıma çeviren güç devresi.|Tek yönlü suyu sağa sola yönlendiren vanalar.
gate driver|gate driver*|MCU’nun zayıf sinyalini, büyük anahtarları açacak güce çıkaran çip.|Fısıltıyı büyüten megafon.
MOSFET|MOSFET*,IGBT*|Elektrikle açılıp kapanan güçlü anahtar.|Parmakla değil gerilimle basılan şalter.
buck converter|buck converter*,Buck converter,buck*|Gerilimi hızlı aç-kapa ile düşüren devre. 48 V → 12 V.|Ana vanayı kısa kısa açarak küçük bir akış elde etmek.
DC-DC converter|DC-DC converter*,converter*|Bir doğru gerilimi başka bir doğru gerilime çeviren devre.|Telefon şarj aletinin yaptığı iş.
shoot-through|shoot-through*|Üst ve alt anahtarın aynı anda açılıp aküyü kısa devre yapması.|Musluğu doğrudan gidere bağlamak.
gerilim bölücü|voltage divider*,Voltage divider,bölücü*|İki dirençle gerilimi ADC’nin dayanacağı seviyeye küçültme.|Haritayı 1/4 ölçekle çizmek: sonra 4 ile çarparsın.
low-pass filter|low-pass filter*|Hızlı değişimleri silip yavaş olanı bırakan süzgeç.|Çarpıntılı yolu yumuşatan amortisör.
functional safety|Functional safety,fonksiyonel güvenlik*|Elektronik bozulduğunda kimsenin zarar görmemesini sağlama işi.|Asansör halatı kopunca devreye giren fren.
ISO 26262|ISO 26262*|Arabalar için fonksiyonel güvenlik standardı.|Araç elektroniğinin güvenlik kitabı.
hazard|hazard*,Hazard|Zararın kaynağı.|Denizdeki buzdağı.
risk|risk*|Zararın olma ihtimali ile ne kadar ağır olacağının birleşimi.|Geminin buzdağına çarpma ihtimali × sonucu.
mitigation|mitigation*,Mitigation|Riski azaltmak için alınan önlem.|Gözcü koymak, hızı düşürmek.
ASIL|ASIL*|Bir tehlikenin ne kadar ciddi olduğunu gösteren not. A en hafif, D en ağır.|Acil servisteki yeşil, sarı, kırmızı kod.
QM|QM*|Quality Management. Güvenlik notu gerektirmeyen, normal kaliteyle yapılan iş.|Radyonun ses düğmesi.
fault|fault*,Fault|Sistemdeki anormal durum. Zincirin ilk halkası.|Termometrenin çatlaması.
FTTI|FTTI*|Arıza başladıktan sonra zarar doğana kadar geçen süre. Sistem bundan önce güvene geçmeli.|Tencere taştıktan sonra ocağa varman gereken süre.
safe state|safe state*,güvenli durum*|Arıza olunca geçilen, kimseye zarar vermeyen durum.|Elektrik gidince kapanan gaz vanası.
lock-step|Lock-step*,lock-step*|İki çekirdeğin aynı kodu çalıştırıp sonuçların her adımda karşılaştırılması.|Aynı hesabı iki kişiye yaptırıp karşılaştırmak.
redundancy|redundancy*,yedekli*|Aynı işi yapan ikinci bir parça ya da yol.|Bagajdaki stepne.
BIST|BIST*|Built-In Self Test. ECU’nun açılışta kendini denemesi.|Sabah aynaya bakıp iyi miyim demek.
ECC|ECC*|Bellekteki bozulan biti bulup düzelten ek bitler.|Yazım hatasını düzelten otomatik düzeltme.
NTC|NTC*,termistör*|Isındıkça direnci azalan sıcaklık sensörü.|Sıcakta gevşeyen lastik.
DTC|DTC*|Diagnostic Trouble Code. Arızanın kayıtlı kodu.|Doktorun teşhis kodu.
DEM|DEM*|Arızaya karar verip DTC kaydeden modül.|Teşhisi yazan doktor.
DCM|DCM*|Servis bilgisayarının sorularına cevap veren modül.|Hastane danışması.
FIM|FIM*|Arıza varken hangi işlevlerin yasak olduğuna karar veren modül.|“Bu hasta koşamaz” raporu.
UDS|UDS*|Servis bilgisayarı ile ECU arasındaki ileri tanılama dili. Yazılım güncellemesi de bununla yapılır.|Yetkili servisin konuştuğu dil.
OBD-II|OBD-II*|Her arabada bulunan standart arıza okuma sistemi. Emisyon arızalarına odaklanır.|Direksiyonun altındaki soket.
freeze frame|freeze frame*,Freeze frame|Arıza anında alınan fotoğraf: hız, devir, sıcaklık o an kaçtı?|Kaza anının fotoğrafı.
debounce|debounce*,debouncing|Tek bir anlık değişime inanmayıp birkaç kez üst üste görünce kabul etmek.|Kapı bir kez tıkladı diye açmamak.
bootloader|bootloader*|Açılışta çalışan ve yeni yazılımı yükleyebilen küçük program.|Binanın anahtarını tutan kapıcı.
loopback|loopback*|Gönderdiğini kendine geri döndürüp hattı sınama.|Mikrofona konuşup kendi sesini duymak.
System Basis Chip|SBC*|MCU’yu besleyen ve gözetleyen yardımcı çip. İçinde dış watchdog vardır.|Çalışana hem yemek getiren hem nabzına bakan hemşire.
direnç|direnç*,direnc*|Akımın geçişini zorlaştıran parça. Birimi ohm (Ω).|Borudaki daralma.
gerilim|gerilim*,voltaj*|Elektriği iten kuvvet. Birimi volt (V).|Su borusundaki basınç.
akım|akım*|Akan elektrik miktarı. Birimi amper (A).|Borudan geçen su miktarı.
tork|tork*|Döndürme gücü. Birimi Nm.|Anahtarı çevirirken bileğinin uyguladığı kuvvet.
`.trim().split('\n').map(l=>{const[t,a,d,e]=l.split('|');return{t,a:a.split(',').filter(Boolean),d,e}});
const {el,esc,inl}=EE,X=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const map=new Map,alt=[];
EE.G.forEach((g,i)=>[g.t,...g.a].forEach(a=>{const s=a.endsWith('*'),k=s?a.slice(0,-1):a;alt.push([k,s,i])}));
alt.sort((a,b)=>b[0].length-a[0].length);
/* kısa Türkçe kökler yanlış yere yapışmasın: "bit", "pin", "risk" yalnızca bilinen eklerle */
const SF='(?:l[ae]r)?(?:[ıiuü]n?|[ae]|[dt][ae]n?|n[ıiuü]n|y[ae]|y[ıiuü]|s[ıiuü](?:n[ıiuüaed]+n?)?|[ıiuü]n[ıiuüaed]+n?|l[ıiuü](?:k)?)?';
const RX=new RegExp('(?<![\\p{L}\\p{N}_])(?:'+alt.map((a,i)=>`(${X(a[0])}${a[1]?SF:''})`).join('|')+')(?![\\p{L}\\p{N}_])','gu');
EE.gi=t=>EE.G.findIndex(g=>g.t===t);
const NO='button,a,code,pre,svg,h1,h2,h3,h4,h5,textarea,input,summary,label,th,.gt,.nog,.gp,dialog,.tag';
const SC='.kart,.tell,.qt,.stem,.mr,.say,.hint,.walk li,.talk,.res,article,section';
const link=root=>{
  if(!root.isConnected||(root.nodeType===1&&root.closest(NO)))return;
  const w=document.createTreeWalker(root,4,{acceptNode:n=>n.data.trim().length<2||n.parentElement.closest(NO)?2:1}),L=[];if(root.nodeType===3)L.push(root);while(w.nextNode())L.push(w.currentNode);
  L.forEach(n=>{const sc=n.parentElement&&n.parentElement.closest(SC)||n.parentElement;if(!sc)return;let m,p=0;const f=document.createDocumentFragment(),seen=new Set;RX.lastIndex=0;
    while((m=RX.exec(n.data))){let k=1;while(m[k]===undefined)k++;const g=alt[k-1][2];if(seen.has(g)||sc.querySelector(`.gt[data-g="${g}"]`))continue;seen.add(g);f.append(n.data.slice(p,m.index));const b=document.createElement('button');b.type='button';b.className='gt';b.dataset.g=g;b.textContent=m[0];f.append(b);p=m.index+m[0].length}
    if(p){f.append(n.data.slice(p));n.replaceWith(f)}})};
const M=document.getElementById('main');let Q=new Set,raf=0;
const ob=new MutationObserver(r=>{r.forEach(x=>x.addedNodes.forEach(n=>{if(n.nodeType===1||n.nodeType===3)Q.add(n)}));if(Q.size&&!raf)raf=setTimeout(flush,0)});
const flush=()=>{raf=0;const a=[...Q].filter(n=>n.isConnected&&n.parentElement);Q.clear();ob.disconnect();a.forEach(n=>{try{link(n)}catch(e){console.error(e)}});ob.observe(M,{childList:true,subtree:true})};
ob.observe(M,{childList:true,subtree:true});
/* açılan tanım kutusu */
let box=null,by=null;const close=()=>{if(box){box.remove();box=null;if(by&&by.isConnected)by.focus({preventScroll:true});by=null}};
const open=b=>{close();const g=EE.G[b.dataset.g];by=b;box=el(`<div class="gp" role="dialog" aria-label="${esc(g.t)}" tabindex="-1"><div><strong>${esc(g.t)}</strong><button type="button" class="btn">Kapat</button></div><p>${inl(g.d)}</p><p class="be"><b>Şöyle düşün:</b> ${inl(g.e)}</p></div>`);document.body.append(box);
  const r=b.getBoundingClientRect(),w=box.offsetWidth,h=box.offsetHeight;if(innerWidth>640){box.style.left=Math.max(12,Math.min(innerWidth-w-12,r.left+r.width/2-w/2))+'px';box.style.top=(r.bottom+h+14<innerHeight?r.bottom+8:Math.max(66,r.top-h-8))+'px'}box.querySelector('button').onclick=close;box.focus({preventScroll:true})};
document.addEventListener('click',e=>{const b=e.target.closest('.gt');if(b){e.preventDefault();e.stopPropagation();return b===by?close():open(b)}if(box&&!e.target.closest('.gp')){by=null;close()}},true);
addEventListener('keydown',e=>{if(e.key==='Escape')close()});addEventListener('hashchange',()=>{by=null;close()});addEventListener('scroll',()=>{if(box&&innerWidth>640){by=null;close()}},{passive:true});
/* kelime kartları: durak başında */
EE.words=t=>{const L=t.map(x=>{const i=EE.gi(x);if(i<0)console.error('sözlükte yok:',x);return EE.G[i]}).filter(Boolean);
  return el(`<section class="wrd nog"><p class="wh">Bu durakta karşına çıkacak kelimeler. Ezberleme, bir kez oku; metinde görünce üstüne dokunup yine bakabilirsin.</p><dl>${L.map(g=>`<div><dt>${esc(g.t)}</dt><dd>${inl(g.d)}<span>${inl(g.e)}</span></dd></div>`).join('')}</dl></section>`)};
/* kelime turu: tanımı oku, kelimeyi bul */
EE.wordGame=(t,id)=>{const L=t.map(x=>EE.G[EE.gi(x)]).filter(Boolean),P=L.slice().sort((a,b)=>(a.d.length*7)%11-(b.d.length*7)%11).slice(0,4);let k=0,good=0;
  const r=el('<section class="mini wg nog"><header><span class="tag">Kelime turu</span><span class="ct"></span></header><div class="mq"></div><div class="mo"></div><div class="mr" aria-live="polite"></div></section>'),q=r.querySelector('.mq'),o=r.querySelector('.mo'),m=r.querySelector('.mr'),ct=r.querySelector('.ct');
  const show=()=>{ct.textContent=`${Math.min(k+1,P.length)} / ${P.length}`;m.innerHTML='';o.innerHTML='';if(k>=P.length){q.innerHTML=`<p>${good===P.length?'Hepsini bildin!':`${good} / ${P.length} bildin. Kelimeler artık yabancı değil.`}</p>`;r.classList.add('done');EE.win(id,1,q);return}
    const g=P[k],W=L.filter(x=>x!==g),pick=[g,W[(k*3+1)%W.length],W[(k*3+2)%W.length]].filter((x,i,a)=>x&&a.indexOf(x)===i).sort((a,b)=>a.t.localeCompare(b.t));
    q.innerHTML=`<p>${inl(g.e)}</p><p class="hm">Bu benzetme hangi kelimeyi anlatıyor?</p>`;
    pick.forEach(x=>{const b=el(`<button type="button" class="mb">${esc(x.t)}</button>`);b.onclick=()=>{if(o.dataset.l)return;o.dataset.l=1;const ok=x===g;good+=ok;b.classList.add(ok?'r':'w');[...o.children].find(c=>c.textContent===g.t).classList.add('r');if(ok)EE.spark(b,8);m.innerHTML=`<p class="${ok?'g':'x'}"><strong>${ok?'Evet':'Hayır'}, ${esc(g.t)}.</strong> ${inl(g.d)}</p>`;k++;const n=EE.btn(k<P.length?'Sıradaki':'Bitir',()=>{delete o.dataset.l;show()},'pri');m.append(n);n.focus({preventScroll:true})};o.append(b)})};
  show();return r};
})();
