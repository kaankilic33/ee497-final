/* Ders 0: hiç bilmeyene hazırlık. Notlarda yok; sonraki derslerde geçen temel kelimeleri kurar. */
EE.lessons.push({id:0,w:'w0',title:'Sıfırdan başla',sub:'ECU, pin, bit, register, C… Bütün dersin dili burada kuruluyor.',sec:[
{id:'ecu',t:'Arabanın içindeki küçük bilgisayarlar',h:'Cam düğmesine bastın, cam indi. Arada kim ne yaptı?',r:'',b:[
`Eskiden cam düğmesinin kablosu doğrudan cam motoruna giderdi. Bugün düğme ile motorun arasında küçük bir **bilgisayar** var.

Bu bilgisayarın adı **ECU** (Electronic Control Unit). Avuç içi kadar, kapalı bir kutu. Ekranı, klavyesi yok. Tek bir işi var ve onu yıllarca, durmadan yapıyor.

Böyle “bir aletin içine gömülmüş” bilgisayara **embedded system** denir. Dersin adı da bu.`,
{flow:[['Düğme (sensör)','Sen basınca elektrik sinyali değişir. **Sensör** dünyadaki bir şeyi elektriğe çevirir.'],['ECU düşünür','İçindeki çip sinyali okur ve sorar: “Cam aşağı mı insin? Araya parmak sıkışmış olabilir mi?”'],['Motor döner (aktüatör)','ECU motora elektrik verir. **Aktüatör** elektriği harekete çevirir.']]},
{big:'Her ECU aynı üç şeyi yapar: **oku, karar ver, uygula.**',x:'Fren ECU’su tekerlek hızını okur, kilitlenme var mı diye karar verir, freni bırakır. Klima ECU’su sıcaklığı okur, fanı ayarlar. Bu üçlüyü aklında tut: dersteki bütün örnekler bunun içinde.'},
{sort:'Sensör mü, aktüatör mü?',b:['Sensör (okur)','Aktüatör (yapar)'],r:['Dünyadaki bir şeyi ölçüp ECU’ya bildirir.','ECU’nun emrini harekete, ışığa ya da ısıya çevirir.'],i:[['Yağ sıcaklığını ölçen parça',0],['Silecek motoru',1],['Fren pedalının konumunu ölçen parça',0],['Yakıt püskürten enjektör',1],['Far lambası',1],['Tekerlek hızı ölçer',0]]},
`### Kutunun içinde ne var?

Kutuyu açarsan bir devre kartı görürsün. Kartın ortasında siyah bir **çip** durur: **mikrodenetleyici**, kısaca **MCU**. Senin yazdığın program onun içinde çalışır.

Yani **ECU kutunun tamamı**, **MCU içindeki beyin**.`,
{mini:'“Bu dersin C kodları nerede çalışıyor?” diye sordular. Ne dersin?',o:[['Arabanın ekranındaki tablette','Ekran ayrı bir bilgisayar. Bizim kodumuz küçük çipte.'],['ECU’nun içindeki MCU’da','Kod oraya yüklenir ve kontak açıldıkça çalışır.'],['Sensörün içinde','Sensör yalnızca ölçer ve haber verir.']],a:1},
`### Bir arabada kaç tane var?

Onlarca. Motor, fren, hava yastığı, kapılar… Hepsinin kendi ECU’su var ve birbirleriyle konuşmaları gerekir: fren ECU’su, hızını motor ECU’suna söylemeli.

Bunun için bütün ECU’lar ortak iki tele bağlanır. Bu hattın adı **CAN**. Birisi konuşur, herkes duyar. Ders 7’de ayrıntısını göreceğiz.`
]},
{id:'sinyal',t:'Pin, gerilim, 0 ve 1',h:'Çip butona bastığını nereden anlıyor?',r:'',b:[
`Çipin kenarında ince metal bacaklar vardır. Her birine **pin** denir. Çip dış dünyayı yalnızca bu bacaklardan görür.

Peki neyi görür? **Gerilimi.** Gerilim, elektriği iten kuvvettir; birimi **volt**. Su borusundaki basınç gibi düşün.`,
{big:'Pinde **0 volt** varsa çip **0** görür. **5 volt** (ya da 3,3) varsa **1** görür.',x:'Dijital dünya bu kadar: ya yok ya var. Butona basmak, pindeki gerilimi değiştirmektir.'},
{tbl:[['','Giriş (input)','Çıkış (output)'],['Kim karar verir?','Dışarısı. Çip yalnızca bakar','Çip. Pini 0 ya da 1 yapar'],['Örnek','Buton, sensör','LED, röle, motor sürücüsü'],['Kodda','“Bu pinde ne var?”','“Bu pini 1 yap”']]},
{mini:'LED yakmak istiyorsun. Pin giriş mi olmalı, çıkış mı?',o:[['Giriş','Girişte çip yalnızca dinler, elektrik veremez.'],['Çıkış','Gerilimi çip veriyor, yani çıkış.']],a:1},
`### Peki ya “ne kadar”?

Sıcaklık 0 ya da 1 değildir; 21, 22, 23 diye gider. Böyle ara değerleri olan sinyale **analog** denir.

Çip sayılarla çalıştığı için bu gerilimi sayıya çevirmek gerekir. Bunu çipin içindeki **ADC** yapar: 0 volta 0, 5 volta 1023 der, aradakilere aradaki sayıları verir.`,
{sort:'Dijital mi, analog mu?',b:['Dijital (0 ya da 1)','Analog (ara değerli)'],r:['Yalnızca iki hâli var.','Arada sonsuz değer alabilir, ADC ile ölçülür.'],i:[['Kapı açık mı?',0],['Motor sıcaklığı',1],['Gaz pedalına ne kadar basıldı?',1],['Emniyet kemeri takılı mı?',0],['Akü gerilimi',1]]}
]},
{id:'sayi',t:'Bit, bayt ve 0x… yazan sayılar',h:'0x1F görünce korkma. Bir dakikada okuyacaksın.',r:'',b:[
`Tek bir 0 ya da 1’e **bit** denir. Tek bitle iki şey söylersin: açık ya da kapalı.

Yan yana koyarsan daha çok şey söylersin. 2 bit dört hâl alır: 00, 01, 10, 11. Her yeni bit seçenek sayısını **iki katına** çıkarır.

**8 bit yan yana = 1 bayt.** 2·2·2·2·2·2·2·2 = 256 farklı hâl, yani 0’dan 255’e kadar sayılar.`,
{sol:'İkilik sayıyı oku',say:'Her basamağın bir değeri var. Sağdan sola: 1, 2, 4, 8, 16… Altında 1 yazanları topla.',txt:'Sayı: 0000 1101\n\nBasamak değerleri (sağdan): 1, 2, 4, 8\n\n1 olanlar: ⟦8⟧ + ⟦4⟧ + ⟦1⟧ = ⟦13⟧',n:['Sağdan dördüncü basamakta 1 var; değeri 8.','Üçüncü basamakta 1 var; değeri 4. İkinci basamakta 0 var, onu (2’yi) atla.','En sağdaki basamak hep 1 değerindedir.','8 + 4 + 1.']},
{mini:'0000 0110 kaç eder?',o:[['6','4 + 2 = 6.'],['110','İkilik sayı onluk gibi okunmaz.'],['3','1 olan basamak **sayısı** 2; değerlerini toplaman gerekir.']],a:0},
`### Bitlere numara verelim

En sağdaki bit **0 numaradır**, sola doğru artar: bit 7, 6, 5, 4, 3, 2, 1, **0**.

Saymaya 0’dan başlamak bu derste her yerde var. “3 numaralı bit” sağdan **dördüncü** basamaktır.`,
`### 0x ne demek?

Sekiz tane 0 ve 1 yazmak uzun ve hataya açık. Mühendisler bitleri **dörder dörder** ayırıp her dörtlüye tek işaret verir. Buna **hex** (onaltılık) denir ve başına **0x** konur.

Dört bit 0’dan 15’e kadar gider. 9’dan sonra rakam bittiği için harf kullanılır: A = 10, B = 11, C = 12, D = 13, E = 14, F = 15.`,
{tbl:[['Dört bit','Hex','Onluk'],['0000','0','0'],['0101','5','5'],['1001','9','9'],['1010','A','10'],['1111','F','15']]},
{sol:'0x1F’i çöz',txt:'0x1F → 1 ve F\n\n1 = ⟦0001⟧, F = ⟦1111⟧\n\nYan yana: 0001 1111 = 16 + 8 + 4 + 2 + 1 = ⟦31⟧',n:['Her hex rakamı tam dört bite açılır.','F = 15 = 8+4+2+1, dördü de 1.','1 olan basamakları topladık.']},
{mini:'0xA0 ikilik olarak hangisi?',o:[['1010 0000','A = 1010, 0 = 0000. Yan yana koy, bitti.'],['0000 1010','Bu 0x0A: rakamların yeri değişmiş.'],['1111 0000','Bu 0xF0.']],a:0}
]},
{id:'cip',t:'Çipin içini gezelim',h:'Program nerede duruyor, değişkenler nerede, düğmeler nerede?',r:'',b:[
{ana:'Bir mutfak düşün. **CPU** aşçı. **Flash** raftaki tarif kitabı. **RAM** tezgâhın üstü. **Register** ocağın, fırının düğmeleri. **Clock** aşçıya tempo veren saat.'},
{flow:[['Flash','Programın burada yazılı. Elektrik gitse de silinmez.'],['CPU','Tarifi satır satır okuyup uygular.'],['RAM','Değişkenler burada durur. Elektrik gidince boşalır.'],['Register','Donanımın ayar düğmeleri. Buraya 1 yazarsan bir pin açılır.'],['Clock','Saniyede milyonlarca vuruş. Her vuruşta bir adım ilerlenir.']]},
{sort:'Nerede durur?',b:['Flash','RAM','Register'],r:['Kalıcı bellek: program ve değişmeyen tablolar.','Çalışırken değişen değerler burada.','Donanımı çalıştıran düğmeler.'],i:[['Yazdığın programın kendisi',0],['Şu anki hız değişkeni',1],['Bir pini “çıkış” yapan ayar',2],['Kontak kapanınca silinen sayaç',1],['Timer’ı başlatan bit',2]]},
`### Register: bu dersin kalbi

**Register**, çipin içindeki 8 (ya da 16, 32) bitlik özel bir hücredir. Sıradan bellekten farkı şu: içindeki her bit **gerçek bir şeye bağlıdır**.

Örneğin [[LATB]] adındaki register’da 8 bit var. Her biri B kapısındaki bir pini yönetir. 3 numaralı biti 1 yaparsan 3 numaralı pinde 5 volt olur ve oraya bağlı LED yanar.

Yani “LED’i yak” demek, C’de bir sayının tek bir bitini 1 yapmaktır.`,
{mini:'LATB içindeki 8 bitten yalnızca birini değiştirmek neden önemli?',o:[['Hız kazanmak için','Hızla ilgisi yok.'],['Diğer bitlerde başka cihazlar var','LED’i yakarken farları söndürmek istemezsin. Ders 4’te yalnızca tek bite dokunmayı öğreneceksin.']],a:1},
`### Çipin içindeki yardımcılar

Çipte CPU’dan başka küçük uzmanlar da vardır. Bunlara **çevre birimi** (peripheral) denir:

- **Timer:** sayar, zamanı gelince haber verir.
- **ADC:** gerilimi sayıya çevirir.
- **UART, SPI, I2C, CAN:** başka çiplerle konuşur.
- **Watchdog:** program donarsa çipi yeniden başlatır.

CPU hepsine register’lar üzerinden emir verir.`
]},
{id:'kod',t:'Kod, katman, SWC: kim kimdir?',h:'Notlarda ASW, BSW, RTE, SWC geçiyor. Önce ne işe yaradıklarını gör.',r:'',b:[
`**Program**, çipe verilen emir listesidir. Biz emirleri **C** dilinde yazarız; bir çevirmen program (derleyici) onu 0 ve 1’lere çevirir.

Gömülü bir program hiç bitmez. Kontak açık oldukça aynı turu atar: **oku, karar ver, uygula**, sonra baştan.`,
{sol:'Bütün gömülü programların iskeleti',code:`int main(void) {
  ⟦hazirlik();⟧          // bir kez
  while (1) {          // sonsuza dek
    ⟦sensoru_oku();⟧
    ⟦karar_ver();⟧
    ⟦cikisi_ayarla();⟧
  }
}`,n:['Pinleri ayarla, sayaçları kur. Açılışta yalnızca bir kez çalışır.','Dünyada ne oluyor?','Ne yapmam gerekiyor?','Yap. Sonra [[while (1)]] seni en başa götürür.']},
`### Program büyüyünce ne olur?

Bir arabada 100 milyon satır kod olabilir. Hepsini tek dosyaya yazamazsın. Üstelik çip değişince her şeyi baştan yazmak istemezsin.

Çözüm: kodu **katlara** ayırmak. Üst kat karar verir, alt kat donanıma dokunur.`,
{tbl:[['Kısaltma','Açılımı','Tek cümleyle'],['**ASW**','Application Software','Karar veren üst kat: “fren yapılmalı mı?”'],['**SWC**','Software Component','ASW’nin tek iş yapan bir parçası'],['**RTE**','Runtime Environment','Üst kat ile alt kat arasındaki tek kapı'],['**BSW**','Basic Software','Donanımla uğraşan alt katlar'],['**MCAL**','Microcontroller Abstraction Layer','En alt kat: register’lara dokunan kod']]},
{ana:'Lokanta. Sen (**ASW**) çorba istersin. Garson (**RTE**) siparişi taşır. Mutfak (**BSW**) çorbayı yapar. Ocağın düğmesini çeviren el (**MCAL**) en alttadır. Ocak değişirse senin siparişin değişmez.'},
{mini:'Çip değişti. Hangi katın kodunu değiştirmen gerekir?',o:[['Karar veren üst katı (ASW)','O, çipi hiç tanımaz. Değişmemesi bütün fikrin kendisi.'],['Register’lara dokunan alt katı (MCAL)','Yeni çipin düğmeleri farklı; düğmelere dokunan tek yer burası.']],a:1},
`### “SWC’leri ECU’lara dağıtmak” ne demek?

Diyelim üç yazılım parçan (SWC) var: *radarı oku*, *fren gerekli mi karar ver*, *freni uygula*.

Bunları tek bir kutuya da koyabilirsin, üç ayrı kutuya da. “Hangi parça hangi kutuda çalışacak?” sorusuna cevap vermek **dağıtmak** demektir. Parçaların kodu değişmez; yalnızca oturdukları kutu değişir. Ders 8’de bunu elinle yapacaksın.`
]},
{id:'cevap',t:'Bu sınavda nasıl puan alınır?',h:'Hoca hep aynı biçimde soruyor. Cevabın da hep aynı biçimde olsun.',r:'',b:[
`Sınav açık kitap. Yani tanım ezberlemen beklenmiyor. Beklenen şu: sana **bir şeyin ters gittiği** bir hikâye veriliyor, sen sebebi bulup çözüyorsun.

“Bir uygulamada şu sorun var. Sebebi ne? Nasıl önlenir?”`,
{flow:[['Belirti','Ne görülüyor? “Gösterge 90 km/h’de donmuş.”'],['Sebep','Teknik adıyla: “Alıcı görev sonsuza dek veri bekliyor.”'],['Önlem','Mekanizmanın adı: “Bekleme süresine sınır (timeout) koy.”'],['Neden işe yarar?','Tek cümle: “Veri gelmezse 200 ms’de anlaşılır.”']]},
{sort:'Bu cümle hangi parça?',b:['Belirti','Sebep','Önlem'],r:['Gözle görülen sonuç.','Teknik neden.','Uygulanan çözüm.'],i:[['Silecek açılınca farlar sönüyor',0],['Register’ın sekiz biti birden yazılmış',1],['Yalnızca ilgili biti |= ile değiştir',2],['Motor titreyip duruyor',0],['Bayrak temizlenmemiş, ISR’a tekrar tekrar giriliyor',1],['Döngüye zaman sınırı koy',2]]},
`### İngilizce cevap kalıpları

Sınav İngilizce. Şu dört cümleyi öğren, boşlukları doldur:

1. **The problem is that** … (*Sorun şu:*)
2. **This happens because** … (*Şu yüzden oluyor:*)
3. **To prevent this, we should use** … (*Önlemek için şunu kullanmalıyız:*)
4. **This works because** … (*Bu işe yarar, çünkü:*)`,
{sol:'Örnek: donmuş hız göstergesi',txt:'The problem is that ⟦the display still shows the old speed⟧.\n\nThis happens because ⟦the receiver task waits forever (portMAX_DELAY)⟧.\n\nTo prevent this, we should use ⟦a timeout and a fallback value⟧.\n\nThis works because ⟦the fault is detected after 200 ms⟧.',n:['Belirti: ekranda hâlâ eski hız var.','Sebep, teknik adıyla: alıcı görev sınırsız bekliyor.','Önlem: süre sınırı ve güvenli bir yedek değer.','Neden işe yarar: arıza en geç 200 ms’de fark edilir.']},
{key:'Kod sorularında yarım bırakma',why:'Boş kod sıfır puandır. Emin değilsen bile değişkenleri tanımla, [[if]] iskeletini kur, yanına yorum yaz. Her doğru satır puan getirebilir.',ex:'Kod çıkabilecek yerler: C ve çevre birimleri (4–6), haberleşme (7), FreeRTOS (9), PID (10), fonksiyonel güvenlik (14). Kod çıkmayacaklar: AUTOSAR (8), Simulink’e giriş, MBD (11), ASW–BSW (12).'}
]}
]});
EE.zero({
'0.ecu':{w:['ECU','MCU','sensör','aktüatör'],o:['**ECU** kutudur, **MCU** içindeki çiptir.','Her ECU okur, karar verir, uygular.','**Sensör** ölçer, **aktüatör** hareket ettirir.','ECU’lar birbirleriyle **CAN** hattından konuşur.']},
'0.sinyal':{w:['pin','gerilim','ADC','GPIO'],o:['Pin, çipin dünyaya açılan bacağıdır.','0 volt = 0, 5 volt (ya da 3,3) = 1.','Girişe dışarısı karar verir, çıkışa çip.','Ara değerli (analog) sinyali **ADC** sayıya çevirir.']},
'0.sayi':{w:['bit','bayt','hex'],o:['8 bit = 1 bayt = 0…255.','Bit numaraları **sağdan** ve **0’dan** başlar.','Bir hex rakamı = 4 bit.','0x yalnızca “bu sayı hex” demektir.']},
'0.cip':{w:['CPU','Flash','RAM','register','clock'],o:['Program Flash’ta, değişkenler RAM’de durur.','Register’ın her biti gerçek bir şeye bağlıdır.','LED yakmak = doğru register’ın doğru bitini 1 yapmak.','Timer, ADC, UART gibi yardımcılar CPU’nun yükünü alır.']},
'0.kod':{w:['SWC','ASW','RTE','BSW','MCAL'],o:['Gömülü program bitmez: [[while (1)]].','Üst kat karar verir, alt kat donanıma dokunur.','SWC, uygulamanın tek iş yapan parçasıdır.','Dağıtmak = hangi parça hangi kutuda çalışacak, onu seçmek.']},
'0.cevap':{o:['Belirti → sebep → önlem → neden işe yarar.','Sebebi ve önlemi **teknik adıyla** yaz.','Kod sorusunu boş bırakma, iskeleti kur.']}
});
EE.practice(0,{k:[
{t:'mcq',q:'ECU ile MCU arasındaki fark ne?',o:['ECU kutunun tamamı, MCU içindeki çip','İkisi aynı şey','MCU kutu, ECU içindeki çip','ECU sensör, MCU motor'],a:0,x:{d:'Arabadan söktüğün kapalı kutu **ECU**’dur. Kutuyu açınca karttaki siyah çip **MCU**’dur. Program çipin içinde çalışır; kutudaki öteki parçalar ona elektrik verir ve onu kablolara bağlar.',w:{1:'Günlük konuşmada karışır ama biri kutu, biri çip.',2:'Tam tersi.',3:'Sensör ve motor kutunun dışındadır, kabloyla bağlanır.'},k:'Unit = birim (kutu). Microcontroller = küçük denetleyici çip.'}},
{t:'mcq',q:'1 bayt en fazla hangi sayıyı tutar (eksisiz)?',o:['255','256','8','127'],a:0,x:{d:'8 bit var, her biri 0 ya da 1. Toplam 2⁸ = 256 farklı hâl. İlk hâl 0 olduğu için sonuncusu 255.',w:{1:'256, kaç farklı hâl olduğu. En büyük değer bir eksiği.',2:'8, bit sayısı.',3:'127, eksi sayılar da tutulacaksa üst sınırdır.'},k:'n bit → 0 … 2ⁿ − 1.'}},
{t:'mcq',q:'0000 1001 onluk kaç?',o:['9','1001','2','5'],a:0,x:{d:'Sağdan basamak değerleri 1, 2, 4, 8. 1 olanlar: en sağdaki (1) ve dördüncü (8). 8 + 1 = **9**.',w:{1:'İkilik sayı onluk gibi okunmaz.',2:'2, içindeki 1 sayısı.',3:'5 = 0000 0101 olurdu.'}}}
],o:[
{t:'match',q:'Neyin nerede durduğunu bul.',p:[['Program','Flash'],['Çalışırken değişen değişken','RAM'],['Pinin yön ayarı','Register'],['Gerilimi sayıya çeviren birim','ADC']],x:{m:['Kapatınca silinmesin diye kalıcı bellekte.','Hızlı yazılır, elektrik gidince boşalır.','Donanım ayarları özel hücrelerdedir.','Analog → dijital çevirici.']}},
{t:'mcq',q:'0x2C ikilik olarak hangisi?',o:['0010 1100','0010 1010','1100 0010','0000 0010'],a:0,x:{d:'İki rakamı ayrı ayrı aç: 2 = 0010, C = 12 = 8 + 4 = 1100. Yan yana: **0010 1100**.',w:{1:'1010 = A. Bu 0x2A olurdu.',2:'Rakamların yeri değişmiş: 0xC2.',3:'Yalnızca 2’yi açmışsın, C kaybolmuş.'},k:'Hex → ikilik: her rakamı dört bite aç.'}},
{t:'order',q:'Cam düğmesine bastın. Olanları sırala.',s:['Düğme pindeki gerilimi değiştirir','MCU pini okur','Program karar verir','MCU çıkış pinini 1 yapar','Motor döner, cam iner'],x:{m:['Sensör işini yaptı.','Çip dünyayı pinden görür.','“Aşağı insin, engel yok.”','Emir de bir pinden çıkar.','Aktüatör işini yaptı.'],k:'Oku → karar ver → uygula.'}}
],z:[
{t:'fill',q:'Hikâyedeki soruna kalıpla cevap ver. (Silecek açılınca farlar sönüyor; çünkü [[LATB = 0x10;]] sekiz biti birden yazıyor.)',txt:'Belirti: silecek açılınca ⟦farlar¦farlar sönüyor¦far⟧ sönüyor.\n\nSebep: atama register’ın ⟦8¦sekiz⟧ bitini birden yazıyor.\n\nÖnlem: yalnızca ⟦bir¦tek¦1¦ilgili⟧ biti değiştir.',bw:['Hikâyede gözle görülen sonuç ne?','LATB bir bayt. Kaç bit eder?','Komşu cihazlara dokunmamak için kaç bite dokunmalı?'],x:{d:'0x10 = 0001 0000. Yani bu satır “4. biti 1 yap” demekle kalmaz, **öteki yedi biti de 0 yapar**. Farların biti de o yedinin içinde.',k:'Doğrusu: [[LATB |= (1 << 4);]]. Bu işareti Ders 4’te öğreneceksin.'}},
{t:'mcq',q:'Uygulama kodu, register’lara dokunan koddan neden ayrılır?',o:['Çip değişince uygulamayı baştan yazmamak için','Program daha kısa olsun diye','C öyle istediği için','Elektrik tasarrufu için'],a:0,x:{d:'Register isimleri her çipte farklıdır. Uygulamanın içinde register adı geçerse, çip değiştiğinde uygulamanın tamamını gezmen gerekir. Ayırırsan yalnızca alt katı değiştirirsin.',w:{1:'Katman eklemek kodu genelde uzatır.',2:'C seni zorlamaz, her şeyi tek dosyaya da yazabilirsin.',3:'Tüketimle ilgisi yok.'},k:'Ders 8’in (AUTOSAR) bütün amacı bu tek cümle.'}}
]});
