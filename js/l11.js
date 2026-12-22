EE.lessons.push({id:11,w:'w11',nc:1,title:'Model-Based Development',sub:'Kod sorusu yok. Neden model, motor nasıl döner, güç nereden gelir?',sec:[
{id:'mbd',t:'Kod yazmak yerine model çizmek',h:'Binayı önce bilgisayarda yık.',r:'L11 s.2',b:[
{ana:'Mimar depremi bilgisayardaki modelde dener, gerçek binada değil. **Model-Based Design** aynısını kontrol yazılımı için yapar.'},
{flow:[['Çiz','Sistem Simulink/Stateflow’da bloklarla çizilir.'],['Dene','Donanım ortada yokken simüle edilir.'],['Kod üret','C kodunu araç yazar, elle yazım hatası azalır.'],['Doğrula','Gereksinimden modele, modelden koda iz sürülür (**traceability**).']]},
{big:'Hata ne kadar erken bulunursa o kadar ucuzdur.',x:'Bütün MBD bunun üzerine kurulu. ISO 26262’ye uymayı da bu yüzden kolaylaştırır: izlenebilirlik hazır, doğrulama erken başlıyor, taşma ve ölü mantık otomatik aranıyor.'},
`### Üç prova: MIL, SIL, HIL`,
{tbl:[['Test','Gerçek olan ne?','Hangi hatayı yakalar?'],['**MIL** Model','Hiçbir şey, hepsi model','Yanlış kontrol fikri'],['**SIL** Software','Üretilen **C kodu**','Veri tipi, taşma'],['**HIL** Hardware','**ECU’nun kendisi**','Zamanlama, pin, donanım']]},
{sort:'Hangi provada yakalanırdı?',b:['MIL','SIL','HIL'],i:[['PI kazançları kötü, model bile salınıyor',0],['Model doğru ama üretilen kodda 16 bit değişken taşıyor',1],['Kod doğru ama gerçek ECU 1 ms’ye yetişemiyor',2],['Aşırı akımı araca zarar vermeden denemek istiyorsun',2,'Gerçek ECU, sahte (simüle) motor.']]},
{key:'Kullanım yerleri',why:'Powertrain kontrolü, ADAS, battery management system. Ortak yanları: denemesi pahalı ya da tehlikeli kontrol sistemleri.',ex:'“Bir BMS geliştireceksiniz. Elle kod yerine MBD’yi savunun.” Üç neden yaz: erken simülasyon, otomatik kod, traceability.'}
]},
{id:'bldc',t:'Fırçasız motor nasıl döner?',h:'Havucu hep bir adım önde tut.',r:'L11 s.3–14',b:[
{ana:'Eşeğin önüne sopayla havuç tutuyorsun. Tam yetişecekken havucu bir adım ileri alırsın. Almazsan eşek durur. Havuç **stator alanı**, eşek **rotor**.'},
{hot:'11-3',cap:'BLDC motorun içi',pts:[[13,77,'Rotor','Dönen parça. Üzerinde sürekli mıknatıs var.'],[19,71,'Stator','Duran parça. Aralarında 120° olan üç bobin (U, V, W) burada.'],[26,65,'Hall sensörü','Rotorun nerede olduğunu söyler. “Sıradaki adıma ne zaman geçeyim?” sorusunun cevabı.']]},
{w:'bldc'},
{key:'Tork ∝ sin(θ)',why:'θ, rotor ile stator alanı arasındaki açı. 90°’de tork en büyük, 0°’de sıfır. Yani rotor havuca yetiştiği an çekilme biter. Alan **sürekli** ilerletilmelidir.',ex:'“Motor bir yerde titreyip kilitleniyor.” → commutation ilerlemiyor. Hall sensörü ya da commutation logic arızası.'},
`### 6-step driving: üç cümlede

1. Akım her an **iki fazdan** geçer, üçüncüsü boştadır.
2. Bu iki fazı değiştirerek alan **6 ayrı yöne** konur.
3. Ne zaman değişeceğini rotor konumu belirler: **Hall sensörü** ya da **back-EMF** ölçümü (sensorless).`,
{img:'11-10',cap:'Altı adımda akımlar',x:'Her fazda akım sırayla artı, sıfır, eksi oluyor.\n\nTurun hiçbir anında üçü birden dolu değil.'},
{mini:'Aynı bacağın üst (AH) ve alt (AL) anahtarı aynı anda açılırsa?',o:[['Motor iki kat hızlanır','Akım motora hiç uğramaz.'],['Akü kısa devre olur','Akım doğrudan toprağa akar: **shoot-through**. Bu yüzden arada dead time bırakılır.']],a:1},
{img:'11-11',cap:'Hız kontrolü',x:'İstenen hız → **PI** → inverter → motor → sensör → başa dön.\n\nPI ve commutation logic mikrodenetleyicinin içindedir.'},
{key:'Neden ayrık (discrete) PI?',why:'Mikrodenetleyici sürekli değil, **belirli aralıklarla** ölçer ve hesaplar. Sürekli zamandaki C(s) kodda var olamaz. Kod üretmeden önce discrete’e çevrilir.',ex:'“Simulink’te continuous PID ile çalışıyordu, koda dönüştürünce sorun çıktı. Neden?”'}
]},
{id:'buck',t:'Çekirdeği kim besliyor?',h:'5 volttan 1.3 volta, ısınmadan.',r:'L11 s.16–18',b:[
{ana:'Suyun basıncını düşürmenin iki yolu var. Vanayı kısıp enerjiyi ısıya çevirmek (**lineer regülatör**) ya da musluğu çok hızlı açıp kapatmak (**buck converter**). İkincisi boşa enerji harcamaz.'},
{img:'11-16',cap:'System Basis Chip ve buck converter',x:'**5 V** → pinler (GPIO)\n\n**3.3 V** → bellekler\n\n**1.3 V** → işlemci çekirdeği, buck converter’dan'},
{key:'Neden çekirdek için buck?',why:'Çekirdek **en çok akımı** çeker. Lineer regülatörde (5 − 1.3) V × akım kadar güç ısı olur. Buck anahtarlama yapar, bu yüzden verimlidir.',ex:'“Kart ısınıyor; 5 V’tan 1.3 V lineer regülatörle üretiliyor. Öneriniz?”'},
{img:'11-17',cap:'BuckConverter.slx',x:'Çekirdek, değeri değişen bir **dirençle** temsil ediliyor.\n\nAmaç: yük birden artınca çıkış gerilimi bozuluyor mu, görmek.'},
{mini:'5 V’tan 1.3 V için duty yaklaşık kaç?',o:[['%26','V_out ≈ D · V_in, 1.3 / 5 = 0.26.'],['%74','Bu kapalı kaldığı süre.'],['%130','Duty %100’ü geçemez; buck yalnızca düşürür.']],a:0}
]},
{id:'pwm',t:'Modelden pine PWM',h:'Pin motoru neden süremez?',r:'L11 s.19–24',b:[
{w:'pwm'},
{flow:[['MCU pini','PWM sinyali. En fazla yaklaşık **20 mA**, yani fısıltı.'],['Gate driver','Fısıltıyı megafona verir: anahtarları açacak gücü sağlar.'],['Inverter','Aküden motora giden büyük akımı açar kapatır.'],['Motor','Bobinleri akımı yumuşatır (**low-pass filter**), kare dalga sinüse benzer.']]},
{img:'11-19',cap:'Zayıf sinyalden güçlü akıma',x:'MCU yalnızca **karar verir**. İşi inverter yapar.'},
`### Modelden pine`,
{flow:[['Blokları kur','Microchip MPLAB blokları Simulink’e eklenir.'],['Modeli çiz','[[pwm_gen.slx]]: PWM üretip **RB4**’e verir.'],['Build','C kodu üretilir.'],['MPLAB’da aç','[[pwm_gen.X]] projesi derlenir.'],['İzle','RB4, Logic Analyzer’da görünür.']]},
{img:'11-20',cap:'Yeşil çerçevedekiler MCU’ya özel',x:'Bu üç blok **ASW değildir**. İşlemciye özel sürücülerdir: hangi çip, hangi derleyici, hangi pin.'},
{mini:'Bu modeli başka marka bir işlemciye taşıyacaksın. Ne değişir?',o:[['Bütün model','Kontrol fikri işlemciden bağımsız.'],['Yalnızca MCU’ya özel bloklar','Sürücü bloklar değişir, algoritma aynı kalır. AUTOSAR’daki katman fikriyle aynı.']],a:1}
]}
]});
