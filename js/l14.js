EE.lessons.push({id:14,w:'w14',title:'Fonksiyonel güvenlik',sub:'“All electronics will fail.” Bozulduğunda kimseye zarar vermesin.',sec:[
{id:'kavram',t:'Hazard, risk, mitigation',h:'Buzdağını görmek yetmiyor.',r:'L14 s.2–7',b:[
{big:'All electronics can fail. All electronics **will** fail.',x:'Dersin ilk cümlesi. Mesele yalnızca ne zaman ve hangi olasılıkla.'},
{flow:[['Hazard','Zararın **kaynağı**. Buzdağı.'],['Risk','Olasılık × şiddet. Geminin ona çarpması.'],['Mitigation','Alınan önlem. Kırmızı bayrak, gözcü.'],['Residual risk','Önlemden sonra kalan. Gece bayrak görünmez.'],['Tolerable risk','Toplumun kabul ettiği kadarı.'],['Safety','Kabul **edilemez** riskten arınmış olmak. “Sıfır risk” değil.']]},
{sort:'E-bisiklet bataryası. Hangisi ne?',b:['Hazard','Risk','Mitigation','Residual risk'],i:[['Lityum batarya paketi',0],['Şarjda alev alma olasılığı ve sonucunun ağırlığı',1],['Isınınca şarjı kesen sıcaklık sensörü',2],['Sensörden daha hızlı ilerleyen iç kısa devre',3]]},
`### Aynı fikir bellekte: ECC

Elektromanyetik gürültü RAM’de bir biti çevirebilir (**bit flip**). ECC fazladan birkaç bit saklayarak hangi bitin bozulduğunu bulur.`,
{w:'ecc'},
{fix:'6. slayta göre ECC tek ve **çift** bit hatasını düzeltir, üçünü düzeltemez. Yaygın ECC’ler çift biti yalnızca algılar; sınavda slayttaki ifadeyi kullan.'},
{key:'Safety feature ile functional safety farkı',why:'Sıcaklık sensörü bir **safety feature**’dır. O sensörün **bozulduğunu fark etmek** functional safety’dir. Yani koruyucunun gerçekten çalıştığından emin olmak.',ex:'Bir hikâye verip hazard, risk, mitigation, residual risk’i ayırmanı ister. Sıra: kaynak → olasılık × şiddet → önlem → kalan.'}
]},
{id:'iso',t:'V-model ve ASIL',h:'Bir arıza ne kadar “kötü”? Bunun notu var.',r:'L14 s.7–12',b:[
`**IEC 61508** ana standarttır. **ISO 26262** onun otomobil için yazılmış çocuğudur. (Diğerleri: 62061 makine, 60335 ev aleti, 61511 proses, 61513 nükleer, 60601 tıp, 62279 demiryolu, ISO 25119 tarım.)`,
{w:'vmodel'},
`### Overcurrent örneği: V’nin iki kolu`,
{flow:[['Safety goal','Converter, aşırı akımda **kontrolsüz çalışmaya devam etmemeli**.'],['System','Algıla, tepki ver, çıkışı kapat.'],['Hardware','Shunt + comparator: **MCU’dan bağımsız** kapatma.'],['Software','ADC ile izle, PWM’i kes, hatayı raporla.'],['Doğrulama','Unit test → integration test → **HIL**.']]},
{key:'Neden hem donanım hem yazılım?',why:'Yazılım donarsa comparator yine kapatır. İki **bağımsız** yol varsa tek arıza sistemi korumasız bırakamaz.',ex:'“Koruma yalnızca yazılımda. MCU kilitlenirse ne olur, nasıl düzeltirsin?”'},
`### ASIL: üç soru

**Severity:** olursa ne kadar ağır? **Exposure:** o durum ne sıklıkta yaşanır? **Controllability:** sürücü kurtarabilir mi?`,
{w:'asil'},
{sol:'Tabloyu ezberleme, topla',txt:`S3 + E4 + C3 = 10 → ASIL ⟦D⟧

S2 + E4 + C3 = 9 → ASIL ⟦C⟧

S3 + E3 + C2 = 8 → ASIL ⟦B⟧

S3 + E1 + C3 = 7 → ASIL ⟦A⟧

S1 + E4 + C1 = 6 → ⟦QM⟧`,n:['En kritik. 10’a ancak üçü de en üstteyken ulaşılır.','Bir kademe eksik, bir harf aşağı.','İki eksik.','Üç eksik.','7’nin altı: normal kalite yönetimi yeter. S0 ise toplamadan doğrudan QM.']},
{img:'14-12',cap:'Slayttaki ASIL tablosu',x:'Toplama kuralı slaytta yazmaz ama tabloyla birebir aynı sonucu verir.\n\nSınavda tabloya da bak, ikisi tutmalı.'},
{mini:'ASIL A mı daha sıkı, D mi?',o:[['A','Notlardaki gibi değil, tersi.'],['D','En çok kritik olan D. Airbag, fren, direksiyon.']],a:1}
]},
{id:'ariza',t:'Fault, error, failure',h:'Bir bit takıldı. Batarya patladı. Arada ne oldu?',r:'L14 s.13–21',b:[
{flow:[['Fault','Anormal durum. Sıcaklık ölçümünde bir bit takılı kaldı.'],['Error','Ölçülen ile gerçek artık farklı. Aşırı ısınma fark edilmiyor.'],['Failure','Görev yerine getirilemiyor. Batarya patlıyor.']]},
{sort:'Systematic mi, random mı?',b:['Systematic','Random hardware'],i:[['Dizi sınırı aşan kod',0,'Tasarım hatası: üretilen her araçta aynısı var.'],['Yıllar sonra çatlayan lehim',1],['Radyasyonla dönen bit',1],['Yanlış yazılmış gereksinim',0]]},
{key:'Functional safety arızayı yok etmez',why:'Hemzemin geçitte bariyerin bozuk olduğunu **bilirsen** dikkatli geçersin. Amaç, tehlikeli arızayı **güvenli arızaya çevirmek**.',ex:'“Does functional safety eliminate faults?” → Hayır.'},
{img:'14-18',cap:'Bozuk bariyer',x:'Bariyer yine bozuk. Ama artık herkes biliyor.\n\nRisk düştü, arıza duruyor.'},
{w:'ftti'},
{key:'FTTI: yaralanmadan önceki süre',why:'**Fault Tolerant Time Interval**: arızadan, güvenli duruma geçmek için son ana kadar geçen süre. Kural: **algılama + tepki ≤ FTTI**.',ex:'Süreleri verip “güvenli mi?” sorar. Topla, karşılaştır, bir cümle yaz.'},
{mini:'FTTI 100 ms. Algılama 60 ms, PWM kapatma 50 ms. Güvenli mi?',o:[['Evet, ikisi de 100’den küçük','Tek tek değil, **toplam** önemli.'],['Hayır, 110 ms','Toplam FTTI’ı aşıyor. Daha hızlı algıla ya da donanımla kapat.']],a:1},
`### Safe state: bozulunca nereye düşsün?`,
{tbl:[['Sistem','Safe state'],['Geri görüş kamerası','Donmuş görüntü değil, **siyah ekran**'],['Silecek','Sürekli silmeye geç'],['ABS','Mekanik frene dön, uyarı ışığı'],['Airbag','Devre dışı ve uyarı ışığı'],['HVAC','Buğu çözme modunda kal'],['Blind spot','Kapalı, ışık sürekli yanık'],['Park freni','25 mph üstünde çalışmasını engelle'],['Radyo','Orta seviyede sabit ses']]},
{key:'Donmuş görüntü neden siyah ekrandan kötü?',why:'Sürücü donmuş görüntüyü canlı sanır ve arkadaki çocuğu görmez. İyi safe state **yalan söylemez**.',ex:'“Bu sistem için safe state öner ve gerekçelendir.”'},
`### malloc neden yasak?`,
{ana:'Otoparka her gelişte boş yer aramak (**malloc**) ile adına ayrılmış yere park etmek (**static**). Birincisi bazen 1, bazen 20 dakika sürer; bazen de hiç yer yoktur.'},
{sol:'CAN alma fonksiyonu: tehlikeliden güvenliye',code:`/* tehlikeli */
void Can_RxCallback(void) {
  uint8_t *rx = malloc(8);
  if (rx != NULL) { /* kopyala */ }
}

/* guvenli */
⟦static⟧ uint8_t canRxBuffer⟦[8]⟧;
void Can_RxCallback(void) { /* canRxBuffer'a kopyala */ }`,n:['Yer, program başlamadan ayrılır ve hep oradadır. Süresi bellidir: **deterministik**.','Klasik CAN mesajı en fazla 8 bayttır. Boyut baştan belli, malloc’a gerek yok.']},
{mini:'Yukarıdaki tehlikeli kodda zamanlama dışında bir hata daha var. Hangisi?',o:[['[[free()]] yok','Her mesajda 8 bayt sızar, heap sonunda dolar.'],['NULL kontrolü yok','Var: [[if (rx != NULL)]].'],['uint8_t CAN’a uymaz','Tam uyar, veri baytlardan oluşur.']],a:0}
]},
{id:'tasarim',t:'Güvenli tasarım',h:'“Aniden fren yapma” cümlesi nasıl koda dönüşür?',r:'L14 s.22–27',b:[
{flow:[['HARA','Tehlikeler bulunur, riskleri notlanır.'],['Safety goal','Araç 80 km/h’de aniden fren yapmamalı.'],['FSR: **ne**','Mantıksız fren isteği algılanıp safe state’e geçilmeli.'],['TSR: **nasıl**','BPP1 ile BPP2 sürekli karşılaştırılmalı; **%10’dan büyük sapma 10 ms içinde** algılanmalı.'],['HSR / SSR','Donanım ve yazılım gereksinimlerine bölünür.']]},
{mini:'“Sensörler arasındaki fark %5’i aşarsa 20 ms içinde algılanmalı.” FSR mi, TSR mi?',o:[['FSR','FSR sayı içermez, yalnızca **ne** yapılacağını söyler.'],['TSR','Eşik ve süre var, yani **test edilebilir**.']],a:1},
{sol:'TSR’yi C’ye çevir',say:'Fonksiyon 1 ms’de bir çağrılıyor. Süre ölçmek için saate değil, **çağrı saymaya** bakıyoruz.',code:`void check_pedal_1ms(int bpp1, int bpp2) {
  ⟦static⟧ uint8_t faultMs = 0;
  if (⟦abs(bpp1 - bpp2)⟧ > 10) {
    ⟦faultMs++;⟧
    if (faultMs ⟦>= 10⟧) {
      enter_safe_state();
    }
  } else {
    ⟦faultMs = 0;⟧
  }
}`,n:['Sayaç bir sonraki çağrıda da yaşamalı. [[static]] olmazsa hep 0’dan başlar ve 10’a hiç ulaşmaz.','Hangisi büyük bilmiyoruz. Fark −30 olsa da sorun var, işareti at.','Bir milisaniye daha hatalı geçti.','10 çağrı = 10 ms. Tek bir gürültülü örnek freni kapatmaz.','Sorun geçtiyse sayacı sıfırla. Yoksa gün boyu dağınık 10 hata birikip sistemi kapatır.']},
`### Örnek: elektronik park freni`,
{w:'epb'},
`Sistem **en yüksek riske** göre tasarlanır: hareket hâlinde 20 km/h üstünde çekilmesi **ASIL C**.`,
{w:'lock'},
{key:'Lock-step neyi yakalar?',why:'İki çekirdek **aynı kodu** çalıştırır, donanım her adımda karşılaştırır. **Rastgele donanım hatasını** yakalar. **Yazılım hatasını yakalamaz**: ikisi de aynı yanlışı yapar.',ex:'“Lock-step var, yine de yanlış tork çıktı. Neden?” → systematic fault.'},
{flow:[['Uyuşmazlık','Comparator iki çekirdeğin farklı olduğunu görür.'],['Torku kes','Motor komutu sıfırlanır.'],['Anahtarları kapat','IGBT/MOSFET driver’ları kapanır.'],['Yüksek gerilimi ayır','Contactor’lar açılır.'],['Haber ver','CAN mesajı ve ikaz lambası.']]}
]},
{id:'diag',t:'Arızayı bulmak',h:'Kopuk kablo kendini nasıl ele verir?',r:'L14 s.28–36',b:[
`Dört iş: **fault detection**, **health monitoring**, **self-diagnosis**, **logging**.`,
{w:'cable'},
{hot:'14-32',cap:'MOSFET’in ateşini ölçmek',pts:[[21,46,'MCU','Orta noktayı ADC ile okur.'],[37,46,'MOSFET','Isınan parça. Slayttaki sınır **150 °C**.'],[72,46,'NTC','Sıcaklık artınca direnci **azalır**. Korunacak parçanın hemen yanına konur.']]},
{sol:'Termometre koparsa ne okunur?',txt:`Rs +5 V tarafında, NTC toprak tarafında. V_o = 5 · R_NTC / (Rs + R_NTC).

Sıcaklık artar → NTC azalır → V_o ⟦azalır⟧.

Kablo kopar → direnç sonsuz → V_o = ⟦5 V⟧.

Yazılım bunu yanlışlıkla ⟦çok soğuk⟧ sanır.`,n:['Payda ve pay birlikte küçülür ama pay daha hızlı.','Akım akmaz, Rs üzerinde gerilim düşmez.','Yüksek V_o = soğuk demekti. Yani koruma tam bozulduğunda susar. Çözüm: 5 V’a çok yakın değeri **arıza** say.']},
{fix:'Önce devreye bak: NTC üstte olsaydı yön tersine dönerdi. Sınavda direncin yerini kontrol etmeden cevap verme.'},
`Isınınca iki seçenek var: **thermal shutdown** (tamamen kapat) ya da **derating** (gücü azalt).

### BIST: ECU sabah kendine bakar`,
{tbl:[['Test','Nasıl?'],['CPU','3 × 7 + 5 hesapla, **26** mı?'],['Flash','**CRC** hesapla, saklananla karşılaştır'],['Clock','PLL lock biti; değilse iç saate geç'],['UART/CAN','**Loopback**: gönderdiğin geri geldi mi?'],['ADC','**Bandgap 1.25 V**’u ölç, bilinen değer'],['Watchdog','Beslenmezse reset']]},
{sol:'Açılış testi',code:`bool startup_bist(void) {
  ⟦volatile⟧ int a = 3, b = 7, c = 5;
  if (a * b + c != ⟦26⟧) return false;

  uint16_t crc = crc_flash(APP_START, APP_LENGTH);
  if (crc ⟦!=⟧ *(const uint16_t *)CRC_ADDRESS) return false;

  uart_loopback_enable();
  uart_send(0x55);
  if (uart_receive() != ⟦0x55⟧) return false;

  return true;
}`,n:['Olmazsa derleyici 26’yı kendisi hesaplayıp yazar ve işlemci hiç sınanmaz.','3 × 7 + 5.','Bir bit bile değiştiyse CRC tutmaz.','Loopback’te gelen, gidenin aynısı olmalı.']},
{w:'wdt'},
{sol:'Watchdog kodu (36. slayt)',code:`int main(void) {
  volatile unsigned wdto_last = ⟦RCONbits.WDTO⟧;
  RCONbits.WDTO = ⟦0⟧;
  RCONbits.⟦SWDTEN⟧ = 1;
  while (1) {
    delay_ms(10);
    ⟦__builtin_clrwdt();⟧
  }
}`,n:['Son reset’in sebebi köpek miydi? Bunu **ilk iş** oku.','Bayrak yapışkandır; elle silmezsen bir sonraki açılışta yanıltır.','Config’de kapalı, yazılımdan açıyoruz.','Köpeği besle. Program bir yerde takılırsa bu satıra gelemez ve reset olur.']},
{key:'Watchdog neyi yakalar?',why:'**Kilitlenmeyi.** Hiç gelmeyen bayrağı bekleyen [[while(flag == 0){}]] gibi. Düzenli çalışan ama **yanlış hesaplayan** yazılımı yakalayamaz.',ex:'“ECU ara sıra donuyor, kontağı kapatıp açınca düzeliyor.” Sebep, çözüm ve üç satır kod.'}
]},
{id:'dem',t:'Arızayı kaydetmek',h:'Servis bilgisayarı arızayı nereden biliyor?',r:'L14 s.37–46',b:[
{ana:'Hastane: **monitor** hemşiredir, belirtiyi bildirir. **DEM** doktordur, teşhisi (DTC) yazar. **NvM** arşivdir. **DCM** danışma bankosu, dışarıya cevap verir. **FIM** “bu hasta koşamaz” yasağıdır.'},
{w:'diag'},
{sort:'Kimin işi?',b:['DEM','DCM','FIM','NvM'],i:[['Pedal hatasını DTC’ye çevirir',0],['Tester isteğini doğrular, gerekirse NRC döner',1],['Arıza varken cruise control’ü yasaklar',2],['Kontak kapansa da kaydı saklar',3],['Tester’a yazılım sürümünü gönderir',1]]},
{key:'DTC, freeze frame, extended data, DID',why:'**DTC:** ne bozuldu. **Freeze frame:** o anda hız, devir, sıcaklık neydi. **Extended data:** kaç kez oldu. **DID:** ECU’daki bir verinin adresi, arıza değil (0xF190 = VIN, 0xF187 = yazılım sürümü).',ex:'“Arıza yalnızca otoyolda oluyor, serviste görünmüyor. Hangi kayıt işe yarar?” → freeze frame.'},
{sol:'DEM ve FIM’in özü',say:'Hocanın DEM_FIM projesindeki fikir: sayaçla karar ver, sonra izinleri ayarla.',code:`static void DEM_Update(bool fault) {
  if (fault) {
    if (g_dem_debounce < 255) ⟦g_dem_debounce++;⟧
    if (!g_dem_active && g_dem_debounce >= ⟦DEM_UP_TH⟧) {
      g_dem_active = 1;
      ⟦g_dtc_active = 1;⟧
    }
  } else {
    if (g_dem_debounce > 0) ⟦g_dem_debounce--;⟧
    if (g_dem_active && g_dem_debounce == 0) {
      g_dem_active = 0;
      g_dtc_active = 0;
    }
  }
}
static void FIM_Evaluate(void) {
  g_allow_fan    = ⟦(g_dtc_active == 0)⟧ ? 1 : 0;
  g_allow_backup = (g_dtc_active == 1) ? 1 : 0;
}`,n:['Her hatalı örnekte bir artır. 255’te durur ki taşıp 0’a dönmesin.','Tek parazitle karar verme: 3 kez üst üste görünce inan.','Arıza kesinleşti, DTC yazılır.','Sağlıklı örnekte geri say.','DTC varsa fan yasak; yedek pompa ise tam tersine **yalnız** DTC varken serbest.']},
{tbl:[['','OBD-II','UDS (ISO 14229)'],['Nerede?','Yoldaki araç','Araç **ve** test masası'],['Ne için?','Emisyon arızaları, RPM, hız','Yazılım güncelleme, security access, ileri tanılama']]},
{flow:[['İstek gelir','Tester “yazılım sürümün ne?” der (0x22, 0xF187).'],['DCM doğrular','Geçerli mi? Değilse NRC.'],['DCM iletir','Sürümü bilen SWC’ye sorar.'],['SWC cevaplar','Veriyi DCM’e verir.'],['DCM gönderir','Positive response olarak tester’a döner.']]}
]}
]});
