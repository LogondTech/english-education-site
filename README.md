# English Education Site

LinguaLeap, Türkçe arayüzlü ve İngilizce öğrenme içerikli tamamlanmış bir statik eğitim sitesidir. HTML, CSS ve JavaScript ile geliştirilmiştir; dış dependency veya build adımı gerektirmez.

## Özellikler

- Responsive ana sayfa, kurs kataloğu, kurs detayları, seviye testi, hakkında, iletişim ve 404 sayfaları
- A1, A2, B1, B2, Speaking ve Grammar kategorilerinde 6 kurs ve 24 ders içeriği
- Kurs katalogunda arama ve seviye filtreleri
- Açılabilir ders kartları, Türkçe açıklamalar ve İngilizce örnek cümleler
- 10 soruluk interaktif seviye testi, anında geri bildirim, puan ve cevap incelemesi
- Açık/koyu tema tercihi, mobil navigasyon ve erişilebilir form kontrolleri
- E-posta istemcisiyle çalışan iletişim formu

## Yerel çalıştırma

Projeyi herhangi bir statik sunucuyla açabilirsin. Python kullanıyorsan:

```bash
python3 -m http.server 8000
```

Ardından `http://localhost:8000` adresini tarayıcıda aç.

## Yapı

```text
index.html
courses.html
course.html
quiz.html
about.html
contact.html
404.html
assets/
  css/styles.css
  js/data.js
  js/main.js
  js/courses.js
  js/course.js
  js/quiz.js
  images/favicon.svg
```

Kurs ve quiz içerikleri `assets/js/data.js` dosyasından yönetilir.
