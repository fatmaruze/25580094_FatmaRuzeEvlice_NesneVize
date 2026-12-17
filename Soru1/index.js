const Urun = require("./Urun");

console.log("--- Zorunlu deneme ---");
const kalem = new Urun("Kalem", 10, 20);
console.log(kalem.bilgi());

const tutar = kalem.satisYap(3);
console.log("Satis tutari: " + tutar + " TL");
console.log("3 satis sonrasi stok: " + kalem.stok);

kalem.stokEkle(5);
console.log("5 ekleme sonrasi stok: " + kalem.stok);

try {
  kalem.satisYap(30);
} catch (e) {
  console.log("Hata: " + e.message);
}
console.log("Hatali satis sonrasi stok: " + kalem.stok);

console.log("\n--- Ek testler ---");

try {
  const u1 = new Urun("Silgi", -5, 10);
} catch (e) {
  console.log("Negatif fiyat -> Hata: " + e.message);
}

try {
  const u2 = new Urun("Defter", 25, -3);
} catch (e) {
  console.log("Negatif stok -> Hata: " + e.message);
}

try {
  kalem.satisYap(0);
} catch (e) {
  console.log("0 adet satis -> Hata: " + e.message);
}
console.log("Stok hala: " + kalem.stok);

// iki nesnenin stogu ayri mi diye denedim
const silgi = new Urun("Silgi", 5, 50);
silgi.satisYap(10);
console.log("\n" + kalem.bilgi());
console.log(silgi.bilgi());
