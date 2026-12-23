/* Ders 7–9: sıfırdan anlatım */
EE.zero({
'7.harita':{w:['ECU','protokol','I2C','SPI','UART','CAN'],a:[
`Bir çip tek başına iş göremez. Sıcaklığı ayrı bir sensör çipi ölçer, kaydı ayrı bir bellek çipi tutar, freni başka bir ECU yönetir. Hepsinin **konuşması** gerekir.

Konuşmak için iki şey lazım: bir **kablo** ve bir **kural**. “Kim önce konuşur? Bir harf ne kadar sürer? Kime söylüyorum?” Bu kuralların hepsine birden **protokol** denir.`,
`Neden tek bir protokol yetmiyor? Çünkü ihtiyaçlar farklı:

- Aynı kart üzerindeki iki çip, 3 cm uzakta. Kablo kısa, ortam sessiz.
- Aracın önündeki motor ile arkasındaki fren, 5 metre uzakta. Araya elektrik gürültüsü giriyor ve 50 ECU aynı hatta.

Birincisi fısıldaşabilir, ikincisi sağlam bir anons sistemi ister.`],
y:{1:'Her yeşil kutu bir **ECU**, yani kapalı bir bilgisayar kutusu. Kutunun **içindeki** çipler SPI ya da I2C ile fısıldaşıyor. Kutular **birbirleriyle** CAN’den konuşuyor. İçerisi ve dışarısı farklı diller kullanıyor.'},
o:['Kart içinde: I2C (az tel) ya da SPI (hız).','İki cihaz: UART.','Araç boyunca çok ECU: CAN.','Seçerken sor: kaç cihaz, ne kadar uzak, ne kadar hızlı?']},
'7.i2c':{w:['I2C','master','slave','ACK','NACK','pull-up','open-drain'],a:[
`Bir öğretmen (MCU) ve bir sınıf öğrenci (sensörler) düşün. Herkes aynı odada, aynı sesi duyuyor. Öğretmen “53 numara, sıcaklık kaç?” der. Yalnızca 53 numara cevap verir.

**I2C** tam olarak bu. Öğretmene **master** (ya da host), öğrencilere **slave** (ya da client) denir. Numara, çipin **adresidir**.`,
`Oda dediğimiz şey iki tel:

- **SDA:** söylenen şey (veri) buradan gider.
- **SCL:** tempo. Her vuruşta bir bit okunur. Tempoyu hep öğretmen tutar.

Bir bayt şöyle geçer: SDA’ya bir bit koy, SCL’yi bir kez vur. Sekiz kez tekrarla. Dokuzuncu vuruşta karşı taraf “**aldım**” (ACK) der.`,
`Bir gariplik var: I2C çipleri teli yalnızca **aşağı (0)** çekebilir, yukarı (1) itemez. Yukarı çıkarmak için teli bir dirençle 3,3 ya da 5 volta bağlarız; bu dirence **pull-up** denir.

Yaylı bir perde gibi: çekersen iner, bırakırsan yay onu yukarı alır. Yay yoksa perde hep yerde kalır. Direnç yoksa hat hep 0’dır.`],
y:{4:'Cümleye çevirelim. “Hey millet! (Start) 53 numara, (adres) sana yazacağım. (0) — Buradayım. (ACK) — Şunu kaydet: 25. (veri) — Aldım. (ACK) — Tamam, bitti. (Stop)”',10:'Bir bacağı 0’a ya da 1’e bağlayarak çipe numara verdin. Aynı çipten iki tane varsa birini farklı bağlarsın, adresleri karışmaz. Sonra adresi bir basamak sola itip sona “yazacağım (0)” ya da “okuyacağım (1)” ekledik.'},
o:['İki tel: SDA veri, SCL tempo. Tempoyu master tutar.','Start → adres → yön → ACK → veri → ACK → Stop.','ACK’i her zaman **baytı alan** verir. Okumanın son baytında NACK normaldir.','Pull-up yoksa hat hep 0’dır; çok büyükse yavaş yükselir.']},
'7.spi':{w:['SPI','master','slave'],a:[
`I2C’de herkes aynı tele bağlıydı ve adres söylemek zaman alıyordu. **SPI** başka bir yol seçer: her öğrenciye ayrı bir **omuza dokunma teli** çeker. Buna **CS** (chip select) denir. Kime dokunursan o dinler, adres söylemeye gerek kalmaz.

Üstelik gidiş ve dönüş için **ayrı teller** var. İki taraf aynı anda konuşabilir. Bu yüzden çok hızlıdır; bedeli daha fazla kablodur.`,
`SPI’da tuhaf görünen ama çok sorulan bir şey var: **okumak için de göndermen gerekir**.

Neden? Çünkü tempo yalnızca master konuşurken vurulur. Master susarsa tempo durur, slave cevabını veremez. Bu yüzden master “anlamsız” bir bayt yollar ([[0x00]]). Amacı bilgi vermek değil, tempoyu sürdürmektir. Buna **dummy bayt** denir.`],
y:{4:'Sırayı sesli söyle: dokun (CS = 0), “oku” de (0x03), nereden okuyacağını iki parçada söyle, boş bayt yollayıp cevabı al, elini çek (CS = 1). Bu iskelet her SPI kodunda aynı.'},
o:['4 tel: SCLK, MOSI, MISO, CS. Her slave’e ayrı CS.','CS **0** olunca seçilir.','Okumak için dummy bayt gönder.','Hızlı, çünkü hattı iki yöne de aktif iter (push-pull).']},
'7.uart':{w:['UART','baud rate','clock'],a:[
`**UART** en sade konuşma: iki cihaz, iki tel. Birinin ağzı (TX) ötekinin kulağına (RX) bağlı, o yüzden teller **çapraz**.

Ama tempo teli yok. O zaman alıcı “bir bit ne kadar sürüyor?” sorusunu nereden bilecek? İkisi **önceden anlaşır**: “saniyede 9600 bit.” Buna **baud rate** denir.`,
`Kimse konuşmazken tel **1**’de durur. Konuşmaya başlayacak olan teli **0**’a indirir. Bu düşüş “hazır ol” demektir (start biti). Alıcı o anda kronometresini başlatır ve her bitin **ortasında** tele bakar.

Kronometreler farklı hızdaysa kayma birikir ve birkaç bit sonra yanlış bite bakılır. Ekranda anlamsız karakterler belirir.`],
y:{2:'Dört parça: hazır ol (0), 8 bit veri, bitti (1). Bir harf için telde 10 bit geçer. 9600 baud’da saniyede en çok 960 harf gider.'},
o:['Saat teli yok; iki taraf aynı baud rate’e ayarlanır.','Boş = 1, start = 0, 8 veri, stop = 1.','Garip karakter geliyorsa ilk şüpheli **baud uyuşmazlığı**.']},
'7.can':{w:['CAN','ECU','transceiver','termination','MCU'],a:[
`Motor ECU’su hızı biliyor. Bu bilgi göstergeye, frene, vites kutusuna, radyoya (hız artınca ses açılsın) lazım. Eskiden motor ECU’sundan **her birine ayrı kablo** çekilirdi. 20 ECU birbirine bağlanınca kilometrelerce, kilolarca kablo.

**CAN** fikri: hepsini **tek bir hatta** bağla. Biri konuşur, herkes duyar, ilgilenmeyen kulak asmaz.`,
`Hat yalnızca iki tel: **CANH** ve **CANL**. Neden iki? Çünkü bilgi, tellerin **farkında** saklıdır.

Araçta motor, bobinler, bujiler sürekli elektrik gürültüsü yapar. İki tel birbirine sarılı olduğu için gürültü ikisine de **aynı** miktarda biner. Farkı alınca gürültü kaybolur.

İki arkadaş aynı trende gidiyor; tren sallansa da aralarındaki mesafe değişmez.`],
y:{3:'Programın “hızı yolla” der. **Controller** bunu mektup hâline getirir: kimlik (ID) yazar, mühür (CRC) basar. **Transceiver** mektubu kablodaki gerilime çevirir. Hattın iki ucundaki **120 Ω** dirençler, sinyalin duvara çarpıp geri dönmesini engeller.',9:'“Uyku” burada gerçek: park hâlindeki arabada ECU’lar pili bitirmemek için kapanır. Biri mesaj atınca eski CAN’de **herkes** uyanır. Partial networking’de yalnızca adı söylenen uyanır.',11:'Solda ECU’lar **işine** göre gruplanmış: motorla ilgililer bir hatta, konforla ilgililer başka hatta. Sağda **yerine** göre: sol öndekiler bir merkeze. İkincisi kabloyu kısaltır.'},
o:['CAN: iki tel, herkes duyar, 1 Mbit/s, 8 bayt (FD: 64).','Controller çerçeveyi kurar, transceiver gerilime çevirir.','İki uçta 120 Ω. Biri koparsa ölçülen 60 değil 120 olur.','Partial networking yalnızca gerekeni uyandırır, akü bitmez.']},
'7.hat':{w:['dominant','recessive','arbitration','CAN FD'],a:[
`İki kişi aynı anda konuşursa sözler karışır. CAN’de iki ECU aynı anda başlarsa ne olur?

CAN’in sırrı bir ip oyunu. İpi kimse çekmezse ip **yukarıda** durur (1). Tek bir kişi bile çekerse **aşağı** iner (0). Aşağı çeken her zaman kazanır.

Bu yüzden 0’a **dominant** (baskın), 1’e **recessive** (çekingen) denir.`,
`Her mesaj bir **numarayla** (ID) başlar. İki ECU numaralarını aynı anda, bit bit söylemeye başlar ve bir yandan ipi izler.

Bir an gelir: A “0” der (ipi çeker), B “1” der (bırakır). İp aşağıdadır. B ipe bakar: “Ben 1 dedim ama 0 görüyorum. Demek ki **daha önemli biri** konuşuyor.” ve susar. A hiçbir şey fark etmeden devam eder.

Kimsenin mesajı bozulmadı, zaman kaybolmadı. Buna **arbitration** denir.`,
{mini:'ID’si 0x050 olan mesajla 0x300 olan mesaj aynı anda başladı. Kim kazanır?',o:[['0x300, çünkü büyük','Büyük sayının ikilik yazımında 1’ler daha önde başlar. Oysa yarışı 0 kazanır: küçük sayıda baştaki 0’lar daha çoktur.'],['0x050, çünkü küçük','Küçük sayının baştaki bitleri 0’dır. 0 baskındır.'],['İkisi de bozulur','Bozulsaydı CAN bu kadar sevilmezdi.']],a:1}],
y:{4:'Aynı kelimeyi harf harf söyleyen iki kişi. İlk farklı harfte biri susuyor. Sınavda ID’leri ikilik yazıp **alt alta** koy, soldan ilk farkı bul, orada 0 yazan kazanır.',7:'Çerçeve bir zarf gibi: başta kimlik numarası (öncelik), sonra kaç bayt taşıdığı, sonra veri, sonra mühür (CRC), en sonda “aldım” kutucuğu.'},
o:['0 = dominant = kazanır. **Küçük ID = yüksek öncelik.**','Kaybeden susar, mesaj bozulmaz, sonra tekrar dener.','ID göndereni değil **mesajı** anlatır; dinleyen filtresiyle seçer.','CAN FD: kimlik kısmı yavaş, veri kısmı hızlı.']},
'7.crc':{w:['CRC','bit','ECC'],a:[
`Mektup yolda ıslanırsa bir harf bozulabilir. CAN’de de gürültü bir biti çevirebilir: 50 km/h, 250 olur. Alıcı nereden bilecek?

Gönderen mesajın sonuna bir **kontrol sayısı** ekler. Alıcı aynı hesabı yapar; sayılar tutmuyorsa mesajı çöpe atar.

Kredi kartı numarasının son hanesi de böyledir: bir rakamı yanlış yazarsan site hemen “geçersiz” der.`,
`Hesap aslında bildiğin **bölme**. Mesajı, iki tarafın bildiği bir sayıya (polinom) böl, **kalanı** sona yaz.

Tek fark: çıkarma yerine **XOR** kullanılır. XOR’un kuralı çok kolay: **aynıysa 0, farklıysa 1**. Ödünç alma yok, elde yok.`],
y:{3:'Sırayı ezberle: (1) polinom uzunluğunun bir eksiği kadar sıfır ekle, (2) polinomu soldaki ilk 1’in altına koy, XOR’la, (3) yeni soldaki ilk 1’e kay, tekrarla, (4) kalan son bitler CRC’dir.',5:'Elle yaptığının aynısı. Döngü soldan sağa yürüyor. O bit 1 ise polinomu altına koyup XOR’luyor, 0 ise geçiyor.'},
o:['Sıfır ekle → XOR ile böl → kalanı sona yaz.','Alıcı böler; kalan 0 ise sağlam.','CRC hatayı **bulur**, düzeltmez. Düzelten ECC’dir.']},
'7.dbc':{w:['DBC','little endian','hex','bayt'],a:[
`CAN hattından şu geldi: [[5A F4 01]]. Bu ne demek? Sıcaklık mı, hız mı? Hatta hiçbir açıklama yoktur, yalnızca sayılar akar.

**DBC** dosyası sözlüktür. “291 numaralı mesajın ilk baytı sıcaklık, sonraki iki baytı hız” der. Bu dosyan yoksa hattaki veri anlamsız bir sayı yığınıdır.`,
`Bir de **ölçek** var. Hız 50,0 km/h ama baytlar virgül tutamaz. Gönderen 10 ile çarpıp **500** yollar. DBC “0,1 ile çarp” der, sen 50,0’ı geri bulursun.

**fiziksel değer = ham sayı × factor + offset**

Bütün DBC sorusu üç adımdır: baytları bul → birleştir → factor ile çarp.`],
y:{1:'Satırı Türkçeye çevirelim: “VehicleSpeed adlı sinyal **8. bitten** başlar, **16 bit** sürer, küçük bayt önce gelir, işareti yoktur. Bulduğun sayıyı **0,1** ile çarp.”',3:'İlk gelen bayt küçük kısımdı: D0 önce geldi ama sona yazıldı → 0x07D0. Bunu ters yapmak en sık hata.'},
o:['Mesaj ID’si sözlükte onluk yazar: 0x123 = 291.','Little endian: önce gelen bayt **sağa** yazılır.','ham × factor + offset.']},
'7.dma':{w:['DMA','interrupt','volatile','flag'],a:[
`Motor akımını saniyede binlerce kez ölçüyorsun. Her ölçümü ADC’den alıp belleğe koymak işlemcinin işi olursa, işlemci bütün gün **koli taşır**, asıl işini (motoru kontrol etmeyi) yapamaz.

**DMA** işe alınmış bir taşıyıcıdır. Ona üç şey söylersin: **nereden**, **nereye**, **kaç tane**. O taşırken sen işini yaparsın. Bitince zil çalar (interrupt).`],
y:{3:'Sırayla: taşıyıcıya görevi anlat, başlat, ölçümü başlat. Beklerken boş durma, motoru kontrol et. Zil çalınca (bayrak kalkınca) 100 ölçüm hazır.'},
o:['DMA’ya üç bilgi: kaynak, hedef, adet.','CPU bu sırada başka iş yapar.','Bitti bayrağı kalkmadan veriye dokunma.']},
/* ---------- Ders 8 ---------- */
'8.neden':{w:['AUTOSAR','ECU','MCU','register'],a:[
`Bir fren ECU’su yaptın. Kodun her yerinde şu çipe özel satırlar var: [[LATB = …]], [[ADCON0 = …]]. Sonra çip krizi çıktı, o çip bulunamıyor. Başka marka aldın.

Yeni çipte [[LATB]] diye bir şey **yok**. Kodun tamamını elden geçirmen gerekiyor: frenin mantığını da, düğme okumayı da. Aylar sürer.`,
`Oysa frenin mantığı değişmedi! “Pedal basılıysa ve hız varsa frenle.” Bu cümlenin çiple ilgisi yok.

Fikir şu: **mantığı** ve **çipe dokunan kısmı** baştan ayır. Çip değişince yalnızca ikinci kısmı değiştir.

**AUTOSAR**, araba üreticilerinin bu ayrımı nasıl yapacakları konusunda anlaştıkları ortak kurallar kitabıdır.`],
y:{1:'“Proprietary” = tek firmaya, tek donanıma özel. Yapbozun parçası yalnızca kendi kutusuna uyuyor. AUTOSAR bütün parçaların aynı girinti çıkıntıyla yapılmasını sağlar.'},
o:['AUTOSAR’ın amacı: **uygulamayı donanımdan ayırmak**.','Kazanç: taşınabilirlik, tekrar kullanım, güncellenebilirlik.','“Çip değişti, her şey baştan yazıldı” → sebep: soyutlama katmanı yok.']},
'8.swc':{w:['SWC','ECU','RTE','BSW','middleware','VFB'],a:[
`Büyük bir yazılımı tek parça yazarsan kimse içinden çıkamaz. Bu yüzden **parçalara** bölünür. Her parçanın tek işi vardır. AUTOSAR bu parçaya **SWC** der (Software Component, yazılım bileşeni).

Otomatik fren örneği üç SWC’den oluşur:

1. **Sensor SWC:** radardan “önde araç var, 20 metre” bilgisini alır.
2. **Control SWC:** “Bu hızla çarparız, fren lazım” kararını verir.
3. **Actuator SWC:** frene “bas” der.`,
`Şimdi soru: bu üç parça **hangi kutuda** çalışacak?

**ECU**, arabanın içindeki kapalı bilgisayar kutusuydu. Radar ön tamponda, fren tekerleğin yanında. Belki Sensor SWC radarın kutusunda, Actuator SWC fren kutusunda çalışır. Belki ucuz modelde üçü de tek kutudadır.

SWC’lerin kodu iki durumda da **aynı** kalsın istiyoruz.`,
`Bunu sağlayan şey aradaki **postacı**. SWC “bu bilgiyi Control’e ilet” der ve mektubu postacıya verir. Alıcı yan masada mı, başka şehirde mi, bilmez.

Postacı bakar: alıcı aynı kutudaysa elden verir. Başka kutudaysa CAN hattından yollar.

Postacının adı **RTE**. Ona yolları, kamyonları sağlayan alt ekip ise **BSW**. İkisine birden **middleware** (ara katman) denir.`],
y:{1:'Radar sinyali bir kutudan ötekine geçerken arada hep “postacı” var. SWC’ler birbirlerine doğrudan kablo ya da fonksiyonla bağlı değil.',3:'Üstteki resimde üç parça tek kutuda, alttakinde üç ayrı kutuda. Bak: **parçalar aynı**, yalnızca oturdukları yer farklı. Alttaki resimde aralarındaki bilgi CAN gibi bir hattan geçiyor.',5:'VFB hayalî bir masa. Daha hiçbir kutu üretilmemişken bütün parçaları bu masanın etrafına oturtup “doğru konuşuyorlar mı?” diye denersin.',6:`Dört adımı günlük dille anlatalım:

1. **SWC’leri modelle:** “Hangi parçalar var, birbirlerine ne söyleyecekler?” bunu bilgisayarda çiz. Henüz araba yok.
2. **VFB’de test et:** parçaları hayalî masada konuştur. “Mesafe 5 metre olunca fren isteği geliyor mu?” Hata varsa bedava düzeltirsin.
3. **ECU’lara dağıt:** gerçek kutular belli oldu. “Sensor SWC radar kutusunda, Control SWC ana bilgisayarda çalışsın” diye **yer seç**. Dağıtmak budur.
4. **RTE + BSW devralır:** hayalî masanın yerine gerçek postacı geçer. Aynı kutudakiler elden, farklı kutudakiler CAN’den haberleşir.

Hiçbir adımda SWC’lerin kodu değişmedi.`},
o:['**SWC** = tek işi olan yazılım parçası. **ECU** = parçaların çalıştığı kutu.','SWC’ler yalnızca **RTE** ile konuşur, komşusunun yerini bilmez.','**VFB** = kutular yokken kullanılan hayalî hat. Gerçekte yerini **RTE + BSW** alır.','Taşımak = kod değil, ayar (konfigürasyon) değişikliği.']},
'8.katman':{w:['ASW','RTE','BSW','MCAL','ECU Abstraction'],a:[
`“Motor suyu kaç derece?” sorusunun cevabı aşağıdan yukarı çıkar. Her kat bir şey ekler:

1. **MCAL:** “5 numaralı ADC kanalında 696 okudum.” Çipi tanır, ne ölçtüğünü bilmez.
2. **ECU Abstraction:** “5 numaralı kanal su sıcaklığıdır; 696 demek 85 °C.” Kartı tanır.
3. **RTE:** “Su sıcaklığı 85.” Bilgiyi yukarı taşır.
4. **ASW:** “85 fazla, fanı aç.” Karar verir. Çip, kanal, volt nedir bilmez.`,
`Bir şey değişince kim etkilenir?

- **Çip** değişti → yalnızca MCAL.
- Sensör **başka bacağa** bağlandı → yalnızca ECU Abstraction.
- “90 derecede aç” dendi → yalnızca ASW.

Her katın tek bir derdi var. Sınavda “hangi katman değişir?” sorusunu böyle çözersin.`],
y:{2:'Kutunun adını değil **görevini** ezberle. Üstte karar, ortada kapı (RTE), altında hizmetler (Services), sonra “hangi bacak?” (ECU Abstraction), en altta çipin düğmeleri (MCAL). Yandaki uzun kutu (CDD) acelesi olan özel işler için katları atlar.',6:'ASW ve BSW ayrı ekiplerde, ayrı araçlarla üretilir. Aynı dili (RTE arayüzü) konuştukları için sonunda birbirine oturur.'},
o:['ASW karar verir, RTE taşır, ECU-AL kartı tanır, MCAL çipi tanır.','İsimden katman: [[Adc_]], [[Dio_]] → MCAL; sensör adı → ECU-AL; [[Rte_]] → SWC’nin çağrısı.','CDD: özel ve çok hızlı işler için, elle yazılır.']},
'8.ornek':{w:['SWC','RTE','runnable','MCAL'],a:[
`Tek satırla yapılabilecek bir iş: “butona basılınca LED’i yak.” Neden dosyalara bölüyoruz?

Çünkü bu bir **alıştırma**. Aynı düzeni fren yazılımına uygulayacaksın. Küçük örnekte kimin kime konuştuğunu görmek kolay:

- **Button_Reader SWC:** butonu okur, sonucu RTE’ye bırakır.
- **LED_Control SWC:** RTE’den okur, “LED’i yak” diye ister.
- **UART_Logger SWC:** RTE’den okur, bilgisayara yazar.`,
`SWC’ler iki türlü konuşur:

- **Sender-Receiver:** panoya not asmak. “Buton basılı.” İsteyen okur. Taşınan şey **bilgidir**.
- **Client-Server:** birinden iş istemek. “LED’i yakar mısın?” İstenen şey **hizmettir**.

İsim mi söylüyorsun (hız, durum), fiil mi (yak, gönder)? İsimse birincisi, fiilse ikincisi.

Bu dersten kod sorulmayacak; aşağıdaki kodlara yalnızca “kim kime ne diyor?” diye bak.`],
y:{2:'Kodda hiçbir yerde “pin 8” ya da [[LATB]] yok. LED_Control yalnızca “yak” diyor. LED yarın başka pine takılsa bu dosyaya dokunulmaz.',6:'Bir sayaç her milisaniyede artıyor. 10’a bölünüyorsa buton işleri, 100’e bölünüyorsa yazma işi. Otobüs tarifesi gibi.'},
o:['Read/Write = Sender-Receiver (bilgi). Call = Client-Server (hizmet).','SWC içinde pin, register, [[Dio_]] görürsen **mimari hatadır**.','SchM: hangi iş ne zaman çalışacak, onu düzenler.']},
/* ---------- Ders 9 ---------- */
'9.rtos':{w:['RTOS','task','scheduler','priority','tick','Blocked'],a:[
`Tek işlemcin var ama yapılacak çok iş: her 1 ms’de motoru kontrol et, her 100 ms’de ekranı yenile, mesaj gelince cevapla.

Hepsini tek döngüye yazarsan ekranı yenilemek uzun sürdüğünde motor bekler ve titrer. Acil iş, önemsiz işin arkasında sıra bekler.`,
`**RTOS** bu işi düzenler. Her işi ayrı bir **task** (görev) olarak yazarsın ve ona bir **önem numarası** (priority) verirsin.

RTOS’un içindeki **scheduler** sürekli sorar: “Hazır olanların en önemlisi hangisi?” Onu çalıştırır. Daha önemlisi hazır olursa şimdikini **yarıda keser**, sonra kaldığı yerden devam ettirir.`,
`Peki önemsiz işler ne zaman çalışır? Önemli görevler **uyurken**.

Motor görevi 0,2 ms çalışıp “beni 1 ms sonra uyandır” der ([[vTaskDelay]]). Bu arada işlemci boştur, ekran görevi çalışır.

Uyumayı unutan önemli görev işlemciyi hiç bırakmaz; ötekiler **aç kalır**.`],
y:{4:'Alttan üste doğru önem artıyor. Bir üst çizgi başlayınca alttaki yarıda kesiliyor, üstteki bitince devam ediyor. En altta kimse yokken Idle çalışıyor.',6:'Boş döngüyle beklemek işlemciyi kilitler. [[vTaskDelay]] ise “beni şu kadar sonra uyandır” deyip sırayı başkasına verir.'},
o:['Gerçek zamanlı = hızlı değil, **zamanında**.','FreeRTOS’ta **büyük sayı** önceliklidir (CAN’in tersi).','[[vTaskDelay]] uyutur; boş döngü ötekileri aç bırakır.','RTOS kullanmak deadline’ı garanti etmez.']},
'9.mutex':{w:['mutex','race condition','task','volatile'],a:[
`Ortak bir hesapta 100 lira var. Sen ve kardeşin aynı anda 10’ar lira yatırıyorsunuz.

1. Sen bakiyeye bakarsın: 100
2. Kardeşin de bakar: 100
3. Sen 110 yazarsın
4. Kardeşin de 110 yazar

120 olmalıydı. 10 lira **kayboldu**. Kimse hata yapmadı, yalnızca zamanlama kötüydü. Buna **race condition** denir.`,
`[[sharedCounter++]] tek satır görünür ama işlemci üç iş yapar: **oku, 1 ekle, geri yaz**. Scheduler tam arada öteki göreve geçebilir. O da eski değeri okur.

Çözüm: hesabın başına **tek anahtarlı bir kapı** koymak. Anahtar kimdeyse o işlem yapar, bitince geri verir. Anahtarın adı **mutex**.

- [[xSemaphoreTake]] = anahtarı al (yoksa bekle)
- [[xSemaphoreGive]] = anahtarı geri ver`],
y:{3:'Koddaki akış: kütüphaneleri ekle → anahtarı **oluştur** → görevleri başlat → görev içinde **al, dokun, ver, uyu**. Uyumadan önce anahtarı verdiğine dikkat et.',7:'Altı bilgi: hangi fonksiyon, adı ne, ne kadar bellek, ona ne verelim, önemi kaç, kumandası lazım mı? Sırasını bil; boşluk doldurmada çıkar.',8:'Aynı tarif kartından iki aşçı çalıştırdık, birine “200 ms”, ötekine “1000 ms” dedik. Bilgiyi adres olarak verdiğimiz için içeride önce “bu bir TickType_t adresi” dedik, sonra o adrese baktık.'},
o:['Ortak veriye dokunan **her** görev aynı mutex’i kullanmalı.','Take → kısa iş → Give → sonra uyku.','Give’i unutursan herkes sonsuza dek bekler.','volatile, mutex’in yerini tutmaz.']},
'9.suspend':{w:['task','Blocked','parametre'],a:[
`Motor aşırı ısındı. Motor görevini **dışarıdan** durdurmak istiyorsun, soğuyunca devam etsin.

Bunun için o görevin **kumandası** gerekir. FreeRTOS’ta kumandanın adı **TaskHandle_t**. Görevi oluştururken “kumandasını şu değişkene koy” dersin. Sonra:

- [[vTaskSuspend(kumanda)]] = dondur
- [[vTaskResume(kumanda)]] = devam`],
y:{1:'Yönetici görev 3 saniye bekliyor, Task1’i donduruyor, 2 saniye bekliyor, çözüyor. Önceliği daha yüksek, yoksa sıra ona gelmeyebilir.'},
o:['Handle = görevin kumandası; [[&handle]] ile alınır.','**Blocked** kendiliğinden döner, **Suspended** yalnızca Resume ile.','Elinde mutex olan görevi dondurma, herkes kilitlenir.']},
'9.sem':{w:['semaphore','mutex','queue','task'],a:[
`Mutfakta aşçı yemeği bitirince **zile basar**, garson duyup gelir. Garson her dakika mutfağa bakmak zorunda kalmaz, zil çalana kadar rahatça oturur.

**Semaphore** bu zildir. Bir görev çalar ([[Give]]), başka bir görev bekler ([[Take]]). Bekleyen görev uyuduğu için işlemci harcamaz.`,
`Mutex ile farkı tek soruda: **koruyor musun, haber mi veriyorsun?**

- Koruyorsan (ortak veri, ortak UART) → **mutex**. Alan geri verir.
- Haber veriyorsan (“veri geldi!”) → **semaphore**. Biri verir, öteki alır.
- Haberin içinde **değer** de taşınacaksa → **queue**.`],
y:{2:'Task1 her saniye zile basıyor. Task2 zili bekliyor, duyunca LED’i çeviriyor ve tekrar beklemeye dönüyor. Task2’de vTaskDelay yok, çünkü zili beklerken zaten uyuyor.'},
o:['Semaphore = zil. Give bir görevde, Take başka görevde.','Binary semaphore **boş** doğar, mutex **dolu**.','Koru → mutex, haber → semaphore, değer → queue.']},
'9.queue':{w:['queue','timeout','task','safe state'],a:[
`Bir görev hızı ölçüyor, başka bir görev göstergeye yazıyor. Hızı ortak bir değişkene koyarsan yine “aynı anda dokunma” sorunu çıkar.

**Queue** bir taşıma bandıdır. Gönderen veriyi koyar, alan sırayla alır. İlk konan ilk çıkar. Veri kopyalandığı için kimse kimsenin elindekini bozamaz.`,
`Şimdi hocanın sevdiği soru. Alıcı “veri gelene kadar **sonsuza dek** bekle” ([[portMAX_DELAY]]) diyor. Hız ölçen görev bir gün çöküyor.

Alıcı ne yapar? Bekler. Bekler. Göstergede hâlâ **90 km/h** yazıyor. Araba durmuş, sürücü bilmiyor. Kimse de “bozuldu” demiyor.

Çare: beklemeye **süre sınırı** koy. 200 ms’de gelmediyse “bir terslik var” de, güvenli bir değere geç, bayrak kaldır.`],
y:{2:'Queue verinin ne olduğunu bilmez, yalnızca **nerede** olduğunu ([[&value]]) ve **kaç bayt** olduğunu ([[sizeof]]) ister.',5:'Yedi şartı ezberleme, hikâyeyle kur: bant boyu belli (1), sonsuza dek bekleme (2), koyamadıysan fark et (3), gelmediyse fark et (4), saçma değere inanma (5), güvenli değere düş (6), haber ver (7).',6:'İki soru soruyor: **Geldi mi?** Geldiyse **makul mü?** İkisine de evet ise kullan, değilse 0 yaz ve bayrağı kaldır.'},
o:['Queue veriyi kopyalar, sırayı korur.','[[portMAX_DELAY]] güvenlik kodunda tehlikelidir.','Güvenli alıcı: süre sınırı → geldi mi → makul mü → yedek değer + bayrak.','Yedek değerin ne olacağına safety engineer karar verir.']}
});
