# Motoru geliştirme planı (taslak, onay bekliyor)

Amaç: şu anki filmlerin "iyi ama sıradan" duran görüntüsünü, daha zengin ve daha canlı bir seviyeye çıkarmak. Sonra bütün bölümleri yeniden yapmak.

## 1. Dürüst teşhis: şu anki çıktının zayıf yanları

Bunlar kendi çıktımıza (kalp filmi ve "Sadece Yürü" kareleri) bakarak çıkardığım gözlemler. Ölçü değil, yargı.

| # | Zayıflık | Nerede görünüyor |
|---|---|---|
| 1 | **Sahneler çoğunlukla "kart + etiket + duran figür"** | Ev, ilan, işaretler sahneleri; telefon ve yazı kartları |
| 2 | **Figür katı:** yürüyüş çevrimi basit, gövde jesti yok, bakış ve yüz az değişiyor, **dudak senkronu yok**, hep önden görünüş | Kaan |
| 3 | **Tek hareket dili:** her şey `pop` ile geliyor; ön hazırlık (anticipation), takip hareketi (follow-through), ikincil hareket yok | Bütün etiketler |
| 4 | **Anlatım ve ekran yazısı aynı şeyi söylüyor**, resim anlatıyı taşımıyor | Açılış yazıları, işaretler listesi |
| 5 | **Kamera neredeyse sabit**, geçişler sert kesme | Sahneler arası |
| 6 | **Derinlik ve ışık zayıf:** koyu sahnelerde düz zemin, bloom/gren yok | Ev, ilan |
| 7 | **Ses yoksul:** yalnızca anlatım ve pad; pop, swoosh, tık gibi efekt yok, müzik yok | Bütün film |
| 8 | **İterasyon yavaş:** PNG yakalama burada ≈7–13 kare/sn; 6 dakikalık film ≈10 dk render | Üretim |

## 2. Araştırmadan çıkanlar

Kaynak kalitesi değişken; aşağıdaki numaralı değerleri kendi kare hızımızda ve stilimizde denemek gerekir.

- **Hareket ilkeleri:** küçük bir yumuşatma bile algılanan kaliteyi hemen artırıyor; büyük hareketten önce kısa bir ön hazırlık, bitişte ölçülü aşım, ikincil hareket ana hareketten daha küçük olmalı ([Morningstar hareket ilkeleri](https://design.morningstar.com/foundations/motion), [12 ilke ve açıklayıcı videolar](https://ioninteractive.com/?p=16206)).
- **Hareketli yazı:** keskin başlayıp yumuşak biten eğriler, yazı girişi için 15–25 karelik süre öneriliyor (topluluk kılavuzu, doğrulanmalı).
- **Derinlik:** düz katmanları 3 boyutlu bir kamerayla farklı derinliğe koymak paralaks üretiyor; alan derinliği için odak mesafesi hedef katmana ayarlanıyor. Kit'te `layer` zaten bunun basit hâli.
- **Parlama ve gren:** parlak bölgeleri ayırıp onlara glow, üstüne hareketli gren koymak yaygın son kat tekniği.
- **Kurzgesagt'ın yöntemi:** kendi Skillshare dersine göre After Effects ve Illustrator varlıklarıyla 60 kare/sn çalışıyorlar. Ayrıntılı boru hattı yayınlanmamış, bu yüzden tahmin yürütmüyoruz ([ders](https://www.skillshare.com/classes/Motion-Graphics-with-Kurzgesagt-%E2%80%93-Part-1/631970755/projects)).
- **Zaman çizelgesi motorları:** Motion Canvas, animasyonları üreteç (generator) fonksiyonlarıyla ve zamanla değişen sinyallerle tanımlıyor ([depo](https://github.com/motion-canvas/motion-canvas)). Bizim "aynı saniye aynı kare" kuralımıza uyan bir zaman çizelgesi API'si buradan esinlenebilir.
- **Karakter rig'i:** Rive, kemik ve IK ile vektör şekillerini büküyor, çalışma zamanı MIT lisanslı ([Rive kemikleri](https://rive.app/docs/editor/manipulating-shapes/bones), [karakter animasyonu](https://rive.app/use-cases/character-animation)). Biz kendi basit kemik/IK sistemimizi (`ik` zaten var) genişletebiliriz; Rive'ı dışarıdan eklemek ayrı bir karar.
- **Yakalama hızı:** ekran görüntüsü yerine CDP ekran kaydı ya da WebCodecs ile yakalama hızlanabilir; doğrudan kıyaslama bulamadım, **kendi makinede ölçmek gerekir** ([WebCodecs](https://developer.chrome.com/docs/web-platform/best-practices/webcodecs), [chrome-capture](https://tympanus.net/codrops/discover/chrome-capture/)). Donanım kodlama (NVENC) zaten eklendi.

## 3. Önerilen özellikler (öncelik sırasıyla)

Her birinin yanında "bitti" sayılma ölçütü var.

1. **Zaman çizelgesi ve yumuşatma kitaplığı.** `tl.to(nesne, {...}, süre, eğri)`, `stagger`, ön hazırlık/aşım/takip yardımcıları, yay (spring) ve elastik eğriler. *Ölçüt:* aynı sahne mevcut koddan en az %30 kısa yazılabiliyor, aynı saniye aynı kareyi veriyor.
2. **Karakter sistemi v2.** Kemik/IK rig'i, jest kitaplığı (yürüme, işaret, şaşırma, düşünme, telefonla yazma), ağız şekilleri (6–8 viseme) ve **sesten dudak senkronu** (kelime zamanlarından), göz kırpma/nefes/bakış, yan ve üç-çeyrek görünüş. *Ölçüt:* yan yürüme çevrimi ve 10 sn'lik konuşan bir plan, kare kare izlenince "kayma ve titreme" olmadan.
3. **Sahne ögeleri kitaplığı.** İkon ve nesne seti (telefon, kutu, bina, harita, cüzdan, sinyal, kalkan), yolu çizerek gösterme (draw-on), şekil dönüşümü (morph), sayaç/grafik bileşenleri, harf ve kelime animasyonlu yazı. *Ölçüt:* "kart + etiket" yerine resimle anlatılan en az 10 farklı bileşen.
4. **Kamera ve geçişler.** Eğrili kamera yolları, odak kaydırma (rack focus), eşleşmeli kesme ve şekil geçişleri, hafif sallanma. *Ölçüt:* planlar arası sıçrama kalmaz, iki karelik bağlantı testi.
5. **Işık ve son kat.** Bloom (parlak bölgelerden glow), hareketli gren, vinyet, renk derecelendirme, hafif renk sapması. GPU (WebGL gölgelendirici) isteğe bağlı. *Ölçüt:* kare karşılaştırması; stil kitabındaki mod ölçüleri aralıkta kalır.
6. **Ses tasarımı.** Olay izine bağlı efekt motoru (pop, swoosh, tık, kâğıt, kaydırma), müzik katmanı, anlatım altında kısılmayan zemin (stil kitabının kuralı). *Ölçüt:* `mix.py` benzeri ölçüm: zemin −11/−12 dB, tepe −2,5 dBTP altında.
7. **Hız.** Yakalama yolu karşılaştırması (PNG, CDP kaydı, WebCodecs), paralel Chrome işlemi, NVENC. *Ölçüt:* kare/sn önce ve sonra, sizin makinenizde.
8. **QA araçları.** Metin taşması ve 30 px altı yazı denetimi, otomatik kontak sayfası, bağlantı kareleri yan yana, renk/hareket ölçüleri. *Ölçüt:* sahne eklenince otomatik rapor.
9. **Dikey (9:16) yerleşim.** Sahne başına güvenli alan ve odak noktası, yazı yerleşimi, Shorts kesim listesi. *Ölçüt:* dikey çıktıda hiçbir yazı kırpılmaz.

## 4. Yeniden yapım planı

1. 1, 2, 3 ve 5. maddelerden en küçük çalışan çekirdeği yaz. Yalnızca "Sadece Yürü" açılışını (ilk 40 sn) yeniden çiz, eski ve yeni kareleri yan yana göster, **siz beğenmeden devam etme.**
2. Beğenilirse 4, 6, 7'yi ekle ve bölümleri tek tek yeniden yap (1–9).
3. Ses: 1. bölümün 632 kredilik kaydı yeniden kullanılır. 3–9. bölüm kaydı **yapılmadı**; görsel yeniden tasarlanınca anlatım da değişebileceği için beklesin.

## 5. Riskler ve açık sorular

- "Güzel" öznel. Ölçütümüz iki ayaklı olsun: stil kitabı ölçüleri ve sizin gözünüz.
- Bir referans olmadan hedefi tutturamam. Beğendiğiniz bir videodan 3–5 kare (ekran görüntüsü) gönderirseniz hedefi o belirler.
- 10 dakikalık film 36.000 kare eder; render süresi sizin GPU/CPU'nuza bağlı. Yeni son kat (bloom, gren) süreyi uzatabilir.
- Yön sorusu: düz vektör stili koruyup zenginleştirmek mi, yoksa daha sinematik/2.5D bir yöne mi gitmek?
