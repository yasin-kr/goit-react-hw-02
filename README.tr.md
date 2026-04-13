# goit-react-hw-02

English version: [README.md](./README.md)

## Proje Hakkında

Bu proje, GoIT React modülünün ikinci ödevi için hazırlanmıştır. React ve Vite ile geliştirilmiş küçük bir geri bildirim widget uygulamasıdır ve kurgusal Sip Happens Cafe için tasarlanmıştır.

Uygulama kullanıcıların `good`, `neutral` ve `bad` geri bildirimleri bırakmasına, istatistikleri anlık olarak görmesine, sonuçları sıfırlamasına ve sayfa yenilendikten sonra verileri korumasına olanak tanır.

## Özellikler

- React ile component tabanlı yapı
- Geri bildirim state bilgisinin ana `App` component'inde tutulması
- Buton etkileşimleriyle anlık güncelleme
- İstatistikler ve boş durum için koşullu render
- Sadece geri bildirim varken görünen `Reset` butonu
- Pozitif geri bildirim yüzdesi hesaplama
- `localStorage` ile veri kalıcılığı
- Component bazlı stillendirme için CSS Modules kullanımı

## Kullanılan Teknolojiler

- React
- Vite
- JavaScript (ES6+)
- CSS Modules
- modern-normalize
- ESLint

## Proje Yapısı

```text
src/
  components/
    App/
    Description/
    Options/
    Feedback/
    Notification/
  assets/
  index.css
  main.jsx
```

## Bileşenler

### `Description`

Sayfanın üst kısmında kafe adını ve kısa açıklama metnini gösterir.

### `Options`

`good`, `neutral` ve `bad` geri bildirim butonlarını içerir. Ayrıca en az bir geri bildirim varsa `Reset` butonunu gösterir.

### `Feedback`

Toplanan istatistikleri gösterir:

- good
- neutral
- bad
- toplam geri bildirim
- pozitif geri bildirim yüzdesi

### `Notification`

Henüz geri bildirim yapılmadığında bilgilendirici mesaj gösterir.

## Bu Projede Pratik Edilenler

Bu ödev aşağıdaki temel React konularını pekiştirmek için faydalı oldu:

- yeniden kullanılabilir fonksiyonel component oluşturma
- state bilgisini `App` component'ine taşıma
- props ile veri ve fonksiyon aktarma
- nesne tabanlı state güncelleme
- koşullu render kullanımı
- state üzerinden türetilmiş değer hesaplama
- `useEffect` ve `localStorage` kullanımı
- CSS Modules ile düzenli stil organizasyonu

## Veri Kalıcılığı

Geri bildirim verileri `localStorage` içinde saklanır. Bu sayede sayfa yenilendiğinde mevcut istatistikler korunur. Kayıtlı veri yoksa uygulama sıfır değerlerle başlar.

## Lokal Olarak Çalıştırma

```bash
npm install
npm run dev
```

## Build Alma

```bash
npm run build
```

## Lint Kontrolü

```bash
npm run lint
```

## Teslim Kontrol Listesi

- Vite projesi oluşturuldu
- React component'leri sorumluluklarına göre ayrıldı
- Feedback state bilgisi nesne olarak tutuldu
- `updateFeedback(feedbackType)` mantığı uygulandı
- `Feedback` ve `Notification` için koşullu render kullanıldı
- Reset butonu eklendi
- Toplam ve pozitif geri bildirim değerleri hesaplandı
- Veriler `localStorage` ile kalıcı hale getirildi
- Stillendirmede CSS Modules kullanıldı

## Yazar

GoIT React modülü ödevi kapsamında hazırlanmıştır.
