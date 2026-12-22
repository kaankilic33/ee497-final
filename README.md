# EE 497 Final Çalışma Sitesi

EE 497 Embedded Systems final sınavı için hazırlanmış, etkileşimli Türkçe çalışma sitesi. Kurulum gerektirmez: `index.html` dosyasına çift tıklaman yeterli.

## İçinde ne var?

| Sayfa | İçerik |
|---|---|
| Dersler | C'ye girişten (Ders 4) fonksiyonel güvenliğe (Ders 14) sıfırdan anlatım: 4–12 ve 14. Boşluklar dolu ve sebepli, her durakta küçük bir etkinlik, ders sonunda kolaydan zora toplam 208 alıştırma |
| Projeler | Derste paylaşılan MPLAB projelerinden 14 laboratuvar: kodu satır satır çalıştır, ne olduğunu gör |
| Sorular | 49 hikâyeli sınav sorusu. Kod sorularında adım adım, sebebini anlatan yardım var |
| Soru nereden gelir? | Duyuruya ve notlara göre ders ders tahmin |
| Deneme | 100 puanlık, süreli beş deneme sınavı |
| Açık kitap | “Belirti → sebep → çözüm” tablosu, C kalıpları, sözlük, slayt ve proje uyuşmazlıkları |

Duyuruya göre AUTOSAR, model-based design, ASW–BSW integration ve Simulink'e giriş konularından kod sorusu gelmiyor; sitede bu konular yalnızca sözel sorulur. Ders 2 ve 3 ayrı ders olarak değil, sorular içinde yer alır.

Sorular tahmindir; gerçek sınavdan alınmamıştır. İlerleme yalnızca kendi tarayıcında (localStorage) saklanır, hiçbir yere gönderilmez.

## GitHub Pages’te yayınlama

1. GitHub’da yeni bir depo aç.
2. Bu klasörün **içindeki** her şeyi deponun ana dizinine yükle (`index.html` en üstte olmalı).
3. Depoda **Settings → Pages** bölümünü aç.
4. **Source: Deploy from a branch**, **Branch: main**, klasör: **/ (root)** seç ve kaydet.
5. Birkaç dakika sonra adres aynı sayfada görünür: `https://KULLANICI-ADIN.github.io/DEPO-ADI/`

Derleme adımı ya da bağımlılık yoktur.

## Dosya yapısı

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

## Not

C kodları bir derleyicide çalıştırılmadı; sınav kâğıdına yazılacak kalıplar olarak hazırlandı.

`assets/slides/` içindeki görseller EE 497 ders notlarından alınmıştır ve hakları sahiplerine aittir. Siteyi herkese açık yayınlamadan önce dersin hocasından izin al.
