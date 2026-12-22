EE.lessons.push({id:7,w:'w7',title:'I2C, SPI, UART ve CAN',sub:'Çipler ve ECU’lar birbiriyle nasıl konuşur? CRC, DBC ve DMA ile birlikte.',sec:[
{id:'harita',t:'Önce büyük resim',h:'Dört protokol var. Hangisi nerede ve neden?',r:'L7 s.2, 6, 19, 22',b:[
{ana:'Bir aracı apartman gibi düşün. **I2C ve SPI** aynı dairenin içindeki konuşmalar (kart üstünde, santimetreler). **UART** iki daire arasındaki telefon hattı. **CAN** ise bütün apartmanın duyduğu anons sistemi: metrelerce kablo, gürültü, onlarca ECU.'},
{img:'7-2',cap:'Üç ECU: içeride SPI/I2C, dışarıda ortak CAN BUS',x:'Bu resimdeki her yeşil kutu bir ECU.\n\n- **İçeride** mikrodenetleyici, besleme çipi ve sensör SPI ya da I2C ile konuşur.\n- **Dışarıyla** CAN transceiver üzerinden, CAN_H ve CAN_L tellerinden konuşur.'},
{key:'Doğru hattı seçmenin üç sorusu',why:'**Kaç cihaz? Ne kadar uzak? Ne kadar hızlı?**\n\n- Az tel, düşük hız → I2C\n- Kart üstünde yüksek hız → SPI\n- Yalnızca iki cihaz → UART\n- Gürültülü ortamda çok ECU → CAN',ex:'“Bir kartta 5 yavaş sensör var ve MCU’da boş pin az. Hangi arayüz, neden?” Cevap: **I2C**, 2 tel yeter, her sensörün adresi var.'},
{sort:'Hangi hat uygun?',b:['I2C','SPI','UART','CAN'],i:[['5 yavaş sensör, yalnızca 2 boş pin',0],['Harici flash’tan saniyede megabaytlar',1],['Tek GPS modülü, tek MCU',2],['Motor ve fren ECU’ları araç boyunca',3],['Hızlı LCD ekran, kart üstünde',1]]},
{more:'Dört protokolün tam karşılaştırma tablosu',b:[{tbl:[['','I2C','SPI','UART','CAN'],['Açılım','Inter-Integrated Circuit (Philips/NXP, 1982)','Serial Peripheral Interface','Universal Asynchronous Receiver Transmitter','Controller Area Network (Bosch, 1983)'],['Tel','2: SDA, SCL','4: SCLK, MOSI, MISO, CS (her slave’e ayrı CS)','2: TX, RX (çapraz)','2: CANH, CANL (bükümlü çift)'],['Saat hattı','Var (host)','Var (master)','**Yok**, asenkron','**Yok**, asenkron'],['Yön','Half duplex','**Full duplex**','Full / half duplex, RX only, TX only','Half duplex, herkes dinler'],['Hız','100k, 400k, 1M, 3.4 Mbps','60 Mbps’ye kadar','9600 … 1 500 000 bit/s','2.0: 1 Mbit/s, FD: 2–5 Mbit/s'],['Yer','On-board','On-board','Off-board, peer-to-peer','Araç boyunca'],['Seçim','7/10 bit adres','CS bacağı','Gerek yok','Mesaj ID’si'],['Örnek','Sıcaklık sensörü, EEPROM, RTC','Hızlı bellek, LCD, ADC','GPS, modem, terminal','Motor, fren, gövde ECU’ları']]}]}
]},
{id:'i2c',t:'I2C: iki telle çok cihaz',h:'Herkes aynı tele bağlıysa MCU kiminle konuştuğunu nasıl söyler?',r:'L7 s.3–18',b:[
`Bir **host** (master, genelde MCU) ve bir ya da daha çok **client** (slave: sensör, bellek) vardır. İki tel ortaktır:

- **SDA** veriyi taşır.
- **SCL** saati taşır. Saati her zaman host üretir.

Az tel ve az lojik kapı istediği için **ucuzdur**.`,
{img:'7-8',cap:'Open-drain hat ve pull-up dirençleri',x:'### Pull-up neden şart?\n\nCihazlar hattı yalnızca **0’a çekebilir** (open-drain). 1’i kim yapacak? **Pull-up direnci.**\n\nBöylece biri 0, diğeri 1 demek istese bile kısa devre olmaz.\n\n100 kHz için: **3.3 V → 3.3 kΩ, 5.0 V → 4.7 kΩ**.'},
{key:'Kenarlar yavaşsa suçlu RC',why:'Direnç, hattın kapasitesini doldurarak 1’e çıkarır. Süreyi **R × C** belirler: direnç çok büyükse sinyal yavaş yükselir, hiç yoksa hat hep 0 kalır.',ex:'“SDA’da yükselen kenar çok yavaş, neden?” → pull-up çok büyük ya da hat kapasitesi fazla.'},
{w:'i2c'},
{sol:'Bir bayt yazmanın hikâyesi',say:'Master, bir slave’e bir bayt gönderiyor.',txt:'⟦Start⟧ → ⟦7 bit adres⟧ → ⟦R/W̄ = 0⟧ → ⟦ACK (slave)⟧ → veri → ACK → ⟦Stop⟧',n:['SCL yüksekken SDA **düşer**: “herkes sussun, konuşacağım.”','“Seninle konuşuyorum.” Herkes dinler, yalnızca adresi tutan cevap verir.','0 = yazacağım, 1 = okuyacağım.','9. saat darbesinde slave SDA’yı 0’a çeker: “buradayım.” Kimse çekmezse SDA 1 kalır: **NACK**.','SCL yüksekken SDA **yükselir**: “hat boş.”']},
{img:'7-10',cap:'Tam bir I2C çerçevesi',x:'### ACK’i kim gönderir?\n\n**Her zaman alıcı.**\n\n- Master yazıyorsa alıcı slave’dir, ACK slave’den gelir.\n- Master okuyorsa alıcı master’dır. Devam istiyorsa ACK, **son bayttan sonra NACK** gönderir.'},
{key:'NACK her zaman hata değildir',why:'Okumanın sonunda master’ın NACK’i “teşekkürler, yeter” demektir. Adresten sonra gelen NACK ise “bu adreste kimse yok” demektir. Aynı bit, farklı yer, farklı anlam.',ex:'Dalga şekli verip “bu NACK ne anlama geliyor?” diye sorar. Hangi bayttan sonra geldiğine ve R/W̄ bitine bak.'},
{mini:'Master sensörden 2 bayt okudu. İkinci bayttan sonra SDA = 1. Ne oldu?',o:[['Sensör arızalandı','Okumada ACK/NACK’i sensör değil master gönderir.'],['Master “yeter” dedi, normal bitiş','Alıcı master; başka veri istemediği için NACK gönderdi.'],['Pull-up koptu','Kopsaydı SDA zaten 1 olamazdı.']],a:1},
`### Adres nereden gelir?

Adres **7 ya da 10 bit** olur ve **data sheet’te** yazar. 24FC256 EEPROM’da üst dört bit sabittir (**1010**), alt üç biti A2 A1 A0 bacaklarıyla sen seçersin. Yani hatta aynı çipten 8 tane olabilir.`,
{w:'i2caddr'},
{sol:'A2 = 0, A1 = 1, A0 = 1 ise adres?',txt:'7 bit adres: ⟦1010 011⟧ = ⟦0x53⟧\n\nYazarken ilk bayt: ⟦0xA6⟧. Okurken ilk bayt: ⟦0xA7⟧',n:['Sabit 1010 ve ardından bacaklar 0 1 1.','101 0011 → 5 ve 3.','Adres bir sola kayar, sona R/W̄ = 0 gelir: 1010 0110.','Son bit 1: 1010 0111.']},
{img:'7-9',cap:'RTC → System Basis Chip → MCU',x:'### Gerçek örnek: uyuyan ECU’yu uyandırmak\n\nMCU **stand-by**’dayken harici **Real Time Clock** (32 kHz kristal, I2C/SPI) belirlenen saatte System Basis Chip’i, o da MCU’yu uyandırır.\n\n- **Fault logging:** hatayı tarih ve saatle kaydet.\n- **Scheduled wake-up:** ayarlı saatte uyan.'}
]},
{id:'spi',t:'SPI: hızlı ve iki yönlü',h:'Okumak için neden boş bir bayt göndermek gerekir?',r:'L7 s.19–21',b:[
`Dört tel:

- **SCLK:** saat
- **MOSI / SDO:** master’dan slave’e
- **MISO / SDI:** slave’den master’a
- **CS / SS:** her slave’e ayrı bir seçme teli. **0 olunca** o slave seçilir.

İki veri teli olduğu için aynı anda gönderip alabilir: **full duplex**.`,
{w:'spi'},
{key:'SPI neden I2C’den hızlı?',why:'SPI hatları **push-pull** sürülür: transistör hattı aktif olarak hem yukarı hem aşağı iter. I2C’de yukarı çıkmak için pull-up’ın kapasiteyi doldurması beklenir.',ex:'“I2C neden 60 Mbps’ye çıkamaz?” → open-drain + pull-up, RC süresi.'},
{img:'7-20',cap:'EEPROM okuma zamanlaması',x:'### 32 saat darbesinde bir okuma\n\n- **0–7:** Read komutu, 0000 0011\n- **8–15:** adresin üst baytı\n- **16–23:** adresin alt baytı\n- **24–31:** EEPROM’dan gelen veri\n\nVeri gelene kadar SDI hattı yüksek empedanstadır.'},
{sol:'EEPROM’dan bir bayt oku',say:'[[spi_transfer(x)]] bir bayt gönderir ve aynı anda gelen baytı döndürür.',code:`uint8_t eeprom_read(uint16_t addr) {
  uint8_t data;
  CS = ⟦0⟧;
  spi_transfer(⟦0x03⟧);
  spi_transfer(⟦(addr >> 8) & 0xFF⟧);
  spi_transfer(addr & 0xFF);
  data = spi_transfer(⟦0x00⟧);
  CS = ⟦1⟧;
  return data;
}`,n:['CS **aktif düşük**: 0 yapınca “sana söylüyorum” demiş olursun.','Read Instruction, 0000 0011.','Adres 16 bit, SPI ise bayt bayt gider. Üst 8 biti sağa kaydırıp önce onu yolla.','**Dummy bayt.** Saat yalnızca master gönderirken üretilir. Veri almak için bile 8 darbe üretmek zorundasın; ne gönderdiğin önemsiz.','İşin bitti, slave’i bırak.']},
{mini:'SPI’da 3 slave var. Master’da en az kaç tel gerekir?',o:[['4','Her slave’e ayrı CS lazım.'],['6','SCLK, MOSI, MISO ortak: 3. Artı 3 CS.'],['12','Veri ve saat telleri paylaşılır.']],a:1},
{more:'I2C ve SPI yan yana (21. slayt)',b:[{tbl:[['','I2C','SPI'],['Data rate','100 kbps, 400 kbps, 1 Mbps, 3.4 Mbps','60 Mbps’ye kadar'],['Rise/fall time','Hat kapasitesi ve pull-up’a bağlı (RC)','Belirli bir yük için tanımlı'],['Adresleme','Her çipte adres bacakları','Kontrolcüde CS bacakları (GPIO olabilir)'],['Yön','Half duplex','Full duplex'],['Sürüş','Open-drain','Data ve clock push-pull, CS open-drain']]}]}
]},
{id:'uart',t:'UART: saat olmadan anlaşmak',h:'Saat teli yoksa alıcı bitleri nasıl sayar?',r:'L7 s.22–24',b:[
{ana:'İki kişi karanlıkta el feneriyle haberleşiyor. Ortak saat yok, ama önceden “her işaret 1 saniye” diye anlaşmışlar. İşte o anlaşma **baud rate**.'},
{w:'uart'},
{flow:[['Hat boşta: 1','Kimse konuşmazken hat yüksektir.'],['Start biti: 0','Düşen kenar “başlıyorum” der. Alıcı **saatini burada başlatır**.'],['Veri bitleri','Alıcı her biti **ortasından** okur; kenarlarda değer henüz oturmamış olabilir.'],['Stop biti: 1','Çerçevenin bittiğini doğrular. Sonraki start alıcıyı yeniden senkronlar.']]},
{key:'Baud rate uyuşmazsa anlamsız karakter gelir',why:'Her bitte küçük bir kayma olur ve **birikir**. Kayma yarım biti geçince alıcı komşu biti okur. Slayta göre izin verilen fark **en fazla %10**.',ex:'“Terminalde anlamsız karakterler var, kablo sağlam.” → baud rate uyuşmazlığı; iki tarafı aynı yap, saat ayarını (PLL/FCY) kontrol et.'},
{fix:'%10 değeri slaytta böyle, sınavda bunu kullan. Yukarıdaki modelde 10 bitlik çerçevenin sonu yaklaşık %5’ten sonra kayıyor; pratikte daha küçük fark hedeflenir.'},
{mini:'9600 baud’da bir bit ne kadar sürer?',o:[['Yaklaşık 104 µs','1 / 9600 s = 104 µs.'],['9,6 ms','Süre = 1 / hız.'],['Alıcıya göre değişir','İki taraf aynı süreye ayarlanır.']],a:0},
`UART’ta en fazla **1 master, 1 slave** vardır (peer-to-peer). Tipik hızlar: 9600, 19200, 38400, 57600, 115200, 230400, 460800, 921600, 1 000 000, 1 500 000 bit/s.`
]},
{id:'can',t:'CAN: neden var, kim ne yapar?',h:'1983’te Bosch kilolarca kablodan nasıl kurtuldu?',r:'L7 s.25–39',b:[
{ana:'CAN’den önce her ECU, ihtiyaç duyduğu her ECU’ya **ayrı kablo** çekiyordu. CAN bunu bir toplantı odasına çevirdi: biri konuşur, herkes dinler, ilgilenmeyen duymazdan gelir.'},
{w:'wires'},
{img:'7-26',cap:'Bir araçtaki CAN hattı',x:'**CAN** asenkron, seri, **bus** topolojili bir protokoldür. Dağıtık kontrol sistemleri için yapılmıştır.\n\n- **CAN 2.0:** 1 Mbit/s’ye kadar, 8 bayt veri\n- **CAN FD:** 2–5 Mbit/s, 64 bayt veri'},
{sol:'Bir düğümün içinde kim ne yapar?',txt:'MCU → ⟦CAN Controller⟧ → TX/RX → ⟦CAN Transceiver⟧ → CANH / CANL → hattın iki ucunda ⟦120 Ω⟧',n:['Çerçeveyi **kurar ve çözer**, CRC’yi hesaplar. Data Link Layer (2). Örnek: MCP2515 ya da MCU’nun içindeki controller.','Lojik 0/1’i **gerilime** çevirir. Physical Layer (1). Örnek: MCP2551, TJA1050, SN65HVD230, TJA1043.','Sinyal kablonun ucundan **geri yansımasın** diye. Kablonun empedansına eşittir.']},
{w:'cantx'},
{hot:'7-37',cap:'Gerçek bir kartta CAN',pts:[[26,57,'CAN transceiver','Konnektörün hemen yanında: CANH/CANL gerilimlerini sürer ve okur.'],[41,62,'MCU, içinde CAN controller','Çerçeveyi kurar. Ayrı bir controller çipine gerek kalmamış.'],[68,55,'Anahtarlama devresi','MCU’nun PWM ile sürdüğü güç katı. EMI’nin kaynağı da burası; CRC’ye bu yüzden ihtiyaç var.']]},
{key:'Termination: hattın iki ucunda 120 Ω',why:'Yansıyan sinyal bitleri bozar. Tek 120 Ω yerine **60 Ω + 60 Ω + orta uçta kondansatör** (split termination) da olur. **Twisted pair** ise gürültünün iki tele eşit binmesini sağlar.',ex:'“Hat uzadı, CAN hataları arttı, osiloskopta çınlama var.” → termination eksik ya da yanlış.'},
{fix:'34. slayt “MCU ile transceiver arası UART ya da SPI” diyor. 35. slayttaki akışta veri yolu TX/RX lojik sinyalidir; SPI, harici controller’ı ya da akıllı transceiver’ı ayarlamak içindir.'},
`### Park hâlinde akü neden biter?`,
{w:'pn'},
{key:'Partial networking pil ömrünü korur',why:'Conventional CAN’de biri konuşunca **mesaj kendisine ait olmasa bile herkes uyanır**. Partial CAN transceiver’ı önceden tanımlı **wake-up frame**’i donanımda çözer, yalnızca gerekli ECU’nun beslemesini açar.',ex:'“Kapı düğmesi bütün ECU’ları uyandırıyor, akü bitiyor. Sebep ve çözüm?”'},
{imgs:[['7-31','Domain architecture: işleve göre gruplar, ortada Gateway'],['7-32','Zone architecture: araçtaki konuma göre gruplar']]},
{mini:'Kabloyu kısaltan, ECU’ları **konumuna** göre gruplayan mimari hangisi?',o:[['Domain','Domain işleve göre gruplar: Drivetrain-, Comfort-, Infotainment-CAN…'],['Zone','Zone ECU’ları merkezî bilgisayarlara Ethernet ile bağlanır.']],a:1},
{more:'CAN’in nesilleri',b:[{tbl:[['Yıl','Nesil','Hız ve payload'],['1983–2003','CAN 2.0 (Classical), ISO 11898-1/-2','1 Mbit/s, 8 bayt'],['2012–2016','CAN FD (Flexible Data rate)','8 Mbit/s’ye kadar, 64 bayt'],['2019','CAN SIC (Signal Improvement, CiA 601-4)','Transceiver iyileştirmesi: yansımaları azaltır'],['2020','CAN SIC XL','20 Mbit/s’ye kadar, 2048 bayt']]}]}
]},
{id:'hat',t:'Aynı anda konuşurlarsa?',h:'İki ECU aynı anda başlıyor. Çarpışma yok, kaybeden mesajı bozmuyor. Nasıl?',r:'L7 s.40–47',b:[
{big:'Bütün CAN tek cümle üstüne kurulu: **dominant (0), recessive’i (1) her zaman yener.**'},
{w:'canv'},
`Dominant bit hattı **aktif olarak sürer**, recessive bit hattı serbest bırakır. Tek bir düğüm bile 0 gönderse herkes 0 okur.`,
{w:'arb'},
{sol:'0x647 ile 0x6FF yarışıyor',say:'Küçük ID kazanır. Neden olduğunu bit bit gör.',txt:'Device A, 0x647 = ⟦110 0100 0111⟧\n\nDevice B, 0x6FF = ⟦110 1111 1111⟧\n\nİlk fark ⟦4. bitte⟧. Kazanan ⟦Device A⟧.',n:['6 → 110 (ID 11 bit olduğu için ilk hane 3 bit), 4 → 0100, 7 → 0111.','6 → 110, F → 1111, F → 1111.','1-1, 1-1, 0-0 aynı. Dördüncüde A 0, B 1 gönderiyor.','B “1 gönderdim ama 0 okudum” der ve **susar**. A hiçbir şey fark etmeden devam eder.']},
{img:'7-45',cap:'Osiloskopta arbitration',x:'### Kayıpsız (non-destructive)\n\nKazananın mesajı **bozulmaz**, zaman kaybı olmaz. Kaybeden sonra tekrar dener.\n\nBu yüzden güvenlik mesajlarına **küçük ID** verilir. Örnek: motor yağ basıncı 0x196, fren 0x19E ise 0x196 önce gider.'},
{mini:'Hangi ID ataması yanlış?',o:[['Fren basıncı 0x050','Küçük ID, yüksek öncelik: doğru.'],['Airbag çarpışma mesajı 0x7F0','En büyük ID’lerden biri: hat yoğunken en son o gider.'],['Koltuk konumu 0x600','Acelesi yok, düşük öncelik uygun.']],a:1},
{w:'canframe'},
{key:'CAN’de adres yok, mesaj kimliği var',why:'Node 1 hızını 0x121 ile yollar. Node 2’nin filtresi 0x100–0x1FF: **alır**. Node 3’ünki 0x320–0x352: **yok sayar**. Yeni bir dinleyici eklemek için göndereni değiştirmek gerekmez.',ex:'“Yeni bir gösterge ECU’su ekledik, motor ECU’sunun yazılımı değişmeli mi?” → Hayır, yalnızca yeni düğümün filtresi.'},
{img:'7-46',cap:'Classical CAN ve CAN FD',x:'### CAN FD’de iki hız\n\n**Arbitration** 500 kbit/s kalır: herkes aynı anda birbirini duymalı.\n\n**Veri bölümünde** tek konuşmacı kalmıştır, hız 2–5 Mbit/s’ye çıkar. Payload 8 yerine **64 bayt**. Yazılım yükleme (programming) çok kısalır.'}
]},
{id:'crc',t:'CRC: mesajın mührü',h:'Tek bit dönerse 50 km/h, 250 km/h olur. Kim fark edecek?',r:'L7 s.48–52',b:[
{ana:'Zarfın üstündeki mum mühür gibi. Gönderici mührü basar, alıcı kontrol eder. Mühür uymuyorsa zarf açılmıştır: **at**.'},
`Gönderici veriden bir sayı hesaplayıp sona ekler. Alıcı aynı hesabı yapar. **Kalan 0 ise kabul, değilse CRC Error.** Bölme XOR ile yapılır: aynıysa 0, farklıysa 1.`,
{w:'crc'},
{sol:'Elle CRC: veri 1101, polinom 1011',txt:'Eklenecek sıfır: ⟦3⟧ → ⟦1101000⟧\n\nKalan (CRC): ⟦001⟧\n\nGönderilen: ⟦1101001⟧, alıcıda kalan ⟦0⟧',n:['Polinom 4 bitse 4 − 1 = 3 sıfır.','Veri + 000. Bölünen bu.','1101000 → 0110000 → 0011100 → 0001010 → 0000001. Her adımda polinomu **soldaki ilk 1’in altına** hizala ve XOR’la.','Veri + CRC.','Sıfır çıkmazsa çerçeve atılır.']},
{key:'CRC hatayı bulur, düzeltmez',why:'Düzeltmek **ECC**’nin işidir (Ders 14). CAN’de hesaba **ID, kontrol bitleri (RTR, IDE, r0), DLC ve data** girer; CRC alanının kendisi girmez.',ex:'Verilen veri ve polinomla CRC hesaplatmak çok olası. Yukarıdaki modele kendi sayılarını yaz ve adımları karşılaştır.'},
{sol:'Aynı hesap C’de: CRC-4',say:'Polinom x⁴ + x + 1 = 10011 = 0x13.',code:`uint8_t crc4(uint8_t data) {
  uint16_t reg = (uint16_t)data ⟦<< 4⟧;
  for (int i = 11; i >= 4; i--) {
    if (⟦reg & (1u << i)⟧) {
      reg ⟦^=⟧ 0x13u << (i - 4);
    }
  }
  return ⟦reg & 0x0F⟧;
}`,n:['Sona 4 sıfır ekle. Sola 4 kaydırmak tam olarak bu.','Baştan sona git: bu bit 1 mi? 1 ise polinomu buraya hizala.','CRC’nin “çıkarması” XOR’dur. Kaydırma polinomu bitin altına getirir.','Geriye kalan son 4 bit CRC. [[crc4(0b10110011)]] = 0b0100, slayttakiyle aynı.']},
{mini:'CRC tutmadı. Alıcı ne yapar?',o:[['Hatalı biti düzeltir','CRC hangi bitin bozulduğunu söylemez.'],['Çerçeveyi atar','CRC Error. CAN’de gönderici çerçeveyi yeniden yollar.'],['Yine de kullanır','Bozuk veriyle motor sürülmez.']],a:1},
{fix:'48. slaytta CRC-15 polinomu doğru: x¹⁵+x¹⁴+x¹⁰+x⁸+x⁷+x⁴+x³+1 = **1100 0101 1001 1001**. Altındaki bit dizisi (1100 0101 1011 0001) polinomla uyuşmuyor; polinomu esas al.'},
`CRC yalnızca CAN’de değil: **firmware imajı**, **kalibrasyon verisi** ve **NVM** de açılışta ya da çalışırken CRC ile kontrol edilir.`
]},
{id:'dbc',t:'DBC: baytların sözlüğü',h:'Hattan 0x5A geldi. Sıcaklık mı, hız mı, kapı mı?',r:'L7 s.53–58',b:[
`Hatta yalnızca **ID + ham bayt** vardır. **DBC** dosyası hangi ID’de hangi sinyalin hangi bitlerde durduğunu söyler. **Mesaj ID’si bu sözlüğün anahtarıdır.**`,
{sol:'Bir DBC satırını oku',code:`BO_ ⟦291⟧ EngineData: 8 ECM
 SG_ VehicleSpeed : ⟦8|16⟧⟦@1+⟧ ⟦(0.1,0)⟧ [0|250] "km/h" ECM`,n:['Mesaj ID’si **decimal**. 291 = 0x123. 8 bayt, gönderen ECM.','8. bitten başla (2. baytın ilk biti), 16 bit al.','1 = little endian (Intel), + = unsigned. − olsaydı signed.','factor ve offset: **fiziksel = ham × factor + offset**.']},
{w:'dbc'},
{sol:'Mesajı çöz: ID 0x200, Data D0 07 01',say:'[[BO_ 512 BrakeData]], [[BrakePressure : 0|16@1+ (0.05,0)]], [[BrakeSwitch : 16|1@1+ (1,0)]]',txt:'0x200 = ⟦512⟧ → BrakeData\n\nHam basınç = ⟦0x07D0⟧ = 2000\n\nFiziksel = ⟦100 bar⟧, BrakeSwitch = ⟦1⟧',n:['2 × 256. Sözlükte 512’yi ara.','Little endian: **ilk gelen bayt düşük bayt**. 07 üste, D0 alta.','2000 × 0.05 + 0.','16. bit, yani üçüncü baytın ilk biti: 0x01 → 1.']},
{sol:'Aynısı C’de',code:`void decode_engine(const uint8_t d[8], float *temp, float *speed) {
  *temp = ⟦(int8_t)⟧d[0];
  uint16_t raw = ((uint16_t)⟦d[2] << 8⟧) ⟦| d[1]⟧;
  ⟦*speed⟧ = raw ⟦* 0.1f⟧;
}`,n:['Sıcaklık negatif olabilir, baytı işaretli yorumla.','Yüksek bayt sola 8 kayar.','Düşük bayt alta eklenir. OR burada “birleştir” demek.','Sonucu çağıranın değişkenine yaz: pointer (Ders 5).','DBC’deki factor.']},
{mini:'2 bayt geldi: [[E8 03]], little endian, factor 0.1. Değer?',o:[['100.0','0x03E8 = 1000, × 0.1 = 100.'],['5939.5','Baytları ters birleştirdin: 0xE803.'],['1000','Factor’ı unuttun.']],a:0},
{fix:'53. slaytta EngineTemp için “signed: true” yazıyor ama satırda [[@1+]] (unsigned) var. −40 °C taşıyabilmesi için [[@1-]] olmalı.'}
]},
{id:'dma',t:'DMA: CPU’yu hamallıktan kurtar',h:'100 örneği taşımak için işlemciyi 100 kez rahatsız etmeli miyiz?',r:'L7 s.59–61',b:[
{ana:'Yemeği bekleyen müşterinin her dakika mutfağa “oldu mu?” diye sorması **polling**. **DMA** garsondur: yemekleri masaya taşır, bitince bir kez haber verir.'},
{w:'dma'},
{img:'7-60',cap:'DMA controller’ın kendi yolu var',x:'**Direct Memory Access**, veriyi CPU’ya uğramadan taşıyan donanımdır. Üç yön:\n\n- **Peripheral → Memory:** ADC, CAN, LIN, sensör\n- **Memory → Peripheral:** UART, SPI, I2C, DAC\n- **Memory → Memory:** büyük tampon kopyası\n\nKazanç: düşük CPU yükü, yüksek throughput, daha az güç.'},
{sol:'DMA ile 100 ADC örneği (61. slayt)',code:`⟦volatile⟧ bool dma_done_flag = false;
uint16_t adc_buffer[BUFFER_SIZE];

void DMA_IRQHandler(void) {
  ⟦DMA_clear_transfer_complete_interrupt();⟧
  dma_done_flag = ⟦true⟧;
}

int main(void) {
  ADC_configure_for_batch(BUFFER_SIZE);
  DMA_configure(⟦ADC_DATA_REGISTER⟧, ⟦adc_buffer⟧, BUFFER_SIZE);
  DMA_enable_transfer_complete_interrupt();
  while (1) {
    dma_done_flag = ⟦false⟧;
    ⟦DMA_start();⟧
    ADC_start_batch();
    while (dma_done_flag == false) {
      ⟦control_loop_step();⟧
    }
    process_samples(adc_buffer, BUFFER_SIZE);
  }
}`,n:['Bayrağı ISR değiştiriyor. volatile olmazsa döngü sonsuza dek dönebilir.','Yoksa kesme bitmeden yeniden girer.','“100 örnek hazır.”','**Kaynak:** ADC’nin sonuç register’ı.','**Hedef:** RAM’deki dizi. Dizinin adı adresidir.','Yeni tur: önce bayrağı indir.','DMA, ADC’den **önce** başlar; yoksa ilk örnekler kaçabilir.','İşin güzelliği burada: örnekler toplanırken CPU motoru kontrol eder.']},
{key:'Buffer’a bayraktan önce dokunma',why:'DMA hâlâ yazıyorken okursan yarısı yeni, yarısı eski veridir.',ex:'DMA kodunda eksik satır tamamlatabilir: kaynak, hedef, sayı, bayrağı temizleme, bayrağı true yapma.'},
{mini:'DMA çalışırken CPU ne yapar?',o:[['Bekler','O zaman DMA’nın anlamı kalmazdı.'],['Başka işini yapar','Yalnızca bittiğinde bir interrupt alır.'],['Her baytı onaylar','Tam tersine, aktarımlara karışmaz.']],a:1}
]}
]});
