import assert from "node:assert/strict";
import { mapel } from "../src/data/kisiKisi.js";
import { materiPerTp, rujukanMateri } from "../src/data/materi.js";
const tujuan = mapel.flatMap((m) => m.tujuan);
assert.deepEqual(
  Object.keys(materiPerTp).sort(),
  tujuan.map((t) => t.kode).sort(),
);
const contoh = new Set();
for (const tp of tujuan) {
  const materi = materiPerTp[tp.kode];
  assert(
    materi.judul && materi.poin.length >= 3,
    `${tp.kode}: konsep inti tidak lengkap`,
  );
  assert.equal(
    materi.pengayaan.length,
    2,
    `${tp.kode}: konsep terkait tidak lengkap`,
  );
  assert.equal(
    materi.contohVariasi.length,
    2,
    `${tp.kode}: variasi contoh tidak lengkap`,
  );
  assert(
    materi.kesalahanUmum.length >= 40 &&
      materi.latihan.pertanyaan.length >= 40 &&
      materi.latihan.petunjuk.length >= 30,
    `${tp.kode}: latihan atau miskonsepsi tidak lengkap`,
  );
  for (const teks of materi.contohVariasi) {
    assert(!contoh.has(teks), `${tp.kode}: contoh terduplikasi`);
    contoh.add(teks);
  }
  for (const ref of materi.rujukan)
    assert(
      rujukanMateri[ref]?.url.startsWith("https://"),
      `${tp.kode}: rujukan tidak valid`,
    );
  assert(
    !/kunci jawaban|skor [0-9]|pedoman penskoran|nilai\s*=/i.test(
      JSON.stringify(materi),
    ),
    `${tp.kode}: penanda naskah penilaian dalam materi`,
  );
  assert(
    !/[\u{1F000}-\u{1FAFF}\u2600-\u27BF]/u.test(JSON.stringify(materi)),
    `${tp.kode}: emoji dalam materi`,
  );
}
console.log(
  `Lulus: ${tujuan.length} materi, ${contoh.size} contoh unik, seluruh latihan dan rujukan valid.`,
);
