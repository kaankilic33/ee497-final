/* Sınav soruları: her biri 20 puan. Kök İngilizce, ipucu ve çözüm Türkçe. */
EE.exam=(EE.exam||[]).concat([
{id:'mutex-uart',l:[9,7],c:1,t:'Garbled service log',s:'Two FreeRTOS tasks in an ECU send text to the **same UART**. `vTempTask` sends "TEMP=85", `vFaultTask` sends "FAULT=03". On the terminal the technician sometimes reads "TEFAUMP=LT=0853". The baud rate is correct on both sides.',tr:'İki görev aynı UART’a yazıyor ve yazılar birbirine karışıyor. Baud rate doğru.',p:[
 {t:'open',pt:4,q:'What is the cause of this problem, and which RTOS mechanism prevents it?',ans:'The UART is a **shared resource**. One task is **preempted** in the middle of its message and the other task starts writing, so the characters are interleaved (a **race condition**). A **mutex** gives mutual exclusion: a task takes the mutex before the first character and gives it back after the last one.',pts:['UART’ın paylaşılan kaynak olduğunu söyledim','Preemption / race condition dedim','Çözüm olarak mutex dedim'],hints:['Baud doğruysa sorun donanımda değil. Tick geldiğinde yazmakta olan göreve ne olur?','Bir kaynağı aynı anda tek görev kullansın istiyorsun: L9 s.9.'],ref:'L9 s.8–9'},
 {t:'fill',pt:12,q:'Complete the program.',code:`#include "FreeRTOS.h"
#include "task.h"
#include "semphr.h"

⟦SemaphoreHandle_t⟧ xUartMutex;

void uart_print(const char *s) {
  if (⟦xSemaphoreTake⟧(xUartMutex, pdMS_TO_TICKS(50)) == ⟦pdTRUE¦pdPASS⟧) {
    while (*s) {
      Uart_SendChar(⟦*s++⟧);
    }
    ⟦xSemaphoreGive(xUartMutex)⟧;
  } else {
    uartError = true;
  }
}

void vTempTask(void *pvParameters) {
  for (;;) {
    uart_print("TEMP=85\\r\\n");
    vTaskDelay(⟦pdMS_TO_TICKS(500)⟧);      // every 500 ms
  }
}

int main(void) {
  xUartMutex = ⟦xSemaphoreCreateMutex()⟧;
  if (xUartMutex != NULL) {
    xTaskCreate(vTempTask,  "Temp",  128, NULL, 1, NULL);
    xTaskCreate(vFaultTask, "Fault", 128, NULL, ⟦2¦3¦4⟧, NULL);  // fault messages are more important
    ⟦vTaskStartScheduler()⟧;
  }
  while (1);
}`,hints:['Mutex, semphr.h içindeki tip ve fonksiyonları kullanır.','Metin bitene kadar karakter gönder: önce oku, sonra pointer’ı ilerlet.','Give, bütün metin bittikten sonra ve else’e girmeden yapılmalı.','FreeRTOS’ta büyük sayı yüksek öncelik.'],ref:'L9 s.9–10'},
 {t:'mcq',pt:4,q:'Why is a timeout of 50 ms used here instead of `portMAX_DELAY`?',o:['So that the task is not blocked forever if the mutex is never released, and the fault can be reported','Because the mutex expires after 50 ms','To make the UART faster','Because portMAX_DELAY is only allowed for queues'],a:0,why:'Güvenlikle ilgili kodda sınırsız beklemek yasaklanır; aynı fikir Queue Example 2’de var.',hints:['Give’i unutan bir görev olsaydı ne olurdu?'],ref:'L9 s.14'}]},

{id:'queue-temp',l:[9,14],c:1,t:'Frozen battery temperature',s:'A battery ECU has a sensor task and a control task connected by a FreeRTOS queue. In the field the sensor task crashed. The dashboard kept showing **32 °C** for an hour while the battery was overheating. The receiver uses `xQueueReceive(xTempQueue, &t, portMAX_DELAY)`.',tr:'Sensör görevi çöktü, gösterge bir saat boyunca 32 °C’de dondu, batarya ise ısınıyordu.',p:[
 {t:'open',pt:5,q:'Explain why nobody noticed the failure. Name the missing safety measures.',ans:'With **portMAX_DELAY** the receiver waits **forever** in the Blocked state, so the last value stays in the variable. There is no **receive timeout detection**, no **fallback/safe state** and no **fault indication**. The return value is not checked and the data is not validated.',pts:['portMAX_DELAY yüzünden sonsuz bekleme','Timeout algılama yok','Fallback / safe state yok','Hata bayrağı / bildirim yok'],hints:['Queue boşken portMAX_DELAY ile bekleyen görev hangi durumda kalır?','L9 s.14’teki 7 şartı tek tek kontrol et.'],ref:'L9 s.14, 17'},
 {t:'write',pt:12,q:'Rewrite the receiver. Wait at most **300 ms**. Accept only values between **−40 and 125**. On a timeout or an invalid value set `tempError = true` and call `stop_charging()`.',starter:`void vTempReceiver(void *pvParameters) {
  int16_t t;
  for (;;) {
    xQueueReceive(xTempQueue, &t, portMAX_DELAY);
    batteryTemp = t;
  }
}`,checks:[['[[pdMS_TO_TICKS(300)]] ile sınırlı bekleme',/xQueueReceive\(xTempQueue,&t,pdMS_TO_TICKS\(300\)\)/],['Dönüş değeri kontrolü',/[!=]=(pdPASS|pdTRUE)|(pdPASS|pdTRUE)[!=]=/],['Alt sınır −40',/t>=?-4[01]|t<=?-4[01]/],['Üst sınır 125',/t<=?12[56]|t>=?12[56]/],['Geçerli değer yazılıyor',/batteryTemp=t/],['Hata bayrağı',/tempError=true/],['Şarj durduruluyor',/stop_charging\(\)/],['Hem timeout hem geçersiz veri kapsanıyor',c=>(c.match(/stop_charging\(\)/g)||[]).length>=2||/(pdPASS|pdTRUE)\)?&&/.test(c)||/(pdPASS|pdTRUE)\)?\|\|/.test(c)||/bool\w+=/.test(c)]],sol:`void vTempReceiver(void *pvParameters) {
  int16_t t;
  for (;;) {
    if (xQueueReceive(xTempQueue, &t, pdMS_TO_TICKS(300)) == pdPASS) {
      if (t >= -40 && t <= 125) {
        batteryTemp = t;
      } else {                 // invalid data
        tempError = true;
        stop_charging();
      }
    } else {                   // timeout: sensor task is silent
      tempError = true;
      stop_charging();
    }
  }
}`,hints:['İskelet: if (veri geldi) { if (aralıkta) … else hata } else hata.','İki sınır için && kullan.'],why:'Son geçerli değeri ekranda tutmak burada tehlikeli olurdu; şarjı kesmek safe state’tir. Hangisinin doğru olduğuna Safety Engineer karar verir.',ref:'L9 s.15'},
 {t:'mcq',pt:3,q:'Who decides whether the fallback is “0 °C”, “last valid value” or “stop charging”?',o:['Safety engineers define the safe state','The FreeRTOS scheduler','The compiler, according to MISRA','The sensor manufacturer'],a:0,hints:['L9 s.15’te kodun yanında yazan cümle.'],ref:'L9 s.15'}]},

{id:'i2c-eeprom',l:[7],c:1,t:'Reading calibration data over I2C',s:'A 24FC256 EEPROM stores calibration data. Its pins are connected as **A2 = Vcc, A1 = GND, A0 = Vcc**. A driver has to read one byte. The bus runs at 100 kHz with Vcc = 3.3 V.',tr:'24FC256’dan kalibrasyon baytı okunacak. A2=1, A1=0, A0=1, hat 3.3 V ve 100 kHz.',p:[
 {t:'fill',pt:5,q:'Fill in the values.',txt:'7-bit client address: ⟦1010101⟧ (binary) = 0x⟦55⟧\n\nFirst byte for a **write**: 0x⟦AA⟧, for a **read**: 0x⟦AB⟧\n\nSuggested pull-up resistor: ⟦3.3¦3,3⟧ kΩ',hints:['1010 A2 A1 A0','Bir sola kaydır, son bit R/W̄.','Pull-up tablosu: L7 s.8.'],ref:'L7 s.8, 13–14'},
 {t:'fill',pt:9,q:'Complete the driver. `i2c_write()` returns 0 for ACK and 1 for NACK. `i2c_read(ack)` sends ACK if the argument is 1 and NACK if it is 0.',code:`#define EE_ADDR  0x55

int ee_read(uint16_t mem, uint8_t *out) {
  i2c_start();
  if (i2c_write((EE_ADDR << ⟦1⟧) | ⟦0⟧) != 0) {   // address + W
    ⟦i2c_stop()⟧;
    return -1;                             // nobody answered
  }
  i2c_write(mem >> ⟦8⟧);                       // word address, high byte
  i2c_write(mem & 0xFF);                   // word address, low byte
  i2c_start();                             // repeated start
  i2c_write((EE_ADDR << 1) | ⟦1⟧);             // address + R
  ⟦*out⟧ = i2c_read(⟦0⟧);                       // last byte
  i2c_stop();
  return 0;
}`,hints:['Adres 7 bit; 8. bit R/W̄.','Hata durumunda da hattı serbest bırakmak gerekir.','Okumada alıcı master’dır. Tek (yani son) bayttan sonra ne gönderir?'],why:'Hata dalında stop göndermezsen hat meşgul kalır ve sonraki bütün cihazlar etkilenir.',ref:'L7 s.14–18'},
 {t:'mcq',pt:3,q:'`ee_read()` always returns −1. The oscilloscope shows that SDA never rises above 0.4 V. Most likely cause?',o:['Pull-up resistor on SDA is missing or not connected to Vcc','The EEPROM address is wrong','The master sends NACK instead of ACK','The stop condition is too short'],a:0,why:'Yanlış adreste SDA pull-up sayesinde 1’e çıkardı. Hiç yükselmiyorsa hattı yukarı çeken bir şey yok (ya da bir cihaz kısa devre).',hints:['Open-drain çıkış hattı 1 yapabilir mi?'],ref:'L7 s.8'},
 {t:'mcq',pt:3,q:'A second 24FC256 is added with exactly the same pin connections. What happens?',o:['Both chips answer to the same address and data on SDA gets corrupted','The bus automatically assigns a new address','Only the write operations fail','Nothing, I2C uses chip select'],a:0,hints:['Slaytta “Why?” diye sorulan yer.'],ref:'L7 s.12'}]},

{id:'can-arb',l:[7],c:1,t:'Who gets the bus?',s:'Three ECUs start transmitting at the same time on a 500 kbit/s CAN bus: **Brake 0x0A5**, **Engine 0x0B3**, **Radio 0x4A0**.',tr:'Üç ECU aynı anda başlıyor. Kim kazanır, nasıl belli olur, filtre nasıl yazılır?',p:[
 {t:'fill',pt:7,q:'Write the 11-bit identifiers and find the winner.',txt:'0x0A5 = ⟦00010100101⟧\n\n0x0B3 = ⟦00010110011⟧\n\n0x4A0 = ⟦10010100000⟧\n\nRadio stops at bit ⟦1⟧, Engine stops at bit ⟦7⟧ (count from the left, starting at 1). Winner: ⟦Brake¦0x0A5¦Fren⟧',hints:['İlk hex basamak 3 bit, sonrakiler 4’er bit.','Hatta tek bir 0 bile varsa hat 0 okunur. 1 gönderip 0 okuyan susar.'],ref:'L7 s.43–44'},
 {t:'open',pt:4,q:'Explain what the Engine ECU sees at the moment it loses, and what it does afterwards.',ans:'It transmits a **recessive** bit (1) but reads back a **dominant** bit (0) from the bus. It recognizes that a message with higher priority is being sent, **stops transmitting immediately** and continues as a receiver. It **tries again when the bus is free**. The Brake frame is not destroyed.',pts:['Recessive gönderip dominant okudu','Göndermeyi hemen bıraktı','Hat boşalınca yeniden dener','Kazanan çerçeve bozulmaz'],hints:['Her düğüm gönderirken aynı anda hattı da okur.'],ref:'L7 s.44–45'},
 {t:'write',pt:9,q:'Node 2 accepts only IDs from **0x100 to 0x1FF** with a **correct CRC**. Write the function. `crc15()` calculates the CRC over ID, control bits, DLC and data. If the CRC is wrong, increase `crcErrorCount` and discard the frame.',starter:`typedef struct {
  uint16_t id;
  uint8_t  dlc;
  uint8_t  data[8];
  uint16_t crc;
} CanFrame;

bool can_accept(const CanFrame *f) {

}`,checks:[['CRC yeniden hesaplanıyor',/crc15\(/],['Gelen CRC ile karşılaştırılıyor',/f->crc|\(\*f\)\.crc/],['Hata sayacı artıyor',/crcErrorCount(\+\+|\+=1)|\+\+crcErrorCount/],['Alt sınır 0x100',/id>=0x100|id<0x100|id>0x0?FF/i],['Üst sınır 0x1FF',/id<=0x1FF|id>0x1FF|id<0x200/i],['true/false döndürüyor',/return/],['Pointer’a [[->]] ile erişiyor',/f->/]],sol:`bool can_accept(const CanFrame *f) {
  if (crc15(f) != f->crc) {
    crcErrorCount++;
    return false;              // frame is discarded
  }
  return (f->id >= 0x100) && (f->id <= 0x1FF);
}`,hints:['Önce bütünlük, sonra ilgi: CRC yanlışsa ID’ye de güvenilmez.','Struct pointer’ında alanlara -> ile erişilir.'],ref:'L7 s.42, 48–49'}]},

{id:'crc-hand',l:[7,14],c:1,t:'Protecting a one-byte message',s:'A sensor sends 8 data bits protected by a CRC with the polynomial **x³ + x + 1**.',tr:'8 bitlik veri x³+x+1 polinomlu CRC ile korunuyor. Elle hesapla, sonra C’de tamamla.',p:[
 {t:'fill',pt:8,q:'Data = **11010110**.',txt:'Divisor: ⟦1011⟧. Number of zeros appended: ⟦3⟧\n\nCRC: ⟦@CRC@⟧\n\nTransmitted frame: ⟦11010110@CRC@⟧',hints:['x³ + x + 1 → x² yok, yani 1 0 1 1.','Bölmede her adımda en soldaki 1’in altına polinomu hizala ve XOR’la.'],ref:'L7 s.50–51'},
 {t:'fill',pt:8,q:'Complete the receiver. The 11-bit frame arrives in the lower bits of `frame`.',code:`#define POLY 0xB                       // 1011

bool frame_valid(uint16_t frame) {
  for (int i = ⟦10⟧; i >= ⟦3⟧; i--) {        // from the MSB down
    if (frame & (1u << i)) {
      frame ⟦^=⟧ (uint16_t)(POLY << (i - ⟦3⟧));
    }
  }
  return frame ⟦==⟧ 0;                     // no remainder -> valid
}`,hints:['11 bitlik sayının en üst bitinin indeksi 10.','Polinomun derecesi 3; hizalarken bu kadar geri gel.','XOR ataması tek operatörle yazılır.'],ref:'L7 s.51'},
 {t:'mcq',pt:4,q:'The remainder is not zero. What does the receiver know and do?',o:['The frame was corrupted; it discards the frame but cannot tell which bit is wrong','Exactly one bit flipped; it corrects that bit','The sender has the wrong ID','The baud rate must be changed'],a:0,why:'Bulup düzeltmek ECC’nin işidir.',hints:['CRC: algılar. ECC: düzeltir.'],ref:'L7 s.48, L14 s.6'}]},

{id:'dbc-batt',l:[7],c:1,t:'Battery message on CAN',s:'DBC excerpt:\n\n[[BO_ 768 BatteryStatus: 8 BMS]]\n\n[[SG_ Voltage : 0|16@1+ (0.1,0) [0|1000] "V" BMS]]\n\n[[SG_ Current : 16|16@1- (0.1,0) [-500|500] "A" BMS]]',tr:'DBC’ye göre gerilim ve (işaretli) akım değerlerini paketle ve çöz.',p:[
 {t:'fill',pt:8,q:'The BMS wants to send **Voltage = 400.0 V** and **Current = −12.5 A**.',txt:'CAN ID in hex: 0x⟦300⟧\n\nRaw voltage = ⟦4000⟧ = 0x⟦0FA0¦FA0⟧ → bytes 0 and 1: 0x⟦A0⟧, 0x⟦0F¦F⟧\n\nRaw current = ⟦-125¦−125⟧ = 0x⟦FF83⟧ (16-bit two’s complement) → bytes 2 and 3: 0x⟦83⟧, 0x⟦FF⟧',hints:['ham = fiziksel / factor','−125: 125 = 0x007D, bitleri çevir (0xFF82), 1 ekle.','@1 little endian: düşük bayt önce.'],ref:'L7 s.53–55'},
 {t:'write',pt:12,q:'Write the encoder for this message.',starter:`void encode_battery(float volt, float amp, uint8_t d[8]) {
  // raw values

  // little endian bytes

}`,checks:[['Gerilimi factor’e bölüyor',/volt\/0?\.1f?|volt\*10/],['Akımı factor’e bölüyor',/amp\/0?\.1f?|amp\*10/],['Akım işaretli tipte ([[int16_t]])',/(^|[^u])int16_t(?=\w*=|\))/],['Bayt 0 düşük bayt',c=>/d\[0\]=/.test(c)&&!/d\[0\]=[^;]*>>8/.test(c)],['Bayt 1 yüksek bayt ([[>> 8]])',/d\[1\]=[^;]*>>8/],['Bayt 2 düşük bayt',c=>/d\[2\]=/.test(c)&&!/d\[2\]=[^;]*>>8/.test(c)],['Bayt 3 yüksek bayt',/d\[3\]=[^;]*>>8/]],sol:`void encode_battery(float volt, float amp, uint8_t d[8]) {
  uint16_t v = (uint16_t)(volt / 0.1f + 0.5f);
  int16_t  i = (int16_t)(amp / 0.1f);
  uint16_t u = (uint16_t)i;
  d[0] = v & 0xFF;
  d[1] = v >> 8;
  d[2] = u & 0xFF;
  d[3] = u >> 8;
  d[4] = d[5] = d[6] = d[7] = 0;
}`,hints:['DBC’deki eksi işareti: signed → int16_t.','& 0xFF düşük baytı, >> 8 yüksek baytı verir.'],why:'Yuvarlama (+0.5f) iyi bir ayrıntı: 400.0/0.1f kayan noktada 3999.99 çıkabilir.',ref:'L7 s.53–55'}]},

{id:'dma-poll',l:[7],c:1,t:'Motor control misses its deadline',s:'A motor control ECU reads 100 ADC samples like this. During the reading the control loop does not run and the motor vibrates.\n\n[[while (ADC_ready_flag == 0) { ; }   buf[i] = ADCREG;]]',tr:'100 örnek okunurken kontrol döngüsü duruyor. Neden, ne yapılır, DMA kodunu düzelt.',p:[
 {t:'open',pt:5,q:'What is the problem with this code and which hardware solves it? Give two further advantages.',ans:'The CPU **polls** the flag (busy-wait) and copies every sample itself, so it cannot run the control loop. **DMA** moves the data from the ADC register to RAM **without the CPU** and informs it once with an interrupt. Further advantages: higher throughput and lower power consumption.',pts:['Polling / busy-wait dedim','DMA dedim','İki avantaj: throughput, güç, düşük CPU yükü'],hints:['CPU bu döngüde ne üretiyor?'],ref:'L7 s.59–60'},
 {t:'bug',pt:9,q:'A student wrote the DMA version. Find the three faulty lines. (In one of them the line itself is fine, but a statement that must stand before it is missing.)',code:`#define N 100
bool dma_done = false;
uint16_t buf[N];

void DMA_IRQHandler(void) {
  dma_done = true;
}

void acquire(void) {
  dma_done = false;
  DMA_configure(buf, ADC_DATA_REGISTER, N);  // source, destination, count
  DMA_start();
  ADC_start_batch();
  while (dma_done == false) {
    control_loop_step();
  }
  process_samples(buf, N);
}`,bad:{2:'Interrupt’ta değişiyor: [[volatile bool]] olmalı. Yoksa derleyici döngüde değeri bir kez okuyup sonsuza dek dönebilir.',6:'(Bu satırdan önce) interrupt bayrağı temizlenmiyor: [[DMA_clear_transfer_complete_interrupt();]] eksik, ISR tekrar tekrar girilir.',11:'Source ve destination yer değiştirmiş. Kaynak ADC_DATA_REGISTER, hedef buf.'},hints:['ISR ile ana döngünün paylaştığı değişkene bak.','ISR’ın ilk işi ne olmalı? O satır eksik; ISR gövdesindeki tek satırı işaretle.','Peripheral → Memory: önce nereden, sonra nereye.'],ref:'L7 s.61'},
 {t:'fill',pt:6,q:'Now let a FreeRTOS task sleep while the DMA works. The ISR gives a semaphore.',code:`SemaphoreHandle_t xDmaSem;               // created with ⟦xSemaphoreCreateBinary¦xSemaphoreCreateBinary()⟧

void vAdcTask(void *pvParameters) {
  for (;;) {
    DMA_start();
    ADC_start_batch();
    if (⟦xSemaphoreTake⟧(xDmaSem, pdMS_TO_TICKS(20)) == pdTRUE) {
      process_samples(buf, N);
    } else {
      adcError = ⟦true¦1⟧;                    // DMA did not finish in time
    }
  }
}`,hints:['Koruma değil sinyal: mutex mi, binary semaphore mu?','Bekleyen taraf Take yapar.'],why:'ISR tarafında gerçek FreeRTOS’ta [[xSemaphoreGiveFromISR]] kullanılır; derste geçmedi, bilmen artı puan.',ref:'L9 s.12'}]},

{id:'autosar-port',l:[8],c:1,t:'New microcontroller, broken software',s:'Because of the chip crisis a supplier replaced its NXP microcontroller with an Infineon device. The following application code no longer works:\n\n[[void WiperControl(void) { if (PORTBbits.RB7 == 1) LATBbits.LATB8 = 1; }]]',tr:'MCU değişince uygulama kodu çöktü. Neden, AUTOSAR’da nasıl yazılırdı?',p:[
 {t:'open',pt:5,q:'Why did the application break? Which AUTOSAR layers would have protected it?',ans:'The application accesses **microcontroller registers directly**, so it is **hardware dependent**. In AUTOSAR the ASW only talks to the **RTE**. The **ECU Abstraction Layer** offers hardware-independent signals and the **MCAL** contains the register access. With a new microcontroller only the **MCAL** has to be replaced; the ASW stays unchanged.',pts:['Register erişimi / donanıma bağımlı','ASW yalnızca RTE ile konuşur','ECU-AL donanımı gizler','Yalnızca MCAL değişir'],hints:['PORTB ve LATB hangi üreticiye özel isimler?'],ref:'L8 s.2–3, 21'},
 {t:'write',pt:8,q:'Rewrite `WiperControl` as an AUTOSAR runnable. Read the switch with `Rte_Read_WiperSwitch()` and use the services `Rte_Call_WiperMotor_On()` and `Rte_Call_WiperMotor_Off()`.',starter:`void Runnable_WiperControl(void) {

}`,checks:[['RTE’den okuyor',/Rte_Read_WiperSwitch\(\)/],['Koşul var',/if\(|\?/],['On hizmeti',/Rte_Call_WiperMotor_On\(\)/],['Off hizmeti',/Rte_Call_WiperMotor_Off\(\)/],['Register ya da MCAL erişimi yok',c=>!/PORT|LAT|TRIS|Dio_/.test(c)&&/Rte_/.test(c)]],sol:`void Runnable_WiperControl(void) {
  if (Rte_Read_WiperSwitch()) {
    Rte_Call_WiperMotor_On();
  } else {
    Rte_Call_WiperMotor_Off();
  }
}`,hints:['Orijinal kodda motor hiç kapatılmıyor; else dalını unutma.'],ref:'L8 s.28'},
 {t:'match',pt:4,q:'Match the communication type.',p:[['`Rte_Read_WiperSwitch()`','Sender-Receiver'],['`Rte_Call_WiperMotor_On()`','Client-Server'],['`Dio_ReadChannel(PIN)`','MCAL service, not allowed in an SWC']],hints:['Read/Write veri, Call hizmet.'],ref:'L8 s.28'},
 {t:'mcq',pt:3,q:'The wiper motor is moved to another ECU. What changes in `Runnable_WiperControl`?',o:['Nothing. RTE and BSW route the call over CAN or LIN','The function must send a CAN frame itself','The SWC must include the MCAL of the other ECU','The runnable must be written in Simulink'],a:0,hints:['SWC komşusunun yerini bilir mi?'],ref:'L8 s.8, 14'}]},

{id:'autosar-acc',l:[8,9],c:1,t:'Draw the AUTOSAR architecture of an ACC',s:'An Adaptive Cruise Control reads a radar distance, decides and brakes. The software runs on one ECU with AUTOSAR Classic.',tr:'ACC yazılımının mimari şemasını tamamla ve basit scheduler’ı yaz.',p:[
 {t:'label',pt:8,q:'Complete the architecture.',w:640,h:300,mw:540,box:[[20,10,180,46,'Sensor SWC',1],[230,10,180,46,'Control SWC',1],[440,10,180,46,'Actuator SWC',1],[20,84,600,38,'RTE',1],[20,150,290,46,'ECU Abstraction Layer',1],[20,206,290,42,'MCAL',1],[330,150,290,98,'Services Layer',1],[20,258,600,34,'Microcontroller',0]],ar:[['M110 58V82','',2],['M320 58V82','',2],['M530 58V82','',2]],extra:['Virtual Function Bus'],hints:['Radardan frene doğru: ölç, karar ver, uygula.','VFB yalnızca tasarım/test aşamasında vardır, çalışan ECU’da yoktur.'],ref:'L8 s.6–8, 15'},
 {t:'fill',pt:8,q:'There is no OS in this simple project. A counter-based scheduler calls the runnables: sensor every 10 ms, control every 20 ms, actuator every 20 ms **right after** control.',code:`static uint32_t ms = 0;

void SchM_Run(void) {
  DelayMs(1);
  ms++;
  if (ms ⟦%⟧ 10 == 0) {
    ⟦Runnable_Sensor()⟧;
  }
  if (ms % ⟦20⟧ == 0) {
    ⟦Runnable_Control()⟧;
    ⟦Runnable_Actuator()⟧;
  }
}

int main(void) {
  SchM_Init();
  while (⟦1¦true⟧) {
    ⟦SchM_Run()⟧;
  }
  return 0;
}`,pre:`void Runnable_Sensor(void);
void Runnable_Control(void);
void Runnable_Actuator(void);`,precap:'Available runnables',hints:['“Her 10 ms’de” → modulo.','main yalnızca scheduler’ı sonsuza dek çalıştırır.'],ref:'L8 s.28–29'},
 {t:'open',pt:4,q:'Why does commercial AUTOSAR software use an OS instead of this counter?',ans:'All runnables run **one after another**; a long runnable **delays** all others and the 1 ms tick drifts. An OS uses a **timer interrupt**, gives tasks **priorities** and can **preempt** a long task, so the timing is predictable. The OS also supports diagnostics and protection.',pts:['Uzun iş diğerlerini geciktirir / zamanlama kayar','Timer/tick tabanlı kesin zamanlama','Öncelik ve preemption'],hints:['Runnable_Control 15 ms sürerse sensör ne olur?'],ref:'L8 s.29, L9 s.4'}]},

{id:'sched-draw',l:[9],c:0,t:'Draw the schedule',s:'Single core, preemptive FreeRTOS, tick = 1 ms, all tasks become ready at t = 0.\n\n<div class="tw"><table><thead><tr><th>Task</th><th>Priority</th><th>Execution</th><th>Period</th></tr></thead><tbody><tr><td>H</td><td>3</td><td>1 ms</td><td>4 ms</td></tr><tr><td>M</td><td>2</td><td>2 ms</td><td>8 ms</td></tr><tr><td>L</td><td>1</td><td>3 ms</td><td>8 ms</td></tr></tbody></table></div>',tr:'Her milisaniyede hangi görevin çalıştığını bul, işlemci yükünü hesapla.',p:[
 {t:'fill',pt:8,q:'Which task runs in each millisecond? Write H, M, L or Idle.',txt:'0–1: ⟦H⟧ 1–2: ⟦M⟧ 2–3: ⟦M⟧ 3–4: ⟦L⟧\n\n4–5: ⟦H⟧ 5–6: ⟦L⟧ 6–7: ⟦L⟧ 7–8: ⟦Idle⟧',hints:['Her anda hazır olanların içinden önceliği en yüksek olan çalışır.','t = 4’te H yeniden hazır olur ve L’yi keser.'],ref:'L9 s.4–6'},
 {t:'fill',pt:4,q:'Calculate.',txt:'CPU load = ⟦87.5¦87,5¦0.875⟧ %\n\nTask L finishes at t = ⟦7⟧ ms.',hints:['1/4 + 2/8 + 3/8'],ref:'L9 s.4–6'},
 {t:'mcq',pt:4,q:'Preemption is switched off (`configUSE_PREEMPTION 0`) and the tasks do not yield while they are running. When does the second job of H (ready at t = 4) start?',o:['t = 6 ms, after L has finished','t = 4 ms, as before','t = 8 ms','Never'],a:0,why:'Sıra: H 0–1, M 1–3, L 3–6. H t=4’te hazır ama L’nin bitmesini bekler: 6 ms’de başlar, 2 ms gecikir.',hints:['L 3’te başlıyor ve 3 ms sürüyor; kimse kesemiyor.'],ref:'L9 s.6'},
 {t:'open',pt:4,q:'A colleague says: “We use an RTOS now, therefore all deadlines are guaranteed.” Is this correct?',ans:'No. An RTOS makes the timing **predictable and analysable**, but meeting deadlines depends on the **complete system design**: execution times, priorities, CPU load, blocking times and interrupts. If the CPU load is above 100 %, no scheduler can meet the deadlines.',pts:['Hayır dedim','Bütün sistem tasarımına bağlı','En az bir somut etken (yük, öncelik, bloklama)'],hints:['L9 s.3’ün son cümlesi.'],ref:'L9 s.3'}]},

{id:'pvparam',l:[9],c:1,t:'One task function, two LEDs',s:'Two LEDs must blink with 250 ms and 1000 ms. The student wants to use **one** task function and pass the delay with `pvParameters`. A manager task pauses the fast LED.',tr:'Tek görev fonksiyonuna pvParameters ile gecikme ver, handle ile görevi durdur, hatayı bul.',p:[
 {t:'fill',pt:9,q:'Complete the code.',code:`TickType_t fastDelay = pdMS_TO_TICKS(250);
TickType_t slowDelay = pdMS_TO_TICKS(1000);
⟦TaskHandle_t⟧ fastHandle;

void vBlink(void *pvParameters) {
  TickType_t d = ⟦*(TickType_t *)pvParameters¦*((TickType_t *)pvParameters)⟧;
  for (;;) {
    toggle_led(d);
    vTaskDelay(⟦d⟧);
  }
}

void vManager(void *pvParameters) {
  for (;;) {
    vTaskDelay(pdMS_TO_TICKS(5000));
    ⟦vTaskSuspend(fastHandle)⟧;            // pause the fast LED
    vTaskDelay(pdMS_TO_TICKS(2000));
    ⟦vTaskResume(fastHandle)⟧;             // continue
  }
}

int main(void) {
  xTaskCreate(vBlink, "Fast", 128, ⟦&fastDelay⟧, 1, ⟦&fastHandle⟧);
  xTaskCreate(vBlink, "Slow", 128, &slowDelay, 1, ⟦NULL¦0⟧);
  xTaskCreate(vManager, "Mgr", 128, NULL, 2, NULL);
  vTaskStartScheduler();
}`,hints:['void * önce doğru tipe çevrilir, sonra içi okunur.','Handle’ı FreeRTOS dolduracak: adresini ver.','Yavaş LED’in handle’ına ihtiyacın yok.'],ref:'L9 s.10–11'},
 {t:'mcq',pt:5,q:'Another student writes: `void start(void){ TickType_t d = 250; xTaskCreate(vBlink,"F",128,&d,1,NULL); }` and calls `start()` before the scheduler. The LED blinks with a random speed. Why?',o:['`d` is a local variable; its stack memory is no longer valid when the task reads it','250 is too small for vTaskDelay','The stack size of 128 is measured in bytes','The priority must be 0'],a:0,why:'Görev adresi okuduğunda start() çoktan bitmiştir. Değişken global ya da static olmalı.',hints:['Fonksiyon dönünce yerel değişkenlere ne olur?'],ref:'L9 s.10'},
 {t:'mcq',pt:6,q:'The fast LED task is suspended **while it holds a mutex**. What happens to a task that calls `xSemaphoreTake(mutex, portMAX_DELAY)`?',o:['It stays Blocked until the suspended task is resumed and gives the mutex back','It gets the mutex immediately','The scheduler releases the mutex automatically','Both tasks are deleted'],a:0,why:'Suspended görev Give satırına ulaşamaz. Suspend yerine “dur” bayrağı kullanmak ya da sınırlı timeout daha güvenlidir.',hints:['Anahtar kimde kaldı?'],ref:'L9 s.9, 11'}]},

{id:'pid-steady',l:[10],c:1,t:'The torque never reaches the target',s:'A torque controller should hold **60 Nm**. The measured torque settles at **55 Nm** and stays there. Parameters: Kp = 0.4, Ki = 0, Kd = 0.1. The plant is T(k+1) = T(k) + u(k) − d, Δt = 1.',tr:'Tork 60 yerine 55’te takılıyor. Sebebi bul, bir adım hesapla, C kodunu düzelt.',p:[
 {t:'open',pt:4,q:'What is this error called, what causes it, and which parameter do you change? Mention one side effect.',ans:'This is a **steady-state error**. The integral gain is zero, so a small constant error (disturbance or sensor offset) is never accumulated. **Increase Ki**. Side effect: a larger Ki increases the **overshoot**.',pts:['Steady-state (kalıcı) hata','Ki = 0 / integral yok','Ki artırılır','Yan etki: overshoot'],hints:['Hangi terim “uzun süredir devam eden küçük hataya” bakar?'],ref:'L10 s.17–21'},
 {t:'fill',pt:6,q:'Now Ki = 0.1. T(0) = 20, T(1) = 34, d = 2. Include P, I and D at step k = 1.',txt:'e(0) = ⟦40⟧, e(1) = ⟦26⟧\n\nP = ⟦10.4⟧, I = ⟦6.6⟧, D = ⟦-1.4¦−1.4⟧\n\nu(1) = ⟦15.6⟧, T(2) = ⟦47.6⟧',hints:['I = Ki · (e(0) + e(1))','D = Kd · (e(1) − e(0))'],ref:'L10 s.15'},
 {t:'bug',pt:5,q:'The PID function below never removes the steady-state error although KI = 0.1. Find the two wrong lines.',code:`float pid_step(float ref, float meas) {
  float integral = 0.0f;
  static float prev = 0.0f;
  float e = ref - meas;
  integral += e * DT;
  float d = (e - prev) / DT;
  float u = KP * e + KI * integral + KD * d;
  return u;
  prev = e;
}`,bad:{2:'[[static]] eksik: integral her çağrıda sıfırlanıyor, geçmiş hiç birikmiyor.',9:'[[return]]’den sonra olduğu için hiç çalışmaz; prev hep 0 kalır, D terimi yanlış. return’den önce olmalı.'},hints:['İki değişkenin çağrılar arasında yaşaması gerekiyor. İkisi de yaşıyor mu?','Hiç çalışmayan bir satır var.'],ref:'L10 s.8'},
 {t:'write',pt:5,q:'The output goes to a PWM duty cycle. Write `float limit_duty(float u)` that limits the value to **0.01 … 0.95**.',starter:`float limit_duty(float u) {

}`,checks:[['Üst sınır kontrolü',/u>=?0?\.95/],['Alt sınır kontrolü',/u<=?0?\.01/],['0.95 döndürülüyor/atanıyor',/(return|=|\?)0?\.95/],['0.01 döndürülüyor/atanıyor',/(return|=|\?)0?\.01/],['Normal değer döndürülüyor',/returnu;|:u;/]],sol:`float limit_duty(float u) {
  if (u > 0.95f) return 0.95f;
  if (u < 0.01f) return 0.01f;
  return u;
}`,hints:['Simulink’in ürettiği if / else if / else yapısının aynısı.'],ref:'L12 s.19, 34'}]},

{id:'bldc-stuck',l:[11],c:1,t:'The motor locks and gets hot',s:'A three-phase BLDC motor with Hall sensors turns a little, locks in one position and gets hot. The supply and the inverter transistors are fine.',tr:'BLDC motor bir konumda kilitleniyor ve ısınıyor. Sebep, tablo ve C kodu.',p:[
 {t:'open',pt:4,q:'Explain the behaviour with the load angle and name the function that has failed.',ans:'The stator field is **no longer moved**, so the rotor aligns with it. The load angle becomes θ ≈ 0 and the torque is proportional to **sin θ**, so the torque is zero. The current still flows and heats the winding. The **commutation** has failed, e.g. the Hall sensor signal or the commutation logic.',pts:['Stator alanı ilerlemiyor / rotor hizalandı','θ ≈ 0, tork ∝ sin θ ≈ 0','Commutation / Hall sensörü arızası'],hints:['Tork neyle orantılı?'],ref:'L11 s.6, 8'},
 {t:'fill',pt:6,q:'Complete the 6-step table (clockwise).',txt:'1 / A: U → W, switches AH + CL\n\n2 / B: ⟦V⟧ → W, switches BH + ⟦CL⟧\n\n3 / C: V → ⟦U⟧, switches ⟦BH⟧ + AL\n\n4 / D: W → U, switches ⟦CH⟧ + ⟦AL⟧\n\nIn step 1 phase ⟦V⟧ is floating.',hints:['A bacağı U, B bacağı V, C bacağı W.','Akım H anahtarından girer, L anahtarından çıkar.'],ref:'L11 s.9, 12'},
 {t:'bug',pt:5,q:'Find the dangerous line in this commutation code.',code:`void step(uint8_t s) {
  AH = AL = BH = BL = CH = CL = 0;
  __delay_us(1);                 // dead time
  switch (s) {
    case 1: AH = 1; CL = 1; break;
    case 2: BH = 1; CL = 1; break;
    case 3: BH = 1; AL = 1; break;
    case 4: CH = 1; AL = 1; break;
    case 5: CH = 1; CL = 1; break;
    case 6: AH = 1; BL = 1; break;
  }
}`,bad:{9:'CH ve CL aynı bacakta: **shoot-through**, akü kısa devre olur. W → V için CH + **BL** olmalı.'},hints:['Aynı harfin H ve L’si asla birlikte açılmaz.'],ref:'L11 s.12'},
 {t:'mcq',pt:5,q:'Why does the microcontroller not drive the motor directly, and why is the phase current almost sinusoidal although the voltage is a PWM signal?',o:['An MCU pin supplies only about 20 mA; the motor inductance acts as a low-pass filter','The MCU pin has 48 V; the resistance filters the current','The MCU has no timer; the Hall sensor smooths the current','The gate driver generates a sine wave'],a:0,hints:['Endüktans ani akım değişimine ne yapar?'],ref:'L11 s.19'}]},

{id:'buck-over',l:[12],c:1,t:'12 V rail jumps to 45 V',s:'A 48 V → 12 V DC-DC converter is tested. The hardware is correct: the output is measured with a voltage divider (R_top = 30 kΩ, R_bot = 10 kΩ) at a 12-bit ADC with V_ref = 5 V. After software integration the output rises to about **45 V**.',tr:'Donanım doğru ama çıkış 12 V yerine 45 V. Yazılımda ne eksik? Zinciri ve ISR’ı tamamla.',p:[
 {t:'bug',pt:6,q:'Find the wrong line in the BSW function.',code:`float IoHwAb_Read_Vout_V(void) {
  uint16_t counts = Adc_MCAL_ReadCounts(ADC_CH_VOUT);
  float vadc = ((float)counts) * (ADC_VREF_V / ADC_MAX_COUNTS);
  return vadc;
}`,bad:{4:'Bölücü oranı telafi edilmiyor: [[return vadc / DIV_RATIO;]] olmalı (DIV_RATIO = 0.25). Yazılım 12 V’u 3 V sanıyor.'},hints:['ADC pinindeki gerilim gerçek çıkış gerilimi mi?'],ref:'L12 s.10, 33'},
 {t:'open',pt:4,q:'Explain why the output goes to about 45 V and not to 48 V.',ans:'The software sees only ¼ of the real voltage. The error 12 V − V_measured stays positive, so the PI controller **increases the duty cycle** until it reaches the **saturation limit 0.95**. V_out ≈ D · V_in = 0.95 · 48 V = **45.6 V**.',pts:['Ölçülen değer küçük, hata pozitif kalıyor','Duty sürekli artıyor','0.95 sınırı → 45.6 V'],hints:['Driver bloğundaki [0.01, 0.95] sınırını hatırla.'],ref:'L12 s.7, 19'},
 {t:'fill',pt:7,q:'Complete the interrupt service routine that runs the control loop.',code:`void __attribute__((__interrupt__, auto_psv)) _T1Interrupt(void) {
  ⟦IFS0bits.T1IF = 0⟧;                     // clear the interrupt flag
  float vout = ⟦RTE_IoHwAb_Read_Vout_V()⟧;
  ⟦RTE_Write_Vin⟧(vout);
  ⟦RTE_Call_ASW_Step()⟧;
  float duty = ⟦RTE_Read_phase1()⟧;
  ⟦RTE_IoHwAb_SetBuckDuty⟧(duty);
}`,hints:['L12 s.30’daki 5 fonksiyon: ölç, yaz, çalıştır, oku, uygula.','Bayrak: IFS0bits içinde T1IF.'],ref:'L12 s.30'},
 {t:'mcq',pt:3,q:'What happens if the line that clears T1IF is forgotten?',o:['The ISR is entered again and again; main() gets no CPU time','The timer stops','The duty cycle becomes 0','The compiler reports an error'],a:0,hints:['Bayrak hâlâ 1 iken ISR biterse?'],ref:'L12 s.30'}]},

{id:'simulink-int',l:[12,11],c:1,t:'From Simulink to the microcontroller',s:'Your team designed a fan controller in Simulink. The simulation with a **continuous PID** and Simscape parts is satisfactory. Now it must run on a dSPIC33EV128GM104 with a simplified AUTOSAR structure. The generated model is called `FanCtrl` with `FanCtrl_U.Temp`, `FanCtrl_Y.duty` and `FanCtrl_step()`.',tr:'Simulink modelini MCU’ya taşı: hangi değişiklikler, hangi dosyalar, wrapper kodu.',p:[
 {t:'mcq',pt:5,q:'Which steps are necessary before or after code generation? (Select all.)',o:['Replace the continuous PID by a discrete one','Remove the Simscape components and scopes','Copy the generated .c files to Source Files/ASW/SWCs','Import ert_main.c as the main file of the project'],a:[0,1,2],hints:['MCU hangi zaman bölgesinde çalışır?','Projede kaç main olabilir?'],ref:'L12 s.13–15, 22, 27'},
 {t:'write',pt:10,q:'Write the three wrapper functions so that the RTE does not need the generated names.',starter:`#include "FanCtrl.h"

void ASW_Fan_SetTemp(float t) {

}

void ASW_Fan_Step(void) {

}

float ASW_Fan_GetDuty(void) {

}`,checks:[['Giriş yazılıyor',/FanCtrl_U\.Temp=t;/],['Model adımı çağrılıyor',/FanCtrl_step\(\);/],['Çıkış döndürülüyor',/returnFanCtrl_Y\.duty;/]],sol:`void ASW_Fan_SetTemp(float t) {
  FanCtrl_U.Temp = t;
}
void ASW_Fan_Step(void) {
  FanCtrl_step();
}
float ASW_Fan_GetDuty(void) {
  return FanCtrl_Y.duty;
}`,hints:['_U = giriş (ExtU), _Y = çıkış (ExtY).','Slayttaki üçlü: SetVin, Step, GetPhase1.'],ref:'L12 s.32'},
 {t:'order',pt:5,q:'Put the call chain of one control cycle in order.',s:['Timer interrupt starts in SchM','RTE proxy asks IoHwAb for the temperature','MCAL reads the ADC counts','RTE writes the input and the ASW step runs','IoHwAb limits the duty cycle','MCAL writes the PWM register'],hints:['Ölçüm aşağı iner, yukarı çıkar; ASW çalışır; çıkış tekrar aşağı iner.'],ref:'L12 s.31'}]},

{id:'epb-asil',l:[14],c:1,t:'Electronic parking brake at 100 km/h',s:'A single actuator control ECU closes the switch of the electronic parking brake (EPB). Due to a stuck output the brake is activated at **100 km/h**.',tr:'El freni 100 km/h’de kendiliğinden çekildi. ASIL, redundancy ve C kontrolü.',p:[
 {t:'fill',pt:5,q:'Determine the ASIL. Severity: life-threatening, survival uncertain. Exposure: driving above 20 km/h happens very often. Controllability: normally controllable by the driver.',txt:'S⟦3⟧, E⟦4⟧, C⟦2⟧ → ASIL ⟦C⟧',hints:['S3 “survival uncertain”, C2 “normally controllable”.','3 + 4 + 2 = 9'],ref:'L14 s.12, 23'},
 {t:'open',pt:5,q:'Which design change prevents this hazard? Explain why a single fault is then not dangerous.',ans:'Add a **redundant switch in series** with the actuator control ECU. The redundant switch checks the vehicle speed independently. **Neither switch can activate the brake alone**, so a stuck output of the ECU does not reach the actuator.',pts:['Redundant switch','Seri bağlı','Hızı bağımsız kontrol eder / tek başına fren çekemez'],hints:['Seri iki anahtar: akım geçmesi için kaçı kapalı olmalı?'],ref:'L14 s.25–26'},
 {t:'write',pt:10,q:'Write the software of the redundant switch. It gets the speed from **two** sources. Return true only if a brake request exists, **both** speeds are below 20 km/h and the two values differ by **not more than 5** km/h.',starter:`bool epb_release_ok(bool request, int v1, int v2) {

}`,checks:[['İsteği kontrol ediyor',/[!(]request|request[&)=]/],['v1 < 20',/v1<20|v1>=20|v1>19/],['v2 < 20',/v2<20|v2>=20|v2>19/],['Mutlak fark',/abs\(v[12]-v[12]\)|v1-v2.*v2-v1|v1>v2/],['Eşik 5',/<=5|>5|<6|>=6/],['Koşullar VE ile / reddederek birleşiyor',/&&|returnfalse/],['Sonuç döndürüyor',/return/]],sol:`bool epb_release_ok(bool request, int v1, int v2) {
  if (!request) return false;
  if (v1 >= 20 || v2 >= 20) return false;
  if (abs(v1 - v2) > 5) return false;   // implausible: safe side
  return true;
}`,hints:['Önce reddetme koşullarını yazmak daha okunaklı.','Şüphede kalırsan güvenli taraf: fren çekilmesin.'],why:'Plausibility kontrolü, BPP1/BPP2 karşılaştırmasıyla aynı fikir.',ref:'L14 s.22, 26'}]},

{id:'wdt-freeze',l:[14,9],c:1,t:'The ECU freezes once a week',s:'A body control ECU freezes about once a week. After switching the ignition off and on it works again. The log shows that it stopped inside [[while (SPI_flag == 0) {}]].',tr:'ECU haftada bir donuyor, kontak kapatıp açınca düzeliyor. Kalıcı çözüm ve kod.',p:[
 {t:'open',pt:4,q:'What is the cause and which mechanism brings the ECU back automatically? Name two other causes this mechanism covers.',ans:'The hardware flag is never set, so the software **hangs in an endless loop**. A **watchdog timer** resets the MCU if it is not serviced in time. Other causes: clock problems, brown-out, memory corruption, segmentation fault. In addition the loop itself should get a **timeout**.',pts:['Sonsuz döngü / bayrak hiç set olmuyor','Watchdog resetler','İki başka sebep'],hints:['Kontak kapatıp açmanın yaptığını otomatik yapan şey ne?'],ref:'L14 s.35–36'},
 {t:'fill',pt:8,q:'Complete the program for the internal watchdog of the dSPIC33EV.',code:`int main(void) {
  if (RCONbits.⟦WDTO⟧ == 1) {              // last reset caused by the watchdog?
    Dem_ReportEvent(EVENT_WDT_RESET, true);
  }
  RCONbits.WDTO = ⟦0⟧;                     // clear the sticky flag
  RCONbits.⟦SWDTEN⟧ = 1;                   // enable the watchdog in software

  while (1) {
    read_inputs();
    control_step();
    send_can();
    ⟦__builtin_clrwdt()¦ClrWdt()⟧;                 // feed the watchdog
  }
}`,hints:['WDT time-out bayrağı, SW enable biti: L14 s.36.','Besleme döngünün sonunda, bütün işler bitince.'],ref:'L14 s.36'},
 {t:'write',pt:8,q:'Replace the endless loop by a wait with a timeout. Return false if the flag is not set after **1000** checks.',starter:`bool spi_wait(void) {

}`,checks:[['Sayaç var',/(u?int\d*(_t)?|unsigned)\w*=(0|1000)/],['Bayrağı kontrol ediyor',/SPI_flag/],['1000 sınırı',/1000|999/],['Sayaç değişiyor',/\+\+|--|\+=1|-=1/],['Süre dolunca false',/returnfalse/],['Başarıda true',/returntrue/]],sol:`bool spi_wait(void) {
  uint16_t n = 0;
  while (SPI_flag == 0) {
    if (++n >= 1000) {
      return false;            // report a fault instead of hanging
    }
  }
  return true;
}`,hints:['while döngüsü kalsın ama içinde bir sayaç olsun.'],why:'Watchdog son savunma hattıdır; sınırlı bekleme ise resete gerek kalmadan hatayı raporlar.',ref:'L14 s.35'}]},

{id:'led-cable',l:[14,7],c:1,t:'The invisible broken wire',s:'A rear brake light is driven by an LED driver ECU (microcontroller, LED driver IC with a current-sense pin CS and resistor R_SNS, CAN transceiver). The cable between the ECU and the LED breaks. The driver does not notice anything.',tr:'Fren lambasının kablosu koptu, kimse fark etmedi. Nasıl algılanır ve bildirilir?',p:[
 {t:'fill',pt:4,q:'What happens electrically?',txt:'I_F = ⟦0⟧ A → V_RSNS = I_F × R_SNS = ⟦0⟧ V. The LED driver sets the FAULT pin to logic ⟦high¦HI¦1⟧.',hints:['Kopuk telden akım geçer mi?'],ref:'L14 s.30'},
 {t:'label',pt:6,q:'Complete the information path from the broken cable to the driver.',w:640,h:170,mw:560,box:[[10,20,130,50,'LED Driver IC',1],[180,20,130,50,'Microcontroller',1],[350,20,130,50,'CAN Transceiver',1],[350,110,130,50,'Central ECU',1],[180,110,130,50,'Instrument cluster',1],[10,110,130,50,'Driver sees warning',0]],ar:[['M140 45H178'],['M310 45H348'],['M415 70V108','CAN bus',0,424,94,'start'],['M350 135H312'],['M180 135H142']],extra:['EEPROM'],hints:['FAULT bacağı kime bağlı?','ECU dışarıyla CAN üzerinden konuşur; sürücüye haberi Central ECU gösterge panelinde verir.'],ref:'L14 s.29–30'},
 {t:'write',pt:10,q:'Write a FreeRTOS task that checks the FAULT pin every **50 ms**, but only while the light is on. If the fault is active in **3 consecutive** checks, call `Can_SendFault(LED_OPEN_LOAD)`.',starter:`void vLedDiagTask(void *pvParameters) {
  uint8_t cnt = 0;
  for (;;) {
    // use: brakeLightOn, FAULT_PIN

    
  }
}`,checks:[['Işık açıkken bakıyor',/brakeLightOn/],['FAULT bacağını okuyor',/FAULT_PIN/],['Sayaç artıyor',/cnt\+\+|\+\+cnt|cnt\+=1/],['3 ardışık kontrol',/cnt[=>]=3|cnt>2|cnt==2|\+\+cnt>=3|cnt\)?>=3/],['Arıza yoksa sayaç sıfırlanıyor',/(?<!uint8_t)cnt=0;/],['CAN ile bildiriyor',/Can_SendFault\(LED_OPEN_LOAD\)/],['50 ms bekliyor',/vTaskDelay\(pdMS_TO_TICKS\(50\)\)/]],sol:`void vLedDiagTask(void *pvParameters) {
  uint8_t cnt = 0;
  for (;;) {
    if (brakeLightOn && FAULT_PIN == 1) {
      cnt++;
      if (cnt == 3) {
        Can_SendFault(LED_OPEN_LOAD);
      }
    } else {
      cnt = 0;
    }
    vTaskDelay(pdMS_TO_TICKS(50));
  }
}`,hints:['İki koşul &&: ışık açık VE arıza var.','“Consecutive” → arıza yoksa sayaç sıfır.'],why:'Işık kapalıyken akım zaten 0’dır; o anda bakmak yanlış alarm verir. Üç kez kontrol, anlık gürültüyü eler.',ref:'L14 s.29–30, L9 s.7'}]},

{id:'bist',l:[14,7],c:1,t:'Self-test at start-up',s:'Before an airbag ECU starts its application it must test itself.',tr:'Airbag ECU’su açılışta kendini test ediyor: hangi test neyi bulur, CRC ve kod.',p:[
 {t:'match',pt:6,q:'Which test detects which fault?',p:[['Compare ADC result of the bandgap circuit with 1.25 V','ADC fault'],['Calculate the CRC of the program area','Corrupted flash content'],['Connect TX to RX internally','UART/CAN module fault'],['Calculate 3 × 7 + 5','CPU/ALU fault'],['Read the lock bit','PLL/clock fault']],hints:['Her testte beklenen değer önceden bilinir.'],ref:'L14 s.33–35'},
 {t:'fill',pt:5,q:'CRC of a small message: data **101100**, polynomial **101**.',txt:'Append ⟦2⟧ zeros. CRC = ⟦@CRC2@⟧. Stored message: ⟦101100@CRC2@⟧',hints:['Kalan polinomdan bir bit kısadır.'],ref:'L14 s.33'},
 {t:'fill',pt:9,q:'Complete the start-up code.',code:`#define APP_START    0x0000
#define APP_LENGTH   0x7FFE              // all program bytes except the CRC
#define CRC_ADDRESS  0x7FFE

int main(void) {
  bool ok = true;

  if (crc16(APP_START, ⟦APP_LENGTH⟧) ⟦!=⟧ flash_read16(⟦CRC_ADDRESS⟧)) ok = ⟦false¦0⟧;

  if (!OSCCONbits.LOCK) {                 // PLL not locked
    switch_to_internal_clock();           // go to a safe clock
    ok = false;
  }

  if (⟦ok¦ok==true⟧) {
    start_application();
  } else {
    airbag_disable();                     // safe state
    warning_lamp(⟦ON¦1¦true⟧);
  }
}`,hints:['CRC alanının kendisi hesaba katılmaz.','Airbag’in safe state’i: devre dışı + uyarı ışığı.'],why:'Bozuk yazılımla çalışan airbag sebepsiz patlayabilir; devre dışı ve ışık yanık olması daha güvenlidir.',ref:'L14 s.21, 33–34'}]},

{id:'ftti-calc',l:[14,9],c:1,t:'Is 200 ms fast enough?',s:'A brake-by-wire ECU receives the pedal position through a queue. FTTI of the hazard “no braking” is **150 ms**. The receiver detects a missing sender with a timeout of **200 ms**. After detection the switch to the mechanical backup takes **30 ms**.',tr:'FTTI 150 ms, algılama 200 ms, tepki 30 ms. Güvenli mi, değilse ne yapılır?',p:[
 {t:'fill',pt:5,q:'Check the timing.',txt:'Total time to the safe state = ⟦230⟧ ms. Compared with the FTTI the design is ⟦unsafe¦not safe¦güvensiz¦guvensiz⟧ (safe / unsafe).\n\nMaximum allowed queue timeout = ⟦120⟧ ms',hints:['Algılama + tepki ≤ FTTI'],ref:'L14 s.20'},
 {t:'open',pt:5,q:'Define FTTI in your own words and explain why “we detect every fault” is not a sufficient argument.',ans:'FTTI is the time from the **occurrence of a fault** until the system **must be in a safe state** to avoid injury. Detection alone is not enough: if detection plus reaction take longer than the FTTI, the **hazard happens before** the safe state is reached. Each hazard has its own FTTI.',pts:['Arıza anından safe state’e kadar','Yaralanmayı önlemek için sınır','Geç algılama işe yaramaz'],hints:['L14 s.20, airbag örneği.'],ref:'L14 s.20'},
 {t:'write',pt:10,q:'Write the receiver task: timeout **100 ms**. If a value arrives, copy it to `pedal` and set `mechBackup = false`. On a timeout set `mechBackup = true` and call `activate_mech_brake()`.',starter:`void vPedalReceiver(void *pvParameters) {
  uint16_t p;
  for (;;) {

  }
}`,checks:[['100 ms timeout',/xQueueReceive\(\w+,&p,pdMS_TO_TICKS\(100\)\)/],['Dönüş değeri kontrolü',/[!=]=(pdPASS|pdTRUE)|(pdPASS|pdTRUE)[!=]=/],['Değeri kopyalıyor',/pedal=p;/],['mechBackup = false',/mechBackup=false/],['Timeout’ta mechBackup = true',/mechBackup=true/],['Mekanik freni çağırıyor',/activate_mech_brake\(\)/]],sol:`void vPedalReceiver(void *pvParameters) {
  uint16_t p;
  for (;;) {
    if (xQueueReceive(xPedalQueue, &p, pdMS_TO_TICKS(100)) == pdPASS) {
      pedal = p;
      mechBackup = false;
    } else {
      mechBackup = true;
      activate_mech_brake();
    }
  }
}`,hints:['if (xQueueReceive(xPedalQueue, …) == pdPASS) { } else { }'],why:'100 + 30 = 130 ms ≤ 150 ms.',ref:'L9 s.15, L14 s.20–21'}]},

{id:'diag-dtc',l:[14],c:1,t:'Fault that never appears in the workshop',s:'A customer reports that the engine warning lamp comes on only on the motorway. In the workshop everything looks normal. The ECU uses the AUTOSAR diagnostic stack.',tr:'Arıza yalnızca otoyolda oluyor. Hangi kayıt yardım eder, modüller nasıl bağlı?',p:[
 {t:'open',pt:4,q:'Which stored data help the technician? Explain the difference between DTC, freeze frame and extended data.',ans:'The **DTC** tells **what** went wrong. The **freeze frame** is a snapshot of the conditions **at the moment** of the fault (vehicle speed, engine speed, temperature), so the technician sees that it happened at motorway speed. **Extended data** tell how often and when it occurred. They are stored in **NvM**, so they survive power-off.',pts:['DTC: ne bozuldu','Freeze frame: o andaki koşullar','Extended data: kaç kez / ne zaman','NvM’de saklanır'],hints:['Hangisi “hangi koşulda oldu” sorusunu cevaplar?'],ref:'L14 s.39–40'},
 {t:'label',pt:8,q:'Complete the diagnostic stack.',w:640,h:240,mw:540,box:[[10,20,150,54,'SWC Monitor',0],[10,150,150,54,'BSW Monitor',0],[240,85,140,54,'DEM',1],[470,20,150,54,'DCM',1],[470,150,150,54,'NvM',1],[240,180,140,46,'FIM',1]],ar:[['M160 47L238 98','event',0,212,66],['M160 177L238 128','event',0,190,140],['M380 100L468 54','DTC status',0,405,62],['M380 126L468 170','store',0,440,142],['M310 139V178','inhibit',0,336,164]],extra:['MCAL','VFB'],hints:['Olayları alan “yönetici”, dış dünyayla konuşan “iletişimci”, saklayan “bellek”, yasaklayan “inhibitor”.'],ref:'L14 s.37, 42'},
 {t:'fill',pt:8,q:'Complete the DCM handler for ReadDataByIdentifier.',code:`#define SID_READ_DID   0x⟦22⟧
#define NRC_OUT_OF_RANGE 0x31

void Dcm_HandleRequest(uint8_t sid, uint16_t did) {
  if (sid != SID_READ_DID) {
    Dcm_SendNegativeResponse(sid, 0x11);
    return;
  }
  ⟦switch⟧ (did) {
    case ⟦0xF190⟧:                             // VIN
      Dcm_SendPositive(did, ⟦NvM⟧_ReadVin());    // from non-volatile memory
      break;
    case 0xF187:                             // software version
      Dcm_SendPositive(did, Swc_GetSwVersion());
      ⟦break⟧;
    default:
      ⟦Dcm_SendNegativeResponse⟧(sid, NRC_OUT_OF_RANGE);
  }
}`,hints:['Servis numarası L14 s.43’te.','VIN’in DID’si L14 s.44 tablosunda, saklandığı modül de orada.','Tanınmayan DID’ye cevap: NRC.'],ref:'L14 s.43–44'}]},

{id:'malloc-can',l:[14,7,9],c:1,t:'Crash after three hours',s:'An ECU works perfectly on the test bench, but after about three hours of driving it stops receiving CAN messages. The receive callback is:\n\n[[uint8_t *rx = malloc(8); if (rx != NULL) { memcpy(rx, frame, 8); process(rx); }]]',tr:'ECU üç saat sonra CAN alamaz oluyor. malloc’lu kodu MISRA’ya uygun yap.',p:[
 {t:'open',pt:6,q:'Explain why it fails only after hours, and give two more reasons why this code is not acceptable in automotive software.',ans:'The memory is never released with `free()`, so the **heap fills up** (memory leak); after some hours `malloc` returns **NULL** and messages are silently ignored. Further reasons: allocation time is **not deterministic**, allocation **may fail**, **heap fragmentation** occurs, and it violates **MISRA** (memory must be allocated before run-time).',pts:['free yok / heap doluyor','malloc NULL döner, mesaj sessizce atlanır','Deterministik değil','Fragmentation ya da MISRA'],hints:['Kaç bayt ayrılıyor, kaç bayt geri veriliyor?','malloc ne zaman çalışır: derlemede mi, çalışırken mi?'],ref:'L14 s.16'},
 {t:'write',pt:9,q:'Rewrite the callback with a **static** 8-byte buffer. After copying, send the buffer to a task through `xCanQueue` **without waiting** and set `canOverflow = true` if the queue is full.',starter:`// buffer

void Can_RxCallback(const uint8_t *frame) {

}`,checks:[['static 8 baytlık dizi',/staticuint8_t\w+\[(8|\w+)\];/],['malloc yok',c=>!/malloc/.test(c)&&/static/.test(c)],['Veriyi kopyalıyor',/memcpy\(\w+,frame,(8|sizeof\(?\w+\)?)\)|\w+\[i\]=frame\[i\]/],['Kuyruğa beklemeden gönderiyor',/xQueueSend(FromISR)?\(xCanQueue,&?\w+(\[0\])?,(0|NULL|pdMS_TO_TICKS\(0\))\)/],['Sonucu kontrol ediyor',/[!=]=(pdPASS|pdTRUE|errQUEUE_FULL)/],['Taşma bayrağı',/canOverflow=true/]],sol:`static uint8_t canRxBuffer[8];

void Can_RxCallback(const uint8_t *frame) {
  memcpy(canRxBuffer, frame, 8);
  if (xQueueSend(xCanQueue, canRxBuffer, 0) != pdPASS) {
    canOverflow = true;
  }
}`,hints:['static dizi fonksiyonun dışında tanımlanır.','Üçüncü argüman bekleme süresi: 0 tick.'],why:'Queue veriyi kopyaladığı için tek static buffer yeter. Gerçek bir ISR’da [[xQueueSendFromISR]] kullanılır (derste geçmedi).',ref:'L14 s.16, L9 s.15'},
 {t:'fill',pt:5,q:'Create the queue: 10 elements, each element is 8 bytes. Handle the failure.',code:`QueueHandle_t xCanQueue;

xCanQueue = ⟦xQueueCreate⟧(⟦10⟧, ⟦8¦8*sizeof(uint8_t)¦sizeof(uint8_t)*8¦sizeof(canRxBuffer)¦sizeof(uint8_t[8])⟧);
if (xCanQueue ⟦==⟧ ⟦NULL⟧) {
  enter_safe_state();
}`,hints:['İlk argüman eleman sayısı, ikincisi elemanın bayt boyutu.'],ref:'L9 s.13, 16'}]},

{id:'cooling-ecu',l:[8,9,10,14],c:1,t:'Design a cooling-fan ECU',s:'A cooling-fan ECU reads the coolant temperature, controls a fan with PWM and reports faults. Everything from the course comes together.',tr:'Soğutma fanı ECU’su: bütün konular bir arada. Şema, görevler, kontrol ve güvenlik.',p:[
 {t:'label',pt:5,q:'Place the software parts.',w:640,h:230,mw:540,box:[[10,14,190,46,'Fan control SWC',1],[225,14,190,46,'Temperature SWC',0],[440,14,190,46,'Monitor SWC',0],[10,82,620,34,'RTE',1],[10,136,300,40,'I/O Hardware Abstraction',1],[330,136,300,40,'DEM + DCM',1],[10,186,620,36,'ADC / PWM / CAN driver (MCAL)',1]],hints:['Sürücüler en altta; diagnostik servis katmanında.'],ref:'L8 s.15, L14 s.41'},
 {t:'fill',pt:9,q:'Complete the control task (runs every 100 ms, PI controller, safe state on sensor fault).',code:`void vFanTask(void *pvParameters) {
  ⟦static float¦float⟧ integral = 0.0f;
  for (;;) {
    float temp = Rte_Read_CoolantTemp();
    float duty;

    if (temp < -40.0f ⟦||⟧ temp > 150.0f) {      // implausible value
      duty = ⟦1.0f¦1.0¦1⟧;                           // safe state: fan at 100 %
      Dem_ReportEvent(EVENT_COOLANT_SENSOR, ⟦true¦1⟧);
    } else {
      float e = temp - ⟦TARGET_TEMP⟧;               // hotter -> more fan
      integral ⟦+=⟧ e * 0.1f;                        // dt = 100 ms
      duty = KP * e + KI * ⟦integral⟧;
      duty = limit(duty, 0.0f, 1.0f);
    }
    Rte_Write_FanDuty(⟦duty⟧);
    vTaskDelay(⟦pdMS_TO_TICKS(100)⟧);
  }
}`,hints:['Aralık dışı: alt sınırın altında VEYA üst sınırın üstünde.','Bu kez “hata” ters: sıcaklık hedeften yüksekse fan hızlanmalı.','for(;;) dışında tanımlanan yerel değişken görev boyunca yaşar; static de olur.'],ref:'L9, L10 s.8, L14 s.21'},
 {t:'open',pt:6,q:'Why is “fan at 100 %” a good safe state here, and why is “fan off” not? Name the hazard and the residual risk.',ans:'The hazard is an **overheated engine** (fire, breakdown). If the temperature is unknown, full cooling keeps the engine safe; the only disadvantage is noise and energy consumption. “Fan off” could lead to overheating **without any warning**. **Residual risk:** the fan motor or its cable can also fail, so current sensing is needed.',pts:['Hazard: aşırı ısınma','%100 fan motoru korur, zararı yalnızca gürültü/enerji','Fan kapalı ısınmaya yol açar','Residual risk örneği'],hints:['Sıcaklığı bilmiyorsan hangi yanlış daha ucuz?'],ref:'L14 s.19–21'}]},

{id:'spi-uart-pick',l:[7],c:1,t:'Choose and debug the interface',s:'An ECU contains a fast external flash, four slow temperature sensors and a GPS module. It is connected to the vehicle network.',tr:'Hangi parça hangi arayüzle? UART’ta anlamsız karakterler ve SPI’da 0xFF.',p:[
 {t:'match',pt:4,q:'Choose the interface.',p:[['Fast external flash','SPI'],['Four slow temperature sensors, two free pins','I2C'],['GPS module','UART'],['Vehicle network','CAN']],hints:['Hız, cihaz sayısı, mesafe.'],ref:'L7'},
 {t:'open',pt:5,q:'The GPS sends 9600 baud, the ECU is configured to 11000 baud and reads nonsense. Explain the cause using the word “sampling”.',ans:'UART has **no clock line**. The receiver synchronizes on the falling edge of the **start bit** and then **samples** each bit with its own baud clock. The difference is about 15 %, more than the allowed **10 %**. The sampling point drifts from bit to bit until a **wrong bit** is read. Both sides need the same baud rate.',pts:['Saat hattı yok','Start bitinden sonra kendi saatiyle örnekler','Kayma birikir, yanlış bit okunur','%10 sınırı / aynı baud'],hints:['(11000 − 9600) / 9600 = ?'],ref:'L7 s.23–24'},
 {t:'bug',pt:5,q:'The flash driver always returns 0xFF. Find the wrong line.',code:`uint8_t flash_read(uint16_t addr) {
  uint8_t v;
  CS_FLASH = 0;
  spi_transfer(0x03);
  spi_transfer(addr >> 8);
  spi_transfer(addr & 0xFF);
  CS_FLASH = 1;
  v = spi_transfer(0x00);
  return v;
}`,bad:{7:'CS, veri okunmadan **önce** 1 yapılmış. Slave bırakılınca MISO yüksek empedans olur ve 0xFF okunur. Bu satır spi_transfer(0x00)’dan sonra gelmeli.'},hints:['EEPROM zamanlama diyagramında CS ne zaman yükseliyor?'],ref:'L7 s.20'},
 {t:'fill',pt:6,q:'Read all four I2C sensors (addresses 0x48 to 0x4B) and skip a sensor that does not answer.',code:`#define N_SENSOR ⟦4⟧
float temps[N_SENSOR];

void read_all(void) {
  for (uint8_t i = 0; i ⟦<⟧ N_SENSOR; i++) {
    uint8_t addr = 0x48 ⟦+¦|⟧ i;
    i2c_start();
    if (i2c_write((addr << 1) | ⟦1⟧) == 0) {      // address + read, ACK?
      temps[i] = (int8_t)i2c_read(⟦0⟧);           // last byte -> NACK
    } else {
      sensorError |= (1u << ⟦i⟧);                 // remember which sensor
    }
    i2c_stop();
  }
}`,hints:['Okuma biti 1.','i2c_read(0): NACK, çünkü tek bayt okunuyor.','Her sensöre bir bit ayır.'],ref:'L7 s.12–16'}]},

{id:'short-1',l:[7,8,9,14],c:0,t:'Short questions 1',s:'Answer briefly.',tr:'Notlardan doğrudan çıkabilecek kısa sorular.',p:[
 {t:'mcq',pt:4,q:'Which statement about dominant and recessive bits is correct?',o:['Dominant = logic 0, CANH ≈ 3.5 V, CANL ≈ 1.5 V','Dominant = logic 1, both lines 2.5 V','Recessive = logic 0, CANH ≈ 5 V','Recessive wins over dominant'],a:0,ref:'L7 s.40'},
 {t:'open',pt:4,q:'What is the difference between the CAN controller and the CAN transceiver?',ans:'The **controller** belongs to the **data link layer**: it creates and parses CAN frames, calculates the CRC and works with logic TX/RX signals. The **transceiver** belongs to the **physical layer**: it drives and reads the differential voltages on CANH/CANL.',pts:['Controller: data link, çerçeve','Transceiver: physical, gerilim'],hints:['OSI katmanı 2 ve 1.'],ref:'L7 s.35'},
 {t:'open',pt:4,q:'What is the Virtual Function Bus and when is it used?',ans:'The VFB is an abstract bus that connects all **SWCs independently of the hardware**. It is used in the **design and virtual test phase**, before the SWCs are distributed to ECUs. On the real ECU the RTE and BSW take over its role.',pts:['SWC’leri donanımdan bağımsız bağlar','Tasarım/test aşaması','Gerçekte RTE + BSW'],hints:['ECU henüz yokken.'],ref:'L8 s.11'},
 {t:'open',pt:4,q:'Compare mutex and semaphore in two sentences.',ans:'A **mutex** protects a shared resource so that only one task can access it; it usually supports **ownership and priority inheritance**. A **semaphore** is used for **signalling** between tasks or for **counting** a limited number of resources.',pts:['Mutex: mutual exclusion, sahiplik','Semaphore: sinyal / sayma'],ref:'L9 s.12'},
 {t:'order',pt:4,q:'Order the requirement levels from top to bottom.',s:['Hazard Analysis and Risk Assessment','Safety Goal','Functional Safety Requirement','Technical Safety Requirement','Hardware / Software Safety Requirement'],ref:'L14 s.22'}]},

{id:'short-2',l:[7,10,12,14],c:0,t:'Short questions 2',s:'Answer briefly.',tr:'Notlardan doğrudan çıkabilecek kısa sorular.',p:[
 {t:'fill',pt:4,q:'Functional safety vocabulary.',txt:'A microcontroller memory is the ⟦hazard⟧. A bit flip due to EMI is the ⟦risk⟧. ECC is the ⟦mitigation⟧. Multi-bit errors are the ⟦residual risk⟧.',hints:['Kaynak, olasılık × şiddet, önlem, kalan.'],ref:'L14 s.3, 6'},
 {t:'open',pt:4,q:'What are the benefits of CAN FD compared with classical CAN? Which part of the frame is still slow, and why?',ans:'Higher bit rate in the data phase (**2–5 Mbit/s** instead of 500 kbit/s) and larger payload (**64** instead of 8 bytes): faster programming, more signals per frame. The **arbitration phase** stays at 500 kbit/s because all nodes must see each other’s bits.',pts:['Hız','64 bayt payload','Arbitration yavaş kalır'],ref:'L7 s.46'},
 {t:'open',pt:4,q:'Why is a voltage divider needed between the 12 V output and the ADC, and what must the software do?',ans:'An ADC input can withstand only **5 V (or 3.3 V)**. The divider scales the voltage down. The software must **consider the divide ratio** to calculate the real output voltage.',pts:['ADC 5 V / 3.3 V sınırı','Yazılım oranı telafi eder'],ref:'L12 s.10'},
 {t:'mcq',pt:4,q:'Two CPU cores run the same code in lock-step. Which fault is **not** detected?',o:['A wrong formula in the software','A bit flip in a register of one core','A defective ALU in one core','A transient disturbance in the shadow core'],a:0,why:'İki çekirdek de aynı yanlış formülü çalıştırır, sonuçlar eşit çıkar.',ref:'L14 s.24'},
 {t:'mcq',pt:4,q:'Increasing Ki in the torque example…',o:['removes the steady-state error but increases the overshoot','removes the overshoot','has the same effect as increasing the damping','makes the sensor more accurate'],a:0,ref:'L10 s.17–21'}]},

{id:'short-3',l:[7,8,11,14],c:0,t:'Short questions 3',s:'Answer briefly.',tr:'Notlardan doğrudan çıkabilecek kısa sorular.',p:[
 {t:'open',pt:4,q:'A parked car loses its battery charge because one door switch wakes up all ECUs. What is the reason and the solution?',ans:'In a **conventional CAN network** every node wakes up as soon as one node transmits. **Partial networking**: special transceivers decode a predefined **wake-up frame** and power up only the required ECUs; the others stay in ultra low power mode.',pts:['Conventional CAN’de herkes uyanır','Partial networking transceiver','Wake-up frame'],ref:'L7 s.38–39'},
 {t:'match',pt:4,q:'Match the diagnostic protocol.',p:[['Flashing new software and security access','UDS'],['Emission-related DTCs and basic live data','OBD-II'],['Identifier of a data item in the ECU','DID'],['Identifier of a fault','DTC']],ref:'L14 s.38–43'},
 {t:'open',pt:4,q:'Give three reasons why model-based development supports ISO 26262.',ans:'Built-in **traceability**, **early verification** by simulation (MIL/SIL/HIL) before hardware exists, **automatic code generation** that reduces manual coding errors, formal checks (range, overflow, dead logic), repeatable automated tests.',pts:['Üç neden yazdım: traceability, erken doğrulama, otomatik kod, formal kontrol, otomatik test'],ref:'L11 s.2'},
 {t:'mcq',pt:4,q:'Why is a buck converter used for the 1.3 V core supply?',o:['The core draws the highest current, so high efficiency is important','The core needs an AC voltage','The SBC cannot deliver 5 V','The buck converter is also the watchdog'],a:0,ref:'L11 s.16'},
 {t:'mcq',pt:4,q:'The rear-view camera ECU has a fault. Which reaction is the correct safe state?',o:['Black screen','Show the last good image','Repeat the last second of video','Show the image without any warning'],a:0,why:'Donmuş görüntü sürücüyü yanıltır.',ref:'L14 s.21'}]}
]);
(function(){const a=EE.crcRem('11010110','1011'),b=EE.crcRem('101100','101');EE.exam.forEach(x=>x.p.forEach(p=>{if(p.txt)p.txt=p.txt.replace(/@CRC@/g,a).replace(/@CRC2@/g,b)}));
 const bt=s=>s&&s.replace(/`([^`\n]+)`/g,'[[$1]]');EE.exam.forEach(x=>{x.s=bt(x.s);x.p.forEach(p=>{p.q=bt(p.q);if(p.o)p.o=p.o.map(bt);if(p.ans)p.ans=bt(p.ans);if(p.p)p.p=p.p.map(r=>r.map(bt))})})})();
