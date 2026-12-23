/* Ders 10, 11, 12, 14: sıfırdan anlatım */
EE.zero({
'10.loop':{w:['PID','setpoint','plant','sensör'],a:[
`Arabada hız sabitleyiciyi (cruise control) 90’a kurdun. Araba 90’da nasıl kalıyor?

Birisi sürekli şunu yapıyor: hıza bakıyor, 90’la karşılaştırıyor, eksikse gaz veriyor, fazlaysa gazı kesiyor. Sonra **yine** bakıyor. O birisi bir ECU.

Bu döngüye **geri besleme** (feedback) denir: sonucu ölç, isteğinle karşılaştır, düzelt.`,
`Dersin kelimeleri aslında günlük şeyler:

- **Hedef** (setpoint): istediğin. 90.
- **Ölçülen:** şu an olan. 80.
- **Hata** (error): hedef − ölçülen. 90 − 80 = **+10**.
- **Controller:** karar veren. Yazılımımız.
- **Plant:** yönetilen şey. Araba. (“Plant” burada bitki değil!)

Hata artıysa daha çok bas, eksiyse çek.`],
y:{1:'Altı adım bir çember. Son adımda sensör ölçüyor ve başa dönülüyor. Bu tur saniyede yüzlerce kez atılır.',5:'Transfer function korkutucu bir isim ama tek bir sayı: “girişin 1’i, çıkışta kaç eder?” Burada 1 derece = 0,0333 volt. Dereceden volta giderken **çarp**, volttan dereceye dönerken **böl**.'},
o:['Open loop: ölçmez. Closed loop: ölçer ve düzeltir.','**Hata = hedef − ölçülen.** Sırayı ters yazma.','Transfer function = çıkış / giriş.']},
'10.pid':{w:['PID','overshoot','setpoint','static'],a:[
`Hata +10. Peki gaza **ne kadar** basalım?

En basit fikir: hatayla orantılı. Hata 10 ise 10·Kp kadar bas, 2 ise 2·Kp kadar. Yaklaştıkça hafifler. Bu **P** (oransal) terimidir. [[Kp]] ise bizim seçtiğimiz bir sayı: “ne kadar sert davranayım?”`,
`P tek başına neden yetmez? Yokuş çıkıyorsun. Hata 2’ye düşünce P çok az gaz veriyor, o gaz da yokuşu ancak dengeliyor. Araba **88’de takılıp kalıyor**. Hata var ama kapanmıyor.

**I** (integral) devreye girer: “Dakikalardır hep 2 eksiğiz.” Eksikleri üst üste **toplar**, toplam büyüdükçe daha çok gaz verir, sonunda 90’a oturtur.`,
`Bir sorun daha: 90’a çok hızlı yaklaşırsan geçer, 95 olursun. Buna **overshoot** denir.

**D** (türev) hatanın ne kadar hızlı **değiştiğine** bakar: “Hata bir saniyede 20’den 5’e düştü, çok hızlı geliyoruz, ayağını çek.” Yani fren gibi davranır.

P = **şimdi**, I = **geçmiş**, D = **gidiş**.`],
y:{4:'Üç terimin kodu üç kısa cümle: “hata × Kp”, “şimdiye kadarki hataların toplamı × Ki”, “bu hata eksi önceki hata × Kd”. Δt ise iki ölçüm arasındaki süre.',5:'Fonksiyonu her seferinde birisi çağırıyor. İki şeyi bir sonraki çağrıya **hatırlaması** gerek: toplam ve önceki hata. İkisi de bu yüzden [[static]].'},
o:['P şimdiki hata, I toplam, D değişim hızı.','Takılıp kalıyorsa I, salınıyorsa Kp fazla, titriyorsa D.','[[integral]] ve [[prevError]] **static** olmalı; prevError **en son** güncellenir.']},
'10.ornek':{w:['tork','plant','PID'],a:[
`Bu örnek sınavda sayıları değiştirilip gelebilir. Korkutucu görünür ama her adımda aynı beş satır hesaplanır:

1. e = hedef − şu anki değer
2. P = Kp × e
3. I = Ki × (**bugüne kadarki bütün** e’lerin toplamı)
4. D = Kd × (bu e − önceki e)
5. Yeni değer = eski + (P + I + D) − kayıp

Sonra başa dön. Kâğıda beş sütunluk bir tablo çiz.`,
`**Tork** döndürme kuvvetidir: kavanoz kapağını açarken uyguladığın şey. Birimi Nm. Burada bir mili 45 Nm’lik kuvvetle döndürmek istiyoruz, şu an 5 Nm var.

**Disturbance** (bozucu etki) sürtünmedir: her dakika 3 Nm’yi çalar. Kova dolduruyorsun ama dibinde küçük bir delik var.`],
y:{2:'k yalnızca “kaçıncı adım” demek. k = 0’da tork 5’ti, bir adım sonra 22, bir adım daha sonra 35,95. Hedef 45’e yaklaşıyor; her adımda daha küçük adımlarla.',5:'Delikli kova: su seviyesi hedefe yaklaşınca musluk (P) kısılır. Bir an gelir musluktan gelen, delikten gidene eşit olur. Seviye hedefin **altında** durur. I musluğu biraz daha açtırır.'},
o:['Her adımda sıra: e → P, I, D → u → yeni değer.','I bütün hataları toplar, yalnızca sonuncuyu değil.','Ki = 0 ise kayıp yüzünden hedefin altında takılır.']},
'10.simulink':{w:['Simulink','PID','back-EMF','tork'],a:[
`**Simulink**, kod yazmak yerine kutuları çizip oklarla bağladığın bir programdır. Her kutu bir iş yapar, oklar sayı taşır. “Çalıştır” deyince grafikte sonucu görürsün.

Neden kullanılır? Direksiyonu üretmeden önce davranışını bilgisayarda görmek için. Bu bölümden **kod çıkmayacak**; kutuların ne işe yaradığını bil yeter.`,
`Tek zor kutu **Integrator**. “Biriktir” demektir. Musluktan saniyede 2 litre akıyorsa kovadaki su her saniye 2 artar: kova, akışın integralidir.

- Hızı biriktirirsen **konum** çıkar. (Saatte 90 gidersen, gittiğin yol birikir.)
- İvmeyi biriktirirsen **hız** çıkar.`],
y:{3:'Direksiyona hep aynı kuvveti uyguluyorsun. Önce hızlanır, sonra sürtünme kuvvetine eşit olur ve sabit hızla döner. Sabit hızla dönen bir şeyin **konumu** ise artmaya devam eder.',6:'Motor hem tüketici hem jeneratördür. Dönerken kendisi de gerilim üretir ve bu, onu besleyen gerilime **karşı** koyar. Hızlandıkça karşı koyma artar, içeri giren akım azalır, kuvvet düşer.'},
o:['Kod yok; blokların görevini anlat.','Integrator: ivme → hız → konum.','Hız artar → back-EMF artar → akım azalır → tork düşer.','Mekanik modeldeki Kd sönümdür, PID’deki Kd değildir.']},
'11.mbd':{w:['MBD','Simulink','MIL','SIL','HIL','ISO 26262'],a:[
`Yeni bir fren yazılımı yazdın. İlk denemeyi gerçek arabada, gerçek sürücüyle yapar mısın? Hayır.

Önce bilgisayarda **sahte bir araba** kurarsın. Yazılımı o sahte arabada denersin. Çarparsa kimseye bir şey olmaz, düzeltir tekrar denersin. Bu yaklaşımın adı **Model-Based Design** (MBD).`,
`Bir kazancı daha var: kontrol fikrini Simulink’te kutularla çizince, araç C kodunu **kendisi yazar**. Elle yazarken unutulan noktalı virgül, taşan değişken gibi hatalar azalır.

Notlardaki **traceability** de şu demek: “Bu kod satırı neden var?” diye sorulduğunda geriye doğru gidip hangi isteği karşıladığını gösterebilmek.`],
y:{4:'Üç provada **gerçek olan parça** artıyor. MIL: hepsi kâğıt üstünde. SIL: kod gerçek, gerisi sahte. HIL: ECU kutusu gerçek, araba sahte. Tiyatroda önce metin okunur, sonra sahnede kostümsüz, sonra kostümlü prova yapılır.'},
o:['MBD: çiz, dene, kodu araca yazdır, doğrula.','MIL = model, SIL = üretilen kod, HIL = gerçek ECU.','Hata erken bulunursa ucuzdur.']},
'11.bldc':{w:['BLDC','rotor','stator','commutation','Hall sensörü'],a:[
`İki mıknatısı yaklaştırınca birbirini çeker. Dönebilen bir mıknatısın yanında, çekildiği noktayı sürekli **ileri kaydırırsan** mıknatıs peşinden döner durur. Elektrik motorunun bütün fikri bu.

- Dönen mıknatıs: **rotor**
- Çevresinde duran bobinler: **stator**. Bobinden akım geçince mıknatıs gibi davranır.`,
`Çekim noktasını ileri kaydırmak için akımı bir bobinden ötekine geçiririz. Bu geçişin adı **commutation**.

Eski motorlarda bunu kömür fırçalar yapardı; sürtünür, aşınırdı. **BLDC** (brushless = fırçasız) motorda geçişi **yazılım** yapar. Bunun için rotorun nerede olduğunu bilmesi gerekir; onu da **Hall sensörü** söyler.`],
y:{3:'Rotor tam alanla aynı hizaya gelince çekilecek yer kalmaz, kuvvet sıfırlanır. Yan duruyorsa (90°) en kuvvetli çekilir. Bu yüzden alan hep bir adım önde olmalı.',4:'Üç bobinden ikisine akım ver, biri dinlensin. Hangi ikisi? Rotorun yerine göre. Altı farklı seçenek var, sırayla hepsini gez: bir tur.',7:'Bu, Ders 10’daki geri besleme çemberinin aynısı. Tek fark: plant artık motor, ölçülen şey devir.'},
o:['Alan rotorun hep önünde olmalı. Tork ∝ sin θ.','Commutation durursa motor titreyip kilitlenir ve ısınır.','Üst ve alt anahtar birlikte açılırsa kısa devre: **shoot-through**.','İşlemci adım adım çalıştığı için PI **ayrık** (discrete) olmalı.']},
'11.buck':{w:['buck converter','System Basis Chip','duty cycle','gerilim'],a:[
`Akü 12 volt veriyor ama işlemcinin çekirdeği yalnızca 1,3 volt ister. Fazlası onu yakar. Gerilimi **düşürmek** gerekiyor.

Kolay yol: fazlasını dirençte ısı yapıp atmak. Çalışır ama enerji boşa gider ve kart ısınır.

Akıllı yol: anahtarı çok hızlı açıp kapatmak. Zamanın dörtte birinde açıksa çıkış ortalama dörtte bir olur. Bu devreye **buck converter** denir.`,
`Ne kadar süre açık kalacağı **duty** oranıdır:

**çıkış ≈ duty × giriş**

5 volttan 1,3 volt: duty = 1,3 / 5 = 0,26, yani **%26**. Bütün hesap bu.`],
y:{1:'**System Basis Chip**, karttaki güç dağıtıcısı. Tek çip, farklı müşterilere farklı gerilim hazırlar. (Ders 6’daki dış watchdog da genelde bunun içindedir.)'},
o:['V_out ≈ D × V_in.','Çekirdek çok akım çeker; lineer regülatör ısınır, buck ısınmaz.','5 V pinlere, 3,3 V belleğe, 1,3 V çekirdeğe.']},
'11.pwm':{w:['PWM','gate driver','inverter','akım'],a:[
`İşlemcinin bir bacağı en fazla 20 mA verebilir; küçük bir LED’i ancak yakar. Motor ise yüzlerce kat fazlasını ister.

Çözüm bir emir zinciri: işlemci **fısıldar** (“aç”), **gate driver** bunu bağırarak tekrarlar, **inverter** denen güçlü anahtarlar aküden motora giden büyük akımı açar.

İşlemci gücü taşımaz, yalnızca **ne zaman** açılacağını söyler.`],
y:{4:'Simulink’teki çizimden çipteki gerçek pine giden yol: kutuları çiz → C koduna çevir → MPLAB’da derle → B kapısının 4 numaralı bacağında (RB4) sinyali izle.'},
o:['MCU ≈ 20 mA; motoru süremez.','MCU → gate driver → inverter → motor.','Motorun bobini akımı yumuşatır (low-pass filter).','Çip değişince yalnızca çipe özel bloklar değişir.']},
'12.v48':{w:['DC-DC converter','buck converter','inverter','akım','ASW','BSW'],a:[
`Güç = gerilim × akım. Aynı gücü taşımanın iki yolu var: düşük gerilim ve **yüksek akım**, ya da yüksek gerilim ve **düşük akım**.

Yüksek akım kalın ve ağır kablo ister. Klima kompresörü gibi güçlü parçaları 48 V’a bağlarsan akım dörtte bire iner, kablo incelir. Yeni araçlardaki 48 voltun sebebi bu.`,
`Ama radyo, lambalar, ECU’lar hâlâ 12 volt ister. Hepsini baştan tasarlamak yerine 48’i 12’ye indiren bir kutu koyarız: **DC-DC converter**.

Bu dersin tamamı o kutunun **yazılımını** anlatıyor. Ders 8’deki katmanlar (ASW, RTE, BSW) burada gerçek bir işte kullanılıyor.`],
y:{4:'Üstteki anahtar açıkken 48 V geçer, alttaki açıkken 0 V. Dörtte bir süre üst, dörtte üç süre alt: ortalama 12 V. Bobin ve kondansatör (LC) bu aç-kapayı düz bir gerilime çevirir.'},
o:['Güçlü yükler 48 V, elektronik 12 V.','DC-DC converter 48’i 12’ye indirir.','D = 12 / 48 = %25. Giriş düşerse duty artar.']},
'12.kontrol':{w:['ADC','duty cycle','gerilim bölücü','setpoint'],a:[
`Çıkışın hep 12 V kalması lazım. Ama farları açınca yük artar, gerilim biraz düşer. Kim düzeltecek?

Yazılım. Ders 10’daki çemberin aynısı: **ölç → 12 ile karşılaştır → duty’yi değiştir**. Az mı? Üst anahtarı biraz daha uzun aç. Fazla mı? Kısalt.`,
`Ölçerken bir engel var: ADC bacağı 5 volttan fazlasına dayanamaz, biz 12 ölçeceğiz.

İki dirençle gerilimi önce dörtte bire indiririz: 12 → 3 V. Bu devreye **gerilim bölücü** (voltage divider) denir.

Ama dikkat: ADC artık 3 V görüyor. Yazılım bunu 4 ile çarpmayı **unutursa** çıkışı 3 V sanır.`],
y:{4:'Yolu iki yönde de bil. Gerçek dünya → bölücü (÷4) → ADC sayısı. Yazılım: ADC sayısı → volt → (×4) → gerçek gerilim.'},
o:['Az ise duty artar, fazla ise azalır.','12 V doğrudan ADC’ye bağlanmaz; bölücü gerekir.','Bölücüyü yazılımda telafi et, yoksa çıkış 45 V’a fırlar.']},
'12.model':{w:['Simulink','PID','wind-up','duty cycle'],a:[
`Bilgisayardaki modelde iki şey var: **yazılım** (12 V’u tutan kontrol) ve **sahte devre** (akü, bobin, yük). Sahte devre yalnızca deneme içindir.

Çipe yükleyeceğimiz kod sadece yazılım kısmıdır. Bobinin kodu olmaz; bobin gerçek hayatta kartın üstünde durur.

Bu yüzden kod üretmeden önce modeli temizleriz.`],
y:{0:'Beş adımın özü: önce sahte dünyada dene, sonra yalnızca **karar veren** kısmın kodunu ürettir, onu donanıma dokunan katmanlarla (RTE, BSW) birleştir, yine dene.',3:'Her satırın arkasında tek soru var: “Bu, çipin **içinde** mi çalışacak?” Hayırsa çıkar. Evetse işlemcinin anlayacağı biçime getir.'},
o:['Yalnızca kontrol kısmının kodu üretilir.','Continuous PID → **discrete PI**, çünkü çip adım adım çalışır.','Duty 0,01–0,95 ile sınırlanır, integral şişmesi önlenir.','Tek projede tek [[main()]] olur.']},
'12.zincir':{w:['ASW','RTE','BSW','MCAL','interrupt'],a:[
`Zil her 10 mikrosaniyede bir çalıyor. Her çalışta aynı iş: ölç, hesapla, uygula. Ama bu işi **üç ayrı ekip** paylaşıyor:

- **ASW:** hesabı yapar. “Duty %27 olsun.” Çipi tanımaz.
- **BSW:** çipe dokunur. ADC’yi okur, PWM’i ayarlar. Neden yaptığını bilmez.
- **RTE:** ikisi arasında mesaj taşır.`,
`Neden doğrudan konuşmuyorlar? Hesabı yapan kod, ADC’nin adını bilirse o çipe **yapışır**. Yarın çip değişince hesap kodu da değişmek zorunda kalır.

İki yeni isim: **SchM** zili dinleyip sırayı başlatandır. **IoHwAb** ise sayıyı volta çevirendir (ADC 2457 → 12 V).`],
y:{2:'Altı adımı üç kelimeye indir: **ölç** (ilk iki), **hesapla** (ortadaki iki), **uygula** (son iki). Aradaki bütün geçişler RTE üzerinden.'},
o:['Timer → SchM → ölç → ASW hesaplar → uygula.','ASW yalnızca RTE’yi tanır.','Katman atlarsan: taşınamaz, donanımsız test edilemez.']},
'12.test':{w:['debugger','PWM','ADC'],a:[
`Kart henüz elinde değil ama yazılımı denemek istiyorsun. MPLAB’ın **simülatörü** bilgisayarda sahte bir çip çalıştırır.

Sahte çipin ölçecek gerçek gerilimi yok. O yüzden ona sen söylersin: “AN0 bacağında 500 mV varmış gibi davran.” Buna **stimulus** denir. Sonra PWM çıkışlarının nasıl değiştiğini grafikte izlersin.`],
y:{0:'Projeyi aç → sahte gerilimi seç → uygula (Fire) → durdur → grafiğe bak. Beklenen sonuçla aynı mı?'},
o:['Stimulus = sahte giriş, Logic Analyzer = çıkışı izle.','PWM1H ve PWM1L birbirinin tersi olmalı.','0,5 V × 4 = 2 V < 12 V → duty üst sınıra gider.']},
'14.kavram':{w:['hazard','risk','mitigation','functional safety','ECC'],a:[
`Bütün elektronikler bir gün bozulur. Telefonunun bozulması can sıkar. Arabanın freninin bozulması can alır.

Fonksiyonel güvenlik “hiç bozulmasın” demez, çünkü bu imkânsız. Şunu sorar: **bozulduğunda ne olacak?** Kimseye zarar vermeden bozulmasını nasıl sağlarız?`,
`Beş kelimeyi tek bir hikâyeyle öğren. Evde **köpek** var:

- **Hazard:** köpeğin kendisi (zararın kaynağı)
- **Risk:** ısırma olasılığı × ne kadar kötü ısıracağı
- **Mitigation:** tasma takmak (önlem)
- **Residual risk:** tasmanın kopma ihtimali (kalan)
- **Safety:** kalan riskin herkesçe kabul edilir olması`],
y:{1:'Aynı kelimelerin gemi hikâyesi: buzdağı duruyor (hazard), gemi çarpabilir (risk), gözcü koyduk (mitigation), gece gözcü göremeyebilir (residual risk).',3:'Bellekteki bir 0 kendi kendine 1 olabilir. ECC, Ders 7’deki CRC’nin akrabası: fazladan birkaç bit saklar. Ama yalnızca fark etmez, bozulan biti **bulup düzeltir**.'},
o:['Hazard = kaynak. Risk = olasılık × şiddet.','Mitigation = önlem, residual = kalan.','Safety “sıfır risk” değil, **kabul edilebilir** risk.','Koruyucunun bozulduğunu fark etmek = functional safety.']},
'14.iso':{w:['ISO 26262','ASIL','QM','HIL'],a:[
`Radyonun bozulması ile frenin bozulması aynı ciddiyette değil. Radyoya da fren kadar test yapsan araba kimsenin alamayacağı fiyata çıkar.

Bu yüzden her tehlikeye bir **not** verilir: **ASIL**. A en hafif, **D en ağır**. Nota göre ne kadar önlem alacağın belli olur. Güvenlikle ilgisi olmayana **QM** (normal kalite yeter) denir.`,
`Notu üç soru belirler:

- **S**everity: olursa ne kadar ağır yaralar? (0–3)
- **E**xposure: o durum ne sıklıkta yaşanıyor? (0–4)
- **C**ontrollability: sürücü toparlayabilir mi? Sayı büyüdükçe **zorlaşır** (0–3)

Otoyolda fren tutmuyor: ağır (S3), otoyol sık (E4), toparlanamaz (C3) → D.`],
y:{1:'V’nin sol kolundan inerken “ne istiyoruz?”u ayrıntılandırırsın. Sağ kolundan çıkarken her basamağı karşısındakiyle test edersin. Yani her isteğin bir testi vardır.',3:'Yukarıdan aşağı aynı istek giderek somutlaşıyor. “Tehlikeli olmasın” → “algıla ve kapat” → “şu devre kapatsın” → “şu kod kapatsın”.',7:'10-9-8-7 → D-C-B-A. Tek ezberin bu. Soruda S, E, C verilmezse sen seçersin; seçtiğin sayıyı bir cümleyle savun.'},
o:['S + E + C: 10 D, 9 C, 8 B, 7 A, altı QM.','D en sıkı.','Koruma hem donanımda hem yazılımda olsun; biri donarsa öteki kapatır.','V-model: her gereksinimin karşısında bir test var.']},
'14.ariza':{w:['fault','FTTI','safe state','malloc','debounce'],a:[
`Üç kelime günlük konuşmada aynı, sınavda **farklı**. Bir hastalık gibi düşün:

- **Fault:** virüs vücuda girdi. Bir şey bozuk ama belirti yok.
- **Error:** ateşin çıktı. Artık değerler yanlış.
- **Failure:** yataktan kalkamıyorsun. İşini yapamıyorsun.

Amaç, ilk adımda yakalayıp üçüncüye varmasını engellemek.`,
`İki soru dersin geri kalanını özetler:

1. **Ne kadar sürem var?** Arıza ile yaralanma arasındaki süre: **FTTI**. Fark etme + tepki bundan kısa olmalı.
2. **Nereye kaçacağım?** Bozulunca geçilecek zararsız durum: **safe state**. Frende başka, kamerada başka, radyoda başkadır.`],
y:{5:'Örnek: FTTI 100 ms. Arızayı 40 ms’de fark ettin, 30 ms’de kapattın. 40 + 30 = 70 ≤ 100. Güvenli.',8:'Tabloyu ezberleme, her satırda şunu sor: “Bozulduğunda **en az zararlı** hâl hangisi?” Silecek için durmak değil silmeye devam etmek; radyo için susmak ya da bağırmak değil orta ses.',12:'Tehlikeli olan, mesaj geldiği anda depodan yer istiyor. Güvenli olan, yerini baştan ayırmış. Mesaj zaten en fazla 8 bayt.'},
o:['Fault → error → failure. Erken yakala.','Systematic = tasarım hatası, hepsinde var. Random = zamanla bozulan donanım.','**Algılama + tepki ≤ FTTI.**','Safe state yalan söylemez: donmuş görüntü yerine siyah ekran.','Çalışırken malloc yok, static dizi var.']},
'14.tasarim':{w:['safe state','lock-step','redundancy','static'],a:[
`“Araba kendi kendine fren yapmasın.” Güzel bir istek ama programcı bununla ne yazacak? İstek adım adım **ölçülebilir** hâle getirilir:

1. **Safety goal:** aniden fren yapmasın.
2. **FSR** (*ne* yapılmalı): mantıksız fren isteği fark edilsin.
3. **TSR** (*nasıl*): iki pedal sensörü karşılaştırılsın, %10’dan çok ayrılırlarsa **10 ms** içinde yakalansın.

İçinde **sayı** varsa TSR’dir. Sayı varsa test edebilirsin.`,
`Neden iki sensör? Tek saatin varsa bozulduğunu anlayamazsın. İki saatin varsa ve farklı gösteriyorlarsa birinin bozuk olduğu **kesin**. Buna **redundancy** (yedeklilik) denir.

Aynı fikrin işlemcideki hâli **lock-step**: iki çekirdek aynı hesabı yapar, sonuçlar farklıysa biri bozulmuştur.`],
y:{2:'Kod “fark var mı?” diye her milisaniyede bakıyor. Bir kez görmek yetmez (gürültü olabilir). **10 kez üst üste** görürse freni güvenli duruma alıyor. Arada bir düzgün ölçüm gelirse sayaç sıfırlanıyor.',8:'Uyuşmazlık anında sıra: önce hareketi durdur (tork 0), sonra enerjiyi kes, en son herkese haber ver.'},
o:['FSR = ne, TSR = nasıl ve **kaç ms**.','Kalıp: static sayaç → fark büyükse artır → eşikte safe state → düzelince sıfırla.','Lock-step rastgele donanım hatasını yakalar, yazılım hatasını yakalayamaz.']},
'14.diag':{w:['BIST','CRC','loopback','NTC','watchdog','volatile'],a:[
`Doktora gitmeden önce tansiyonunu ölçersin. ECU da kendini ölçer: her açılışta küçük sınavlar yapar. “3 × 7 + 5 = 26 bulabiliyor muyum? Programım bozulmuş mu? Hattım çalışıyor mu?” Buna **BIST** (kendi kendini test) denir.`,
`Sensör kablosu koparsa ne olur? Çoğu zaman hata mesajı gelmez, yalnızca **saçma bir sayı** gelir: 0 V ya da 5 V.

Çare kolay: sağlam sensörün hiç vermeyeceği değerleri arıza say. Sağlam pedal hep 0,5–4,5 V arasındaysa, 0,1 V gördüğünde “pedala basılmıyor” değil “**kablo kopuk**” demelisin.`],
y:{3:'Tehlike şurada: ısınmayı engelleyen sensör koptuğunda yazılım “hava buz gibi” sanıyor ve hiç kapatmıyor. Yani koruma tam lazımken susuyor.',7:'Her testin kalıbı aynı: **bilinen** bir şeyi sına, beklenen çıkmazsa [[return false]]. Hepsi geçerse [[return true]].',9:'Dört hamle: “geçen sefer köpek mi ısırdı?” diye bak, bayrağı temizle, köpeği uyandır, sonsuza dek besle.'},
o:['Sınırın dışındaki ölçüm = kopuk ya da kısa devre.','BIST: bilinen sonucu sına, tutmazsa false.','Flash → CRC, UART/CAN → loopback, ADC → bandgap.','Watchdog donmayı yakalar, yanlış hesabı yakalayamaz.']},
'14.dem':{w:['DTC','DEM','DCM','FIM','UDS','freeze frame','NVM'],a:[
`Arabanda motor lambası yandı. Ustaya gittin, küçük bir cihaz taktı ve “P0301” okudu. O kod nereden geldi?

ECU arızayı gördüğü anda **kaydetti**. O koda **DTC** denir. Kayıt kontağı kapatınca silinmeyen bellekte durur, usta aylar sonra bile okuyabilir.`,
`Bu işi paylaşan dört görevli var:

- **DEM:** arızaya karar verir ve kaydeder. (E = Event, olay)
- **DCM:** ustanın cihazıyla konuşur. (C = Communication, iletişim)
- **FIM:** arıza varken bazı işlevleri yasaklar. (I = Inhibition, yasaklama)
- **NvM:** kaydı kalıcı bellekte saklar.

Ortadaki harfe bak, görevi hatırla.`],
y:{4:'Arıza bir kez görünce inanmıyor; her kötü ölçümde sayacı bir artırıyor, iyi ölçümde bir azaltıyor. Sayaç eşiğe ulaşırsa DTC yazılıyor. Sonra FIM bakıyor: DTC varsa fanı yasakla, yedek pompaya izin ver.',6:'Usta soruyor, DCM kapıda karşılıyor, içeriden cevabı alıp geri veriyor. Usta yanlış bir şey sorarsa DCM “olmaz” der (NRC, negative response).'},
o:['DEM kaydeder, DCM konuşur, FIM yasaklar, NvM saklar.','DTC = ne bozuldu. Freeze frame = o anda durum neydi.','Tek ölçümle karar verme: debounce sayacı.','OBD-II emisyon ve yoldaki araç; UDS her şey, yazılım yükleme dahil.']}
});
/* Kutulara ayırma oyunlarında her kutunun kuralı: yanlış da doğru da olsa sebep görünsün */
(()=>{const R={
'4.tip':['0–255 arası ve eksi yok: tek bayt yeter.','Eksi olabiliyor ama ±32 767’yi geçmiyor.','65 535’i aşıyor, 32 bit gerekir.'],
'4.omur':['Fonksiyon bitince değeri silinmesin.','Interrupt gibi biri arkadan değiştiriyor, hep yeniden oku.','Program boyunca değişmesin.','Aslı başka dosyada tanımlı.'],
'4.fonk':['Fonksiyon yalnızca okuyacak, kopya yeter.','Fonksiyonun asıl değişkeni değiştirmesi gerekiyor.'],
'5.pointer':['x’in içindeki değer.','x’in adresi, yani p’nin içinde yazan.','p de bir kutu; bu onun kendi adresi.'],
'5.bellek':['Fonksiyonun geçici değişkenleri; fonksiyon bitince silinir.','malloc ile istenen yer; free ile geri verilir.','Program boyunca yaşayanlar: global ve static.','Program kodu ve değişmeyen veriler.'],
'5.struct':['Elinde struct’ın kendisi var.','Elinde yalnızca adresi (pointer) var.'],
'6.gpio':['Yön: giriş mi, çıkış mı?','Analog mu, dijital mi?','Çıkışa değer yazmak.','Girişteki değeri okumak.'],
'6.isr':['Kısa ve hemen biter.','Uzun sürer ya da bekletir; main’in işi.'],
'6.wdt':['Program ilerleyemez, watchdog beslenemez.','Program yürümeye devam eder (sonuç yanlış olsa bile).'],
'7.harita':['Çok yavaş cihaz, yalnızca iki tel.','Kart içinde çok hızlı veri.','İki cihaz, basit bağlantı.','Araç boyunca çok ECU.'],
'8.katman':['Çipin register’larına dokunuyor.','Hangi sensör hangi bacakta, onu biliyor.','SWC’nin tek konuşabildiği kapı.'],
'9.suspend':['Bir şey bekliyor; olay gelince ya da süre dolunca kendi uyanır.','Biri dondurdu; yalnızca vTaskResume çözer.'],
'9.sem':['Ortak bir şeyi koruyor: aynı anda tek kişi.','Yalnızca haber veriyor: “oldu!”','Bir değeri taşıyor.'],
'10.pid':['Şu anki hataya sertçe tepki.','Geçmiş hataların toplamı.','Hatanın değişim hızı.'],
'11.mbd':['Hepsi model: kontrol fikri sınanır.','Üretilen C kodu sınanır.','Gerçek ECU sınanır.'],
'12.v48':['Çok güç çeken yük.','Düşük güçlü elektronik.'],
'12.zincir':['Karar verir, donanımı bilmez.','Yalnızca taşır.','Donanıma dokunur ya da sayıyı volta çevirir.'],
'14.kavram':['Zararın kaynağı olan şey.','Olasılık × sonucun ağırlığı.','Alınan önlem.','Önlemden sonra kalan.'],
'14.ariza':['Tasarım ya da kod hatası: her üründe aynısı var.','Zamanla ya da rastgele bozulan donanım.'],
'14.dem':['Arızaya karar verir ve kaydeder.','Dışarıdaki cihazla konuşur.','Arıza varken işlevi yasaklar.','Kontak kapansa da saklar.'],
'heap':['Ayrılan yer geri verilmedi.','Geri verilmiş yere hâlâ dokunuluyor.','malloc başarısız oldu ama kontrol edilmedi.'],
'uart':['Önceki bayt gitmeden yenisi yazılmasın.','İki taraf aynı tempoda olsun.','Modül açık değilse hiçbir şey gitmez.'],
'rtos':['Ortak kaynağı koruyan.','Veri taşıyan.','Haber veren.']};
for(const L of [...EE.lessons,...EE.labs])for(const s of L.sec||[L])for(const b of s.b||[])if(b.sort&&!b.r){const r=R[L.sec?L.id+'.'+s.id:L.id];if(r&&r.length===b.b.length)b.r=r;else console.error('kural yok',L.id,s.id,b.sort)}})();
