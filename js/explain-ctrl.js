/* Cevap sonrası anlatımlar: Ders 10, 11, 12, 14 */
EE.explain({
/* ---------- Ders 10 ---------- */
'10.0':{d:`Hata, “hedefe ne kadar kaldı?” sorusunun cevabı. İstediğin 45, elindeki 40. 45 − 40 = **5** eksiğin var.

İşaret önemli: artı çıkarsa “daha çok bas”, eksi çıkarsa “azalt” demek.`,w:{1:'Sırayı ters yazmışsın: ölçülen − hedef. O zaman sistem yavaşken frene basar.',2:'Toplamışsın. Fark lazım.',3:'0 yalnızca hedefe tam ulaşınca olur.'},k:'e = hedef − ölçülen.'},
'10.1':{d:`Çember **kapandı**: çıkış ölçülüyor ve başa geri dönüyor. Bu yüzden adı **closed loop** (kapalı çevrim). Duşta eliyle suyu yoklayıp musluğu ayarlayan kişi gibi.`,w:{0:'Open loop sonucu ölçmez. Tost makinesi: 2 dakika ısıtır, ekmek yandı mı bakmaz.',2:'Watchdog donan programı yeniden başlatır.',3:'Buck, gerilim düşüren devre.'},k:'Ölçüp düzeltiyorsa closed.'},
'10.2':{d:`Çıkış 88’de takıldı, hedef 90. P bu 2’lik hataya bakıp hep aynı az gazı verir. **I** ise her adımda o 2’yi toplar: 2, 4, 6, 8… Toplam büyüdükçe gaz artar ve hata sonunda kapanır.`,w:{0:'P hata küçüldükçe küçülür, son farkı kapatamaz.',2:'D değişime bakar. Hata sabitse değişim 0’dır, D hiçbir şey yapmaz.',3:'I tam bunun için var.'},k:'Takılıp kaldıysa ilacı I.'},
'10.3':{d:`Geçmişi toplayan **I**’dır. **D**, son iki hatanın farkına bakar: “Hata hızla azalıyor mu?” Öyleyse freni hafifçe çeker ki hedefi aşmasın.`,k:'I geçmiş, P şimdi, D gidiş.'},
'10.4':{d:`**Plant**, kontrol **edilen** şeydir. Hız kontrolünde yönetilen şey arabanın kendisi. Sürücü ise gaza ne kadar basılacağına karar verir, yani o **controller**’dır.`,w:{0:'Sürücü karar veren taraf: controller.',2:'Pedal, komutun uygulandığı yer (control input).',3:'Gösterge ölçen taraf, yani sensör.'},k:'Kim karar veriyor? Controller. Kim yönetiliyor? Plant.'},
'10.5':{d:`Tek sayı biliyorsun: **1 derece = 0,0333 volt**.

- Dereceden volta: çarp. 120 × 0,0333 = **4 V**
- Volttan dereceye: böl. 2,5 / 0,0333 = **75°**

Kontrol et: 75° toplamın (300°) dörtte biri. 2,5 V da 10 V’un dörtte biri. Tutuyor.`,k:'Transfer function = çıkış / giriş. Tersine gidiyorsan böl.',bw:['120 × 0,0333.','2,5 / 0,0333. (Ya da 2,5 × 30.)']},
'10.6':{d:'Her belirtide kendine sor: takılıyor mu, aşıyor mu, sallanıyor mu, titriyor mu?',m:['Küçük hata hiç kapanmıyor: biriktiren terim (I) yok.','I çok büyükse toplam şişer, hedefe varınca bile itmeye devam eder.','Kp fazlaysa küçük hataya bile çok sert basar; bir o yana bir bu yana gider.','D değişime bakar. Gürültü çok hızlı değişir, D onu gerçek hareket sanır.'],k:'Takılıyor → I. Aşıyor → Ki fazla. Sallanıyor → Kp fazla. Titriyor → Kd fazla.'},
'10.7':{d:`Sırayla git: önce hata (60 − 50 = 10). Ki ve Kd sıfır olduğu için yalnızca P var: u = 0,5 × 10 = 5. Sonra modeli uygula: yeni = eski + u − 3 = 50 + 5 − 3 = 52. Yeni hata 60 − 52 = 8.`,k:'e → u → yeni değer. Sıra hiç değişmez.'},
'10.8':{d:`“Takılmak”, değerin artık değişmemesi demek. Yeni = eski + u − 3 olduğuna göre u tam **3** olunca hiçbir şey değişmez.

u = 0,5 · e = 3 ise e = 6. Yani çıkış hedefin 6 altında durur: 60 − 6 = **54**.

I terimi olsaydı bu 6’yı biriktirir, u’yu 3’ün üstüne çıkarır ve boşluğu kapatırdı.`,k:'Takılma noktası: Kp · e = kayıp.'},
'10.9':{d:`Beş satırı sırayla yaz:

1. e = 45 − 35,95 = 9,05
2. P = 0,5 × 9,05 = 4,525
3. I = 0,1 × (40 + 23 + 9,05) = 7,205
4. D = 0,05 × (9,05 − 23) = −0,6975
5. u = 4,525 + 7,205 − 0,6975 = 11,0325

T(3) = 35,95 + 11,0325 − 3 = **43,98**. Hedef 45’e çok yaklaştık.`,k:'I’da bütün hataları topla, D’de yalnızca son ikisinin farkını al.',bw:['Hedef 45’ten şu anki değeri çıkar.','Kp × e.','Ki × (bütün hatalar): 40 + 23 + 9,05 = 72,05.','Hata azaldı, fark eksi: 9,05 − 23 = −13,95.','P + I + D.','Eski tork + u − 3.']},
'10.10':{d:`Kp büyükse sistem “panik” yapar. 2 birim eksik görünce 10 birimlik gaz verir, hedefi geçer. Bu kez fazla görür, sert fren yapar, altına düşer. Bir aşağı bir yukarı gider: buna **salınım** denir.`,w:{1:'Tersine, tepki hızlanır.',2:'Kp artınca kalıcı hata genelde biraz küçülür, artmaz.',3:'P gürültüyü de büyütür, azaltmaz.'},k:'Kp fazla → sallanır.'},
'10.11':{d:`Gürültü, ölçümün 50, 51, 49, 50 diye titremesi. **D** iki ölçüm arasındaki farkı Δt’ye böler. Δt çok küçük (örneğin 0,001) olduğundan 1’lik titreme 1000 olur! Çıkış deli gibi oynar. Kd’yi küçültmek bunu hafifletir.`,w:{0:'P gürültüyü yalnızca Kp ile çarpıp geçirir. Ani titremeyi asıl büyüten D’dir.',1:'I toplam alır; artılar eksiler birbirini götürür. Gürültüye en dayanıklı odur.',3:'Hepsini sıfırlarsan kontrol kalmaz.'},k:'Gürültü + D = titreme.'},
'10.12':{d:`Motor dönerken aynı zamanda küçük bir jeneratördür ve onu besleyen gerilime **karşı** bir gerilim üretir: **back-EMF**. Ne kadar hızlı dönerse karşı koyma o kadar büyük.

Örnek: 12 V verdin, karşı koyma 2 V ise akıma 10 V kalır. Hızlandı, karşı koyma 9 V oldu: akıma yalnızca 3 V kalır. Akım düştü, tork da düştü.`,w:{1:'Telin direnci hızla küçülmez.',2:'Burada PID yok, motorun fiziği var.',3:'Atalet, cismin ağırlığıyla ilgilidir; hızla değişmez.'},k:'Hız ↑ → back-EMF ↑ → akım ↓ → tork ↓.'},
'10.13':{d:`Sabit hızla giden bir araba düşün: hız göstergesi hiç kıpırdamaz ama kilometre sayacı artmaya devam eder. Direksiyon da öyle. Sürtünme uyguladığın kuvveti dengeleyince **hız** sabitlenir, ama sıfır değildir. Bu yüzden **konum** artmaya devam eder.`,w:{1:'Soruda tork sabit deniyor.',2:'Bu modelde PID yok.',3:'J (atalet) sıfır olamaz.'},k:'Hız sabit ≠ konum sabit.'},
'10.14':{d:`Fonksiyonun hikâyesi: farkı bul → toplama ekle → değişimi hesapla → üçünü çarpıp topla → bu hatayı bir sonraki sefer için sakla.

Yalnızca iki şey çağrılar arasında yaşamalı: **toplam** ve **önceki hata**. İkisi de [[static]].`,k:'static · fark · += · prev · P+I+D · en son prev = e.'},
'10.15':{d:`Belirtiler iki ayrı hata söylüyor:

- “Kalıcı hata kapanmıyor” → I çalışmıyor → toplam bir yerde sıfırlanıyor. [[float sum = 0;]] satırında [[static]] yok.
- “D etki etmiyor” → fark hep 0 → [[prev = e;]] fark alınmadan **önce** yazılmış. e − e = 0.`,fix:`float pid(float ref, float y) {
  static float sum = 0;
  static float prev = 0;
  float e = ref - y;
  sum += e * DT;
  float u = KP * e + KI * sum + KD * (e - prev) / DT;
  prev = e;
  return u;
}`,k:'PID’de hata arıyorsan önce iki static’e, sonra prev’in yerine bak.'},
'10.16':{d:`Her tur bir dakika. Her dakikada: tork ölç, hataya çevir, topla, komutu hesapla, torku güncelle, hatayı sakla. Döngü 60 kez dönüyor.

[[sum]] ve [[prev]] döngünün **dışında** tanımlanmalı; içeride tanımlarsan her tur sıfırlanır.`,k:'Ölç → düşün → uygula → sakla.'},
'10.17':{d:`Çıkış 0,95’e dayandığında daha fazlasını veremezsin. O sırada integrali büyütmeye devam edersen, sorun geçince o birikmiş yük sistemi uzun süre hedefin üstünde tutar (**wind-up**).

Çözüm: sınırdaysan sınırı döndür ve **integrale dokunmadan** çık. Toplama satırı yalnızca sınırların içindeyken çalışır.`,k:'Sınırda mıyım? Evet → döndür, çık. Hayır → topla.'},
/* ---------- Ders 11 ---------- */
'11.0':{d:`**M**odel-**B**ased **D**esign: kodu elle yazmak yerine sistemin **modelini** çizersin, bilgisayarda denersin, kodu araca ürettirirsin.`,w:{1:'Uydurma bir açılım.',2:'Uydurma bir açılım.',3:'Uydurma bir açılım.'},k:'M = model. Önce model, sonra kod.'},
'11.1':{d:`Kısaltmanın ilk harfi neyin **sınandığını** söyler: **M**odel, **S**oftware, **H**ardware. SIL’de üretilen C kodu bilgisayarda çalıştırılır. Değişken taşması gibi kod hataları burada çıkar.`,w:{0:'Yalnız model: MIL.',2:'Gerçek ECU: HIL.',3:'Gerçek araç testi en sonda, bu üçünden sonra.'},k:'MIL model, SIL kod, HIL kutu.'},
'11.2':{d:`**Stator** “static” ile aynı kökten gelir: **duran**. İçinde bobinler var. **Rotor** ise “rotate”: **dönen**, üzerinde mıknatıslar var.`,w:{0:'Rotor döner.',2:'Mıknatıslar rotorun üzerindedir, birlikte dönerler.',3:'Mil rotora bağlıdır, o da döner.'},k:'Stator = static = duran.'},
'11.3':{d:`Akım bir yerden girip başka bir yerden çıkmak zorunda. Girdiği bobin bir, çıktığı bobin iki. Üçüncüsü o anda boştadır. Sonraki adımda çift değişir.`,w:{0:'Akım girdiği bobinden çıkamaz, dönüş yolu gerekir.',2:'Üçü birden dolu olsaydı 6 adım yapısı bozulurdu.',3:'6, bir turdaki adım sayısı.'},k:'2 faz dolu, 1 faz boş, 6 adım.'},
'11.4':{d:`Rotor mıknatıslıdır. Hall sensörü yanından geçen mıknatısın kutbunu hisseder ve “rotor şu bölgede” der. Yazılım buna bakarak sıradaki adıma ne zaman geçeceğini bilir. Bu bilgi olmazsa körlemesine sürersin.`,k:'Hall = rotorun konumu = commutation’ın zamanı.'},
'11.5':{d:`Bir pinden en çok yaklaşık 20 **mili**amper çıkar. Motor ise birkaç **amper** ister; yüzlerce kat fazla. Pin yalnızca “aç” der, büyük akımı inverter taşır.`,w:{1:'MCU PWM üretir, derste zaten bunu yaptırdık.',2:'Pinin gerilimi 3,3–5 V, motorunkinden az.',3:'MCU hız konusunda fazlasıyla yeterli.'},k:'Pin fısıldar, inverter bağırır.'},
'11.6':{d:`İlk üçü MBD’nin gerçek kazançları. Sonuncusu tuzak: test **kalkmaz**, yalnızca **erkene** alınır. Güvenlikte “artık test yok” diyen her şık yanlıştır.`,w:{3:'Test her zaman gerekir. MBD testi kolaylaştırır ve öne çeker.'},k:'İzlenebilirlik + erken doğrulama + otomatik kod.'},
'11.7':{d:'Mantık: araç yoksa çizemezsin, çizmeden kod üretemezsin, kod yoksa derleyemezsin.',m:['Alet çantası: Simulink bu çipi tanısın.','Fikri çiz ve bilgisayarda dene.','Araç C kodunu yazar.','Çipin kendi programında derlenir.','Sonuç gerçekten pinde mi, bak.'],k:'Kur → çiz → üret → derle → izle.'},
'11.8':{d:`Aynı bacakta iki anahtar üst üste durur: üstteki aküye, alttaki toprağa bağlı. İkisi birden açılırsa akü doğrudan toprağa bağlanır. Musluğu gidere doğru sonuna kadar açmak gibi. Akım çok büyür, anahtarlar yanar.`,w:{1:'Akım motora uğramadan toprağa gider.',2:'BEMF hızla ilgilidir.',3:'Floating, iki anahtar da **kapalıyken** olur.'},k:'Shoot-through’u önleyen küçük bekleme: **dead time**.'},
'11.9':{d:`Tork, rotor ile alan arasındaki açının sinüsüyle orantılı. sin 0° = 0. Eşek havuca ulaştı, artık çekilecek yer yok, duruyor.`,w:{0:'En yüksek tork 90°’de, sin 90° = 1.',2:'Açı değişince tork değişir.',3:'Eksi olması için rotorun alanı **geçmesi** gerekir.'},k:'θ = 0 → tork 0. θ = 90° → en büyük.'},
'11.10':{d:'Çekirdek küçücük transistörlerden oluşur; düşük gerilim ister. Pinler ise dış dünyayla konuştuğu için 5 V.',m:['Dışarıdaki sensör ve düğmeler genelde 5 V kullanır.','Bellek çiplerinin yaygın besleme gerilimi.','En küçük transistörler, en düşük gerilim, en çok akım.'],k:'İçeri girdikçe gerilim düşer: 5 → 3,3 → 1,3.'},
'11.11':{d:`Lineer regülatör fazla gerilimi **ısı** yapar. Çekirdek 2 A çeksin: (5 − 1,3) × 2 = **7,4 W** ısı. Küçük bir çip için çok. Buck ise açıp kapattığı için fazlayı atmaz.`,w:{1:'Verebilir, yalnızca verimsizdir.',2:'PWM kullanan buck’tır.',3:'Lineer aslında daha ucuzdur.'},k:'Lineer kayıp = gerilim farkı × akım.'},
'11.12':{d:`1. Duty = çıkış / giriş = 1,3 / 5 = 0,26 = **%26**
2. Bir periyot 100 µs, %26’sı açık: **26 µs**
3. Pin en fazla **20 mA** verir, araya **gate driver** girer.`,k:'Duty = V_out / V_in. Açık süre = duty × periyot.',bw:['1,3 / 5.','100 µs’nin %26’sı.','Pinin verebileceği en büyük akım.','Fısıltıyı megafona çeviren parça.']},
'11.13':{d:`Soruda iki ipucu var: “titreyerek kilitleniyor” ve “ısınıyor”. Akım akıyor (ısınıyor) ama dönme yok (tork yok). Tork neden yok? Çünkü alan ilerlemiyor ve rotor onunla hizalanmış. Alanı ilerleten şey **commutation**.`,k:'Dönmüyor + ısınıyor = commutation durdu.'},
'11.14':{d:`Yöneticiye teknik terimle değil **parayla** anlat: hatayı araçta bulmak, bilgisayarda bulmaktan çok daha pahalı. Üç gerekçe: erken dene, kodu araca yazdır, denetçiye izi göster.`,k:'Erken simülasyon, otomatik kod, traceability.'},
'11.15':{d:`Motorun içinde uzun bir **bobin** var. Bobin akımın birden değişmesine direnir (**endüktans**). Gerilim aç-kapa zıplasa da akım yavaş yavaş artıp azalır, zikzak yumuşar. Hızlı değişimi süzüp yavaşı geçiren şeye **low-pass filter** denir.`,k:'Bobin = akımın amortisörü.'},
/* ---------- Ders 12 ---------- */
'12.0':{d:`48 V’u klima ve turbo gibi güçlü yükler için ekledik. Ama radyo, lambalar, ECU’lar yıllardır 12 V ile çalışıyor. Onlara 48 V verirsen yanarlar. Arada 48’i 12’ye indiren bir kutu gerekir.`,w:{1:'48 V bu araçlarda bilerek kullanılıyor.',2:'Büyük motor tam tersine 48 V kullanır.',3:'CAN hattı yaklaşık 1,5–3,5 V arasında çalışır.'},k:'Güçlü yük 48, elektronik 12.'},
'12.1':{d:`Duty, anahtarın açık kaldığı süre oranı. Ortalama çıkış = duty × giriş. 12 = D × 48, D = 12 / 48 = 0,25 = **%25**.`,w:{0:'%12 × 48 = 5,8 V eder.',2:'%48 × 48 = 23 V eder.',3:'%75, anahtarın **kapalı** kaldığı süre.'},k:'D = V_out / V_in.'},
'12.2':{d:`Çıkış az geldi, demek ki kovaya daha çok su lazım. Anahtarı **daha uzun** açık tutarsın: duty artar, 48 V’tan daha çok enerji gelir, çıkış yükselir.`,w:{1:'Azaltırsan çıkış daha da düşer.',2:'Değişmezse hata kapanmaz.',3:'Sıfırlarsan çıkış tamamen kesilir.'},k:'Az → artır. Fazla → azalt.'},
'12.3':{d:`H = high-side (48 V’a bağlı), L = low-side (toprağa bağlı). İkisi birden açılırsa 48 V doğrudan toprağa akar: **shoot-through**. Bu yüzden hep birbirinin **tersi** çalışırlar (complementary).`,k:'H açıkken L kapalı, L açıkken H kapalı.'},
'12.4':{d:`ADC pini 5 V’a (bazı çiplerde 3,3 V’a) kadar dayanır. 12 V verirsen çip yanar. İki dirençle gerilimi önce dörtte bire indirip 3 V olarak veririz, sonra yazılımda 4 ile çarparız.`,w:{1:'Bölücü yalnızca ölçüm içindir, çıkışı değiştirmez.',2:'PWM’i timer üretir.',3:'Kimse gürültü istemez.'},k:'Önce küçült, yazılımda geri büyüt.'},
'12.5':{d:`Program çalışmaya **main**’den başlar. İki tane main olursa linker hangisinden başlayacağını bilemez ve durur. Simulink’in ürettiği ert_main.c yalnızca bir **örnek**; bizim kendi main.c’miz var.`,w:{1:'PWM ayarıyla ilgisi yok.',2:'Hız değişmez, zaten hiç derlenmez.',3:'O dosya gerçek koddur, yorum değil.'},k:'Bir projede tek main.'},
'12.6':{d:`Üçü de aynı formül: D = V_out / V_in.

1. 12 / 48 = 0,25
2. 12 / 40 = 0,30 (giriş düştü, daha uzun açman gerekir)
3. Ters yönde: 0,95 × 48 = 45,6 V`,k:'Giriş düşerse duty artar.',bw:['12 / 48.','12 / 40.','0,95 × 48.']},
'12.7':{d:`Üç adım:

1. Bölücü oranı = alt / toplam = 10 / 40 = 0,25
2. Sayı → volt: 2457 × 5 / 4095 = 3 V
3. Gerçek çıkış: 3 / 0,25 = 12 V`,k:'Bölücü çarptı (0,25), sen **böl** (0,25).',bw:['R_bot / (R_top + R_bot).','count × Vref / 4095.','3’ü orana böl.']},
'12.8':{d:'Her satırda sor: “Bu, işlemcinin içinde çalışabilir mi?”',m:['İşlemci sürekli değil, belirli aralıklarla hesaplar.','Bobin ve kondansatör kartın üstünde duran gerçek parçalardır, kodu olmaz.','Sınıra dayanınca integral şişmesin, anahtar hep açık ya da hep kapalı kalmasın.','ASW yalnızca “duty ne olsun” der; ikinci sinyali PWM donanımı kendisi tersler.']},
'12.9':{d:'Zil SchM’de çalar. SchM yalnızca RTE’yi tanır. RTE bir yandan ölçüm için aşağı, bir yandan hesap için ASW’ye gider.',m:['Timer kesmesinin yakalandığı dosya.','Tek kapı. SchM’den gelen 5 çağrının hepsi buraya.','Sayı ile volt arasındaki çevirmen.','ASW’yi RTE’ye uyduran ara parça.','Asıl hesap: Simulink’in ürettiği PI.','Ölçen sürücü: ADC register’ları.','Uygulayan sürücü: PWM register’ları.'],k:'SchM → RTE → (IoHwAb → MCAL) ya da (ASW).'},
'12.10':{d:`Pinde 0,5 V var. Bölücü 1/4 olduğu için gerçek çıkış 0,5 × 4 = **2 V** demek. Hedef 12, eksik 10 V! Yazılım “çok az!” der ve duty’yi sonuna kadar açar: üst sınır **0,95**.`,w:{1:'Alt sınıra, çıkış 12’den **fazla** olduğunda iner.',2:'%25, çıkış zaten 12 V iken doğru değerdir.',3:'Kontrol çalışıyor, PWM durmaz.'},k:'Az ölçüyorsa sonuna kadar aç.'},
'12.11':{d:'Üç kelime: ölç, hesapla, uygula. Zil bunları başlatır.',m:['Tur zil sesiyle başlar.','Ölç.','Ölçümü hesap yapana ulaştır.','Hesapla.','Uygula.']},
'12.12':{d:`**SchM** = Schedule Manager, yani **zaman çizelgesini** yöneten. Kendisi ölçmez, hesaplamaz; “sıra geldi, başla” der. Orkestra şefi gibi: hiçbir enstrümanı çalmaz.`,w:{1:'ADC’yi MCAL okur.',2:'PI’yi ASW hesaplar.',3:'CAN bu zincirde yok.'},k:'SchM = ne zaman.'},
'12.13':{d:`Neden 45 V? Yazılımın verebileceği en büyük duty 0,95; 0,95 × 48 = 45,6. Yani yazılım duty’yi **sonuna kadar** açmış. Neden? Çünkü çıkışı hep az sanıyor. Neden az sanıyor? Bölücüden gelen 3 V’u 4 ile çarpmamış.

Sayıyı bu şekilde geriye doğru takip etmek tam puan getirir.`,k:'Çıkış sınıra fırladıysa ölçüm **az** okunuyordur.'},
'12.14':{d:`“Çalışıyor” ile “doğru tasarlanmış” farklı şeyler. Bugün test geçer; çip değiştiği gün uygulama kodunu da yeniden yazman gerekir. Üç gerekçe: başka çipe taşınamaz, donanımsız denenemez, RTE’deki dönüşüm ve sınırlar atlanır.`,k:'Katman atlamak bugün hızlandırır, yarın bağlar.'},
'12.15':{d:`Benzetmeyi kur: kilitli kapıya yaslanıyorsun, her saniye daha çok yükleniyorsun (integral). Kapı açılınca (kısa devre kalkınca) içeri uçuyorsun (çıkış 12 V’u aşıyor). Önlem: kapı kilitliyken yüklenmeyi bırak.`,k:'Çıkış sınırda + integral büyüyor = wind-up.'},
/* ---------- Ders 14 ---------- */
'14.0':{d:`**Hazard** zararın kaynağıdır, orada durur. Buzdağı kendi başına kimseye çarpmaz. Geminin ona çarpma **olasılığı** ve çarparsa ne kadar kötü olacağı ise **risk**’tir.`,w:{0:'Risk, çarpma olasılığı × sonucunun ağırlığı.',2:'Mitigation, alınan önlem: gözcü, kırmızı bayrak.',3:'Safety, kalan riskin kabul edilebilir olması.'},k:'Hazard = şey. Risk = o şeyin başına gelme ihtimali ve bedeli.'},
'14.1':{d:`Harf büyüdükçe iş ciddileşir: QM (güvenlikle ilgisi yok) → A → B → C → **D** (fren, airbag, direksiyon). D’de en çok test, en çok yedek istenir.`,w:{0:'A en hafif ASIL seviyesi.',1:'B orta.',3:'QM’de güvenlik gereksinimi bile yok.'},k:'D = dikkat, en ağır.'},
'14.2':{d:`Bozulmayı engelleyemezsin; “All electronics will fail.” Fonksiyonel güvenlik bozulduğunu **fark edip** zararsız bir duruma geçmeyi sağlar. Hemzemin geçitte bariyer yine bozuk ama artık ışık yanıyor, herkes biliyor.`,k:'Arıza durur, tehlike azalır.'},
'14.3':{d:`**ISO 26262** otomobil için yazıldı. Babası **IEC 61508** genel standarttır. 26262’yi “arabanın güvenlik kitabı” diye ezberle.`,w:{1:'ISO 9001 kalite yönetimi: fırın da alabilir, okul da.',2:'IEC 60601 tıbbi cihazlar.',3:'ISO 11898, CAN hattının standardı.'},k:'Araba güvenliği = 26262.'},
'14.4':{d:`Geri giderken ekran donarsa sen onu **canlı** sanırsın. Arkaya çocuk geçer, görmezsin. Siyah ekran ise dürüsttür: “Çalışmıyorum, dönüp kendin bak.” Güvenli durum yalan söylemez.`,w:{0:'En tehlikelisi: sahte güven verir.',2:'Hızlı görüntü de gerçeği göstermez.',3:'Renk değil, sürücünün anlaması önemli. Slayttaki cevap siyah ekran.'},k:'Yanlış bilgi, bilgi yokluğundan kötüdür.'},
'14.5':{d:`Watchdog yalnızca şunu sorar: “Hâlâ orada mısın?” Program takılırsa cevap gelmez, çipi yeniden başlatır. Yanlış hesap yapan ama düzenli cevap veren program onu kandırır.`,w:{0:'Program düzenli çalışıyor, watchdog mutlu.',2:'Kabloyu ölçüm aralığı kontrolü yakalar.',3:'Baud hatasını watchdog bilemez.'},k:'Watchdog = donma. Hesap doğru mu, bakmaz.'},
'14.6':{d:'Kaynak → ihtimal ve bedel → önlem → önlemden kalan.',m:['Zararı verebilecek **şeyin** kendisi.','“Olasılık” ve “ağırlık” kelimeleri geçiyorsa risktir.','Riski azaltmak için eklenen şey.','Önlem alındı ama yine de olabilecek kısım.']},
'14.7':{d:'Virüs girdi → ateş çıktı → yataktan kalkamıyor.',m:['Bir şey bozuldu ama henüz sonucu yok.','Değerler artık gerçeği göstermiyor.','Sistem görevini yapamadı, zarar doğdu.'],k:'Fault → error → failure.'},
'14.8':{d:`Harfleri at, sayıları topla: 3+4+3 = 10 → D. 3+3+2 = 8 → B. 2+4+3 = 9 → C. 1+4+1 = 6 → QM. 3+1+3 = 7 → A.`,k:'10 D, 9 C, 8 B, 7 A, altı QM.',bw:['3 + 4 + 3 = 10.','3 + 3 + 2 = 8.','2 + 4 + 3 = 9.','1 + 4 + 1 = 6, yediden küçük.','3 + 1 + 3 = 7.']},
'14.9':{d:`Lock-step, iki öğrenciye **aynı kopya kâğıdını** verip cevaplarını karşılaştırmaktır. Birinin kalemi bozulursa fark edilir. Ama kopya kâğıdı yanlışsa ikisi de aynı yanlışı yazar; karşılaştırma “aynı, tamam” der.`,w:{0:'Tek çekirdekte olur, sonuçlar farklı çıkar, yakalanır.',2:'Yine tek çekirdek bozuk, yakalanır.',3:'Genelde bir çekirdeği etkiler, fark çıkar.'},k:'Donanım hatasını yakalar, yazılım hatasını yakalamaz.'},
'14.10':{d:`100 ms’lik bütçen var. 30’u tepkiye gidiyor. Algılamaya kalan: 100 − 30 = **70 ms**.`,w:{0:'Tepkiye hiç süre kalmaz.',2:'130, FTTI’ı aşar.',3:'30, tepkinin süresi.'},k:'Algılama + tepki ≤ FTTI.'},
'14.11':{d:'Mantık: önce fark et, sonra aracı itmeyi bırak, sonra enerjiyi kademe kademe kes, sonra haber ver.',m:['Hiçbir şey fark edilmeden başlamaz.','En acil tehlike: araç kendi kendine gitmesin.','Motora giden anahtarlar kapanır.','Yüksek gerilim tamamen ayrılır.','Diğer ECU’lar ve sürücü öğrensin.'],k:'Fark et → torku kes → anahtar → kontaktör → haber ver.'},
'14.14':{d:`Yukarıdaki devrede NTC **altta**. Çıkış, NTC’nin üstündeki gerilimdir. Isınınca NTC’nin direnci düşer, payına düşen gerilim de **azalır**.

Kablo koparsa akım yolu yok; pin yalnızca Rs üzerinden 5 V’u görür: **5 V**. Yazılım bunu “çok soğuk” sanar.`,k:'NTC altta: sıcak = düşük volt, kopuk = 5 V.'},
'14.15':{d:`Her 10 ms’de bir bakılıyor. Üst üste 3 kötü ölçüm gerekiyor. 3 × 10 = **30 ms**. Neden 3? Tek ölçüm gürültü olabilir. Ama bekleme uzadıkça FTTI’dan yersin; ikisini dengelemek gerekir.`,w:{0:'Tek ölçümle karar verilmiyor.',2:'Eşik 3 **örnek**, 3 ms değil.',3:'10 örnek için 100 ms olurdu.'},k:'Süre = eşik × örnekleme periyodu.'},
'14.16':{d:`**OBD-II**, yoldaki araçta emisyonla ilgili arızaları okumak içindir; her ustanın cihazı okur. Yazılım yüklemek çok daha yetkili bir iş, önce **kilit açma** (security access) ister. O **UDS**’in işi.`,w:{0:'OBD-II’de yazılım yükleme hizmeti yok.'},k:'OBD-II: oku. UDS: oku, yaz, yükle, kilidi aç.'},
'14.17':{d:`Bu devrede sıcak = **düşük** okuma, kopuk = **en üst** okuma. İki şeyi ara: karşılaştırmanın yönü doğru mu, kopuk kablo durumu ele alınmış mı? Güvenlikte belirsizlik görürsen hep güvenli tarafa geç: çıkışı kapat, arızayı bildir.`,k:'Aralık dışı okuma sıcaklık değil, **arızadır**.'},
'14.18':{d:'Her testte aynı kalıp: bilinen bir şeyi dene, sonuç beklediğin gibi değilse [[return false]]. En sona kadar geldiysen hepsi geçti.',k:'Bilinen giriş → beklenen çıkış → tutmazsa false.'},
'14.19':{d:`FIM bir **yasak listesi** tutar. Her işlevin bir numarası (FID) var. Arıza olunca o numaraya “yasak” yazılır. İşlev çalışmadan önce listeye bakar: yasaksa hiçbir şey yapmadan çıkar.`,k:'Önce sor (izin var mı?), sonra çalış.'},
'14.20':{d:`Üç parça: (1) farkı **mutlak değerle** ölç, (2) her çağrıda sayacı artır; 10 çağrı = 10 ms, (3) düzelince sıfırla. Sayaç [[static]] olmalı, yoksa her çağrıda ölür.`,k:'Bu kalıp (sayaçla hata doğrulama) finalin en olası kodlarından.'},
'14.21':{d:`Tablodaki 36 hücreyi yazmak yerine toplama kuralını kullandık. S0 “kimse yaralanmaz” demek olduğu için toplamaya bakmadan QM. [[switch]] içinde [[return]] kullandığımız için [[break]] gerekmedi.`,k:'Önce istisna, sonra switch, en sonda default.'},
'14.22':{d:`İki sensör farklı söylüyorsa hangisinin doğru olduğunu **bilemezsin**. O yüzden birini seçmeye çalışma; kapat ve “sorun var” de. Üç tehlikeyi [[||]] ile bağladık: biri bile olsa kapat.`,k:'Emin değilsen güvenli tarafa düş.'}
});
EE.explain({
'14.12':{d:'Banka gibi: kapıdan gir, danışma dinlesin, içerideki memura sorsun, cevabı sana versin.',m:['Tester kabloyu takar, istek CAN’dan gelir.','Danışma (DCM): istek geçerli mi?','DCM bilgiyi kendisi bilmez, bilene sorar.','Bilgiyi tutan parça cevap verir.','DCM cevabı kurallı biçime sokup yollar.'],k:'Dışarıyla konuşan hep DCM.'},
'14.13':{d:'Kısaltmanın ortasındaki kelimeyi hatırla: D**E**M Event, D**C**M Communication, F**I**M Inhibition.',m:['Dışarıyla konuşan: Communication.','Olayı arızaya çeviren: Event.','Elektrik gidince silinmeyen bellek.','İşlevi yasaklayan: Inhibition.']}
});
