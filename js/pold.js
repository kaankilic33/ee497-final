/* İlk sürümdeki ders içi alıştırmalar: artık ders sonu antrenmanında kullanılıyor */

EE.old['7.harita.5']={t:'match',q:'Uygulamayı en uygun arayüzle eşleştir.',p:[['MCU’da 2 boş pin var; 5 yavaş sensör okunacak','I2C'],['Kart üstündeki harici flash’tan saniyede megabaytlar okunacak','SPI'],['GPS modülü tek bir MCU’ya bağlanacak','UART'],['Motor, fren ve gösterge ECU’ları araç içinde konuşacak','CAN']],why:'Cihaz sayısı, mesafe ve hız üçlüsüne bak.',ref:'L7 s.2–24'};
EE.old['7.i2c.10']={t:'fill',q:'24FC256’da A2=0, A1=1, A0=1 bağlı. Adresi ve hatta görünen ilk baytı bul.',txt:'7 bit adres (binary): ⟦1010011⟧ yani hex olarak 0x⟦53⟧\n\nMaster **yazacaksa** ilk bayt: 0x⟦A6⟧, **okuyacaksa** ilk bayt: 0x⟦A7⟧',hints:['Üst dört bit sabit 1010, sonra A2 A1 A0 gelir.','İlk bayt = (adres << 1) | R/W̄. Yazma 0, okuma 1.'],why:'1010 011 = 0x53. Bir sola kaydır: 1010 0110 = 0xA6; okuma için son bit 1: 0xA7.',ref:'L7 s.12–14'};
EE.old['7.i2c.13']={t:'order',q:'Master’ın bir slave’e **bir bayt yazma** işlemini sırala.',s:['Start: SCL yüksekken SDA düşer','7 bit client adresi gönderilir','R/W̄ = 0 gönderilir','Slave SDA’yı 0’a çeker (ACK)','Master veri baytını gönderir','Slave tekrar ACK verir','Stop: SCL yüksekken SDA yükselir'],ref:'L7 s.10–18'};
EE.old['7.i2c.14']={t:'mcq',q:'Master bir sıcaklık sensöründen 2 bayt okuyor. İkinci bayttan sonra SDA 9. darbede **1**. Ne oldu?',o:['Master, başka veri istemediğini NACK ile bildirdi; normal bitiş','Sensör arızalandı ve cevap vermedi','Pull-up direnci koptu','Sensör “verim bitti” diye NACK gönderdi'],a:0,why:'Okumada **alıcı master’dır**, dolayısıyla ACK/NACK’i o gönderir. Pull-up kopsaydı SDA 1 olamazdı.',ref:'L7 s.16'};
EE.old['7.spi.5']={t:'fill',q:'Yarım bırakılmış SPI EEPROM okuma fonksiyonunu tamamla. [[spi_transfer(x)]] bir bayt gönderir ve **aynı anda gelen** baytı döndürür.',code:`uint8_t eeprom_read(uint16_t addr) {
  uint8_t data;
  CS = ⟦0⟧;                         // slave'i sec
  spi_transfer(⟦0x03¦3¦0b00000011¦0b011⟧);              // Read Instruction
  spi_transfer((addr >> ⟦8⟧) & 0xFF);   // adres MSB
  spi_transfer(addr & ⟦0xFF¦255¦0x00FF⟧);        // adres LSB
  data = spi_transfer(0x00);        // dummy bayt: saat uretmek icin
  CS = ⟦1⟧;                         // birak
  return ⟦data⟧;
}`,hints:['CS aktif düşüktür: seçmek için 0.','Read Instruction bitleri: 0000 0011.','Adres 16 bit; önce üst 8 bit gider, yani 8 sağa kaydırılır.'],why:'Veri okumak için bile master bir bayt göndermek zorundadır, çünkü saat yalnızca gönderirken üretilir. Dummy baytın sebebi bu.',ref:'L7 s.20'};
EE.old['7.spi.6']={t:'mcq',q:'I2C neden SPI kadar hızlı çalışamaz?',o:['Hat open-drain olduğu için 1’e çıkış pull-up direncinin RC süresine bağlıdır','I2C’de saat hattı yoktur','I2C verileri şifreler','SPI’da adres 32 bittir'],a:0,why:'Push-pull sürücü hattı aktif olarak yukarı iter; open-drain’de ise direnç kapasiteyi doldurur.',ref:'L7 s.21'};
EE.old['7.uart.5']={t:'fill',q:'UART çerçevesiyle ilgili boşlukları doldur.',txt:'UART’ta ortak bir ⟦saat¦clock¦clk⟧ hattı yoktur. Alıcı, ⟦start⟧ bitinin ⟦düşen¦falling¦dusen⟧ kenarında senkron olur ve bitleri ⟦ortasından¦orta¦merkezinden¦ortasında¦center⟧ örnekler. Çerçevenin bittiğini ⟦stop⟧ biti doğrular.',ref:'L7 s.23'};
EE.old['7.can.14']={t:'match',q:'Görevi bileşenle eşleştir.',p:[['CRC’yi hesaplayıp çerçeveyi kurar','CAN Controller'],['Lojik 0’ı 3.5 V / 1.5 V’a çevirir','CAN Transceiver'],['Hat ucundaki yansımayı yutar','120 Ω termination'],['Farklı CAN ağlarını birbirine bağlar','Gateway']],ref:'L7 s.31–36'};
EE.old['7.hat.7']={t:'fill',q:'Device A: 0x647, Device B: 0x6FF aynı anda başlıyor. (11 bit ID)',txt:'0x647 = ⟦11001000111⟧\n\n0x6FF = ⟦11011111111⟧\n\nİlk fark ⟦4¦4.¦dördüncü¦dorduncu⟧. bittedir; kazanan Device ⟦A⟧.',hints:['6 = 110 (11 bit olduğu için 3 bit), 4 = 0100, 7 = 0111.','Soldan sağa karşılaştır: 1-1, 1-1, 0-0, ?'],ref:'L7 s.43'};
EE.old['7.hat.10']={t:'mcq',q:'CAN FD’de arbitration fazının hızı neden artırılmaz?',o:['Birden çok düğüm aynı anda hattı sürüp birbirini aynı bit süresi içinde görmek zorunda','CRC yalnızca düşük hızda çalışır','Transceiver yalnızca 500 kbit/s destekler','DLC alanı 4 bit olduğu için'],a:0,why:'Arbitration bit süresi, sinyalin hattın bir ucundan diğerine gidip dönmesine yetmeli. Veri fazında tek gönderici kaldığı için bu şart kalkar. Bu gerekçe slaytta yazmaz, ama mantığı buradan gelir.',ref:'L7 s.46'};
EE.old['7.hat.11']={t:'bug',q:'Bir ekip CAN ID’lerini şöyle dağıttı. Tasarım açısından yanlış olan satırları bul.',code:`#define ID_AIRBAG_CRASH     0x7F0  // carpisma bildirimi
#define ID_ENGINE_RPM       0x120  // motor devri
#define ID_RADIO_VOLUME     0x010  // radyo sesi
#define ID_BRAKE_PRESSURE   0x050  // fren basinci
#define ID_SEAT_POSITION    0x600  // koltuk konumu`,bad:{1:'Çarpışma mesajı en büyük ID’lerden birini almış: **en düşük öncelik**. Hat yoğunken en son o gider.',3:'Radyo sesi 0x010 ile frenden bile önce gidiyor.'},hints:['Küçük ID yüksek öncelik demek.','Listeyi öncelik sırasına koy: hangi mesaj hak etmediği yerde?'],ref:'L7 s.43–44'};
EE.old['7.crc.4']={t:'fill',q:'Veri **1101**, polinom **1011**. CRC’yi elle hesapla.',txt:'Polinom 4 bit, veriye ⟦3¦üç⟧ sıfır eklenir: ⟦1101000⟧\n\nKalan (CRC): ⟦001⟧\n\nGönderilen çerçeve: ⟦1101001⟧\n\nAlıcı aynı polinoma böldüğünde kalan ⟦0¦000⟧ olmalıdır.',hints:['1101 XOR 1011 = 0110 → bir sonraki 1’den devam et.','Adımlar: 1101000 → 0110000 → 0011100 → 0001010 → 0000001.'],why:'Yukarıdaki modele 1101 ve 1011 yazıp adımlarını karşılaştırabilirsin.',ref:'L7 s.50–51'};
EE.old['7.crc.6']={t:'fill',q:'Slayttaki CRC-4 algoritmasını C’ye çevirdik. Polinom x⁴+x+1 = 10011 = 0x13. Boşlukları doldur.',code:`uint8_t crc4(uint8_t data) {
  uint16_t reg = (uint16_t)data << ⟦4⟧;     // sona 4 sifir ekle
  for (int i = 11; i >= 4; i--) {
    if (reg & (1u << ⟦i⟧)) {               // bastaki bit 1 mi?
      reg ⟦^=⟧ 0x13u << (i - 4);           // polinomu hizala, XOR
    }
  }
  return reg & 0x0F;                      // kalan = CRC
}

bool frame_ok(uint8_t data, uint8_t rxCrc) {
  return crc4(data) ⟦==⟧ rxCrc;
}`,hints:['CRC-4 → 4 sıfır.','Bölmedeki çıkarma işlemi XOR’dur.'],why:'crc4(0b10110011) = 0b0100; slayttaki sonuçla aynı.',ref:'L7 s.50'};
EE.old['7.dbc.6']={t:'fill',q:'CAN’den [[ID=0x200, Data=[0xD0, 0x07, 0x01, …]]] geldi. DBC: [[BO_ 512 BrakeData]], [[BrakePressure : 0|16@1+ (0.05,0)]], [[BrakeSwitch : 16|1@1+ (1,0)]].',txt:'0x200 decimal ⟦512⟧, yani mesaj BrakeData.\n\nHam basınç = 0x⟦07D0¦7D0⟧ = ⟦2000⟧\n\nFiziksel basınç = ⟦100⟧ bar, BrakeSwitch = ⟦1⟧',hints:['Little endian: ilk bayt düşük bayttır.','0x07D0 = 7·256 + 208.','2000 × 0.05'],ref:'L7 s.55'};
EE.old['7.dbc.7']={t:'write',q:'[[EngineData]] mesajını çözen fonksiyonu yaz. Sıcaklık 0. baytta (factor 1, signed), hız 1. ve 2. baytta little endian (factor 0.1).',starter:`void decode_engine(const uint8_t d[8], float *temp, float *speed) {
  // 1) sicakligi yaz
  // 2) ham hizi iki bayttan birlestir
  // 3) factor uygula
}`,checks:[['[[*temp]] değerini [[d[0]]] baytından alıyor',/\*temp=.*d\[0\]/],['Yüksek baytı 8 bit kaydırıyor: [[d[2] << 8]]',/d\[2\]\)?<<8|d\[2\]\*256/],['Düşük baytı ekliyor: [[| d[1]]]',/[|+]\(?(\(uint16_t\))?d\[1\]|d\[1\]\)?[|+]/],['0.1 factor uyguluyor',/\*0?\.1f?|0?\.1f?\*|\/10(\.0?f?)?/],['Sonucu [[*speed]] adresine yazıyor',/\*speed=/]],sol:`void decode_engine(const uint8_t d[8], float *temp, float *speed) {
  *temp = (float)(int8_t)d[0];
  uint16_t raw = ((uint16_t)d[2] << 8) | d[1];
  *speed = raw * 0.1f;
}`,hints:['Pointer’a yazarken yıldız kullan: *temp = …','Little endian: küçük indeks düşük bayt.','raw = (d[2] << 8) | d[1]; sonra 0.1 ile çarp.'],ref:'L7 s.53–54'};
EE.old['7.dma.5']={t:'fill',q:'DMA’lı ADC okumasını tamamla.',code:`#define BUFFER_SIZE 100
⟦volatile⟧ bool dma_done_flag = false;
uint16_t adc_buffer[BUFFER_SIZE];

void DMA_IRQHandler(void) {
  DMA_clear_transfer_complete_interrupt();
  dma_done_flag = ⟦true¦1⟧;
}

int main(void) {
  ADC_configure_for_batch(BUFFER_SIZE);
  DMA_configure(⟦ADC_DATA_REGISTER⟧,  // source
                ⟦adc_buffer¦&adc_buffer[0]⟧,         // destination
                BUFFER_SIZE);
  DMA_enable_transfer_complete_interrupt();
  while (1) {
    dma_done_flag = ⟦false¦0⟧;
    DMA_start();
    ADC_start_batch();
    while (dma_done_flag == false) {
      control_loop_step();          // CPU baska is yapar
    }
    process_samples(⟦adc_buffer¦&adc_buffer[0]⟧, BUFFER_SIZE);
  }
}`,hints:['Interrupt içinde değişen değişken hangi anahtar kelimeyi ister?','Peripheral → Memory: kaynak ADC’nin veri registeri [[ADC_DATA_REGISTER]], hedef RAM’deki dizi.'],ref:'L7 s.61'};
EE.old['7.dma.6']={t:'order',q:'DMA’lı bir turun sırası nedir?',s:['Yazılım bayrağı false yapılır','DMA_start() ile DMA hazırlanır','ADC_start_batch() ile örnekleme başlar','DMA örnekleri buffer’a taşırken CPU control_loop_step() çalıştırır','DMA transfer-complete interrupt verir, bayrak true olur','CPU buffer’daki 100 örneği işler'],why:'DMA, ADC’den **önce** başlatılır; yoksa ilk örnekler kaçabilir.',ref:'L7 s.61'};
EE.old['8.neden.4']={t:'mcq',q:'Bir firma her yeni MCU’da uygulama kodunu baştan yazıyor. Temel sebep hangisi?',o:['Uygulama kodu doğrudan MCU registerlerine erişiyor, soyutlama katmanı yok','CAN hızı yetersiz','RTOS kullanılmıyor','Kod C yerine Simulink’te yazılmış'],a:0,ref:'L8 s.2–3'};
EE.old['8.swc.8']={t:'order',q:'AUTOSAR’da geliştirme akışını sırala.',s:['Uygulama, birbirine bağlı SWC’ler olarak modellenir','SWC’ler VFB üzerinden donanımsız test edilir','SWC’ler gruplanıp ECU’lara dağıtılır','İletişimi gerçek ECU’larda RTE ve BSW üstlenir'],ref:'L8 s.11–13'};
EE.old['8.katman.10']={t:'match',q:'Kod satırını katmanıyla eşleştir.',p:[['[[Adc_ReadGroup(ADC_GROUP_1, &raw);]]','MCAL'],['[[EcuAb_GetSensorValue(SENSOR_OIL_TEMP);]]','ECU Abstraction Layer'],['[[Rte_Read_ButtonState();]]','SWC’nin RTE çağrısı'],['[[SchM_Run();]]','Scheduler (BSW)']],hints:['Fonksiyon ön eki en iyi ipucu.'],ref:'L8 s.21, 28'};
EE.old['8.katman.11']={t:'label',q:'AUTOSAR yapısını tamamla.',w:560,h:290,box:[[10,10,540,46,'Application Software',1],[10,64,540,36,'RTE',1],[10,108,150,122,'Services Layer',1],[168,108,220,57,'ECU Abstraction Layer',1],[168,173,220,57,'MCAL',1],[396,108,154,122,'Complex Device Drivers',1],[10,238,540,40,'Microcontroller',0]],hints:['Donanıma en yakın sürücü katmanı MCAL’dır, onun üstünde ECU Abstraction durur.','Services sol tarafta aşağı kadar iner; CDD, RTE’den donanıma direkt gider.'],ref:'L8 s.15'};
EE.old['8.katman.12']={t:'write',q:'ECU-AL seviyesinde bir fonksiyon yaz: MCAL’dan soğutma suyu ADC değerini okusun ve °C döndürsün. ADC 12 bit (0–4095), referans 5 V, sensör 10 mV/°C (yani 0.01 V/°C).',starter:`float EcuAb_GetCoolantTemp_C(void) {
  uint16_t rawValue;
  // MCAL cagrilari

  // counts -> volt -> derece

}`,checks:[['MCAL ile dönüşümü başlatıyor: [[Adc_StartGroupConversion]]',/Adc_StartGroupConversion\(ADC_GROUP_\w+\)/],['Sonucu **adresle** okuyor: [[&rawValue]]',/Adc_ReadGroup\(ADC_GROUP_\w+,&rawValue\)/],['4095’e bölüp 5 V ile çarpıyor',c=>/4095/.test(c)&&/5(\.0?f?)?/.test(c.replace('4095',''))],['0.01’e bölüyor ya da 100 ile çarpıyor',/\/0?\.01f?|\*100(\.0?f?)?/],['Değer döndürüyor',/return/]],sol:`float EcuAb_GetCoolantTemp_C(void) {
  uint16_t rawValue;
  Adc_StartGroupConversion(ADC_GROUP_1);
  Adc_ReadGroup(ADC_GROUP_1, &rawValue);
  float volt = (rawValue * 5.0f) / 4095.0f;
  return volt / 0.01f;
}`,hints:['İki MCAL çağrısı bir üstteki kod kutusunda var.','volt = raw × 5 / 4095','Derece = volt / 0.01'],ref:'L8 s.21'};
EE.old['8.ornek.9']={t:'fill',q:'Örnek 2’deki dispatcher’ın içi slaytta yok. Mantığını biz kuralım: buton 10 ms’de, UART 100 ms’de bir çalışsın.',code:`static uint32_t tick = 0;

void TaskScheduler_Tick(void) {
  DelayMs(1);
  tick⟦++¦+=1⟧;
}

void TaskScheduler_Dispatch(void) {
  if (tick ⟦%⟧ 10 == 0) {
    Runnable_Button_Read();
    Runnable_LED_Control();
  }
  if (tick % ⟦100⟧ == 0) {
    Runnable_UART_Logger();
  }
}`,hints:['Her tick’te sayaç bir artar.','“10’a tam bölünüyor mu?” sorusunun operatörü.'],ref:'L8 s.29'};
EE.old['8.ornek.10']={t:'write',q:'LED’i yöneten SWC runnable’ını yaz. Buton durumunu RTE’den oku; basılıysa LED’i RTE üzerinden yak, değilse söndür. MCAL’a doğrudan dokunma.',starter:`void Runnable_LED_Control(void) {

}`,checks:[['Durumu [[Rte_Read_ButtonState()]] ile okuyor',/Rte_Read_ButtonState\(\)/],['Koşul kullanıyor',/if\(|\?/],['[[Rte_Call_LedDriver_On()]] çağırıyor',/Rte_Call_LedDriver_On\(\)/],['[[Rte_Call_LedDriver_Off()]] çağırıyor',/Rte_Call_LedDriver_Off\(\)/],['SWC içinde Dio/LAT erişimi yok',c=>!/Dio_|LAT|PORT/.test(c)&&/Rte_/.test(c)]],sol:`void Runnable_LED_Control(void) {
  if (Rte_Read_ButtonState()) {
    Rte_Call_LedDriver_On();
  } else {
    Rte_Call_LedDriver_Off();
  }
}`,hints:['Okuma Sender-Receiver, yakma Client-Server.','if (Rte_Read_…()) { Rte_Call_…On(); } else { … }'],ref:'L8 s.28'};
EE.old['9.rtos.10']={t:'fill',q:'Tick hesabı. [[configTICK_RATE_HZ]] = 1000 iken:',txt:'1 tick = ⟦1⟧ ms. pdMS_TO_TICKS(250) = ⟦250⟧ tick.\n\nconfigTICK_RATE_HZ 100 yapılırsa 1 tick = ⟦10⟧ ms ve pdMS_TO_TICKS(250) = ⟦25⟧ tick olur.\n\nBu yüzden vTaskDelay(500) yazmak tehlikelidir: 100 Hz’de ⟦5000¦5 000⟧ ms bekler.',hints:['tick süresi = 1 / frekans'],ref:'L9 s.7'};
EE.old['9.mutex.4']={t:'fill',q:'Mutex örneğini tamamla. (Son sınavdakine benzer tip.)',code:`#include "FreeRTOS.h"
#include "task.h"
#include "⟦semphr.h⟧"
#include <xc.h>

volatile int sharedCounter = 0;
⟦SemaphoreHandle_t⟧ xMutex;

void vTask1(void *pvParameters) {
  for (;;) {
    LATBbits.LATB0 ^= 1;                  // RB0 LED toggle
    ⟦xSemaphoreTake⟧(xMutex, ⟦portMAX_DELAY⟧);
    sharedCounter++;
    ⟦xSemaphoreGive⟧(xMutex);
    vTaskDelay(⟦pdMS_TO_TICKS⟧(500));
  }
}

int main(void) {
  TRISBbits.TRISB0 = ⟦0⟧;                 // cikis
  xMutex = ⟦xSemaphoreCreateMutex()⟧;
  xTaskCreate(vTask1, "Task1", 128, NULL, 1, NULL);
  ⟦vTaskStartScheduler()⟧;
  while (1);
}`,hints:['Mutex FreeRTOS’ta semaphore ailesindendir: başlık dosyası ve tipi öyle adlandırılır.','Al → kullan → ver: Take, işlem, Give.','Scheduler başlamazsa hiçbir görev çalışmaz.'],why:'Give’i unutursan diğer görev sonsuza dek bekler. Take ile Give arasını **kısa** tut: LED toggle ve [[vTaskDelay]] dışarıda.',ref:'L9 s.9'};
EE.old['9.mutex.12']={t:'fill',q:'İki LED’i tek görev fonksiyonuyla farklı hızlarda yak.',code:`TickType_t fastDelay = pdMS_TO_TICKS(200);
TickType_t slowDelay = pdMS_TO_TICKS(1000);

void vBlink(void *pvParameters) {
  TickType_t d = ⟦*(TickType_t *)pvParameters¦*((TickType_t *)pvParameters)¦*(TickType_t*)pvParameters⟧;
  for (;;) {
    xSemaphoreTake(xMutex, portMAX_DELAY);
    sharedCounter++;
    xSemaphoreGive(xMutex);
    vTaskDelay(⟦d⟧);
  }
}

int main(void) {
  xMutex = xSemaphoreCreateMutex();
  if (xMutex != ⟦NULL⟧) {
    xTaskCreate(vBlink, "Fast", 128, ⟦&fastDelay⟧, 1, NULL);
    xTaskCreate(vBlink, "Slow", 128, ⟦&slowDelay⟧, 1, NULL);
    vTaskStartScheduler();
  }
  for (;;) { }
}`,hints:['Önce tipe çevir, sonra değerini oku.','Değerin kendisini değil adresini geçir.'],ref:'L9 s.10'};
EE.old['9.mutex.13']={t:'bug',q:'Bu kod bir süre sonra kilitleniyor ve bazen sayaç yanlış çıkıyor. Hatalı satırları bul.',code:`void vTask1(void *pvParameters) {
  for (;;) {
    xSemaphoreTake(xMutex, portMAX_DELAY);
    sharedCounter++;
    if (sharedCounter > 100) continue;
    xSemaphoreGive(xMutex);
    vTaskDelay(pdMS_TO_TICKS(500));
  }
}
void vTask2(void *pvParameters) {
  for (;;) {
    sharedCounter++;
    vTaskDelay(pdMS_TO_TICKS(1000));
  }
}`,bad:{5:'[[continue]], Give’i atlıyor. Mutex geri verilmediği için sonraki Take’te Task1 kendi kendini kilitler.',12:'Task2 mutex almadan erişiyor. Mutex ancak **bütün** görevler kullanırsa korur.'},hints:['Take’ten sonra her yol Give’e uğruyor mu?','Paylaşılan değişkene dokunan herkes anahtarı alıyor mu?'],ref:'L9 s.8–9'};
EE.old['9.suspend.4']={t:'fill',q:'Aşırı ısınmada motor görevini durduran denetçiyi tamamla.',code:`⟦TaskHandle_t⟧ motorHandle;

void vSupervisor(void *pvParameters) {
  for (;;) {
    if (readTemperature() > 150) {
      ⟦vTaskSuspend⟧(motorHandle);
    } else if (readTemperature() < 100) {
      ⟦vTaskResume⟧(motorHandle);
    }
    vTaskDelay(pdMS_TO_TICKS(50));
  }
}

int main(void) {
  xTaskCreate(vMotorTask, "Motor", 128, NULL, 1, ⟦&motorHandle⟧);
  xTaskCreate(vSupervisor, "Super", 128, NULL, ⟦2¦3¦4⟧, NULL);  // Motor'dan yuksek
  vTaskStartScheduler();
}`,hints:['Handle’ı xTaskCreate dolduracağı için **adresini** ver.','Denetçi motoru kesebilmeli.'],ref:'L9 s.11'};
EE.old['9.sem.3']={t:'fill',q:'Task1 her saniye sinyal versin, Task2 her sinyalde LED’i değiştirsin.',code:`SemaphoreHandle_t xSemaphore;

void vTask1(void *pvParameters) {
  for (;;) {
    ⟦xSemaphoreGive⟧(xSemaphore);          // sinyal
    vTaskDelay(pdMS_TO_TICKS(1000));
  }
}
void vTask2(void *pvParameters) {
  for (;;) {
    ⟦xSemaphoreTake⟧(xSemaphore, portMAX_DELAY);
    LATBbits.LATB0 ⟦^=⟧ 1;                 // toggle
  }
}
int main(void) {
  TRISBbits.TRISB0 = 0;
  xSemaphore = ⟦xSemaphoreCreateBinary()⟧;
  xTaskCreate(vTask1, "Task1", 128, NULL, 1, NULL);
  xTaskCreate(vTask2, "Task2", 128, NULL, 1, NULL);
  vTaskStartScheduler();
  while (1);
}`,hints:['Give = zili çal, Take = zili bekle.','Task2’de vTaskDelay yok; Take zaten Blocked yapıyor.'],ref:'L9 s.12'};
EE.old['9.sem.4']={t:'match',q:'Problemi doğru araçla eşleştir.',p:[['İki görev aynı UART’a yazınca harfler karışıyor','Mutex'],['CAN mesajı gelince işleme görevi uyansın','Binary semaphore'],['Ölçülen hız **değerleri** başka göreve sırayla aktarılsın','Queue'],['3 özdeş DMA kanalını en fazla 3 görev kullansın','Counting semaphore']],hints:['Koru, haber ver, veri taşı, say.'],ref:'L9 s.8–13'};
EE.old['9.queue.7']={t:'write',q:'Example 1’deki alıcıyı güvenli hâle getir: 200 ms timeout, 250 km/h sınırı, hata durumunda [[receivedSpeed = 0]] ve [[queueError = true]].',starter:`void vSpeedReceiverTask(void *pvParameters) {
  uint16_t speedData;
  for (;;) {
    xQueueReceive(xSpeedQueue, &speedData, portMAX_DELAY);
    receivedSpeed = speedData;
  }
}`,checks:[['Sınırlı bekleme: [[pdMS_TO_TICKS(200)]]',/xQueueReceive\(xSpeedQueue,&speedData,pdMS_TO_TICKS\(200\)\)/],['Dönüş değerini kontrol ediyor ([[pdPASS]]/[[pdTRUE]])',/[!=]=(pdPASS|pdTRUE)|(pdPASS|pdTRUE)[!=]=/],['[[portMAX_DELAY]] kalmadı',c=>!/portMAX_DELAY/.test(c)&&/xQueueReceive/.test(c)],['Aralık kontrolü yapıyor',/speedData(<=|>|<)(MAX_VALID_SPEED_KPH|25[01])/],['Geçerli değeri yazıyor',/receivedSpeed=speedData/],['Fallback: [[receivedSpeed = 0]]',/receivedSpeed=0/],['Hem geçersiz veride hem timeout’ta bayrak kaldırıyor',c=>(c.match(/queueError=true/g)||[]).length>=2||(/if\([^{]*&&speedData/.test(c)&&/queueError=true/.test(c))]],sol:`void vSpeedReceiverTask(void *pvParameters) {
  uint16_t speedData;
  for (;;) {
    if (xQueueReceive(xSpeedQueue, &speedData, pdMS_TO_TICKS(200)) == pdPASS) {
      if (speedData <= MAX_VALID_SPEED_KPH) {
        receivedSpeed = speedData;
      } else {                    // gecersiz veri
        queueError = true;
        receivedSpeed = 0;
      }
    } else {                      // timeout
      queueError = true;
      receivedSpeed = 0;
    }
  }
}`,hints:['İki iç içe if: önce “veri geldi mi?”, sonra “veri mantıklı mı?”','xQueueReceive’in sonucunu pdPASS ile karşılaştır.','İki else dalında da aynı iki satır: queueError = true; receivedSpeed = 0;'],ref:'L9 s.15'};
EE.old['9.queue.8']={t:'fill',q:'Gönderici tarafı ve kuyruğun oluşturulması.',code:`#define SPEED_QUEUE_LENGTH 5

void vSpeedSenderTask(void *pvParameters) {
  uint16_t vehicleSpeed = 0;
  for (;;) {
    vehicleSpeed += 10;
    if (vehicleSpeed > 120) vehicleSpeed = 0;
    if (xQueueSend(xSpeedQueue, ⟦&vehicleSpeed⟧, pdMS_TO_TICKS(⟦10⟧)) ⟦!=⟧ pdPASS) {
      queueError = ⟦true¦1⟧;            // kuyruk dolu
    }
    vTaskDelay(pdMS_TO_TICKS(100));
  }
}

int main(void) {
  xSpeedQueue = xQueueCreate(⟦SPEED_QUEUE_LENGTH¦5⟧, ⟦sizeof(uint16_t)⟧);
  if (xSpeedQueue == ⟦NULL⟧) {
    queueError = true;                 // safe-state kodu buraya
  }
  xTaskCreate(vSpeedSenderTask, "SpeedSender", 128, NULL, 1, NULL);
  xTaskCreate(vSpeedReceiverTask, "SpeedReceiver", 128, NULL, 1, NULL);
  vTaskStartScheduler();
  queueError = true;                   // buraya yalnizca scheduler baslayamazsa gelinir
}`,hints:['Queue adresten kopyalar.','Send en fazla 10 ms beklesin.','Eleman boyutu, gönderilen değişkenin tipiyle aynı olmalı.'],ref:'L9 s.15–16'};
EE.old['9.queue.10']={t:'mcq',q:'[[vTaskStartScheduler()]] satırından **sonraki** kod ne zaman çalışır?',o:['Yalnızca scheduler başlatılamazsa (örneğin bellek yetmezse)','Her tick’te bir kez','Bütün görevler Blocked olunca','Hemen, görevlerle paralel'],a:0,why:'Scheduler başlayınca kontrol görevlere geçer ve main’e dönmez. Bu yüzden altına hata/safe-state kodu yazılır.',ref:'L9 s.16'};
EE.old['10.loop.4']={t:'fill',q:'Aynı potansiyometreyle devam et.',txt:'Şaft 120°’de iken çıkış ⟦4¦4.0¦3.996¦4,0⟧ V olur.\n\nADC 2.5 V okuyorsa açı ⟦75¦75.0¦75.08⟧ derecedir.',hints:['V = 0.0333 × açı','açı = V / 0.0333 = V × 30'],ref:'L10 s.4'};
EE.old['10.pid.5']={t:'fill',q:'Ayrık PID’yi C’ye çevir.',code:`float pid_step(float setpoint, float measured) {
  ⟦static⟧ float integral = 0.0f;
  static float prevError = 0.0f;

  float error = ⟦setpoint - measured⟧;
  integral ⟦+=⟧ error * DT;
  float derivative = (error - ⟦prevError⟧) / DT;

  float u = KP * error + KI * ⟦integral⟧ + KD * ⟦derivative⟧;

  ⟦prevError⟧ = error;          // bir sonraki adim icin sakla
  return u;
}`,hints:['Çağrılar arasında yaşaması gereken değişken hangi anahtar kelimeyi ister?','e = istenen − ölçülen.','D terimi önceki hatayı kullanır; fonksiyon biterken onu güncelle.'],ref:'L10 s.8'};
EE.old['10.pid.6']={t:'match',q:'Belirtiyi sebebiyle eşleştir.',p:[['Çıkış 45 yerine 43’te takılıp kalıyor','Ki = 0 (integral yok)'],['Hedefi çok aşıp sonra geri geliyor','Ki fazla büyük'],['Hedef etrafında sürekli salınıyor','Kp fazla büyük'],['Çıkış sensör gürültüsüyle titriyor','Kd fazla büyük']],ref:'L10 s.7, 16–21'};
EE.old['10.ornek.4']={t:'fill',q:'Aynı sistemde bir adım daha ileri git: T(2) = 35.95.',txt:'e(2) = ⟦9.05⟧\n\nP = ⟦4.525¦4.53⟧\n\nI = 0.1·(40 + 23 + e(2)) = ⟦7.205¦7.21⟧\n\nD = 0.05·(e(2) − 23) = ⟦-0.6975¦-0.698¦-0.70¦-0.7¦−0.6975⟧\n\nu(2) = ⟦11.0325¦11.03¦11.033⟧, T(3) = 35.95 + u(2) − 3 = ⟦43.9825¦43.98¦43.983⟧',hints:['Integral geçmişteki **bütün** hataların toplamıdır.','D negatif çıkar: hata azalıyor, gazı kıs.'],ref:'L10 s.15'};
EE.old['10.ornek.9']={t:'write',q:'Slayttaki örneği 60 dakika simüle eden C döngüsünü yaz. T(0)=5, hedef 45, disturbance 3. (I ve D’yi her adımda hesaplaman yeterli.)',starter:`#define KP 0.5f
#define KI 0.1f
#define KD 0.05f

void simulate(void) {
  float T = 5.0f, sum = 0.0f, prev = 0.0f;
  for (int k = 0; k < 60; k++) {
    // hata, toplam, u, yeni tork

  }
}`,checks:[['Hata: 45 − T',/=45(\.0?f?)?-T/],['Hataları topluyor',/sum\+=|sum=sum\+/],['P terimi',/KP\*|\*KP/],['I terimi toplamı kullanıyor',/KI\*sum|sum\*KI/],['D terimi farkı kullanıyor',/KD\*\(\w+-prev\)|\(\w+-prev\)\*KD/],['Torku güncelliyor: T + u − 3',/T=T\+u-3|T\+=u-3|T=T-3(\.0f)?\+u/],['Önceki hatayı saklıyor',/prev=(?!0)/]],sol:`#define KP 0.5f
#define KI 0.1f
#define KD 0.05f

void simulate(void) {
  float T = 5.0f, sum = 0.0f, prev = 0.0f;
  for (int k = 0; k < 60; k++) {
    float e = 45.0f - T;
    sum += e;
    float u = KP * e + KI * sum + KD * (e - prev);
    T = T + u - 3.0f;
    prev = e;
  }
}`,hints:['Sıra: ölç (e) → biriktir → u → uygula → sakla.'],ref:'L10 s.13–15'};
EE.old['10.simulink.10']={t:'mcq',q:'Motor hızlandıkça aynı gerilimde torku neden düşer?',o:['Back-EMF hızla artar, kaynağa karşı koyar ve akımı azaltır','Direnç R hızla küçülür','Integral terimi sıfırlanır','Atalet J artar'],a:0,why:'V − K·ω − R·i: ω büyüyünce akıma kalan gerilim azalır, T ∝ i.',ref:'L10 s.29'};
EE.old['11.mbd.4']={t:'mcq',q:'MBD ISO 26262 uyumunu neden kolaylaştırır? (Hepsini seç)',o:['Yerleşik traceability sağlar','Doğrulama donanımdan önce başlar','Otomatik kod üretimi elle yazım hatasını azaltır','Artık test yapmaya gerek kalmaz'],a:[0,1,2],ref:'L11 s.2'};
EE.old['11.bldc.13']={t:'fill',q:'6-step komütasyon fonksiyonunu tablodan yararlanarak tamamla. Makrolar anahtarları açar, [[allOff()]] hepsini kapatır.',code:`void commutate(uint8_t sector) {
  allOff();                       // once hepsini kapat
  switch (⟦sector⟧) {
    case 1: AH = 1; CL = 1; break;   // U -> W
    case 2: BH = 1; ⟦CL⟧ = 1; break;   // V -> W
    case 3: ⟦BH⟧ = 1; AL = 1; break;   // V -> U
    case 4: ⟦CH⟧ = 1; ⟦AL⟧ = 1; break;   // W -> U
    case 5: CH = 1; ⟦BL⟧ = 1; ⟦break⟧;   // W -> V
    case 6: ⟦AH⟧ = 1; ⟦BL⟧ = 1; break;   // U -> V
    default: break;               // gecersiz sektor: hepsi kapali kalir
  }
}`,hints:['U=A, V=B, W=C. Akım girdiği fazda High, çıktığı fazda Low.','V → W: BH ve CL.'],why:'[[default]] dalı güvenlik içindir: Hall sensörü geçersiz değer verirse (0 ya da 7 gibi) hiçbir anahtar açılmaz.',ref:'L11 s.9, 12'};
EE.old['11.bldc.14']={t:'mcq',q:'Aynı bacakta AH ve AL aynı anda açık kalırsa ne olur?',o:['Akü bu bacak üzerinden kısa devre olur (shoot-through)','Motor iki kat hızlanır','BEMF sıfırlanır','Faz floating olur'],a:0,why:'Bu yüzden complementary sinyallerde dead time bırakılır.',ref:'L11 s.12, 19'};
EE.old['11.pwm.5']={t:'order',q:'Modelden pine giden yolu sırala.',s:['Microchip/MPLAB Simulink blokları kurulur','Simulink modeli çizilip simüle edilir','Build ile C kodu üretilir','Üretilen proje MPLAB’da açılır','RB4 pini Logic Analyzer’da gözlenir'],ref:'L11 s.15, 20–24'};
EE.old['11.pwm.6']={t:'fill',q:'Buck/PWM hesapları.',txt:'V_in = 5 V, V_out = 1.3 V için duty ≈ ⟦26¦0.26¦%26⟧ %\n\nPWM periyodu 100 µs, duty %26 iken high süresi ⟦26⟧ µs\n\nMCU pini en fazla ⟦20⟧ mA verdiği için araya önce ⟦gate driver¦gatedriver⟧ konur.',hints:['V_out ≈ D · V_in'],ref:'L11 s.16, 19'};
EE.old['12.v48.6']={t:'fill',q:'Hızlı hesap.',txt:'V_in = 48 V, V_out = 12 V → D = ⟦25¦0.25⟧ %\n\nAkü 40 V’a düştü, çıkış yine 12 V olsun → D = ⟦30¦0.3¦0.30⟧ %\n\nDuty 0.95 ile sınırlı, V_in = 48 V → en yüksek çıkış ≈ ⟦45.6⟧ V',hints:['D = V_out / V_in'],ref:'L12 s.7, 19'};
EE.old['12.kontrol.5']={t:'fill',q:'IoHwAb katmanındaki okuma fonksiyonunu tamamla. (Slayttaki gerçek kod.)',code:`float IoHwAb_Read_Vout_V(void) {
  uint16_t counts = Adc_MCAL_ReadCounts(⟦ADC_CH_VOUT⟧);
  float vadc = ((float)⟦counts⟧) * (ADC_VREF_V / ⟦ADC_MAX_COUNTS⟧);
  return vadc ⟦/⟧ DIV_RATIO;   // Vout = Vadc / (Rbot/(Rtop+Rbot))
}`,hints:['Kanal adı: ADC_CH_ ile başlar, ölçülen Vout.','count → volt: count × Vref / en büyük count.','Bölücü küçülttü, sen geri büyüt. DIV_RATIO 1’den küçük.'],why:'Fonksiyon adındaki [[_V]] birimi söyler: yukarı katmanlar count değil **volt** görür.',ref:'L12 s.33'};
EE.old['12.kontrol.6']={t:'fill',q:'Sayısal örnek: 12 bit ADC (0–4095), V_ref = 5 V, R_top = 30 kΩ, R_bot = 10 kΩ, okunan count = 2457.',txt:'DIV_RATIO = ⟦0.25¦1/4⟧\n\nV_adc = ⟦3¦3.0¦3.00⟧ V, V_out = ⟦12¦12.0¦12.00⟧ V',hints:['10 / (30 + 10)','2457 × 5 / 4095'],ref:'L12 s.10, 33'};
EE.old['12.model.9']={t:'mcq',q:'[[ert_main.c]] de projeye eklenirse ne olur?',o:['İki [[main()]] tanımı oluşur, linker hata verir','PWM frekansı iki katına çıkar','Kod daha hızlı çalışır','Hiçbir şey, yorum satırı sayılır'],a:0,why:'ert_main.c Simulink’in örnek main’ini içerir. Slayt “kendi main.c’mizi yazacağız” diyor.',ref:'L12 s.22'};
EE.old['12.model.12']={t:'match',q:'Üretilen koddaki parçayı görevine bağla.',p:[['[[12.0 - U.Vin]]','Hata: referans − ölçülen'],['[[* 0.5]]','Oransal kazanç Kp'],['[[DW.Delay_DSTATE += …]]','Integratör: geçmiş hataların toplamı'],['[[0.95]] ve [[0.01]]','Duty sınırı (saturation)'],['[[Y.phase1]]','PWM1H duty cycle çıkışı']],ref:'L12 s.34–35'};
EE.old['12.zincir.5']={t:'fill',q:'Interrupt’ı tamamla: 5 RTE çağrısını doğru sırayla yaz.',code:`void __attribute__((__interrupt__, auto_psv)) _T1Interrupt(void) {
  IFS0bits.T1IF = ⟦0⟧;                       // bayragi temizle
  float vout = ⟦RTE_IoHwAb_Read_Vout_V()⟧;     // 1 olc
  RTE_Write_Vin(⟦vout⟧);                     // 2 ASW girisine yaz
  ⟦RTE_Call_ASW_Step()⟧;                     // 3 PI'yi calistir
  float duty = ⟦RTE_Read_phase1()⟧;          // 4 sonucu oku
  RTE_IoHwAb_SetBuckDuty(⟦duty⟧);            // 5 PWM'e uygula
}`,hints:['Ölç → yaz → çalıştır → oku → uygula.','Donanıma giden iki çağrının adı RTE_IoHwAb_ ile başlar.'],ref:'L12 s.30'};
EE.old['12.zincir.6']={t:'write',q:'[[IoHwAb_SetBuckDuty]] fonksiyonunu yaz: duty’yi [[DUTY_MIN]]–[[DUTY_MAX]] arasına sınırla, sonra [[Pwm_MCAL_SetDuty_01]] ile uygula.',starter:`void IoHwAb_SetBuckDuty(float duty01) {

}`,checks:[['Alt sınır kontrolü',/duty01<=?DUTY_MIN|DUTY_MIN>=?duty01/],['Üst sınır kontrolü',/duty01>=?DUTY_MAX|DUTY_MAX<=?duty01/],['Alt sınıra eşitliyor',/=DUTY_MIN|\?DUTY_MIN/],['Üst sınıra eşitliyor',/=DUTY_MAX|\?DUTY_MAX/],['MCAL fonksiyonunu çağırıyor',/Pwm_MCAL_SetDuty_01\(\w+\)/]],sol:`void IoHwAb_SetBuckDuty(float duty01) {
  if (duty01 < DUTY_MIN) duty01 = DUTY_MIN;
  if (duty01 > DUTY_MAX) duty01 = DUTY_MAX;
  Pwm_MCAL_SetDuty_01(duty01);
}`,hints:['İki if, bir çağrı.'],why:'ASW zaten 0.01–0.95 ile sınırlıyor; burada bir kez daha sınırlamak ASW’de hata olsa bile donanımı korur.',ref:'L12 s.33'};
EE.old['12.zincir.7']={t:'label',q:'Çağrı zincirindeki katmanları yerleştir.',w:640,h:250,mw:560,box:[[10,20,110,50,'main.c',0],[160,20,130,50,'SchM.c',1],[335,20,130,50,'RTE.c',1],[510,20,120,50,'IoHwAb.c',1],[335,130,130,50,'ASW_Buck_Wrapper.c',1,13],[160,130,130,50,'Simulink SWC',1],[510,110,120,46,'Adc_MCAL.c',1],[510,176,120,46,'Pwm_MCAL.c',1]],ar:[['M120 45H158'],['M290 45H333','5 çağrı',0,312,14],['M465 45H508'],['M400 70V128'],['M335 155H292'],['M545 70V108'],['M618 70V90H636V199H632']],hints:['Timer interrupt’ı SchM’dedir.','RTE iki yöne gider: aşağıda ASW wrapper’a, sağda donanım soyutlamasına.'],ref:'L12 s.31'};
EE.old['12.test.2']={t:'mcq',q:'AN0’a 500 mV verdin (bölücü ¼). PWM1H’nin duty’si nasıl olmalı?',o:['Üst sınıra (0.95) yakın, çünkü ölçülen çıkış 12 V’un çok altında','Alt sınıra (0.01) yakın','Tam %25','PWM durmalı'],a:0,why:'Vout = 0.5 / 0.25 = 2 V. Hata +10 V, 0.5 × 10 = 5 → 0.95’e sınırlanır.',ref:'L12 s.36'};
EE.old['14.kavram.6']={t:'match',q:'E-bisiklet bataryası senaryosunu kavramlara ayır.',p:[['Lityum batarya paketi','Hazard'],['Aşırı şarjda alev alma olasılığı ve sonucunun ağırlığı','Risk'],['Sıcaklık sensörü + şarjı kesen devre','Mitigation'],['Hücre içi kısa devrenin sensörden hızlı ilerlemesi','Residual risk']],ref:'L14 s.3–6'};
EE.old['14.iso.8']={t:'fill',q:'ASIL belirle.',txt:'S3, E4, C3 → ASIL ⟦D⟧\n\nS3, E3, C2 → ASIL ⟦B⟧\n\nS2, E4, C3 → ASIL ⟦C⟧\n\nS1, E4, C1 → ⟦QM⟧\n\nS3, E1, C3 → ASIL ⟦A⟧',hints:['Tablodan bak ya da topla: 10→D, 9→C, 8→B, 7→A, daha azı→QM.'],ref:'L14 s.12'};
EE.old['14.iso.9']={t:'write',q:'ASIL tablosunu toplama kuralıyla C’ye çevir: 10→‘D’, 9→‘C’, 8→‘B’, 7→‘A’, diğerleri ‘Q’ (QM). S0 ise doğrudan ‘Q’.',starter:`char asil(uint8_t s, uint8_t e, uint8_t c) {

}`,checks:[['S0 durumunu ele alıyor',/s==0|!s|s<1/],['Üç parametreyi topluyor',/s\+e\+c|s\+c\+e|e\+s\+c|e\+c\+s|c\+s\+e|c\+e\+s/],['10 → D',/(10|>9|>=10)[^;]*'D'/],['9 → C',/9[^;]*'C'/],['8 → B',/8[^;]*'B'/],['7 → A',/7[^;]*'A'/],['Kalanlar için Q',/'Q'/]],sol:`char asil(uint8_t s, uint8_t e, uint8_t c) {
  if (s == 0) return 'Q';
  switch (s + e + c) {
    case 10: return 'D';
    case 9:  return 'C';
    case 8:  return 'B';
    case 7:  return 'A';
    default: return 'Q';
  }
}`,hints:['switch (s + e + c) kullanabilirsin.'],ref:'L14 s.12'};
EE.old['14.ariza.13']={t:'mcq',q:'Yukarıdaki “önerilmez” kodda, zamanlama dışında hangi hata daha var?',o:['[[free()]] çağrılmıyor: her mesajda 8 bayt sızar ve heap sonunda dolar','NULL kontrolü yapılmıyor','[[uint8_t]] CAN için geçersiz tip','Fonksiyon değer döndürmüyor'],a:0,why:'Saniyede 1000 mesajda 8 kB/s sızıntı demek.',ref:'L14 s.16'};
EE.old['14.ariza.14']={t:'order',q:'Isınan batarya zincirini oluş sırasına koy.',s:['Fault: sıcaklık ölçümünde bir bit takılı kalır','Error: ölçülen sıcaklık gerçekten farklı, aşırı ısınma algılanmaz','Failure: batarya patlar'],ref:'L14 s.14–17'};
EE.old['14.tasarim.3']={t:'write',q:'O TSR’yi kodla. Fonksiyon **1 ms’de bir** çağrılıyor. BPP1 ve BPP2 yüzde olarak (0–100) geliyor. Fark 10’dan büyük kalırsa en geç 10 ms içinde [[enter_safe_state()]] çağır; fark düzelirse sayacı sıfırla.',starter:`void check_pedal_1ms(int bpp1, int bpp2) {

}`,checks:[['Sayaç çağrılar arasında yaşıyor ([[static]])',/static(u?int\d*(_t)?|unsigned(int)?|volatileint)\w*(=0)?;/],['Farkı mutlak değerle alıyor',/abs\(bpp[12]-bpp[12]\)|<0\)|<-10/],['Eşik 10',/>10|>=11|<=10|<-10/],['Sayacı artırıyor',/\+\+|\+=1/],['Süreyi (≤ 10 çağrı) kontrol ediyor',c=>/(>=?|==)(10|9|8|7|6|5)\)/.test(c.replace(/(abs\(bpp\d-bpp\d\)|\b(d|diff|fark|delta))>=?\d+\)/g,''))],['[[enter_safe_state()]] çağırıyor',/enter_safe_state\(\)/],['Fark normalse sayacı sıfırlıyor',c=>/=0;/.test(c.replace(/static[^;]*;/g,''))]],sol:`void check_pedal_1ms(int bpp1, int bpp2) {
  static uint8_t faultMs = 0;
  if (abs(bpp1 - bpp2) > 10) {
    faultMs++;
    if (faultMs >= 10) {
      enter_safe_state();
    }
  } else {
    faultMs = 0;
  }
}`,hints:['1 ms’de bir çağrılan fonksiyonda süre = çağrı sayısı.','static sayaç; fark büyükse artır, değilse sıfırla.','Mutlak fark için abs(bpp1 - bpp2).'],why:'Sayaç (debounce) tek bir gürültülü örneğin freni devre dışı bırakmasını önler ama 10 ms sınırını aşmaz.',ref:'L14 s.22'};
EE.old['14.tasarim.8']={t:'order',q:'EV inverter’da lock-step uyuşmazlığından sonra ne olur?',s:['Comparator çekirdekler arasında uyuşmazlık bulur, fault oluşur','Traction motorun tork komutu kesilir','IGBT/MOSFET driver’ları kapatılır (inverter safe mode)','Yüksek gerilim contactor’ları açılır','CAN ile diğer ECU’lara hata gönderilir ve ikaz lambası yanar'],why:'Slayt CAN bildirimini “aynı anda” olarak anlatır. Sonuç: tork yok, HV yolu ayrık, sistem izole.',ref:'L14 s.27'};
EE.old['14.diag.5']={t:'fill',q:'Slayttaki devrede Rs +5 V tarafında, NTC toprak tarafında; ADC orta noktayı (V_o) okuyor. Sıcaklık **artınca** NTC direnci azalır.',txt:'V_o = 5 · R_NTC / (Rs + R_NTC). Sıcaklık artınca V_o ⟦azalır¦düşer¦duser¦azalir⟧.\n\nNTC kablosu koparsa V_o = ⟦5¦5.0¦5V⟧ V okunur ve yazılım bunu yanlışlıkla “çok ⟦soğuk¦soguk⟧” sanabilir.',hints:['Kopuk kablo = sonsuz direnç: akım akmaz, Rs üzerinde gerilim düşmez.'],why:'Bu yüzden aralık kontrolü (out-of-range) şarttır: 5 V’a çok yakın değer sıcaklık değil **arıza** sayılmalı. Sınavda önce devreye bak: NTC üstte olsaydı yön ters olurdu.',ref:'L14 s.19, 32'};
EE.old['14.diag.6']={t:'bug',q:'Sıcaklık koruması. NTC bağlantısı üst soruyla aynı. Güvenlik açısından hatalı satırları bul.',code:`void vTempMonitor(void *pvParameters) {
  for (;;) {
    uint16_t adc = Adc_Read(NTC_CH);
    float temp = ntc_to_celsius(adc);
    if (adc > ADC_OPEN_CIRCUIT_LIMIT) {
      temp = 25.0f;
    }
    if (temp > 150.0f) {
      disable_pwm();
    }
    vTaskSuspend(NULL);
  }
}`,bad:{6:'Kopuk sensör “25 °C” diye gizleniyor. Doğrusu: hata bildir ve safe state’e geç (PWM kapat).',11:'Görev kendini süresiz askıya alıyor; ölçüm bir kez yapılıp duruyor. [[vTaskDelay(pdMS_TO_TICKS(10))]] olmalı.'},hints:['Sensör arızası olunca sistem güvenli tarafa mı düşüyor?','Health monitoring “sürekli” olmalı.'],ref:'L14 s.19, 31–32'};
EE.old['14.diag.13']={t:'fill',q:'Açılış self-test’ini tamamla.',code:`bool startup_bist(void) {
  volatile int a = 3, b = 7, c = 5;
  if (a * b + c != ⟦26⟧) return false;              // ALU

  uint16_t crc = crc_flash(APP_START, APP_LENGTH);
  if (crc ⟦!=⟧ *(const uint16_t *)CRC_ADDRESS) return false;

  float vbg = Adc_ReadVolt(BANDGAP_CH);
  if (vbg < 1.25f - 0.05f || vbg > ⟦1.25f + 0.05f¦1.30f¦1.3f¦1.25+0.05⟧) return false;

  uart_loopback_enable();
  uart_send(0x55);
  if (uart_receive() != ⟦0x55¦85⟧) return false;

  return ⟦true¦1⟧;
}`,hints:['3 × 7 + 5','Bandgap için simetrik tolerans kullan.','Loopback’te gelen, gidenin aynısı olmalı.'],why:'[[volatile]] olmazsa derleyici 3*7+5’i derlerken hesaplar ve ALU hiç test edilmez.',ref:'L14 s.33–35'};
EE.old['14.dem.8']={t:'order',q:'Tester yazılım sürümünü istiyor. Akışı sırala.',s:['İstek ECU’nun haberleşme arayüzüne gelir','DCM isteği işler ve doğrular','DCM isteği sürüm bilgisini tutan SWC’ye iletir','SWC sürüm verisini DCM’e döndürür','DCM cevabı biçimlendirip tester’a gönderir'],ref:'L14 s.37'};
EE.old['14.dem.9']={t:'fill',q:'Basitleştirilmiş DEM/FIM mantığını tamamla.',code:`#define FID_FAN_CONTROL 10
static bool fidInhibited[32];

void Dem_ReportEvent(uint8_t eventId, bool failed) {
  if (failed) {
    NvM_WriteFreezeFrame(eventId, vehicleSpeed, engineRpm);
  }
  if (eventId == EVENT_ENGINE_OVERHEAT) {
    fidInhibited[⟦FID_FAN_CONTROL¦10⟧] = ⟦failed⟧;      // olay aktifse yasakla
  }
}

void FanControl_Run(void) {
  if (⟦fidInhibited[FID_FAN_CONTROL]¦fidInhibited[FID_FAN_CONTROL]==true¦fidInhibited[10]¦fidInhibited[10]==true⟧) {
    ⟦return⟧;                                   // FIM engelledi
  }
  update_fan_speed();
}`,hints:['FID bir dizinin indeksi gibi kullanılıyor.','Olay false olunca yasak kendiliğinden kalkmalı: failed değerini doğrudan yaz.'],ref:'L14 s.45'};
EE.old['14.dem.10']={t:'match',q:'Olayı modülle eşleştir.',p:[['Tester’dan gelen isteği doğrular, NRC döner','DCM'],['Pedal sensörü hatasını DTC’ye çevirir','DEM'],['Kontak kapansa da freeze frame’i saklar','NvM'],['Arıza varken cruise control’ü çalıştırmaz','FIM']],ref:'L14 s.37–45'};
