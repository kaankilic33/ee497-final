/* Ders 10, 11, 12, 14 antrenmanı. 11, 12 ve Simulink: kod yazdırma yok */
(function(){const X=(id,e)=>({...EE.old[id],...e});
EE.practice(10,{k:[
['Hedef 45, ölçülen 40. Hata kaçtır?',['5','-5','85','0'],0,'İstenen − ölçülen.','L10 s.6'],
['Çıkışı ölçüp düzelten sisteme ne denir?',['Open loop','Closed loop','Watchdog','Buck'],1,'Geri besleme var.','L10 s.3–6'],
['Kalıcı küçük hatayı hangi terim sıfırlar?',['P','I','D','Hiçbiri'],1,'Biriktiren odur.','L10 s.7'],
['D terimi geçmiş hataların toplamına bakar.',false,'O I terimi. D, hatanın **değişim hızına** bakar.','L10 s.7'],
['Araba örneğinde “plant” hangisidir?',['Sürücü','Araba','Gaz pedalı','Hız göstergesi'],1,'Kontrol edilen şey. Sürücü ise controller.','L10 s.3'],
X('10.loop.4',{q:'Potansiyometreli açı sensörü: 300°’de 10 V (0.0333 V/°).'})
],o:[
'10.pid.6',
{t:'fill',q:'Kp = 0.5, Ki = 0, Kd = 0. Hedef 60, ölçülen 50. Plant: T(k+1) = T + u − 3.',txt:'u = ⟦5⟧, T(1) = ⟦52⟧, sonraki hata = ⟦8⟧',bw:['0.5 × 10.','50 + 5 − 3.','60 − 52.'],ref:'L10 s.13–15'},
{t:'fill',q:'Bu sistemde (Ki = 0) çıkış nerede **takılır**? Takılınca u tam kaybı karşılar: u = 3.',txt:'0.5 · e = 3 → e = ⟦6⟧. Çıkış ⟦54⟧’te kalır, 60’a ulaşamaz.',bw:['Hata 6 iken P’nin verdiği komut ancak kaybı karşılıyor.','60 − 6. İşte I’nın var olma sebebi.'],ref:'L10 s.16–21'},
'10.ornek.4',
['Kp’yi çok artırırsan ne beklersin?',['Salınım','Daha yavaş tepki','Kalıcı hata artar','Gürültü azalır'],0,'','L10 s.7'],
['Gürültülü sensörde hangi terimi küçültürsün?',['P','I','D','Hepsini sıfırla'],2,'Türev gürültüyü büyütür.','L10 s.7'],
'10.simulink.10',
['Simulink’te sabit tork uygulanan direksiyonun konumu neden sürekli artar?',['Hız sabitlenir ama sıfır olmaz','Tork sürekli artar','Integral terimi yanlış','J sıfırdır'],0,'Sabit hız = sürekli ilerleyen konum.','L10 s.26–27']
],z:[
X('10.pid.5',{bw:['Çağrılar arasında yaşamalı.','İstenen eksi ölçülen.','Üstüne ekle, silme.','Bir önceki hatadan farkı.','I terimi toplamla çarpılır.','D terimi değişimle.','Sonraki tur için sakla.']}),
{t:'bug',q:'PID çalışıyor ama kalıcı hata hiç kapanmıyor ve D hiç etki etmiyor.',code:`float pid(float ref, float y) {
  float sum = 0;
  static float prev = 0;
  float e = ref - y;
  prev = e;
  sum += e * DT;
  return KP * e + KI * sum + KD * (e - prev) / DT;
}`,bad:{2:'[[static]] yok: toplam her çağrıda sıfırlanıyor, I çalışmıyor.',5:'prev, fark alınmadan **önce** güncelleniyor. e − prev hep 0 çıkar.'},hints:['Hangi değişken yaşamalı ama ölüyor?','e − prev kaç eder?'],ref:'L10 s.8'},
X('10.ornek.9',{walk:[['Bir turda ne olur?','Gerçek hayattaki sırayı yaz: **ölç, düşün, uygula, sakla.**'],['Ölç','Hedef 45.','float e = 45.0f - T;'],['Hafızaya ekle','I terimi için.','sum += e;'],['Düşün','Üç terimi topla. Adım 1 dakika olduğu için DT ile çarpmaya gerek yok.','float u = KP * e + KI * sum + KD * (e - prev);'],['Uygula','Sürtünme 3 çalıyor.','T = T + u - 3.0f;'],['Sakla','D bir sonraki turda bunu kullanacak. **En sonda** olmalı.','prev = e;']]}),
{t:'write',q:'PID çıkışını 0.01–0.95 arasına sınırla ve sınırdayken integrali **büyütme** (anti wind-up). [[integral]] ve [[e]] hazır; fonksiyon duty döndürsün.',starter:`float integral = 0.0f;

float pi_step(float e) {
  float u = KP * e + KI * (integral + e);

}`,checks:[['Üst sınır',/u>=?0?\.95/],['Alt sınır',/u<=?0?\.01/],['0.95 döndürüyor',/(return|u=|\?)0?\.95/],['0.01 döndürüyor',/(return|u=|\?)0?\.01/],['Integral güncelleniyor',/integral\+=e|integral=integral\+e/],['Integral yalnızca sınır dışında değilken',c=>/return0?\.95f?;[\s\S]*return0?\.01f?;[\s\S]*integral\+=e|return0?\.01f?;[\s\S]*return0?\.95f?;[\s\S]*integral\+=e|else\{?integral\+=e|if\([^)]*0?\.01f?&&[^)]*0?\.95f?\)\{?integral\+=e/.test(c)]],sol:`float integral = 0.0f;

float pi_step(float e) {
  float u = KP * e + KI * (integral + e);
  if (u > 0.95f) return 0.95f;
  if (u < 0.01f) return 0.01f;
  integral += e;
  return u;
}`,walk:[['Sorun ne?','Kapı kilitliyken yüklenmeye devam edersen, açılınca içeri uçarsın. Duty 0.95’e dayanmışken integral büyürse aynısı olur.'],['Üst sınıra dayandı mı?','Dayandıysa sınırı döndür ve **çık**. Aşağıdaki satırlara gelinmez.','if (u > 0.95f) return 0.95f;'],['Alt sınır','','if (u < 0.01f) return 0.01f;'],['Buraya geldiysek serbestiz','Sınırda değiliz, hatayı biriktirebiliriz.','integral += e;'],['Sonuç','','return u;']],ref:'L10 s.8, L12 s.19'}
]});
EE.practice(11,{k:[
['MBD’nin açılımı?',['Model-Based Design','Motor Brake Driver','Memory Bus Device','Main Board Design'],0,'','L11 s.2'],
['SIL testinde ne sınanır?',['Yalnız model','Üretilen C kodu','Gerçek ECU','Gerçek araç'],1,'MIL model, SIL kod, HIL gerçek ECU.','L11 s.2'],
['BLDC motorda duran parça hangisi?',['Rotor','Stator','Mıknatıs','Mil'],1,'','L11 s.3'],
['6-step sürüşte her an kaç fazdan akım geçer?',['1','2','3','6'],1,'Üçüncüsü boştadır.','L11 s.9'],
['Hall sensörü rotorun konumunu söyler.',true,'','L11 s.6'],
['MCU pini motoru neden doğrudan süremez?',['En çok yaklaşık 20 mA verir','PWM üretemez','Gerilimi fazla','Çok yavaş'],0,'Araya gate driver ve inverter girer.','L11 s.19']
],o:[
'11.mbd.4','11.pwm.5','11.bldc.14',
['Rotor stator alanıyla tam hizalandı (θ = 0). Tork?',['En yüksek','Sıfır','Sabit','Negatif'],1,'Tork ∝ sin θ.','L11 s.8'],
{t:'match',q:'Gerilimi kullanıcısına bağla.',p:[['5 V','GPIO'],['3.3 V','Bellekler'],['1.3 V','İşlemci çekirdeği']],ref:'L11 s.16'},
['Çekirdek beslemesi neden lineer regülatör değil?',['Yüksek akımda çok ısı üretir','1.3 V veremez','PWM gerektirir','Pahalıdır'],0,'Gerilim farkı × akım = ısı.','L11 s.16'],
'11.pwm.6'
],z:[
{t:'open',q:'**Hikâye.** Bir süpürge motoru birkaç tur dönüp bir noktada titreyerek kilitleniyor ve ısınıyor. Besleme sağlam. Ne olduğunu “load angle” ve “commutation” kelimeleriyle anlat.',ans:'Stator alanı artık **ilerletilmiyor**, yani **commutation** durmuş. Rotor alana hizalanıyor ve **load angle** 0’a yaklaşıyor. Tork sin θ ile orantılı olduğu için sıfırlanıyor; akım ise akmaya devam edip bobini ısıtıyor. İlk bakılacak yer Hall sensörü ve commutation logic.',pts:['Commutation durdu','θ ≈ 0','Tork ∝ sin θ ≈ 0','Akım sürüyor, ısınıyor','Hall / commutation logic'],hints:['Havuç artık ilerlemiyor.'],ref:'L11 s.6–8'},
{t:'open',q:'**Hikâye.** Yöneticin “Elle yazdığımız kod yıllardır çalışıyor, Simulink’e neden para verelim?” diyor. Batarya yönetim projesi için üç gerekçeyle ikna et.',ans:'1. **Erken simülasyon:** donanım gelmeden, batarya yakmadan denenir. 2. **Otomatik kod:** elle yazım hataları azalır; taşma, ölü mantık otomatik aranır. 3. **ISO 26262:** gereksinimden koda izlenebilirlik hazır, MIL/SIL/HIL testleri tekrar edilebilir. Hata erken bulunduğu için toplam maliyet düşer.',pts:['Erken simülasyon','Otomatik kod','Traceability / ISO 26262','Erken hata = ucuz hata'],hints:['Hatayı arabada bulmak mı ucuz, bilgisayarda mı?'],ref:'L11 s.2'},
{t:'open',q:'PWM kare dalga olduğu hâlde motor akımı neden sinüse yakın? Bir cümleyle benzetme de yap.',ans:'Motorun **endüktansı** akımın ani değişmesine izin vermez; yüksek frekanslı anahtarlamayı süzer (**low-pass filter**). Ağır bir volanı kısa kısa itmek gibi: itişler kesikli, dönüş düzgündür.',pts:['Endüktans','Low-pass filter'],ref:'L11 s.19'}
]});
EE.practice(12,{k:[
['48 V’lu araçta neden hâlâ DC-DC converter var?',['12 V’luk ECU ve sensörler var','48 V yasak','Motor 12 V ister','CAN 12 V taşır'],0,'','L12 s.2–4'],
['V_out ≈ D · V_in. 48 V’tan 12 V için D?',['%12','%25','%48','%75'],1,'12 / 48.','L12 s.7'],
['V_out hedefin altına düştü. Duty?',['Artar','Azalır','Değişmez','Sıfırlanır'],0,'Girişten daha çok enerji alınır.','L12 s.10'],
['PWM1H ve PWM1L aynı anda açık olmalıdır.',false,'48 V doğrudan toprağa akar: shoot-through.','L12 s.38'],
['Gerilim bölücü neden var?',['ADC pini 12 V’a dayanamaz','Çıkışı artırmak için','PWM için','Gürültü yapmak için'],0,'5 V ya da 3.3 V sınırı.','L12 s.10'],
'12.model.9'
],o:[
'12.v48.6','12.kontrol.6',
{t:'match',q:'Kod üretmeden önceki değişiklik ve sebebi',p:[['Continuous PID → discrete PI','MCU adım adım çalışır'],['Simscape parçaları çıkarılır','Devre çipin dışındadır'],['0.01–0.95 sınırı eklenir','Integral wind-up ve uç duty önlenir'],['Yalnızca phase1 çıkış kalır','Complementary sinyali donanım üretir']],ref:'L12 s.13–19'},
'12.zincir.7','12.test.2',
{t:'order',q:'Bir kontrol turunu anlat.',s:['Timer interrupt gelir, SchM uyanır','Çıkış gerilimi ölçülür (RTE → IoHwAb → ADC)','Ölçüm RTE ile ASW’ye verilir','PI yeni duty’yi hesaplar','Duty RTE ile alınıp PWM’e uygulanır'],ref:'L12 s.30–31'},
['SchM’nin görevi nedir?',['Periyodik işleri zamanında çağırmak','ADC okumak','PI hesaplamak','CAN göndermek'],0,'','L12 s.29']
],z:[
{t:'open',q:'**Hikâye.** Laboratuvarda 48→12 V converter ilk kez çalıştırıldı ve çıkış 45 V’a fırladı, ampul patladı. Devre kontrol edildi, sağlam. Çıkış 1/4 bölücüyle ölçülüyor. Ne unutulmuş ve neden 48 değil 45 V?',ans:'Yazılım **bölücü oranını telafi etmemiş**: 12 V’u 3 V sanıyor. Hata hep artı kaldığı için PI duty’yi artırıyor ve **0.95 sınırına** dayanıyor. V_out ≈ 0.95 · 48 = **45.6 V**. Çözüm: ölçülen gerilimi bölücü oranına bölmek.',pts:['Bölücü oranı unutulmuş','Hata pozitif kalıyor, duty artıyor','0.95 sınırı → 45.6 V','Çözüm: orana böl'],hints:['ADC pinindeki 3 V’u yazılım ne sanıyor?','Duty’nin en büyük değeri?'],ref:'L12 s.10, 19, 33'},
{t:'open',q:'**Hikâye.** Yeni mühendis hız kazanmak için ASW’den doğrudan ADC sürücüsünü çağırdı. Test geçti. Kod incelemesinde neden reddedersin? Üç gerekçe.',ans:'1. ASW artık o **çipe bağımlı**; MCU değişince uygulama değişir. 2. ASW, donanım olmadan **test edilemez** (SIL’de ADC yoktur). 3. **RTE atlandığı** için birim çevirme ve sınırlar (IoHwAb) devre dışı kalır, mimari ve iş bölümü bozulur.',pts:['Taşınabilirlik','Test edilebilirlik','Katman/RTE atlanıyor'],hints:['Çip değişirse? Donanımsız test?'],ref:'L12 s.23–33, L8 s.21'},
{t:'open',q:'Integral wind-up nedir? Converter örneğiyle anlat ve nasıl önlendiğini yaz.',ans:'Çıkış kısa devredeyken 12 V’a ulaşılamaz; hata sürer, duty 0.95’e dayanır ama **integral büyümeye devam eder**. Kısa devre kalkınca şişmiş integral yüzünden duty uzun süre yüksek kalır ve çıkış 12 V’u aşar. Önlemi: çıkışı **saturation** ile sınırlamak ve sınırdayken integrali durdurmak (anti wind-up).',pts:['Çıkış sınırdayken integral büyür','Sonra uzun süre overshoot','Saturation / anti wind-up'],hints:['Kilitli kapıya yüklenmek.'],ref:'L12 s.19'}
]});
EE.practice(14,{k:[
['Buzdağı örneğinde buzdağının kendisi nedir?',['Risk','Hazard','Mitigation','Safety'],1,'Zararın kaynağı.','L14 s.3'],
['En kritik seviye hangisi?',['ASIL A','ASIL B','ASIL D','QM'],2,'','L14 s.11'],
['Functional safety bütün arızaları yok eder.',false,'Arızayı **güvenli** hâle getirir.','L14 s.18'],
['Otomobil için fonksiyonel güvenlik standardı?',['ISO 26262','ISO 9001','IEC 60601','ISO 11898'],0,'11898 CAN standardıdır.','L14 s.7'],
['Geri görüş kamerasının safe state’i?',['Son görüntü','Siyah ekran','Hızlı görüntü','Yeşil ekran'],1,'Donmuş görüntü yanıltır.','L14 s.21'],
['Watchdog neyi yakalar?',['Yanlış formülü','Donan yazılımı','Kablo kopmasını','Düşük baud’u'],1,'','L14 s.35'],
'14.kavram.6','14.ariza.14'
],o:[
'14.iso.8',
['Lock-step hangi hatayı **yakalayamaz**?',['Register’da bit dönmesi','İki çekirdekte de çalışan yanlış formül','Bir çekirdekte bozuk ALU','Geçici elektrik gürültüsü'],1,'İkisi de aynı yanlışı yapar.','L14 s.24'],
['FTTI 100 ms, tepki 30 ms. Algılama en çok ne kadar sürebilir?',['100 ms','70 ms','130 ms','30 ms'],1,'Algılama + tepki ≤ FTTI.','L14 s.20'],
'14.tasarim.8','14.dem.8','14.dem.10',
{t:'fill',q:'NTC altta, Rs üstte (+5 V).',txt:'Sıcaklık artınca V_o ⟦azalır¦azalir¦düşer¦duser⟧. Kablo koparsa V_o = ⟦5¦5.0⟧ V.',bw:['NTC direnci düşer, payına düşen gerilim de.','Akım yok, Rs’de düşüm yok; pin 5 V görür.'],ref:'L14 s.32'},
['Arıza sayacı eşiği 3, örnekleme 10 ms. Arıza en geç ne zaman kesinleşir?',['10 ms','30 ms','3 ms','100 ms'],1,'3 örnek × 10 ms. FTTI bundan büyük olmalı.','Proje: dem'],
['OBD-II mi, UDS mi? “ECU’ya yeni yazılım yükle.”',['OBD-II','UDS'],1,'Flashing ve security access UDS’tedir.','L14 s.38']
],z:[
X('14.diag.6',{q:'Sıcaklık koruması; NTC koparsa ADC en üst değeri okur. Güvenlik açısından hatalı iki satırı bul.'}),
X('14.diag.13',{bw:['3 × 7 + 5.','Tutmuyorsa program bozulmuş.','1.25 V’un iki yanında tolerans.','Gönderdiğinin aynısı geri gelmeli.','Hepsi geçtiyse.']}),
X('14.dem.9',{bw:['FID, dizideki yer numarası.','Olay sürüyorsa yasakla, bittiyse kendiliğinden kalksın.','Yasak var mı diye bak.','Varsa hiçbir şey yapmadan çık.']}),
X('14.tasarim.3',{q:'TSR: “BPP1 ile BPP2 arasındaki fark %10’u aşarsa 10 ms içinde algılanmalı.” Fonksiyon **1 ms’de bir** çağrılıyor. Fark sürerse en geç 10 ms’de [[enter_safe_state()]] çağır; düzelirse sayacı sıfırla.',walk:[['10 ms’yi nasıl ölçeriz?','Fonksiyon 1 ms’de bir çağrılıyor. **10 çağrı = 10 ms.** Saat değil sayaç gerekiyor.'],['Sayaç yaşamalı','Normal değişken fonksiyon bitince ölür ve hep 0’dan başlar. static ölmez.','static uint8_t faultMs = 0;'],['Fark büyük mü?','bpp1 − bpp2 eksi de çıkabilir. Mutlak değerini al.','if (abs(bpp1 - bpp2) > 10) {\n}'],['Say ve karar ver','','faultMs++;\nif (faultMs >= 10) {\n  enter_safe_state();\n}'],['Düzelirse unut','Yoksa gün boyu dağınık hatalar birikip freni kapatır.','else {\n  faultMs = 0;\n}']]}),
X('14.iso.9',{walk:[['Kural','S, E ve C’yi topla. 10 → D, 9 → C, 8 → B, 7 → A, altı QM.'],['Önce istisna','S0 “yaralanma yok” demek. Toplama bakmadan QM.','if (s == 0) return ‘Q’;'.replace(/[‘’]/g,"'")],['Bir sayıya göre seçim','Birçok sabit değer varsa if zinciri yerine [[switch]] okunaklıdır.','switch (s + e + c) {\n}'],['Durumlar','return hemen çıktığı için break gerekmez.',"case 10: return 'D';\ncase 9:  return 'C';\ncase 8:  return 'B';\ncase 7:  return 'A';"],['Geri kalan her şey','',"default: return 'Q';"]]}),
{t:'write',q:'Akım sensörü iki yoldan okunuyor. İkisi 5 A’den fazla ayrılırsa ya da biri 100 A’yi geçerse PWM’i kapat ([[pwm_off()]]) ve false döndür. Yoksa true.',starter:`bool current_ok(int i1, int i2) {

}`,checks:[['Mutlak fark',/abs\(i[12]-i[12]\)|i1-i2>5\|\|i2-i1>5/],['5 eşiği',/>5|<=5|>=6/],['i1 sınırı',/i1>=?100|i1<=?100/],['i2 sınırı',/i2>=?100|i2<=?100/],['PWM kapanıyor',/pwm_off\(\)/],['false',/returnfalse/],['true',/returntrue/]],sol:`bool current_ok(int i1, int i2) {
  if (abs(i1 - i2) > 5 || i1 > 100 || i2 > 100) {
    pwm_off();
    return false;
  }
  return true;
}`,walk:[['İki sensör neden var?','Biri bozulursa diğeri ele versin diye (**redundancy**).'],['Kötü durumlar','Uyuşmuyorlar **ya da** biri sınırı aştı. “Ya da” = [[||]].','abs(i1 - i2) > 5 || i1 > 100 || i2 > 100'],['Güvenli tarafa düş','Hangisi doğru bilmiyoruz; kapatmak her zaman güvenli.','pwm_off();\nreturn false;'],['Her şey yolundaysa','if’e girmediysek buradayız.','return true;']],ref:'L14 s.9, 22'}
]});
})();
