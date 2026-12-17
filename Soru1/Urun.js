class Urun {
  #fiyat;
  #stok;

  constructor(ad, fiyat, stok) {
    if (typeof ad !== "string" || ad.trim() === "") {
      throw new Error("Urun adi bos olamaz");
    }
    if (typeof fiyat !== "number" || !Number.isFinite(fiyat) || fiyat <= 0) {
      throw new Error("Fiyat pozitif bir sayi olmali");
    }
    if (!Number.isInteger(stok) || stok < 0) {
      throw new Error("Stok 0 veya pozitif tam sayi olmali");
    }

    this.ad = ad;
    this.#fiyat = fiyat;
    this.#stok = stok;
  }

  get fiyat() {
    return this.#fiyat;
  }

  get stok() {
    return this.#stok;
  }

  stokEkle(adet) {
    if (!Number.isInteger(adet) || adet <= 0) {
      throw new Error("Eklenecek adet pozitif tam sayi olmali");
    }
    this.#stok = this.#stok + adet;
  }

  satisYap(adet) {
    // once kontrol, sonra stok dusme (hata olursa stok degismesin)
    if (!Number.isInteger(adet) || adet <= 0) {
      throw new Error("Satis adedi pozitif tam sayi olmali");
    }
    if (adet > this.#stok) {
      throw new Error("Yetersiz stok (mevcut: " + this.#stok + ")");
    }
    this.#stok = this.#stok - adet;
    return adet * this.#fiyat;
  }

  bilgi() {
    return this.ad + " - Fiyat: " + this.#fiyat + " TL - Stok: " + this.#stok;
  }
}

module.exports = Urun;
