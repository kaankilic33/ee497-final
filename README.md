# EE 497 Final Çalışma Sitesi

EE 497 finaline sıfırdan hazırlanmak için etkileşimli, Türkçe ve İngilizce bir çalışma sitesi. ECU, pin, bit gibi kelimeleri hiç duymamış biri de baştan başlayabilir: her terim ilk geçtiği yerde açıklanır.

### [Siteyi aç: kaankilic33.github.io/ee497-final](https://kaankilic33.github.io/ee497-final/)

Üyelik ya da kurulum yok. Telefonda, tablette ve bilgisayarda çalışır. Dil, sağ üstteki **TR / EN** düğmesinden değişir; ilerlemen iki dilde ortaktır.

**In English:** the whole site is also available in English. [Open the English version](https://kaankilic33.github.io/ee497-final/?lang=en) or use the **TR / EN** switch at the top.

![Ana sayfa](assets/readme/anasayfa.webp)

## Nereden başlamalı?

- **Konuları hiç bilmiyorsan:** [Ders 0: Sıfırdan başla](https://kaankilic33.github.io/ee497-final/#/ders/0) ile başla ve sırayla git.
- **Vaktin azsa:** önce [Soru nereden gelir?](https://kaankilic33.github.io/ee497-final/#/tahmin) sayfasına bak, sonra oradaki sorulara geç.
- **Çalıştıysan:** [deneme sınavı](https://kaankilic33.github.io/ee497-final/#/deneme) çöz.
- **Sınavda yanında bir özet olsun istersen:** [Açık kitap](https://kaankilic33.github.io/ee497-final/#/kitap) sayfasını kullan.

## İçinde ne var?

| Bölüm | İçerik |
|---|---|
| **Dersler** | Hazırlık için Ders 0, sonra Ders 4–12 ve 14. Kart kart ilerler: önce kelimeler, sonra sıfırdan anlatım, sonra ders notundaki hâli ve “Yani?” kutusu. Ders sonlarında kolaydan zora toplam 216 alıştırma |
| **Projeler** | Derste paylaşılan MPLAB projelerinden 14 laboratuvar: kodu adım adım çalıştırıp ne olduğunu görürsün |
| **Sorular** | 49 hikâyeli sınav sorusu, Türkçe ya da İngilizce. **Yardım al** düğmesi C yazarken kodu birlikte kurdurur: önce ne yapılacağını, sonra C'deki kalıbını, en son satırı gösterir ve yazdığını takip eder |
| **Deneme** | 100 puanlık, süreli beş deneme sınavı |
| **Açık kitap** | “Belirti → sebep → çözüm” tablosu, C kalıpları, 152 terimlik sade sözlük, slayt ve proje uyuşmazlıkları |

Her cevaptan sonra, doğru da olsa yanlış da olsa, doğru cevabın sebebi açıklanır. Metinde altı noktalı kelimelere dokununca anlamı açılır.

| Konu anlatımı | C yazarken yardım |
|---|---|
| ![Kart kart ders ekranı](assets/readme/ders.webp) | ![C yazma sorusunda adım adım yardım](assets/readme/soru.webp) |

## Konular

| Ders | Konu | Kod sorusu |
|---|---|---|
| 0 | Sıfırdan başla: ECU, sinyal, sayı sistemleri, çip, ilk kod | Hazırlık |
| 4 | C'ye giriş | Çıkabilir |
| 5 | Diziler, pointer'lar, struct ve union | Çıkabilir |
| 6 | GPIO, ADC, timer, interrupt, watchdog | Çıkabilir |
| 7 | I2C, SPI, UART ve CAN | Çıkabilir |
| 8 | AUTOSAR'a giriş | Yok, sözel |
| 9 | RTOS ve FreeRTOS | Çıkabilir |
| 10 | Kontrol ve PID; sonunda Simulink'e giriş | PID'den çıkabilir, Simulink'ten yok |
| 11 | Model-based design | Yok, sözel |
| 12 | ASW–BSW integration | Yok, sözel |
| 14 | Fonksiyonel güvenlik | Çıkabilir |

“Kod sorusu” sütunu dersin sınav duyurusuna göredir. Ders 2 ve 3 ayrı ders olarak değil, soruların içinde yer alır.

## Bilmen gerekenler

- Bu bir öğrenci çalışmasıdır, resmi ders materyali değildir.
- Sorular ve tahminler gerçek sınavdan alınmadı. Az olası görünen konuları da tamamen atlama.
- C kodları bir derleyicide çalıştırılmadı; sınav kâğıdına yazılacak kalıplar olarak hazırlandı.
- Puanın ve ilerlemen yalnızca kendi tarayıcında saklanır, hiçbir yere gönderilmez. Cihazlar arasında taşınmaz.

Hata bulursan [Issues](https://github.com/kaankilic33/ee497-final/issues) bölümüne yazabilirsin.

## İnternetsiz kullanmak

**Code → Download ZIP** ile indir, zip'i ayıkla ve `index.html` dosyasına çift tıkla.

<details>
<summary>Dosya yapısı</summary>

Düz HTML, CSS ve JavaScript; siteyi açmak için derleme adımı ya da bağımlılık yok. Türkçe bir metin değişirse çevirisi `tools/en.json` dosyasına eklenir ve `python tools/build.py` çalıştırılır.

```
index.html
css/style.css
js/engine.js        alıştırma motoru
js/blocks.js        ders blokları ve puanlama
js/coach.js         C yazma yardımı ve kod okuyucu
js/glossary.js      terim sözlüğü
js/widgets-*.js     etkileşimli modeller
js/l0.js … l14.js   ders içerikleri
js/zero-*.js        sıfırdan anlatım kartları
js/explain-*.js     cevap açıklamaları
js/p*.js            alıştırmalar ve soru tahmini
js/lab.js           proje laboratuvarları
js/exam*.js         sınav soruları ve denemeler
js/book.js          açık kitap verisi
js/app.js           sayfalar ve yönlendirme
js/en/              İngilizce sürüm (tools/build.py üretir, elle düzenlenmez)
tools/              çeviri belleği (en.json) ve üretici betik
assets/slides/      ders notlarından kırpılmış görseller
```

</details>

## Haklar

`assets/slides/` içindeki görseller ve proje laboratuvarlarındaki kodlar EE 497 ders materyallerinden alınmıştır, hakları sahiplerine aittir.
