EE.lessons.push({id:10,w:'w10',title:'PID ve Simulink',sub:'Geri besleme, üç terim, elle hesap. PID kodu çıkabilir, Simulink’ten kod sorusu çıkmayacak.',sec:[
{id:'loop',t:'Ölçmeden mi, ölçerek mi?',h:'Gözün kapalı duş suyu ayarlayabilir misin?',r:'L10 s.3–6',b:[
{ana:'Musluğu “genelde iyi gelen” yere çevirip altına girmek **open loop**’tur. Elini suya tutup ayarlamak **closed loop**’tur: sonucu ölçer, farkı düzeltirsin.'},
{flow:[['Hedef (y_d)','İstediğin değer. Arabada 90 km/h.'],['Hata (e)','**e = hedef − ölçülen.** 80 ile gidiyorsan hata +10.'],['Controller','Hataya bakıp ne yapılacağına karar verir. Arabada sürücü.'],['Control input (u)','Uygulanan komut. Gaz pedalı kuvveti.'],['Plant','Kontrol edilen şey. Arabanın kendisi.'],['Output (y)','Gerçek sonuç. Sensör ölçer ve başa döner.']]},
{img:'10-6',cap:'Kapalı çevrim',x:'Çıkıştan başa dönen oka bak: **geri besleme** odur.\n\nOpen loop’ta o ok yoktur. Yokuş gelse de gaza aynı basılır, araba yavaşlar.'},
{mini:'Çamaşır makinesi 30 dakika yıkayıp duruyor, kirli mi diye bakmıyor. Hangisi?',o:[['Open loop','Sonuç hiç ölçülmüyor.'],['Closed loop','Olması için kirliliği ölçüp süreyi değiştirmesi gerekirdi.']],a:0},
`### Transfer function: çıkış bölü giriş`,
{sol:'Potansiyometreli açı sensörü',txt:`300° döndüğünde 10 V veriyor. Demek ki TF = 10 / 300 = ⟦0.0333⟧ V/°.

Şaft 120° ise çıkış ⟦4⟧ V.

ADC 2.5 V okuduysa açı ⟦75⟧ derece.`,n:['Her 1 derece için kaç volt? Çıkışı girişe böl.','Girişi biliyorsun: 120 × 0.0333.','Bu sefer çıkışı biliyorsun, tersine git: 2.5 / 0.0333, yani 2.5 × 30.']},
{more:'Geri besleme kazancı nasıl sabitler?',b:['V_out = A(V_in − H·V_out) → **V_out / V_in = A / (1 + HA)**. A çok büyükse sonuç **1/H** olur.',{w:'loopgain'},'A sıcaklıkla kayar ama kazanç yalnızca H’ye bağlı kalır. Aynı fikir PID’de de var: araba değişse bile hız hedefte tutulur.']}
]},
{id:'pid',t:'P, I ve D ne yapar?',h:'Hedefe üç farklı gözle bak: şimdi, geçmiş, gelecek.',r:'L10 s.7–10',b:[
{ana:'Arabayla 90’a çıkıyorsun.\n\n**P** hıza bakar: “10 eksik, o kadar bas.”\n\n**I** hafızadır: “5 dakikadır hep 2 eksik kaldı, biraz daha bas.”\n\n**D** ileriyi görür: “90’a çok hızlı yaklaşıyorsun, ayağını çek.”'},
{tbl:[['Terim','Neye bakar?','Kazandırdığı','Fazlası'],['**P**','Şu anki hata','Hızlı tepki','Salınım'],['**I**','Geçmiş hataların toplamı','Kalıcı hatayı sıfırlar','Overshoot (hedefi aşma)'],['**D**','Hatanın değişim hızı','Frenler, overshoot azalır','Gürültüyü büyütür']]},
{w:'pid'},
{sort:'Belirtinin suçlusu kim?',b:['P','I','D'],i:[['Çıkış 45 yerine 43’te takılıp kalıyor, kapanmıyor',1,'I yok ya da çok küçük: biriken hatayı kapatan odur.'],['Hedefin etrafında sürekli salınıyor',0,'Kp fazla: küçük hataya çok sert basıyor.'],['Sensör gürültüsünde çıkış titriyor',2,'D gürültünün hızlı değişimini “büyük hareket” sanır.'],['Hedefi çok aşıp yavaşça dönüyor',1,'Biriken toplam çok büyümüş.']]},
`### Formülden koda

Sürekli zamandaki **integral**, kodda “hepsini topla”dır. **Türev**, “şimdiki eksi önceki”dir.

u(k) = Kp·e(k) + Ki·Σe·Δt + Kd·(e(k) − e(k−1)) / Δt`,
{sol:'PID fonksiyonu, satır satır',say:'Sınavda yarım verilmesi en olası kodlardan. Her boşluğun sebebi yanında.',code:`float pid_step(float setpoint, float measured) {
  ⟦static⟧ float integral = 0.0f;
  static float prevError = 0.0f;

  float error = ⟦setpoint - measured⟧;
  integral ⟦+=⟧ error * DT;
  float derivative = (error - ⟦prevError⟧) / DT;

  float u = KP * error + KI * integral + KD * derivative;

  ⟦prevError = error;⟧
  return u;
}`,n:['Fonksiyon bitince normal değişken **ölür**. Toplamın bir sonraki çağrıda da durması gerekir, bunu [[static]] sağlar.','Hata her zaman **istenen − ölçülen**. Ters yazarsan yavaşken frene basar.','I terimi toplamdır: eskisinin **üstüne ekle**. [[=]] yazarsan geçmiş silinir.','D “ne kadar değişti?” der. Bunun için bir önceki hatayı bilmesi gerekir.','En sona yazılır. Başa yazarsan fark hep 0 çıkar ve D hiç çalışmaz.']},
{key:'static unutulursa ne olur?',why:'Her çağrıda [[integral]] sıfırdan başlar. I hiç birikmez, kalıcı hata kapanmaz. Kod derlenir, hata mesajı da çıkmaz; bu yüzden güzel bir sınav sorusudur.',ex:'“PID kodu derleniyor ama çıkış hep hedefin 2 birim altında kalıyor. Kodda ne eksik?”'}
]},
{id:'ornek',t:'Tork örneğini elle çöz',h:'5 Nm’den 45 Nm’ye, adım adım.',r:'L10 s.11–21',b:[
`Bir şaftın torkunu **45 Nm**’de tutmak istiyoruz. Başlangıç **5 Nm**. Sürtünme her dakika **3 Nm** çalıyor (disturbance).

Kp = 0.5, Ki = 0.1, Kd = 0.05, adım 1 dakika. Model: **yeni tork = eski tork + u − 3**.`,
{img:'10-12',cap:'Hangi parça nerede?',x:'**Controller** mikrodenetleyicinin içindeki yazılımdır.\n\n**Plant** motor ve inverter’dır, yani dışarıdaki gerçek dünya.'},
{sol:'k = 0 ve k = 1',txt:`e(0) = 45 − 5 = ⟦40⟧, u(0) = 0.5 · 40 = ⟦20⟧

T(1) = 5 + 20 − 3 = ⟦22⟧

e(1) = 45 − 22 = ⟦23⟧

P = 11.5, I = 0.1 · (40 + 23) = ⟦6.3⟧, D = 0.05 · (23 − 40) = ⟦−0.85⟧

T(2) = 22 + 16.95 − 3 = ⟦35.95⟧`,n:['İstenen eksi ölçülen.','Slayt ilk adımda yalnızca P’yi alıyor.','Eski + komut − kayıp.','Hata küçüldü, doğru yoldayız.','I bugüne kadarki **bütün** hataları toplar, yalnızca sonuncuyu değil.','Hata azalıyor, D eksi çıkıp gazı biraz keser.','u(1) = 11.5 + 6.3 − 0.85 = 16.95.']},
{fix:'k = 0’da slayt I terimini (0.1·40 = 4) eklemiyor ama sonraki adımda e(0)’ı toplama katıyor. Benzer soruda slayttaki yolu izle ve varsayımını bir cümleyle yaz.'},
{mini:'k = 2’ye geçelim. T(2) = 35.95. I terimi kaç olur?',o:[['0.905','Bu yalnızca son hatanın onda biri. I hepsini toplar.'],['7.205','0.1 · (40 + 23 + 9.05). Geçmiş hiç unutulmaz.'],['9.05','Bu hatanın kendisi.']],a:1},
{big:'Ki = 0 iken overshoot da yok. O zaman Ki neden var?',x:'Slaytta soru olarak aynen yazıyor. Cevap: gerçek hayatta **sabit hatalar** vardır (sensör ofseti, sürtünme). Hata küçülünce P de küçülür ve bir noktada kaybı ancak karşılar, orada **takılır**. I ise küçük hatayı bile biriktirir ve hedefe iter.'},
{imgs:[['10-20','Ki = 0: hedefin altında takılıyor'],['10-21','Ki = 0.1: 45’e ulaşıyor']]},
{fix:'21. slaytın metninde “Ki = −0.2” yazıyor, başlıkta **Ki = 0.1**. −0.2 yazım hatası gibi duruyor.'}
]},
{id:'simulink',t:'Simulink modelleri',h:'Kod yok. Bloklar ne anlatıyor, ona bak.',r:'L10 s.22–38',nc:1,b:[
`Simulink’te kod yazmak yerine **blok çizer**, bağlar ve çalıştırırsın. Bu bölümden kod değil, “bu model ne yapıyor, neden böyle davranıyor?” gelir.`,
{flow:[['Kaynak','Sine Wave ya da Step: sisteme verilen giriş.'],['Gain','Sinyali sabit sayıyla çarpar. Genlik 2, Gain 4 ise çıkış 8.'],['PID Controller','Hatayı alır, komutu üretir. **Tune** düğmesi kazançları bulmaya yardım eder.'],['Integrator','Hızı konuma, ivmeyi hıza çevirir.'],['Scope','Osiloskop gibi: sinyali çizer.']]},
{img:'10-23',cap:'feedback.slx',x:'Step, PID ve Scope. Çıkış başa dönüyor, yani **closed loop**.\n\nP = 0, I = 1, D = 0: yalnızca integral çalışıyor.'},
`### Electric Power Steering

Direksiyonda sabit tork uygularsan hız bir yerde **sabitlenir**, çünkü sürtünme torku dengeler. Konum ise artmaya devam eder.`,
{img:'10-26',cap:'Direksiyonun hareket denklemi',x:'İki integrator var: ivme → hız → konum.\n\n**J** atalet, **Kd** burada mekanik sönüm (sürtünme).'},
{key:'Buradaki Kd, PID’deki Kd değil',why:'Slayt özellikle uyarıyor. Bu, malzemenin **sönüm katsayısıdır**. PID’deki ise bizim seçtiğimiz türev kazancıdır.',ex:'Doğru/yanlış sorusu için biçilmiş kaftan.'},
{img:'10-29',cap:'Motor denklemi',x:'Motor döndükçe ters yönde gerilim üretir: **back-EMF**.\n\nHız artar → back-EMF artar → akım azalır → tork düşer.'},
{mini:'Motor hızlandı, gerilim aynı. Tork neden düştü?',o:[['Direnç azaldı','R hızla değişmez.'],['Back-EMF akımı kıstı','V − K·ω − R·i: hız büyüyünce akıma kalan gerilim azalır.'],['Integral sıfırlandı','Burada kontrolcü yok, fizik var.']],a:1},
{img:'10-33',cap:'Controlled shaft',x:'PI ile konum kontrolü. Şaft yaklaşık 1.2’ye **overshoot** yapıyor, sonra 1’e oturuyor.'}
]}
]});
