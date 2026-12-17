class Calisan {
  constructor(ad) {
    if (typeof ad !== "string" || ad.trim() === "") {
      throw new Error("Calisan adi bos olamaz");
    }
    this.ad = ad;
  }

  maasHesapla() {
    return 0;
  }

  bilgi() {
    return this.ad + ": " + this.maasHesapla() + " TL";
  }
}

module.exports = Calisan;
