# Ocak 2027 güncelleme kontrol listesi

Bu dosya siteye yüklenmez (`.github/` klasörü Pages yayınının dışında tutulur).
1 Aralık 2026'da sitenin tamamı taranarak hazırlanmıştır. Her rakam yalnızca resmî kaynakta yayımlandıktan sonra değiştirilmelidir.

## Genel kurallar

- **Adresler değişmez.** `kidem-tazminati-tavani-2026.html` gibi adreslerde "2026" kalır, yalnızca başlık, H1, açıklama ve metin güncellenir. Adres değişirse sitedeki iç bağlantılar ve Google'daki sıralama kaybolur.
- **Tarih yalnızca gerçek değişiklikte güncellenir.** "Son güncelleme" ancak rakam veya hukuki içerik değiştiğinde güncellenir.
- **Hesaplama aracı değiştiyse testler de güncellenir.** İlgili dosyalar: `.github/calc-tests/fuzz.js`, `.github/calc-tests/expected.json`. Ardından bütün testler çalıştırılır.

## 1. Asgari ücret 2027

- **Kaynak ve zaman:** Asgari Ücret Tespit Komisyonu kararı, Resmî Gazete (genellikle Aralık sonu).
- **Bugünkü değerler:** Brüt 33.030,00 TL, net 28.075,50 TL.
- **Bundan türeyen değerler:**
  - İşsizlik ödeneği üst sınırı (brüt asgarinin %80'i): 26.424,00 TL
  - Asgari ücretle çalışan için işsizlik ödeneği: 13.212,00 TL
  - Damga vergisi düşülmüş karşılıkları
- **Kod:**
  - `issizlik-maasi.js`: `BRUT_ASGARI = 33030.00`, `YIL = 2026`
  - `.github/calc-tests/fuzz.js`: işsizlik referansındaki `33030`
- **Sayfalar:**
  - issizlik-maasi-2026.html
  - issizlik-maasi-hesaplama.html
  - is-hukuku.html
  - icra-takibinde-mal-beyani.html
  - maas-haczi-hesaplama.html
  - rakamlarla-2026.html
  - hukuki-icerikler.html (kart özeti)

## 2. Kıdem tazminatı tavanı (1 Ocak 2027)

- **Kaynak ve zaman:** Hazine ve Maliye Bakanlığı, memur maaş katsayıları genelgesi (Ocak başı).
- **Bugünkü değerler:** 64.948,77 TL (1 Ocak 2026), 73.729,87 TL (1 Temmuz 2026).
- **Kod:**
  - `script.js` ve `hesaplama-araclari.js`: `TAVAN` dizisine `['2027-01-01', <tutar>]` eklenir, `TAVAN_SON` `'2027-06-30'` yapılır.
  - Aynı tavan bilgisi şu metinlerde de geçer, hepsinde güncellenir:
    - hata mesajlarında "1 Ocak 2024 – 31 Aralık 2026"
    - `index.html` ve `kidem-tazminati-hesaplama.html` etiket notlarında "(2024–2026)"
  - `.github/calc-tests/fuzz.js`: `TAVAN` ve `tavanBul` sınırı
- **Sayfalar:**
  - kidem-tazminati-tavani-2026.html
  - kidem-tazminati-hesaplama.html
  - is-hukuku.html
  - emeklilik-yazisi-ile-kidem-tazminati.html
  - evlenen-kadin-iscinin-kidem-tazminati.html
  - rakamlarla-2026.html
  - hukuki-icerikler.html (kart özeti)
- **Temmuz 2027:** Tavan yeniden değişir, aynı adımlar tekrarlanır.

## 3. Yargı harçları 2027

- **Kaynak ve zaman:** 492 sayılı Harçlar Kanunu Genel Tebliği, Resmî Gazete (Aralık sonu).
- **Bugünkü değerler:**
  - Başvurma harcı 335,20 TL (sulh ve icra) / 732,00 TL (asliye)
  - Maktu karar ve ilam harcı 732,00 TL
  - İhtiyati tedbir 1.206,00 TL
  - İstinaf 2.002,00 TL
  - Temyiz 3.608,50 TL
  - Keşif 5.188,00 TL
  - Nispi harç binde 68,31 (oran sabit kalabilir)
- **Sayfalar:**
  - dava-harclari-2026.html
  - rakamlarla-2026.html
  - bosanma-davasi-ne-kadar-surer-masrafi.html
  - adli-yardim-nedir.html
  - hukuki-icerikler.html (kart özeti)

## 4. Arabuluculuk Asgari Ücret Tarifesi 2027

- **Kaynak ve zaman:** Adalet Bakanlığı, Resmî Gazete (genellikle Ocak).
- **Bugünkü değerler (saatlik):**
  - İşçi-işveren 1.130 TL
  - Kira / komşu hakkı / kat mülkiyeti 1.170 TL
  - Ortaklığın giderilmesi 1.170 TL
  - Ticari 1.500 TL
  - Aile, tüketici ve diğer 1.000 TL
- **Sayfalar:**
  - arabuluculuk-ucreti-2026.html
  - rakamlarla-2026.html

## 5. Yeniden değerleme oranına bağlı tutarlar

- **Kaynak:** Gelir İdaresi Başkanlığı tebliği (Kasım sonu–Aralık).
- **Etkilenen tutarlar:**
  - **İdari para cezaları** (Kabahatler Kanunu m.17/7 uyarınca her yıl artar):
    - alkollu-arac-kullanma-cezasi.html (KTK m.48 tutarları)
  - **Örnek tutarlar (değiştirilmesi gerekmez):** idari-para-cezasina-itiraz.html sayfasındaki 2.000 TL / 1.500 TL hesap örneğidir.
  - **Kesinlik sınırları:** Sitede istinaf/temyiz parasal sınırı tutarı geçmiyor. Yeni bir sayfada kullanılırsa bu listeye eklenir.

## 6. Diğer yıllık tutarlar

- **Tüketici hakem heyeti parasal sınırı:** Ticaret Bakanlığı tebliği (Aralık sonu).
  - tuketici-hakem-heyetine-basvuru.html
  - ayipli-urun-iadesi-ve-degisim.html
- **Veraset ve intikal vergisi istisnaları ve dilimleri:** Gelir İdaresi Başkanlığı tebliği (Aralık sonu).
  - veraset-ve-intikal-vergisi-2026.html
  - olen-kisinin-banka-hesabindaki-para.html
- **Tapu harcı ve döner sermaye tutarları:**
  - tapu-harci-2026.html
- **Kanuni faiz ve ticari temerrüt faizi:** Bugün %31 ve %39,75. Tarihleri yıla bağlı değil, değişiklik olunca güncellenir.
  - yasal-faiz-hesaplama.html
  - dava-harclari-2026.html
  - rakamlarla-2026.html

## 7. Başlığında "2026" geçen sayfalar

Rakamlar güncellendikten sonra başlık, H1, açıklama ve sosyal medya başlıkları "2027" yapılır. Adres aynı kalır.

- alkollu-arac-kullanma-cezasi.html
- arabuluculuk-ucreti-2026.html
- bosanma-davasi-ne-kadar-surer-masrafi.html (H1)
- dava-harclari-2026.html
- hukuki-sureler-tablosu.html
- issizlik-maasi-2026.html
- issizlik-maasi-hesaplama.html
- kidem-tazminati-tavani-2026.html
- rakamlarla-2026.html
- taksirle-yaralama-sucu.html
- tapu-harci-2026.html
- tuketici-hakem-heyetine-basvuru.html
- veraset-ve-intikal-vergisi-2026.html

**Not:** kadastro-tespitine-itiraz.html ve ruhsatsiz-silah-cezasi.html sayfalarındaki "2026", o yıl yapılan kanun değişikliğini anlatır. Bunlar değiştirilmez.

**Başlık ve açıklama değişince ayrıca yapılacaklar:**
- Yeniden üretilecek dosyalar: `scripts/build_search_index.py`, `rss.xml`, `llms.txt`, `llms-full.txt`
- hukuki-icerikler.html kartları da güncellenir.

## 8. 2027 sonu

- **Süre hesaplama aracına 2028 bayramları:**
  - `sure-hesaplama.js`: `HOL.years` içine 2028 Ramazan ve Kurban Bayramı tarihleri eklenir.
  - `COVERED_UNTIL` `'2028-12-31'` yapılır.
  - `sure-hesaplama.html` tarih kutusunun `max` değeri değiştirilir.
  - `.github/calc-tests/sure.js` kapsam testleri güncellenir.
