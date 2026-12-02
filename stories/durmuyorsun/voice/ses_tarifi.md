# Hiç Durmuyorsun: ses tarifi (Google AI Studio)

Tek ses var: anlatıcı. On satırın hepsi tek seferde üretildi, sonra duraklardan bölündü.

- **Ham indirme:** `aistudio/indirilen/anlatici_tam_1.wav` (34,6 sn, 24 kHz, mono).
- **Videoya giden satırlar:** `satir/L01.wav … L10.wav`. Her satırın başında 0,08 sn, sonunda 0,25 sn boşluk var.
- **Satır süreleri:** `satir/sureler.json`.

## Ayarlar

- **Sayfa:** aistudio.google.com/generate-speech, "Create new dialog", tek konuşma bloğu.
- **Model:** Gemini 3.8 Flash TTS.
- **Ses:** Knox ("Warm and conversational", low pitch). Ses menüsünde Gender filtresi Masculine seçildi.
- **Stil kutusu:** `Science documentary narrator in native Turkish: calm, warm and clear, with a hint of dry humour. Natural conversational pace, never slow or drawn out. A clear pause of about one second between paragraphs. No sighs, breaths or other sounds.`

Stil talimatı İngilizce, okunan metin Türkçe. Satırlar bloğa aralarında birer boş satırla yazıldı.

Voice Design (sesi kelimelerle tarif edip yeni ses yaratma) API anahtarı istiyor. Kullanılmadı.

## Neden tek seferde

- Ton satırdan satıra değişmiyor: anlatıcı aynı nefeste konuşuyor.
- On üretim yerine bir üretim, on indirme yerine bir indirme.
- Bölmek kolay: paragraf arası duraklar 0,7–0,8 sn çıktı, satır içindeki iki nokta üst üste durakları 0,5 sn. 0,6 sn ve
  üstündeki duraktan kesince on satır ayrılıyor.

## Satırlar

Konuşma toplam 27,2 sn sürüyor: 69 kelime, konuşurken saniyede 2,5 kelime. Filmin %32'si sözsüz.

| Satır | Metin | Süre | Filmde başladığı an |
|---|---|---|---|
| L01 | Şu an hiç kıpırdamadan oturuyorsun. | 2,0 sn | 0,70 |
| L02 | Ya da öyle sanıyorsun. | 0,9 sn | 3,70 |
| L03 | Altındaki gezegen dönüyor: saatte bin üç yüz kilometre. | 3,9 sn | 6,40 |
| L04 | O gezegen Güneş'in çevresinde koşuyor: saatte yüz yedi bin kilometre. | 4,2 sn | 11,48 |
| L05 | Güneş de galaksinin içinde ilerliyor: saniyede iki yüz otuz kilometre. | 4,2 sn | 16,86 |
| L06 | Bu cümle bittiğinde, başladığın yerden bin kilometre uzakta olacaksın. | 3,9 sn | 22,15 |
| L07 | Ve o noktaya bir daha asla dönmeyeceksin. | 2,2 sn | 27,60 |
| L08 | Evrende durak yok, mola yok, sabit bir nokta yok. | 3,6 sn | 30,80 |
| L09 | Gel, nereye gittiğimize birlikte bakalım. | 1,6 sn | 34,90 |
| L10 | Hiç durmuyorsun. | 0,7 sn | 37,90 |

Bu saatler `story.js` içindeki `LINES` ile aynıdır; biri değişirse diğerini de değiştir.

## Kendi sesinle değiştirmek

Satırları kendi sesinle okuyup `satir/L01.wav … L10.wav` olarak koy. Bir satır tablodaki süreden uzunsa `story.js`
içindeki `LINES` ve `SHOTS` sürelerini kaydır; sahneler süreyi oradan okur. Sonra miksi ve videoyu yeniden üret.
