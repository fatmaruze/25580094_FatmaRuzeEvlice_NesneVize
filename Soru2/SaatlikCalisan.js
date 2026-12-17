const Calisan = require("./Calisan");

class SaatlikCalisan extends Calisan {
  constructor(ad, saat, saatUcreti) {
    super(ad);
    // 0 saat gecerli, negatif gecersiz
    if (typeof saat !== "number" || !Number.isFinite(saat) || saat < 0) {
      throw new Error("Saat negatif olamaz");
    }
    if (typeof saatUcreti !== "number" || !Number.isFinite(saatUcreti) || saatUcreti < 0) {
      throw new Error("Saat ucreti negatif olamaz");
    }
    this.saat = saat;
    this.saatUcreti = saatUcreti;
  }

  maasHesapla() {
    return this.saat * this.saatUcreti;
  }
}

module.exports = SaatlikCalisan;
