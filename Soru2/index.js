const TamZamanliCalisan = require("./TamZamanliCalisan");
const SaatlikCalisan = require("./SaatlikCalisan");

console.log("--- Normal ornek ---");
const calisanlar = [
  new TamZamanliCalisan("Ali", 30000),
  new SaatlikCalisan("Ayşe", 80, 200)
];

let toplam = 0;
for (const c of calisanlar) {
  console.log(c.bilgi());
  toplam += c.maasHesapla();
}
console.log("Toplam maas: " + toplam + " TL");

console.log("\n--- Ek testler ---");

try {
  const c1 = new SaatlikCalisan("Mehmet", 0, 200);
  console.log("0 saat -> " + c1.bilgi());
} catch (e) {
  console.log("Hata: " + e.message);
}

try {
  const c2 = new SaatlikCalisan("Zeynep", -5, 200);
} catch (e) {
  console.log("Negatif saat -> Hata: " + e.message);
}

try {
  const c3 = new TamZamanliCalisan("", 25000);
} catch (e) {
  console.log("Bos ad -> Hata: " + e.message);
}

console.log("Testler bitti.");
