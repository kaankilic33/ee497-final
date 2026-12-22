EE.lessons.push({id:12,w:'w12',nc:1,title:'ASW–BSW entegrasyonu',sub:'Kod sorusu yok. 48 V’tan 12 V’a giden zinciri anlat, yeter.',sec:[
{id:'v48',t:'Neden hem 48 V hem 12 V?',h:'Yeni araçta iki farklı voltaj ne arıyor?',r:'L12 s.2–7',b:[
{big:'48 V’lu araçta bile 12 V ile çalışan ECU’lar ve sensörler var.',x:'Bu yüzden arada bir **DC-DC converter** gerekir.'},
{hot:'12-3',cap:'Mild hybrid sistemin üç ana parçası',pts:[[42,51,'48 V Li-ion akü','Büyük yüklerin enerjisini verir.'],[56,51,'DC-DC converter','48 V’u 12 V’a indirir. Bu dersin kahramanı.'],[65,80,'Starter-belt generator','Motoru çalıştırır, frende enerjiyi geri kazanır.']]},
{sort:'Hangi hatta bağlanır?',b:['48 V','12 V'],i:[['Klima kompresörü (HVAC)',0,'Güçlü yük: yüksek gerilim, düşük akım, ince kablo.'],['Radyo ve ekran',1],['Elektrikli turbo',0],['Aydınlatma',1],['Aktif süspansiyon',0],['Mikrodenetleyici ve ağlar',1]]},
{hot:'12-6',cap:'48 V inverter ECU mimarisi',pts:[[10,59,'System Basis Chip','12 V’tan işlemcinin beslemesini üretir.'],[36,69,'MCU','Kontrol yazılımı burada çalışır.'],[57,30,'DC-DC converter','48 V tarafından 12 V tarafına güç geçirir.'],[78,68,'Inverter','Motorun üç fazını sürer.'],[93,64,'BLDC motor','Yük.'],[87,33,'48 V akü','Kaynak.']]},
{img:'12-7',cap:'Buck converter',x:'Üstteki anahtar (**high-side**) 48 V’a, alttaki (**low-side**) toprağa bağlar.\n\nLC filtre titreşimi düzleştirir. **V_out ≈ D · V_in** → 12 / 48 = %25.'},
{mini:'Akü 40 V’a düştü, çıkış yine 12 V olsun. Duty ne olmalı?',o:[['%25’te kalmalı','O zaman çıkış 10 V’a düşer.'],['%30','12 / 40. Giriş azalınca duty artar; bunu yazılım yapar.']],a:1}
]},
{id:'kontrol',t:'12 V’u sabit tutmak',h:'Yazılım çıkışı nasıl görüyor?',r:'L12 s.10–12',b:[
{flow:[['Ölç','Çıkış gerilimi ADC ile okunur.'],['Karşılaştır','12 V referanstan farkı alınır. Karşılaştırıcı **yazılımdadır**.'],['Az mı?','V_out < 12 V → duty **artar**, 48 V’tan daha çok akım gelir.'],['Fazla mı?','V_out > 12 V → duty **azalır**.'],['Tekrar','Her timer interrupt’ında baştan.']]},
{w:'buck'},
{ana:'ADC pini 5 V’tan fazlasını kaldırmaz, bazıları 3.3 V’u. 12 V’u doğrudan bağlamak, çocuğun bardağına yangın hortumu tutmaktır. **Voltage divider** önce küçültür.'},
{key:'Küçülttüysen yazılımda geri büyüt',why:'Bölücü 1/4 ise ADC 3 V görür. Yazılım bunu 4 ile çarpmayı unutursa çıkışı 3 V sanır ve 12’ye çıkarmak için duty’yi **sonuna kadar açar**.',ex:'“Donanım doğru ama çıkış 45 V’a fırladı. Yazılımda ne unutuldu?” → divide ratio telafisi.'},
{sol:'Sayıyla görelim',txt:`12 bit ADC, Vref = 5 V, dirençler 30 kΩ ve 10 kΩ, okunan count 2457.

Bölücü oranı = 10 / (30 + 10) = ⟦0.25⟧

ADC pinindeki gerilim = 2457 · 5 / 4095 = ⟦3 V⟧

Gerçek çıkış = 3 / 0.25 = ⟦12 V⟧`,n:['Alt direnç bölü toplam.','Count → volt: count × Vref / en büyük count.','Bölücü küçülttü, sen aynı orana **bölerek** geri büyüttün.']},
{fix:'10. slayttaki “duty cycle is decreased to **increase** the current” cümlesinde ikinci kelime **decrease** olmalı: duty azalınca akım azalır.'}
]},
{id:'model',t:'Simülasyondan işlemciye',h:'Modelin hangi parçası çipe girer?',r:'L12 s.8–22',b:[
{flow:[['Simüle et','Devre Simscape’te denenir, yük artırılıp gerilim izlenir (**load regulation**).'],['Kod üret','Yalnızca kontrol kısmından ASW C kodu çıkar.'],['BSW ve RTE','Donanıma erişen katmanlar hazırlanır.'],['Birleştir','ASW + RTE + BSW.'],['Test et','MPLAB simülatöründe denenir.']]},
{img:'12-11',cap:'Simülasyon düzeneği',x:'Yalnızca **yeşil kısım** işlemciye girecek.\n\nGeri kalanı gerçek dünyadaki devrenin taklidi.'},
`### Kod üretmeden önce modelde ne değişir?`,
{tbl:[['Değişiklik','Neden?'],['Continuous PID → **discrete PI**','İşlemci saatle, adım adım çalışır.'],['Devre elemanları ve scope’lar çıkar','Onlar çipin **dışında**; kodu olmaz.'],['PWM1H/L gider, yalnızca **phase1** kalır','ASW “duty ne olsun?” der. Sinyali donanım üretir.'],['Çıkışa **0.01–0.95** sınırı','Duty uçlarda takılmasın, integral şişmesin.']]},
{ana:'**Integral wind-up:** kapıya abanıyorsun ama kilitli. Her saniye daha çok yükleniyorsun. Kilit açılınca içeri uçarsın. **Anti wind-up** “kapı kilitliyse yüklenmeyi bırak” der.'},
{key:'Anti wind-up ve duty sınırı',why:'Çıkış sınıra dayanmışken integral büyümeye devam ederse, sorun geçince bile sistem uzun süre toparlanamaz.',ex:'“Kısa devre kalktı ama çıkış uzun süre 12 V’un üstünde kaldı.” → integral wind-up; saturation / anti wind-up.'},
{img:'12-19',cap:'Saturation bloğu',x:'Sınır **işlemcide** çalışır.\n\nHemen sağındaki devre kısmı ise kod üretimine girmez.'},
{mini:'Simulink [[ert_main.c]] dosyasını da üretiyor. Projeye neden alınmaz?',o:[['Çok yavaş olduğu için','Hızla ilgisi yok.'],['İki [[main()]] olur','Projede kendi main.c’miz var. Bir programda tek main olur; linker hata verir.']],a:1},
{fix:'z-dönüşümünden **sorumlu değilsin**; 17. slaytta yazıyor. “Tustin” kelimesini görürsen: sürekli denetleyiciyi ayrığa çevirme yöntemi.'}
]},
{id:'zincir',t:'Bir interrupt’ın yolculuğu',h:'Timer çaldı. Kim kimi çağırıyor?',r:'L12 s.23–35',b:[
{ana:'Restoran: garson (RTE) olmadan aşçı (ASW) müşteriyle, müşteri (donanım) mutfakla konuşmaz. Müşteri değişse de yemek tarifi aynı kalır.'},
{w:'chain'},
{flow:[['Timer1 çalar','**SchM** (scheduler) her periyotta uyanır.'],['Ölç','RTE → IoHwAb → ADC: çıkış kaç volt?'],['ASW’ye ver','Ölçüm RTE üzerinden ASW’nin girişine yazılır.'],['Çalıştır','Simulink’in ürettiği PI adımı duty’yi hesaplar.'],['Sonucu al','RTE duty’yi ASW’nin çıkışından okur.'],['Uygula','RTE → IoHwAb → PWM: yeni duty pine gider.']]},
{sort:'Hangi katman?',b:['ASW','RTE','BSW / MCAL'],i:[['PI hesabı',0],['Volt ile count arasındaki çeviri (IoHwAb)',2],['ASW ile donanım arasındaki tek kapı',1],['ADC register’ını okumak',2],['“Çıkış 12 V olsun” kararı',0]]},
{key:'SchM neden ADC’yi doğrudan okumuyor?',why:'Katman atlarsan uygulama o çipe yapışır. İşlemci değişince bütün kodu gezmek gerekir. RTE ve IoHwAb sayesinde yalnızca **MCAL** değişir.',ex:'“ASW doğrudan Adc_MCAL_ReadCounts çağırıyor ve çalışıyor. O zaman sorun ne?” → taşınabilirlik, test edilebilirlik, tedarikçiler arası iş bölümü.'},
{more:'Merak edene: gerçek kodda bu yolculuk',b:['Sınavda bu dersten kod istenmiyor. Yine de okuyunca zincir yerine oturur.',{code:`void __attribute__((__interrupt__, auto_psv)) _T1Interrupt(void) {
  IFS0bits.T1IF = 0;                    // zili sustur
  float vout = RTE_IoHwAb_Read_Vout_V(); // olc
  RTE_Write_Vin(vout);                   // ASW girisine yaz
  RTE_Call_ASW_Step();                   // PI'yi calistir
  float duty = RTE_Read_phase1();        // sonucu al
  RTE_IoHwAb_SetBuckDuty(duty);          // PWM'e uygula
}`,cap:'SchM.c (L12 s.30)'},'ASW girişinin adı “Vin” ama taşıdığı değer converter’ın **çıkış** ölçümüdür. main.c yorumunda 100 µs, SchM.c’de 200 kHz (5 µs) yazıyor. Projedeki Autosar_Cfg.h dosyasında ise [[PWM_FREQ_HZ = 100000]], yani **100 kHz (10 µs)** var; çalışan değer budur.']}
]},
{id:'test',t:'Donanım yokken denemek',h:'Sahte gerilim ver, PWM’i izle.',r:'L12 s.36–38',b:[
{flow:[['Debug Project','Proje simülatörde açılır.'],['Stimulus','AN0’a sahte gerilim seçilir, örneğin 500 mV.'],['Fire','Gerilim uygulanır.'],['Pause','Program durdurulur.'],['Logic Analyzer','PWM1H ve PWM1L izlenir.']]},
{img:'12-38',cap:'PWM1H ve PWM1L',x:'Biri açıkken diğeri kapalı: **complementary**.\n\nİkisi birden açılsa 48 V doğrudan toprağa akardı.'},
{mini:'AN0’a 500 mV verdin, bölücü 1/4. Yazılım duty’yi ne yapar?',o:[['Üst sınıra (0.95) çıkarır','Yazılım çıkışı 2 V sanır, 12’nin çok altında; sonuna kadar açar.'],['%25’te tutar','%25 ancak çıkış zaten 12 V iken doğru.'],['0.01’e indirir','Bu, çıkış fazlayken olurdu.']],a:0}
]}
]});
