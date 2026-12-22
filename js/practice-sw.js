/* Ders 7, 8, 9 antrenmanı */
(function(){const X=(id,e)=>({...EE.old[id],...e});
EE.practice(7,{k:[
['I2C kaç hat kullanır?',['1','2','3','4'],1,'SDA (veri) ve SCL (saat).','L7 s.6'],
['UART’ta ortak saat hattı vardır.',false,'Yok. İki taraf aynı **baud rate**’te anlaşır.','L7 s.23'],
['CAN’de dominant bit hangisidir?',['0','1','İkisi de','Hızlı olan'],0,'0 dominant: hatta tek bir 0 varsa hat 0 görünür.','L7 s.40'],
['CAN hattının iki ucunda ne bulunur?',['120 Ω direnç','4.7 kΩ pull-up','20 pF kondansatör','Diyot'],0,'Yansımayı önler. İkisi paralel 60 Ω ölçülür.','L7 s.29'],
['SPI’da slave nasıl seçilir?',['Adres göndererek','CS hattını 0 yaparak','ID ile','Baud ile'],1,'Her slave’in kendi chip select’i vardır.','L7 s.18'],
['Classical CAN’de bir çerçeve en fazla kaç bayt veri taşır?',['4','8','16','64'],1,'64 bayt CAN FD’dedir.','L7 s.46'],
['CRC hatayı düzeltir.',false,'Yalnızca **algılar**. Düzelten ECC’dir.','L7 s.48'],
['DMA ne işe yarar?',['Veriyi CPU’yu meşgul etmeden taşır','Bellek boyutunu artırır','CAN hızını artırır','Hataları düzeltir'],0,'CPU bu sırada kontrol döngüsünü çalıştırır.','L7 s.59'],
'7.harita.5'
],o:[
'7.i2c.10',
'7.i2c.13',
'7.i2c.14',
'7.spi.6',
'7.uart.5',
['UART 9600 baud, 8N1. Bir bayt göndermek kaç ms?',['0.83','1.04','9.6','0.104'],1,'10 bit / 9600 = 1.04 ms. Start ve stop’u unutma.','L7 s.23–25'],
'7.can.14',
['ID’ler 0x120, 0x0F0, 0x300 aynı anda başlıyor. Kim kazanır?',['0x120','0x0F0','0x300','İlk bağlanan'],1,'En küçük ID.','L7 s.43'],
'7.hat.10',
['DBC: [[SG_ Speed : 8|16@1+ (0.01,0)]]. Speed hangi baytlarda?',['0 ve 1','1 ve 2','8 ve 9','2 ve 3'],1,'8. bitten başlıyor: 8 / 8 = 1. bayt. 16 bit = 2 bayt.','L7 s.53'],
['CAN-H ile CAN-L neden birbirine sarılır (twisted pair)?',['Gürültü ikisine eşit biner, fark değişmez','Daha hızlı olsun diye','Akım artsın diye','Renk karışmasın diye'],0,'Alıcı yalnızca **farka** bakar.','L7 s.34; L2 s.14–15'],
'7.dma.6',
X('7.crc.4')
],z:[
'7.hat.7','7.hat.11','7.dbc.6',
X('7.spi.5',{bw:['CS **aktif düşük**: 0 yapınca o çip dinlemeye başlar.','EEPROM’a “okuyacağım” demenin kodu (Read Instruction).','Adres 16 bit ama bir seferde 8 bit gider. Üst yarıyı aşağı indir.','Alt yarıyı bırak, üstü sil.','İşin bitince serbest bırak. Erken yaparsan veri gelmez.','Dummy gönderirken gelen bayt cevabımızdı.']}),
X('7.crc.6',{bw:['CRC-4: polinomun derecesi kadar, 4 sıfır eklenir.','Sıradaki en üst bite bakıyoruz.','CRC bölmesinde çıkarma XOR’dur.','Kendi hesabın gelenle aynıysa çerçeve sağlam.']}),
X('7.dma.5',{bw:['ISR değiştirecek, main okuyacak.','“Bitti” işareti.','Kaynak: ADC sonucunu buraya bırakır.','Hedef: RAM’deki dizi. Dizinin adı zaten adresidir.','Yeni tur başlamadan işareti indir; yoksa eski “bitti”yi görürsün.','Dolan dizi işlensin.']}),
X('7.dbc.7',{walk:[['DBC ne diyor?','Hatta yalnızca 8 bayt var, anlamı yok. DBC “sıcaklık 0. baytta, hız 1 ve 2. baytta, onda bir çözünürlükle” der.'],['Neden [[*temp]]?','Fonksiyon iki sonuç vermeli ama return bir tane döndürür. Bu yüzden **adresler** verilmiş; o adreslere yazacağız.'],['Sıcaklık','İşaretli olduğu için önce [[int8_t]]’ye çevir. Çevirmezsen −10 °C, 246 görünür.','*temp = (float)(int8_t)d[0];'],['Hızı birleştir','Little-endian: d[1] küçük parça, d[2] büyük parça. Büyüğü 8 bit sola it, küçüğü yanına koy.','uint16_t raw = ((uint16_t)d[2] << 8) | d[1];'],['Factor','Ham 905, gerçekte 90.5 km/h.','*speed = raw * 0.1f;']]}),
{t:'write',q:'I2C’den gelen iki baytlık sıcaklığı çöz: önce yüksek bayt gelir, birim 0.01 °C, işaretli. Slave cevap vermezse −1000 döndür. [[i2c_write()]] ACK’te 0 döndürür, [[i2c_read(1)]] ACK’li, [[i2c_read(0)]] NACK’li okur.',starter:`float read_temp(uint8_t addr) {

}`,checks:[['Start',/i2c_start\(\)/],['Adres + okuma biti',/addr<<1\)\|1|addr<<1\|1|addr\*2\+1/],['ACK kontrolü',/[!=]=0|if\(i2c_write/],['Hata değeri',/return-1000/],['İlk bayt ACK’li',/i2c_read\(1\)/],['Son bayt NACK’li',/i2c_read\(0\)/],['Stop',/i2c_stop\(\)/],['Yüksek baytı kaydırıyor',/<<8/],['0.01 ile çarpıyor',/0\.01f?|\/100/]],sol:`float read_temp(uint8_t addr) {
  i2c_start();
  if (i2c_write((addr << 1) | 1) != 0) {
    i2c_stop();
    return -1000.0f;
  }
  uint8_t hi = i2c_read(1);
  uint8_t lo = i2c_read(0);
  i2c_stop();
  int16_t raw = (int16_t)(((uint16_t)hi << 8) | lo);
  return raw * 0.01f;
}`,walk:[['Telefon et','I2C konuşması hep start ile başlar.','i2c_start();'],['Kimi arıyorsun?','Adres 7 bit. Bir sola kaydırıp boşalan yere R/W bitini koyarız. Okuma = 1.','i2c_write((addr << 1) | 1)'],['Açtı mı?','ACK 0’dır. 0 değilse kimse yok: hattı **bırak** ve hata döndür. stop’u unutursan hat meşgul kalır.','if (... != 0) {\n  i2c_stop();\n  return -1000.0f;\n}'],['İki bayt oku','İlkinden sonra “devam et” (ACK), sonuncudan sonra “yeter” (NACK).','uint8_t hi = i2c_read(1);\nuint8_t lo = i2c_read(0);\ni2c_stop();'],['Birleştir','Yüksek bayt önce geldi. İşaretli olduğu için int16_t.','int16_t raw = (int16_t)(((uint16_t)hi << 8) | lo);'],['Birime çevir','','return raw * 0.01f;']],ref:'L7 s.12–18'},
['8 MHz, BRG16 = 1, BRGH = 1, formül Fosc / (4·(n+1)). 9600 baud için n?',['51','207','103','12'],1,'8 000 000 / (4 · 9600) − 1 ≈ 207. Hocanın projesinde 51 yazıyor; o ancak BRG16 = 0 iken 9600 verir.','Proje: UART']
]});
EE.practice(8,{k:[
['AUTOSAR’ın temel amacı nedir?',['Uygulamayı donanımdan bağımsız yapmak','Kodu kısaltmak','C yerine yeni dil getirmek','İşletim sistemini kaldırmak'],0,'Aynı uygulama başka işlemcide de çalışsın.','L8 s.2–3'],
['ASW ile BSW arasındaki tek kapı hangisidir?',['MCAL','RTE','VFB','DCM'],1,'Runtime Environment.','L8 s.8'],
['Register’lara dokunan katman hangisi?',['ASW','RTE','MCAL','Services'],2,'Microcontroller Abstraction Layer.','L8 s.21'],
['VFB çalışan ECU’nun içinde bulunur.',false,'VFB yalnızca **tasarım** aşamasındaki sanal hattır. Gerçekte yerini RTE ve BSW alır.','L8 s.11'],
['Sender-Receiver ne taşır?',['Veri','Hizmet isteği','Elektrik','Kod'],0,'Client-Server ise hizmet ister: “LED’i yak”.','L8 s.28'],
'8.neden.4'
],o:[
{t:'match',q:'Restoran benzetmesi',p:[['ASW','Aşçı: yalnızca yemeğe odaklanır'],['RTE','Garson: iki tarafı konuşturur'],['MCAL','Mutfağın gaz ve su tesisatı'],['VFB','Restoran açılmadan önceki plan']],ref:'L8 s.6–15'},
'8.swc.8','8.katman.10','8.katman.11',
{t:'mcq',q:'SWC başka ECU’ya taşındı. SWC’nin kodunda ne değişir?',o:['Hiçbir şey','CAN ID’leri','Register adresleri','Bütün Rte çağrıları'],a:0,why:'Yalnızca RTE/BSW konfigürasyonu değişir. Zaten bütün amaç bu.',ref:'L8 s.14'},
['“ASW doğrudan ADC register’ını okuyor, çok hızlı çalışıyor.” En büyük sakınca?',['İşlemci değişince uygulama yeniden yazılır','Kod uzar','RTE bozulur','CAN yavaşlar'],0,'Taşınabilirlik kaybolur.','L8 s.21'],
['Hocanın 8_Autosar_Simple_Project’inde hangi şey gerçek AUTOSAR’a **aykırı**?',['SWC’nin Dio/Uart fonksiyonunu doğrudan çağırması','LED Handler’ın RTE’den okuması','SchM’nin sırayla çağırması','RTE’de değişken bulunması'],0,'Kodun yorumunda da yazıyor: SWC, MCAL’a doğrudan erişemez.','Proje: entegre']
],z:[
{t:'open',q:'**Hikâye.** Bir silecek firması, çip krizi yüzünden NXP’den Infineon’a geçti. Uygulama kodu [[PORTB]] register’larını doğrudan kullanıyordu. Altı ay gecikme oldu. AUTOSAR olsaydı ne farklı olurdu? Katman adlarıyla anlat.',ans:'Uygulama (ASW) donanımı hiç görmezdi; yalnızca **RTE** üzerinden “silecek anahtarı açık mı?” diye sorardı. **ECU Abstraction Layer** sinyali donanımdan bağımsız sunar, register erişimi yalnızca **MCAL**’dadır. Çip değişince yeni üreticinin MCAL’ı alınır ve yeniden konfigüre edilir; ASW aynen kalır.',pts:['ASW yalnızca RTE ile konuşur','ECU-AL donanımı gizler','Register yalnızca MCAL’da','Yalnızca MCAL değişir, ASW kalır'],hints:['PORTB hangi üreticinin ismi?','Hangi katman değişir, hangileri kalır?'],ref:'L8 s.2–3, 15, 21'},
{t:'open',q:'Radarla mesafe okuyan, karar veren ve frenleyen bir ACC için kaç SWC önerirsin? Aralarındaki veri akışını ve portları iki üç cümleyle yaz.',ans:'Üç SWC: **Sensor SWC** (mesafeyi okur, sender), **Control SWC** (mesafeyi alır, karar verir; hem receiver hem sender), **Actuator SWC** (fren isteğini alır). Veriler **sender-receiver** ile, “freni uygula” gibi hizmetler **client-server** ile RTE üzerinden gider. Hiçbiri diğerinin hangi ECU’da olduğunu bilmez.',pts:['Sensor / Control / Actuator ayrımı','Sender-receiver','RTE üzerinden','Yerlerini bilmezler'],hints:['Ölç, karar ver, uygula.'],ref:'L8 s.6–14'},
{t:'order',q:'Bir sıcaklık değeri aşağıdan yukarı nasıl çıkar?',s:['Sensör gerilimi','MCAL: ADC count','ECU Abstraction: °C değerine çevrilir','RTE: değer portta sunulur','Application SWC: karar verir'],ref:'L8 s.20–22'}
]});
EE.practice(9,{k:[
['Gerçek zamanlı sistem ne demek?',['Çok hızlı sistem','Sonucu belirlenen sürede veren sistem','İnternete bağlı sistem','Çok çekirdekli sistem'],1,'Önemli olan hız değil, **deadline**.','L9 s.2'],
['[[vTaskDelay()]] çağıran görev hangi duruma geçer?',['Running','Blocked','Suspended','Deleted'],1,'Süre dolunca kendisi döner.','L9 s.7'],
['Mutex’i kim geri verir?',['Herhangi bir görev','Onu alan görev','Scheduler','ISR'],1,'Sahiplik (ownership).','L9 s.9–12'],
['Hiç hazır görev yoksa ne çalışır?',['Idle task','main','Hiçbir şey, CPU kapanır','Watchdog'],0,'','L9 s.5'],
['FreeRTOS’ta priority 3, priority 1’den önce çalışır.',true,'Büyük sayı = yüksek öncelik.','L9 s.4'],
{t:'order',q:'Paylaşılan değişkene güvenli erişim',s:['[[xSemaphoreTake(xMutex, …)]]','Değişkeni değiştir','[[xSemaphoreGive(xMutex)]]','[[vTaskDelay(…)]]'],ref:'L9 s.9'},
'9.sem.4'
],o:[
'9.rtos.10',
['İki görev aynı anda [[counter++]] yapıyor; counter 5. Sonuç neden bazen 6 olur?',['İkisi de 5’i okudu, ikisi de 6 yazdı','Derleyici hatası','int taşması','Tick çok hızlı'],0,'Lost update. Oku-artır-yaz bölünebilir.','L9 s.8'],
X('9.mutex.4',{bw:['Mutex, semaphore ailesinden: başlık dosyası semphr.h.','Tipi de aynı aileden.','Dokunmadan önce anahtarı al.','Gelene kadar bekle.','İş bitti, anahtarı ver.','500 ms’yi tick’e çevir.','0 = output.','Mutex’i oluştur, sonucu handle’a koy.','Bu olmadan hiçbir görev çalışmaz.']}),
X('9.sem.3',{bw:['Zili çalan Give yapar.','Zili bekleyen Take yapar ve uyur.','Tersine çevir.','İki durumlu (var/yok) semaphore yeter.']}),
X('9.suspend.4',{bw:['Görevin kimlik kartı tipi.','Dışarıdan durdur.','Kaldığı yerden sürdür.','Kartı FreeRTOS dolduracak, **adresini** ver.','Motordan yüksek olmalı ki araya girebilsin.']}),
'9.mutex.13','9.queue.10',
['Queue dolu ve [[xQueueSend(q, &v, 0)]] çağrıldı. Ne olur?',['Hemen hata döner, veri eklenmez','Sonsuza dek bekler','En eski veri silinir','Program çöker'],0,'Bekleme 0 tick. Dönüş değerine bakmazsan veriyi **sessizce** kaybedersin.','L9 s.15'],
['Binary semaphore oluşturulduktan hemen sonra ilk Take ne yapar?',['Hemen geçer','Bekler, çünkü boş doğar','Hata verir','Mutex’e dönüşür'],1,'Hocanın semaphore projesinde bu yüzden main’de bir Give var.','Proje: rtos'],
{t:'match',q:'Fonksiyonu işine bağla.',p:[['[[xTaskCreate]]','Görevi kaydeder'],['[[vTaskStartScheduler]]','Görevleri çalıştırmaya başlar'],['[[xQueueReceive]]','Veri gelene kadar bekler ve kopyalar'],['[[vTaskSuspend]]','Resume gelene kadar durdurur']],ref:'L9'}
],z:[
X('9.mutex.12',{bw:['Tipsiz adresi önce TickType_t adresine çevir, sonra içindeki değeri oku.','Göreve özel gecikme.','Oluşturulamadıysa NULL gelir; kontrol et.','Hızlı görevin ayarının **adresi**.','Yavaşınki.']}),
X('9.queue.8',{bw:['Queue adresten kopyalar.','Kuyruk doluysa en çok 10 ms bekle.','Başarılı değilse…','…hatayı bildir.','Boyut sabit.','Her elemanın bayt sayısı; gönderilen tiple aynı.','Bellek yetmezse NULL.']}),
X('9.queue.7',{walk:[['Şu anki kod ne yapıyor?','Veri gelene kadar **sonsuza dek** bekliyor. Gönderici ölürse görev uyumaya devam eder ve [[receivedSpeed]] eski değerde kalır. Sürücü 90 görür, araç duruyordur.'],['1. Beklemeyi sınırla','[[portMAX_DELAY]] yerine 200 ms yaz. Gönderici 100 ms’de bir yolluyor; iki kez kaçırdıysa sorun var.','xQueueReceive(xSpeedQueue, &speedData, pdMS_TO_TICKS(200))'],['2. Geldi mi?','Fonksiyon iki sebeple döner: veri geldi **ya da** süre doldu. Hangisi olduğunu dönüş değeri söyler.','if (xQueueReceive(...) == pdPASS) {\n  // veri geldi\n} else {\n  // sure doldu\n}'],['3. Mantıklı mı?','Veri gelmiş olması doğru olduğu anlamına gelmez. 250 km/h’yi aşana inanma.','if (speedData <= MAX_VALID_SPEED_KPH) {\n  receivedSpeed = speedData;\n}'],['4. Kötü durumda ne yapacağız?','İki kötü durum var: saçma veri ve sessizlik. İkisinde de aynı şey: hatayı işaretle, güvenli değere düş.','queueError = true;\nreceivedSpeed = 0;'],['5. Birleştir','İç içe iki if, iki else. Her else’te aynı iki satır.']]}),
{t:'write',q:'İki görev aynı UART’a yazıyor. [[uart_puts(const char *s)]] fonksiyonunu mutex ile koru: en çok **50 ms** bekle; alınamazsa [[uartError = true]].',starter:`void safe_print(const char *s) {
  // xUartMutex hazir

}`,checks:[['50 ms sınırlı Take',/xSemaphoreTake\(xUartMutex,pdMS_TO_TICKS\(50\)\)/],['Dönüş değeri kontrolü',/[!=]=(pdPASS|pdTRUE)|(pdPASS|pdTRUE)[!=]=/],['Yazdırıyor',/uart_puts\(s\)/],['Give',/xSemaphoreGive\(xUartMutex\)/],['Give, yazmadan sonra',/uart_puts\(s\);xSemaphoreGive/],['Hata bayrağı',/uartError=true/]],sol:`void safe_print(const char *s) {
  if (xSemaphoreTake(xUartMutex, pdMS_TO_TICKS(50)) == pdTRUE) {
    uart_puts(s);
    xSemaphoreGive(xUartMutex);
  } else {
    uartError = true;
  }
}`,walk:[['Sorun','İki kişi aynı kâğıda aynı anda yazıyor, harfler karışıyor. Kâğıdın **anahtarı** olsun.'],['Anahtarı iste','En çok 50 ms bekle.','xSemaphoreTake(xUartMutex, pdMS_TO_TICKS(50))'],['Alabildin mi?','Dönüş değeri pdTRUE ise evet.','if (... == pdTRUE) {\n}'],['Yaz','**Bütün** metni yaz. Yarısında bırakırsan yine karışır.','uart_puts(s);'],['Anahtarı geri ver','Yalnızca **aldıysan** ver. O yüzden if’in içinde.','xSemaphoreGive(xUartMutex);'],['Alamadıysan','Sessizce geçme, bildir.','else {\n  uartError = true;\n}']],ref:'L9 s.9, 14'},
{t:'bug',q:'Queue kullanan kodda üç hata var.',code:`QueueHandle_t q;
void vSend(void *p) {
  uint16_t v = 0;
  for (;;) {
    v++;
    xQueueSend(q, v, portMAX_DELAY);
  }
}
int main(void) {
  xTaskCreate(vSend, "S", 128, NULL, 1, NULL);
  vTaskStartScheduler();
  q = xQueueCreate(5, sizeof(uint16_t));
}`,bad:{6:'Değer değil **adres** verilir: [[&v]]. Sonsuz bekleme de araç için uygun değil.',7:'(Bu satırdan önce) [[vTaskDelay]] yok; görev hiç dinlenmeden gönderir.',12:'Queue, scheduler başladıktan **sonra** oluşturuluyor. Bu satıra hiç gelinmez; q hep NULL.'},hints:['Queue neyi ister: değer mi, adres mi?','Döngünün kapanışından önce ne eksik?','vTaskStartScheduler geri döner mi?'],ref:'L9 s.13–16'}
]});
})();
