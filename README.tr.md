[English](README.md) · **Türkçe**

<p align="center">
  <img src="assets/img/duka/logo.svg" alt="duka.tr logosu" width="96" height="96">
</p>

<h1 align="center">duka.tr</h1>

**[duka.tr](https://duka.tr) web sitesinin kaynağı: ana sayfa, ürün sayfaları ve gizlilik politikaları.**

duka.tr, verilerinizi kendi cihazlarınızda tutan sade uygulamalar ve web araçları geliştirir; çoğu açık kaynaktır.
Bu depo, onları tanıtan sitedir. Sitede neyin yer aldığı ve nasıl yazıldığı
[duka.tr kurallarına](https://github.com/duka-tr/.github/blob/main/GUIDELINES.md) göre belirlenir.

Site düz HTML ve CSS'ten oluşur, GitHub Pages ile yayımlanır. Derleme adımı, çatı (framework), dış yazı tipi,
çerez, analiz ya da izleme yoktur.

**Yayında:** [duka.tr](https://duka.tr)

---

## Sayfalar

| Adres | Sayfa |
| --- | --- |
| [`/`](https://duka.tr/) | Ana sayfa: ilkeler ve ürünler, en yenisi üstte |
| [`/duo/`](https://duka.tr/duo/) | [Duo](https://github.com/duka-tr/duo): cihazlarınız arasında dosya ve mesaj paylaşımı, Windows ve Android |
| [`/scan-read/`](https://duka.tr/scan-read/) | [ScanRead](https://github.com/duka-tr/scan-read): Android için cihazda ekran çevirisi |
| [`/keyway/`](https://duka.tr/keyway/) | [KeyWay](https://github.com/duka-tr/keyway): Windows parola kasası (Microsoft Store) |
| [`/diff/`](https://duka.tr/diff/) | [Diff](https://github.com/duka-tr/diff): kendi deposundan yayımlanır |

Her ürünün gizlilik politikası `<ürün>/privacy/` adresindedir. Tam liste için [İngilizce README](README.md#pages).

## Gizlilik

Site, uygulamalarla aynı kurallara uyar: çerez, analiz, izleme pikseli, dış yazı tipi ya da üçüncü taraf betik
yoktur. Her sayfanın İçerik Güvenliği Politikası (CSP) yalnızca duka.tr'nin kendi dosyalarına izin verir.
Tarayıcıda yalnızca **EN / TR** düğmeleriyle seçtiğiniz dil (`duka.lang`) ve tema düğmesiyle seçtiğiniz açık ya da
koyu tema (`duka.theme`) saklanır; düğmelere hiç basmazsanız hiçbir şey saklanmaz.

## Yerelde çalıştırma

Sayfalar kökten başlayan yollar kullanır, bu yüzden depo kökünü HTTP üzerinden sunun:

```sh
python -m http.server 8000
```

Sonra <http://localhost:8000> adresini açın. Dil, tema ve yayımlama ayrıntıları [İngilizce README](README.md)'dedir.

## Destek ve iletişim

- Siteyle ilgili sorunları [Issues](https://github.com/duka-tr/duka-tr.github.io/issues) bölümüne yazın. Bir
  uygulamayla ilgili sorunlar o uygulamanın deposuna yazılır.
- İletişim: [support@duka.tr](mailto:support@duka.tr)

## Katkıda bulunma

Yazım, çeviri ve erişilebilirlik düzeltmeleri pull request olarak memnuniyetle karşılanır. Site bağımlılıksız
kalmalı; görünen her metnin İngilizcesi ve Türkçesi olmalı. Temel kurallar için
[katkı rehberine](https://github.com/duka-tr/.github/blob/main/CONTRIBUTING.md) bakın; güvenlik sorunlarını
[güvenlik politikasında](https://github.com/duka-tr/.github/blob/main/SECURITY.md) anlatıldığı gibi gizli olarak
bildirin.

## Lisans

Copyright 2026 duka.tr. Kod [Apache Lisansı 2.0](LICENSE) ile lisanslanmıştır.

Ürün adları, logoları ve ekran görüntüleri lisansın kapsamında değildir; bkz. [NOTICE](NOTICE).
