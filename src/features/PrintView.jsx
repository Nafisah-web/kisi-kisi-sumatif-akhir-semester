import { Printer, X } from "@phosphor-icons/react";
import { mapel, identitas as s } from "../data/kisiKisi";
export default function PrintView({ scope, preview, onClose }) {
  return (
    <div className={`print-only ${preview ? "preview-active" : ""}`}>
      {preview && (
        <div className="print-toolbar">
          <div>
            <strong>Pratinjau cetak</strong>
            <span>
              {scope === "all"
                ? "Semua mata pelajaran"
                : mapel.find((m) => m.id === scope)?.nama}
            </span>
          </div>
          <button className="button" onClick={() => window.print()}>
            <Printer aria-hidden="true" size={20} />
            Cetak / simpan PDF
          </button>
          <button
            autoFocus
            className="icon-button"
            aria-label="Tutup pratinjau cetak"
            onClick={onClose}
          >
            <X aria-hidden="true" size={22} />
          </button>
        </div>
      )}
      {mapel
        .filter((m) => scope === "all" || m.id === scope)
        .map((m) => (
          <section className="print-subject" key={m.id}>
            <header>
              <h2>{s.sekolah}</h2>
              <p>{s.alamat}</p>
              <h3>{s.judul}</h3>
              <p>
                {s.semester} · Kelas {s.kelas}
              </p>
            </header>
            <h3>
              {m.nama} · {m.jumlahSoal} soal
            </h3>
            <p>
              {m.komposisi.pg} pilihan ganda · {m.komposisi.isian} isian ·{" "}
              {m.komposisi.uraian} uraian
            </p>
            <table>
              <thead>
                <tr>
                  <th>No</th>
                  <th>Tujuan Pembelajaran</th>
                  <th>Indikator</th>
                  <th>Level</th>
                </tr>
              </thead>
              <tbody>
                {m.tujuan.flatMap((t, n) =>
                  t.indikator.map((i, j) => (
                    <tr key={i.id}>
                      <td>
                        {n + 1}.{j + 1}
                      </td>
                      <td>
                        {t.kode}
                        <br />
                        {t.deskripsi}
                      </td>
                      <td>{i.teks}</td>
                      <td>{i.level}</td>
                    </tr>
                  )),
                )}
              </tbody>
            </table>
            <div className="signatures">
              <p>
                Mengetahui, Kepala Sekolah
                <br />
                <br />
                <br />
                <br />
                {s.kepala}
              </p>
              <p>
                Konawe, ………………
                <br />
                Guru
                <br />
                <br />
                <br />
                {s.guru}
              </p>
            </div>
          </section>
        ))}
    </div>
  );
}
