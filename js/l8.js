EE.lessons.push({id:8,w:'w8',nc:1,title:'AUTOSAR’a giriş',sub:'Kod sorusu yok. Aynı uygulama, farklı donanım: katmanları ve sebeplerini anlat.',sec:[
{id:'neden',t:'Sorun neydi?',h:'Çip krizi çıktı, tedarikçi değişti. Kodu baştan mı yazacağız?',r:'L8 s.2–4',b:[
{ana:'Eskiden her telefonun kendi şarj soketi vardı; telefon değişince aleti atardın. **Proprietary software** da böyleydi: yazılım tek bir donanıma göre yontulmuştu. AUTOSAR, otomotivin USB-C’sidir.'},
{img:'8-2',cap:'Proprietary software: donanım değişince parça oturmuyor',x:'**AUT**omotive **O**pen **S**ystem **AR**chitecture. Çözdüğü dertler:\n\n- Çok sayıda çip üreticisi var, **portability** zor ve pahalı.\n- Farklı ECU’lar farklı MCU kullanıyor, her birine ayrı yazılım gerekiyor.\n- Araçlar internete bağlandı; **updatability** şart oldu.'},
{key:'AUTOSAR’ın tek cümlelik amacı',why:'**Uygulama yazılımını donanımdan ayırmak.** Gerisi (RTE, MCAL, VFB) bunun nasıl yapıldığıdır. Bir soruda takılırsan “bu parça ASW’yi donanımdan nasıl koruyor?” diye sor.',ex:'“Şirket NXP’den Infineon’a geçti, uygulama kodunun tamamı yeniden yazıldı. Ne yanlıştı, ne kullanılmalıydı?”'},
{mini:'Bir firma her yeni MCU’da uygulamayı baştan yazıyor. Kök sebep?',o:[['CAN hızı yetersiz','Taşınabilirlikle ilgisi yok.'],['Uygulama doğrudan MCU register’larına dokunuyor','Arada soyutlama katmanı yok; çip değişince her satır değişiyor.'],['Kod C yerine Simulink’te yazılmış','Simulink aksine donanımdan bağımsızlaştırır.']],a:1}
]},
{id:'swc',t:'SWC, middleware ve VFB',h:'Radar bir ECU’da, fren başka ECU’da. Kod bunu bilmek zorunda mı?',r:'L8 s.5–14',b:[
`Uygulama **Software Component (SWC)** denen parçalara bölünür. SWC’ler birbirine doğrudan bağlı değildir; aradaki **middleware = RTE + BSW** taşır.`,
{flow:[['Radar','Öndeki aracı görür.'],['Sensor SWC','Sinyal middleware’den buraya gelir.'],['Control SWC','“Fren gerekiyor mu?” kararını verir.'],['Actuator SWC','Frene sinyal yollar.']]},
{w:'vfb'},
{imgs:[['8-6','Üç SWC tek ECU’da'],['8-8','Aynı üç SWC bu kez ayrı ECU’larda']]},
{key:'SWC komşusunun yerini bilmez',why:'Yalnızca **RTE ile** konuşur. Bu yüzden ECU içi iletişim ile CAN üzerinden iletişim SWC için aynıdır. SWC’yi taşımak kod değil, **konfigürasyon** değişikliğidir.',ex:'“Control SWC’yi başka ECU’ya taşıyoruz, kodunda ne değişir?” → Hiçbir şey; RTE/BSW ayarı değişir, veri artık CAN/LIN/Ethernet’ten geçer.'},
{img:'8-11',cap:'VFB: donanım henüz yok',x:'### Virtual Function Bus\n\nOrtada ECU yokken bütün SWC’ler sanal bir hatta bağlanıp **test edilir**.\n\nTest bitince SWC’ler olduğu gibi gruplanır, ECU’lara dağıtılır. Gerçek ECU’da VFB’nin işini **RTE + BSW** yapar.'},
{sol:'Geliştirme sırası',txt:'⟦SWC’leri modelle⟧ → ⟦VFB’de test et⟧ → ⟦ECU’lara dağıt⟧ → ⟦RTE + BSW devralır⟧',n:['Uygulama, birbirine bağlı parçalar olur.','Donanım gerekmez; hatalar erken bulunur.','Hangi SWC hangi ECU’da çalışacak?','Sanal hattın yerini gerçek katmanlar alır.']},
{mini:'VFB’nin gerçek ECU’daki karşılığı nedir?',o:[['MCAL','MCAL yalnızca donanım sürücüsü.'],['RTE ve BSW','Bağlantıyı gerçek hayatta bu ikisi kurar.'],['Simulink','Model aracı, çalışan ECU’da yok.']],a:1}
]},
{id:'katman',t:'Katmanlar: kim neyi bilir?',h:'Tek bir fonksiyon adına bakıp hangi katman olduğunu söyleyeceksin.',r:'L8 s.9, 15–21',b:[
{ana:'Lokanta: **ASW** müşteri, “çorba” der. **RTE** garson, siparişi taşır. **BSW** mutfak, çorbayı yapar. **MCAL** ocağın düğmesine dokunan el. Müşteri ocağın gazlı mı elektrikli mi olduğunu bilmez.'},
{w:'layers'},
{img:'8-15',cap:'Slayttaki AUTOSAR yapısı',x:'**AUTOSAR Classic**, öngörülebilirlik, güvenlik ve hızlı tepki isteyen derin gömülü sistemler içindir.\n\nÜç katman: **Application, RTE, BSW**.\n\nBSW’nin içi: **Services**, **ECU Abstraction**, **MCAL** ve yandan inen **Complex Device Drivers**. Bu şemayı bir kez kendin çiz.'},
{sol:'Aynı sıcaklığı iki katmandan okumak',code:`// ⟦MCAL⟧
Adc_StartGroupConversion(⟦ADC_GROUP_1⟧);
Adc_ReadGroup(ADC_GROUP_1, ⟦&rawValue⟧);

// ⟦ECU Abstraction⟧
uint16 t = EcuAb_GetSensorValue(⟦SENSOR_COOLANT_TEMPERATURE⟧);`,n:['Doğrudan MCU donanımıyla konuşur. Çip değişirse değişir.','**Nereden** okunduğunu söylüyor: ADC grubu.','Sonucu bu adrese yaz. Ham ADC sayısı, derece değil.','MCAL’ı içeride kullanır, yukarıya tek tip arayüz verir.','**Neyin** okunduğunu söylüyor: soğutma suyu.']},
{key:'Adından katmanı tanı',why:'Pin, kanal, grup, register adı → **MCAL**. Sensör ya da sinyal adı → **ECU-AL**. [[Rte_]] → SWC’nin RTE çağrısı. [[SchM_]] → BSW scheduler.',ex:'Bir satır C verip “hangi katman, neden?” sorar.'},
{sort:'Hangi katman?',b:['MCAL','ECU-AL','RTE çağrısı'],i:[['[[Dio_WriteChannel(CH_8, 1);]]',0],['[[EcuAb_GetSensorValue(SENSOR_OIL_TEMP);]]',1],['[[Rte_Read_ButtonState();]]',2],['[[Adc_ReadGroup(ADC_GROUP_1, &raw);]]',0],['[[Rte_Call_LedDriver_On();]]',2]]},
{img:'8-18',cap:'ASW ve BSW birleştirilip MCU’ya yüklenir',x:'### Kim nasıl üretilir?\n\n- **ASW:** Simulink modeli → Embedded Coder → C\n- **BSW:** konfigürasyon araçları (Vector, EB tresos)\n- **CDD:** özel ve zaman kritik, genelde **elle** yazılır\n\nYakıt püskürtmede miktarı ASW **hesaplar**; sensörü okuyup enjektörü süren BSW’dir.'},
{hot:'8-20',cap:'Gerçek örnek: traction inverter',pts:[[34,53,'Safe MCU','Tork isteğini alır, üç faz (u, v, w) için PWM hesaplar.'],[51,47,'İzole gate driver’lar','MCU’nun 5 V’luk sinyalini yüksek gerilimli transistörlere taşır.'],[65,47,'IGBT / SiC FET’ler','400–800 V’u motora anahtarlar.'],[90,47,'Traction motor','Konum, hız, akım ve sıcaklık sensörleri buradan MCU’ya geri döner: overcurrent koruması ve tork tahmini.']]},
{sol:'ECU-AL fonksiyonu yaz: sensörden dereceye',say:'12 bit ADC, 5 V referans, sensör 10 mV/°C.',code:`float EcuAb_GetCoolantTemp_C(void) {
  uint16_t raw;
  ⟦Adc_StartGroupConversion(ADC_GROUP_1);⟧
  Adc_ReadGroup(ADC_GROUP_1, ⟦&raw⟧);
  float volt = ⟦raw * 5.0f / 4095.0f⟧;
  return ⟦volt / 0.01f⟧;
}`,n:['İşin donanım kısmını MCAL’a yaptır.','Fonksiyon sonucu **bizim** değişkene yazacak.','12 bit → en büyük kod 4095. raw/4095 oranı 5 V’un kaçta kaçı olduğunu verir.','Her derece 0,01 V ise kaç derece var? Bölerek bul.']},
{more:'Katman tablosu (tam hâli)',b:[{tbl:[['Katman','Donanıma bağlı mı?','İçeriği','Nasıl üretilir?'],['ASW','Hayır','Motor/aktüatör kontrolü, SWC’ler','Simulink → Embedded Coder'],['RTE','Hayır (arayüz)','SWC’ler arası iletişim, portlar','Araçla üretilir'],['Services','Çoğu hayır','System, Memory, Crypto, Communication, Off-board comm.','Vector, EB tresos'],['ECU Abstraction','Karta bağlı, MCU’dan soyut','I/O HW Abstraction, on-board device, memory HW, crypto HW','Konfigürasyon araçları'],['MCAL','**Evet, tamamen**','ADC, DIO, PWM, SPI, CAN sürücüleri','MCU üreticisi + konfigürasyon'],['CDD','Evet','Özel, zaman kritik sürücüler','Genelde **elle**']]}]}
]},
{id:'ornek',t:'Butona bas, LED yansın: AUTOSAR yolu',h:'Tek satırlık işi neden beş dosyaya böldük?',r:'L8 s.22–29',b:[
`MPLAB projesinde üç klasör var: **MCAL, BSW, ASW**. RB7 buton, RB8 LED. Butona basınca LED yanar ve UART’tan mesaj gider.`,
{w:'asr1'},
{sol:'LED’i yöneten SWC',code:`void Runnable_LED_Control(void) {
  if (⟦Rte_Read_ButtonState()⟧) {
    ⟦Rte_Call_LedDriver_On();⟧
  } else {
    Rte_Call_LedDriver_Off();
  }
}`,n:['**Sender-Receiver:** veri paylaşımı. Button_Reader yazar, LED ve UART okur. Pinden değil RTE’den okuyoruz.','**Client-Server:** hizmet isteme. “LED’i yak” diyoruz, hangi pin olduğunu bilmiyoruz.']},
{key:'Write/Read = Sender-Receiver, Call = Client-Server',why:'İletişim tipi isimden okunur. SWC içinde [[Dio_WriteChannel]] ya da [[LATB]] görmek **mimari hatadır**: SWC’yi donanıma bağlar.',ex:'“Bu SWC’deki mimari hatayı bul” diye kod verir.'},
{fix:'Bu öğretici projede Button_Reader, [[Dio_ReadChannel]]’ı doğrudan çağırıyor. Ticari AUTOSAR’da bu okuma da ECU Abstraction ve RTE üzerinden geçer.'},
{code:`#include "BSW/SchM.h"
int main(void) {
  SchM_Init();
  while (1) {
    SchM_Run();      // runnable'lari sirayla cagirir
  }
}`,cap:'main.c: tek işi scheduler’ı çalıştırmak'},
{sol:'Örnek 2: basit task scheduler',say:'İşletim sistemi yok, timer yok; yalnızca bir sayaç. Buton 10 ms’de, UART 100 ms’de bir.',code:`static uint32_t tick = 0;

void TaskScheduler_Tick(void) {
  DelayMs(1);
  ⟦tick++;⟧
}
void TaskScheduler_Dispatch(void) {
  if (⟦tick % 10 == 0⟧) {
    Runnable_Button_Read();
    Runnable_LED_Control();
  }
  if (⟦tick % 100 == 0⟧) {
    Runnable_UART_Logger();
  }
}`,n:['Her çağrıda 1 ms geçti say.','10’a kalansız bölünüyorsa 10 ms’lik görevlerin sırası.','Aynı mantık, 100 ms. (Slaytta dispatcher’ın içi yok, mantığını biz kurduk.)']},
{mini:'SWC içinde [[LATBbits.LATB8 = 1;]] yazılmış. Derlenir ve çalışır. Sorun ne?',o:[['Sorun yok','Çalışır ama mimariyi bozar.'],['SWC donanıma bağlandı','Başka çipe geçince SWC değişmek zorunda; AUTOSAR’ın amacı tam bunu önlemekti.'],['LED çok hızlı yanar','Hızla ilgisi yok.']],a:1},
{more:'Simülasyonda nasıl denenir?',b:['Debug → **Stimulus** → RB7’yi seç → **Fire** (High). RB8’in Low’dan High’a geçtiğini görürsün; [[U1TXREG]] değeri RB7’ye göre değişir.\n\nTicari AUTOSAR yazılımında zamanlama ve diagnostik için **bir işletim sistemi (OS)** kullanılır; bu iki örnek yalnızca temeli gösterir.']}
]}
]});
