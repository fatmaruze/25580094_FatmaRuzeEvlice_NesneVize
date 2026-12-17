# Nesne Tabanlı Programlama Vize Ödevi

Fatma Ruze EVLİCE - 25580094

## Nasıl çalıştırılır

Node.js yüklü olması yeterli, ek paket yok.

Soru 1:
```
cd Soru1
node index.js
```

Soru 2:
```
cd Soru2
node index.js
```

Örnek çıktılar her klasördeki `ornek_cikti.txt` dosyasında.

## Soru 1 - Ürün ve stok yönetimi

Dosyalar: `Urun.js` (sınıf), `index.js` (denemeler)

Zorunlu denemede satış tutarı 30 TL, 3 satıştan sonra stok 17, 5 eklemeden sonra 22, 30 adet satma denemesinden sonra da 22 çıktı. Ek testlerde negatif fiyat, negatif stok ve 0 adet satış hata verdi.

**Kapsülleme ve nesnelerin bağımsızlığı:**

Fiyat ve stoku `#fiyat` ve `#stok` olarak özel alan yaptım, bu yüzden sınıfın dışından bu alanlara direkt ulaşılamıyor. Stok sadece `stokEkle` ve `satisYap` metotlarıyla değişebiliyor ve bu metotlar önce adedi ve stoğun yeterli olup olmadığını kontrol ediyor. Böylece stok yanlışlıkla negatif olamıyor ve hatalı bir satış stoku bozmuyor, kapsülleme bunu sağlıyor. Her `new Urun(...)` çağrısı yeni bir nesne oluşturuyor ve her nesnenin kendi `#stok` alanı oluyor. Bu yüzden silgiden 10 adet sattığımda kalemin stoku 22 olarak kaldı, iki nesne birbirini etkilemiyor.

## Soru 2 - Çalışan maaş hesaplama

Dosyalar: `Calisan.js`, `TamZamanliCalisan.js`, `SaatlikCalisan.js`, `index.js`

Çıktıda Ali 30000 TL, Ayşe 16000 TL, toplam 46000 TL. 0 saat çalışan için maaş 0, negatif saat ve boş ad için hata yakalandı.

**super, overriding ve çok biçimlilik:**

`super` alt sınıftan üst sınıfın constructor'ını çağırmak için kullanılıyor. `TamZamanliCalisan` içinde `super(ad)` yazınca adın boş olup olmadığı `Calisan` sınıfında kontrol ediliyor, bu yüzden bu kontrolü alt sınıflarda tekrar yazmadım. Overriding, alt sınıfın üst sınıftaki bir metodu aynı isimle yeniden yazmasıdır. `Calisan` sınıfındaki `maasHesapla()` 0 döndürüyor ama `TamZamanliCalisan` bunu aylık maaşı, `SaatlikCalisan` ise saat × saat ücretini döndürecek şekilde değiştiriyor. Çok biçimlilik ise aynı metodu çağırdığımızda her nesnenin kendi versiyonunun çalışmasıdır. `index.js`'teki döngüde `c.maasHesapla()` Ali için 30000, Ayşe için 16000 döndürdü ve türüne bakmak için `if` yazmama gerek kalmadı. `bilgi()` metodu sadece `Calisan` içinde yazılı olmasına rağmen içinde `this.maasHesapla()` çağırdığı için her çalışanın doğru maaşını gösteriyor.

## Kaynaklar

- Ders notları
- MDN Web Docs (class, private alanlar, extends, super)
- Kodun ve README açıklamalarının hazırlanmasında Claude (yapay zekâ) asistanından destek aldım. Kodu inceleyip kendim çalıştırdım ve çıktıları kontrol ettim.
