# America — Keşif Atlası

React + Vite tabanlı, fotoğraf ve video odaklı Amerika keşif sitesi.

## Kurulum

1. Proje klasörünü VS Code ile aç.
2. Terminalde `npm install` komutunu çalıştır.
3. `npm run dev` ile geliştirme sunucusunu başlat.
4. Terminalde çıkan yerel adresi tarayıcıda aç.

Windows için `run-windows.bat` da kullanılabilir.

## Neler var?

- Türkçe, koyu temalı ve mobil uyumlu arayüz.
- Amerika şehirleri, milli parkları ve yol rotaları için ayrı detay sayfaları.
- Her destinasyonda fotoğraf galerisi ve varsa gömülü video / video arama bağlantısı.
- Şehirlere özel keşif görevleri. Tamamlanan görevler tarayıcıda saklanır.
- Her şehir için mini bilgi testi.
- 1, 2 veya 3 günlük gezi taslağı oluşturma ve panoya kopyalama.
- Yerel lezzetler, fotoğraf noktaları ve şehir hakkında küçük bilgiler.
- Kaydedilen destinasyonlar için kişisel gezi defteri.
- Sayfa ve bileşen geçiş animasyonları.

## Klasör yapısı

- `src/pages/` — sayfalar
- `src/components/` — tekrar kullanılabilir bileşenler
- `src/data/destinations.js` — destinasyon içerikleri
- `src/data/cityExtras.js` — şehir görevleri, quiz'ler ve yerel öneriler
- `src/styles.css` — genel tasarım ve animasyonlar

## Notlar

Fotoğraf ve video içerikleri internet üzerinden yüklenir. Unsplash görselleri, YouTube video gömmeleri ve YouTube arama bağlantıları kullanılır. Bazı video gömmeleri içerik sahibi veya bölgesel ayarlar nedeniyle oynatılmayabilir. Gezi görevleri ve kaydedilen yerler sunucuya değil, kullanılan tarayıcının `localStorage` alanına kaydedilir.
