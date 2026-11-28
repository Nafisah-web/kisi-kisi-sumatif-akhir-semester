export const levels = ["Pemahaman", "Aplikasi", "Penalaran"];
export const indicators = (m) =>
  m.tujuan.flatMap((t) =>
    t.indikator.map((i) => ({
      ...i,
      kode: t.kode,
      tp: t.deskripsi,
      mapel: m.nama,
      mapelId: m.id,
    })),
  );
export const percentage = (a, b) => (b ? Math.round((a / b) * 100) : 0);
