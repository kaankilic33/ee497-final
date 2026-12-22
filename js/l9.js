EE.lessons.push({id:9,w:'w9',title:'RTOS ve FreeRTOS',sub:'Task, tick, mutex, semaphore, queue. C sorularının en olası kaynağı.',sec:[
{id:'rtos',t:'Gerçek zamanlı ne demek?',h:'“Hızlı” demek değil. Peki ne?',r:'L9 s.2–7',b:[
{ana:'Acil servis. Hastalar geliş sırasına göre değil **aciliyete** göre alınır (priority). Kalp krizi gelirse doktor nezle hastasını bırakır (preemption), sonra kaldığı yerden sürdürür. Düzenli çalan zil (tick) “sırayı yeniden değerlendir” der.'},
{big:'Gerçek zamanlı = **zamanı belli.** Doğru sonuç geç gelirse yanlış sonuçtur.'},
{w:'sched'},
{flow:[['Task','Uygulama görevlere bölünür, her birine **priority** verilir.'],['System tick','Periyodik timer interrupt’ı, örneğin 1 ms. Çalışan görevi kısa süre keser.'],['Scheduler','Hazır olanlar içinde **en yüksek öncelikliyi** seçer: priority-based preemptive scheduling.'],['Context switch','Eski görevin durumu saklanır, yenisi yüklenir.'],['Idle task','Hiç hazır görev yoksa bu çalışır.']]},
{img:'9-5',cap:'Tek çekirdek, tick = 1 ms',x:'Yukarıdan aşağı öncelik:\n\n**ISR** > Task C (2) > Task B (1) > Task A (0) > Idle\n\nYüksek öncelikli bir görev hazır olunca alttaki yarıda kesilir ve sonra **kaldığı yerden** sürer.'},
{key:'RTOS kullanmak deadline garantisi vermez',why:'Deadline bütün tasarıma bağlıdır: görev süreleri, öncelikler, işlemci yükü. Yük %100’ü aşarsa hiçbir scheduler kurtaramaz.',ex:'“RTOS’a geçtik ama hâlâ deadline kaçırıyoruz, neden?” → yük fazla, öncelik yanlış, uzun ISR ya da mutex beklemesi.'},
{sol:'Beklemenin doğru yolu',code:`#define configTICK_RATE_HZ ((TickType_t) ⟦1000⟧)

for (;;) {
  readSensor();
  ⟦vTaskDelay⟧(⟦pdMS_TO_TICKS(250)⟧);
}`,n:['Saniyede 1000 tick, yani 1 tick = 1 ms.','Görevi **Blocked** yapar; CPU bu sürede başka görevi çalıştırır. Boş [[for]] döngüsüyle beklemek ise CPU’yu yakar.','ms’yi tick’e çevirir. Tick 100 Hz olursa 25 tick olur, süre yine 250 ms kalır. Doğrudan [[vTaskDelay(500)]] yazsan 100 Hz’de 5 saniye beklerdi.']},
{w:'states'},
{mini:'Yüksek öncelikli görev [[delay_ms(100)]] ile boş dönüyor. Düşük öncelikliye ne olur?',o:[['Bu 100 ms’de o çalışır','Bu, vTaskDelay olsaydı doğruydu.'],['Aç kalır, çalışamaz','Boş dönen görev hâlâ Running; CPU’yu bırakmıyor.']],a:1},
{more:'MPU ve ticari RTOS’lar',b:['**MPU (Memory Protection Unit)** varsa RTOS her görevin hangi belleğe erişebileceğini sınırlar; bir görev diğerininkini bozamaz. Otomotivde yaygındır.\n\nTicari seçenekler: Vector MICROSAR OS, ETAS RTA-OS, Elektrobit EB tresos AutoCore OS ve Safety OS, QNX OS, Green Hills INTEGRITY, SafeRTOS. Pahalı oldukları için derste **FreeRTOS** kullanılıyor.',{code:`#define configUSE_PREEMPTION   1
#define configUSE_IDLE_HOOK    1
#define configUSE_TICK_HOOK    0
#define configTICK_RATE_HZ     ( ( TickType_t ) 1000 )`,cap:'FreeRTOSConfig.h'}]}
]},
{id:'mutex',t:'Race condition ve mutex',h:'İki görev aynı sayacı artırıyor, sonuç eksik çıkıyor. Nasıl?',r:'L9 s.8–10',b:[
`[[sharedCounter++]] tek satır görünür ama işlemci için **üç adımdır**: oku, artır, yaz. Araya başka görev girerse bir güncelleme kaybolur.`,
{w:'race'},
{ana:'Tek tuvaletli kafe: anahtar kasada. Alan girer, çıkınca geri verir. Anahtar yoksa beklersin. **Mutex** o anahtar, **paylaşılan kaynak** tuvalet.'},
{sol:'Mutex örneği, satır satır (9. slayt)',say:'Son sınavdakine en çok benzeyen kod. Her boşluğun sebebini oku.',code:`#include "FreeRTOS.h"
#include "task.h"
#include "⟦semphr.h⟧"

volatile int sharedCounter = 0;
⟦SemaphoreHandle_t⟧ xMutex;

void vTask1(void *pvParameters) {
  for (;;) {
    LATBbits.LATB0 ^= 1;
    ⟦xSemaphoreTake⟧(xMutex, ⟦portMAX_DELAY⟧);
    sharedCounter++;
    ⟦xSemaphoreGive⟧(xMutex);
    vTaskDelay(pdMS_TO_TICKS(500));
  }
}

int main(void) {
  TRISBbits.TRISB0 = 0;
  xMutex = ⟦xSemaphoreCreateMutex()⟧;
  xTaskCreate(vTask1, "Task1", 128, NULL, 1, NULL);
  ⟦vTaskStartScheduler();⟧
  while (1);
}`,n:['Mutex, FreeRTOS’ta **semaphore ailesindendir**; başlık dosyası da onun.','Aynı sebeple tipi de böyle. Mutex’in “kimliğini” tutar.','**Anahtarı al.** Paylaşılan değişkene dokunmadan hemen önce.','Anahtar gelene kadar süresiz bekle. (Güvenlik kodunda sınırlı süre istenir.)','**Anahtarı ver.** Unutursan diğer görev sonsuza dek bekler.','Görevler başlamadan önce mutex var olmalı.','Bu satır olmadan hiçbir görev çalışmaz.']},
{key:'volatile, mutex’in yerini tutmaz',why:'volatile yalnızca “her seferinde bellekten oku” der. Üç adımı **bölünmez** yapmaz. Mutex ise aynı anda yalnızca bir görevin girmesini sağlar. Take ile Give arasını **kısa** tut.',ex:'“Sayaç bazen eksik çıkıyor. Sebep ve çözüm?” → race condition / lost update; mutex. Ardından Take/Give satırlarını yazdırır.'},
{mini:'Task1 mutex alıyor ama Task2 almadan [[sharedCounter++]] yapıyor. Korunuyor mu?',o:[['Evet, bir taraf yeter','Anahtarı kullanmayan kişi kapıyı zorlayıp giriyor.'],['Hayır','Mutex ancak **bütün** görevler kullanırsa korur.']],a:1},
`### Göreve parametre vermek: pvParameters`,
{sol:'xTaskCreate’in altı argümanı',code:`xTaskCreate(⟦vTask1⟧, ⟦"Task1"⟧, ⟦128⟧, ⟦&task1Delay⟧, ⟦1⟧, ⟦NULL⟧);`,n:['Çalıştırılacak fonksiyonun adresi (function pointer, Ders 5).','Debug için okunabilir ad.','Stack büyüklüğü. **Bayt değil word**; bayt karşılığı işlemciye bağlı.','Göreve verilecek verinin **adresi**.','Öncelik. Büyük sayı = yüksek öncelik.','Task handle istemiyorum. Görev yine de oluşur.']},
{sol:'Tek fonksiyon, iki farklı hız',code:`TickType_t fastDelay = pdMS_TO_TICKS(200);
TickType_t slowDelay = pdMS_TO_TICKS(1000);

void vBlink(⟦void *⟧pvParameters) {
  TickType_t d = ⟦*⟧⟦(TickType_t *)⟧pvParameters;
  for (;;) {
    LATBbits.LATB0 ^= 1;
    vTaskDelay(d);
  }
}

xTaskCreate(vBlink, "Fast", 128, ⟦&fastDelay⟧, 1, NULL);
xTaskCreate(vBlink, "Slow", 128, &slowDelay, 1, NULL);`,n:['FreeRTOS verinin tipini bilemez, bu yüzden **tipsiz adres** taşır.','Dıştaki yıldız: “o adresteki **değeri** oku.”','Önce cast: “bu, bir TickType_t adresidir.”','Değer değil adres. Değişken görev yaşadıkça var olmalı, o yüzden **global ya da static**.']},
{fix:'10. slaytın alt satırında [[xTaskCreate(…, *pvParameters, …)]] yazıyor. Doğrusu kodda da olduğu gibi adres vermek: [[&task1Delay]].'}
]},
{id:'suspend',t:'Görevi durdur ve sürdür',h:'Motor ısındı. Bir görevi dışarıdan nasıl durdurursun?',r:'L9 s.11',b:[
`Bir görevi dışarıdan yönetmek için **kimliği** gerekir: **TaskHandle_t**.`,
{sol:'Task1 3 saniye çalışsın, 2 saniye dursun',code:`⟦TaskHandle_t⟧ task1Handle;

void TaskManager(void *pvParameters) {
  for (;;) {
    vTaskDelay(pdMS_TO_TICKS(3000));
    ⟦vTaskSuspend(task1Handle);⟧
    vTaskDelay(pdMS_TO_TICKS(2000));
    ⟦vTaskResume(task1Handle);⟧
  }
}
int main(void) {
  xTaskCreate(Task1, "Task1", 128, NULL, 1, ⟦&task1Handle⟧);
  xTaskCreate(TaskManager, "Manager", 128, NULL, ⟦2⟧, NULL);
  vTaskStartScheduler();
}`,n:['Görevin kimlik kartı.','Durdur. Resume gelene kadar **asla** çalışmaz.','Kaldığı yerden sürdür.','Kartı xTaskCreate dolduracak, o yüzden **adresini** veriyoruz.','Yönetici daha öncelikli ki zamanı gelince Task1’i kesebilsin.']},
`<svg viewBox="0 0 640 96" role="img" aria-label="Task1 3 saniye çalışır 2 saniye askıda kalır"><g font-size="14"><text x="0" y="42">Task1</text>${[0,1].map(k=>`<rect x="${60+k*270}" y="24" width="160" height="28" rx="4" fill="var(--okbg)" stroke="var(--ok)"/><text x="${140+k*270}" y="43" text-anchor="middle">çalışıyor (3 s)</text><rect x="${222+k*270}" y="24" width="106" height="28" rx="4" fill="var(--badbg)" stroke="var(--bad)"/><text x="${275+k*270}" y="43" text-anchor="middle">Suspended</text>`).join('')}<text x="60" y="78" class="mu">0 s</text><text x="220" y="78" class="mu" text-anchor="middle">3 s</text><text x="330" y="78" class="mu" text-anchor="middle">5 s</text><text x="490" y="78" class="mu" text-anchor="middle">8 s</text><text x="600" y="78" class="mu" text-anchor="middle">10 s</text></g></svg>`,
{key:'Blocked ve Suspended aynı şey değil',why:'**Blocked** görev bir süre ya da olay bekler, **kendiliğinden** döner. **Suspended** görevi yalnızca [[vTaskResume]] geri getirir. Elinde mutex varken suspend edersen, onu bekleyen herkes kilitlenir.',ex:'“task1Count kaçıncı saniyede kaç olur?” ya da “Manager’ın önceliği neden yüksek?”'},
{sort:'Blocked mu, Suspended mı?',b:['Blocked','Suspended'],i:[['[[vTaskDelay(500)]] çağırdı',0],['Mutex bekliyor',0],['[[vTaskSuspend(h)]] uygulandı',1],['Boş queue’dan veri bekliyor',0],['Zaman geçse de uyanmıyor, Resume şart',1]]}
]},
{id:'sem',t:'Semaphore: haber vermek',h:'Koruyor musun, yoksa haber mi veriyorsun?',r:'L9 s.12',b:[
{ana:'Mutex tuvalet **anahtarı**, semaphore lokantadaki **zil**. Zili aşçı çalar, garson duyar. Çalan ile alan farklı kişidir.'},
{w:'sem'},
{sol:'Task1 zil çalıyor, Task2 LED’i değiştiriyor',code:`void vTask1(void *pvParameters) {
  for (;;) {
    ⟦xSemaphoreGive⟧(xSemaphore);
    vTaskDelay(pdMS_TO_TICKS(1000));
  }
}
void vTask2(void *pvParameters) {
  for (;;) {
    ⟦xSemaphoreTake⟧(xSemaphore, portMAX_DELAY);
    LATBbits.LATB0 ⟦^=⟧ 1;
  }
}
xSemaphore = ⟦xSemaphoreCreateBinary()⟧;`,n:['Zili çal. Mutex’in aksine önce Take gerekmez.','Zili bekle. Bu sırada **Blocked**, CPU harcamaz; o yüzden Task2’de vTaskDelay yok.','XOR ile tersine çevir.','Binary semaphore **boş** doğar: ilk Give’e kadar Take bekler. Mutex ise dolu doğar.']},
{tbl:[['','Mutex','Semaphore'],['Amacı','Paylaşılan kaynağı **korumak**','Olay **sinyali** ya da **sayım**'],['Kim verir?','Alan görev (**ownership**)','Bir görev verir, **başkası** alır'],['Priority inheritance','Genelde var','Yok'],['Başlangıçta','Dolu','Boş']]},
{key:'Priority inheritance',why:'Düşük öncelikli görev mutex’i tutarken yüksek öncelikli beklerse, araya orta öncelikli girip işi uzatabilir (priority inversion). Mutex, tutan görevin önceliğini **geçici olarak yükseltir** ki çabuk bitirsin.',ex:'“Neden burada semaphore yerine mutex?” sorusunun ikinci cümlesi.'},
{sort:'Hangi araç?',b:['Mutex','Semaphore','Queue'],i:[['İki görev aynı UART’a yazınca harfler karışıyor',0],['CAN mesajı gelince işleme görevi uyansın',1],['Ölçülen hız **değerleri** başka göreve aktarılsın',2],['3 özdeş DMA kanalını en fazla 3 görev kullansın',1,'Counting semaphore.'],['Paylaşılan sayaç bozuluyor',0]]}
]},
{id:'queue',t:'Queue: güvenli veri aktarımı',h:'Gönderici görev öldü. Göstergede hâlâ 90 km/h yazıyor. Neden?',r:'L9 s.13–20',b:[
`**Queue**, görevler arasında veriyi **kopyalayarak** ve sırayla (FIFO) taşır. Veri aktarımı ve senkronizasyon tek araçta.`,
{w:'queue'},
{sol:'Üç temel çağrı',code:`xQueue = xQueueCreate(⟦5⟧, ⟦sizeof(int)⟧);
xQueueSend(xQueue, ⟦&value⟧, portMAX_DELAY);
xQueueReceive(xQueue, ⟦&data⟧, portMAX_DELAY);`,n:['En fazla 5 eleman.','Her biri kaç bayt? Queue tip bilmez, boyut ister.','“Şu adresten kopyala.”','“Şu adrese yaz.”']},
{key:'Example 1 neden araçta kullanılamaz?',why:'Gönderici ölürse alıcı [[portMAX_DELAY]] yüzünden **sonsuza dek** bekler. Kimse haber almaz, göstergede **eski hız** kalır. Dönüş değeri kontrolü, veri doğrulama, fallback ve hata bildirimi de yok.',ex:'Example 1’i verip “otomotiv için uygun hâle getir” demesi çok olası.'},
`### Güvenli queue için 7 şart`,
{tbl:[['Şart','Example 2’de'],['1. Fixed queue size','[[#define SPEED_QUEUE_LENGTH 5]]'],['2. Limited waiting time','Send 10 ms, receive 200 ms'],['3. Overflow detection','[[xQueueSend(...) != pdPASS]]'],['4. Receive timeout detection','[[xQueueReceive(...) == pdPASS]] değilse'],['5. Data validation','[[speedData <= MAX_VALID_SPEED_KPH]] (250)'],['6. Basic fallback behavior','[[receivedSpeed = 0]] (ya da son geçerli değer)'],['7. Basic fault indication','[[queueError = true]]']]},
{sol:'Güvenli alıcı',code:`void vSpeedReceiverTask(void *pvParameters) {
  uint16_t speedData;
  for (;;) {
    if (xQueueReceive(xSpeedQueue, &speedData,
                      ⟦pdMS_TO_TICKS(200)⟧) ⟦== pdPASS⟧) {
      if (⟦speedData <= MAX_VALID_SPEED_KPH⟧) {
        receivedSpeed = speedData;
      } else {
        queueError = true;
        ⟦receivedSpeed = 0;⟧
      }
    } else {
      ⟦queueError = true;⟧
      receivedSpeed = 0;
    }
  }
}`,n:['Şart 2: en fazla 200 ms bekle. Gönderici 100 ms’de bir yolluyor; iki kez kaçırdıysa sorun var.','Şart 4: “gerçekten veri geldi mi?” Gelmediyse aşağıdaki else.','Şart 5: 600 km/h gelirse inanma.','Şart 6: güvenli değere düş.','Şart 7: hatayı bildir. Hem yanlış veride hem timeout’ta.']},
{sol:'Güvenli gönderici ve main',code:`if (xQueueSend(xSpeedQueue, &vehicleSpeed,
               pdMS_TO_TICKS(10)) ⟦!= pdPASS⟧) {
  queueError = true;
}

int main(void) {
  xSpeedQueue = xQueueCreate(⟦SPEED_QUEUE_LENGTH⟧, sizeof(uint16_t));
  if (xSpeedQueue ⟦== NULL⟧) {
    queueError = true;
  }
  /* gorevler */
  vTaskStartScheduler();
  ⟦queueError = true;⟧
}`,n:['Şart 3: kuyruk dolu, veri giremedi.','Şart 1: boyut sabit ve isimli.','Bellek yetmezse NULL döner.','Scheduler başlarsa buraya **hiç gelinmez**. Geldiyse başlayamamıştır.']},
{mini:'Hız 0’a mı düşsün, son değerde mi kalsın? Buna kim karar verir?',o:[['Yazılımcı','Slayt açıkça söylüyor: hayır.'],['Safety Engineer','Safe state bir **sistem** kararıdır.'],['Scheduler','Scheduler yalnızca görev seçer.']],a:1},
{fix:'16. slaytta [["SpeedReceiver,]] yazısında kapanış tırnağı eksik; doğrusu [["SpeedReceiver"]].'}
]}
]});
