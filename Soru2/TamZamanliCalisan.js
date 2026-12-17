const Calisan = require("./Calisan");

class TamZamanliCalisan extends Calisan {
  constructor(ad, aylikMaas) {
    super(ad);
    if (typeof aylikMaas !== "number" || !Number.isFinite(aylikMaas) || aylikMaas < 0) {
      throw new Error("Aylik maas negatif olmayan bir sayi olmali");
    }
    this.aylikMaas = aylikMaas;
  }

  maasHesapla() {
    return this.aylikMaas;
  }
}

module.exports = TamZamanliCalisan;
