# EE 497 Final Çalışma Sitesi

EE 497 Embedded Systems finaline sıfırdan hazırlanmak için etkileşimli, Türkçe bir çalışma sitesi. Notları hiç okumamış biri de baştan başlayabilir.

### [Siteyi aç: kaankilic33.github.io/ee497-final](https://kaankilic33.github.io/ee497-final/)

Üyelik ya da kurulum yok. Telefonda, tablette ve bilgisayarda çalışır.

![Ana sayfa](assets/readme/anasayfa.webp)

## Nereden başlamalı?

- **Konuları hiç bilmiyorsan:** [Ders 4: C'ye giriş](https://kaankilic33.github.io/ee497-final/#/ders/4) ile başla ve sırayla git.
- **Vaktin azsa:** önce [Soru nereden gelir?](https://kaankilic33.github.io/ee497-final/#/tahmin) sayfasına bak, sonra oradaki sorulara geç.
- **Çalıştıysan:** [deneme sınavı](https://kaankilic33.github.io/ee497-final/#/deneme) çöz.
- **Sınavda yanında bir özet olsun istersen:** [Açık kitap](https://kaankilic33.github.io/ee497-final/#/kitap) sayfasını kullan.

## İçinde ne var?

| Bölüm | İçerik |
|---|---|
| **Dersler** | Ders 4–12 ve 14. Boşluklar dolu ve sebebiyle gelir, alt konulardan sonra küçük etkinlikler var. Ders sonlarında kolaydan zora toplam 208 alıştırma |
| **Projeler** | Derste paylaşılan MPLAB projelerinden 14 laboratuvar: kodu adım adım çalıştırıp ne olduğunu görürsün |
| **Sorular** | 49 hikâyeli sınav sorusu, Türkçe ya da İngilizce. C yazma sorularında her satırın sebebini anlatan adım adım yardım |
| **Deneme** | 100 puanlık, süreli beş deneme sınavı |
| **Açık kitap** | “Belirti → sebep → çözüm” tablosu, C kalıpları, sözlük, slayt ve proje uyuşmazlıkları |

| Konu anlatımı | Sınav sorusu ve yardım |
|---|---|
| ![Pointer dersi](assets/readme/ders.webp) | ![Hikâyeli sınav sorusu](assets/readme/soru.webp) |

## Konular

| Ders | Konu | Kod sorusu |
|---|---|---|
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

Düz HTML, CSS ve JavaScript; derleme adımı ya da bağımlılık yok.

```
index.html
css/style.css
js/engine.js        alıştırma motoru
js/blocks.js        ders blokları ve puanlama
js/widgets-*.js     etkileşimli modeller
js/l4.js … l14.js   ders içerikleri
js/p*.js            alıştırmalar ve soru tahmini
js/lab.js           proje laboratuvarları
js/exam*.js         sınav soruları ve denemeler
js/book.js          açık kitap verisi
js/app.js           sayfalar ve yönlendirme
assets/slides/      ders notlarından kırpılmış görseller
```

</details>

## Haklar

`assets/slides/` içindeki görseller ve proje laboratuvarlarındaki kodlar EE 497 ders materyallerinden alınmıştır, hakları sahiplerine aittir.
