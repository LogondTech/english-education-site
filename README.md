# English Education Site

LinguaLeap, Türkçe arayüzlü ve İngilizce öğrenme içerikli statik bir eğitim sitesidir. HTML, CSS ve JavaScript ile geliştirilmiştir; sitenin çalışması için build adımı veya dış bağımlılık gerektirmez.

## Özellikler

- Responsive ana sayfa, kurs kataloğu, kurs sayfaları, ayrı statik ders sayfaları, seviye testi, hakkında, iletişim ve 404 sayfaları
- A1, A2, B1, B2, Speaking ve Grammar kategorilerinde 6 kurs
- 72 ders için 72 ayrı HTML sayfa ve `lesson.html` içinde kompakt ders indeksi
- 216 İngilizce–Türkçe örnek cümle
- Her derste ders notu, kurs ipucu, 3 örnek cümle, dinleme butonu ve 3 çoktan seçmeli/boşluk doldurma alıştırma
- “Derse başla”, “Dersi tamamla ve devam et”, önceki ders ve kursa dönüş navigasyonu
- localStorage ile kurs bazlı ilerleme takibi ve ilerlemeyi sıfırlama
- Tarayıcı speechSynthesis desteği varsa örnek cümleleri dinleme; desteklenmiyorsa butonların gizlenmesi
- Kurs kartlarının ve ders içerlarının statik HTML’de bulunması; JavaScript kapalıyken de içerik görüntülenebilmesi
- Kurs katalogunda arama ve seviye filtreleri
- 10 soruluk interaktif seviye testi, anında geri bildirim, puan ve cevap incelemesi
- Açık/koyu tema tercihi, mobil navigasyon ve erişilebilir form kontrolleri
- Daha kompakt arayüz ve e-posta istemcisiyle çalışan iletişim formu

## Yerel çalıştırma

Projeyi herhangi bir statik sunucuyla açabilirsin. Python kullanıyorsan:

```bash
python3 -m http.server 8000
```

Ardından `http://localhost:8000` adresini tarayıcıda aç.

## İçerik generator’ı

Kurs ve quiz verisi `assets/js/data.js` dosyasındadır. Kurs kartlarını `courses.html`, kurs sayfalarını `course.html`, ayrı ders sayfalarını `lessons/` klasörüne ve kompakt ders indeksini `lesson.html` içine üretmek için:

```bash
node scripts/generate-content.mjs
```

Generator, Node.js’in standart modüllerini kullanır; paket kurulumu gerekmez.

## Yapı

```text
index.html
courses.html
course.html
lesson.html
quiz.html
about.html
contact.html
404.html
lessons/
  a1-giris-ders-1.html
  ...
assets/
  css/styles.css
  js/data.js
  js/main.js
  js/courses.js
  js/course.js
  js/lesson.js
  js/lesson-index.js
  js/quiz.js
  images/favicon.svg
scripts/
  generate-content.mjs
```
