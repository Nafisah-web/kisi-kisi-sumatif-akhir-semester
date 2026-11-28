import { useRef } from "react";
import { BookOpen, Target, ArrowCounterClockwise } from "@phosphor-icons/react";
import { Badge } from "../components/UI";
import { rujukanMateri } from "../data/materi";
export default function StudyCard({
  tujuan,
  materi,
  flipped,
  onFlip,
  onSwipe,
  progress,
}) {
  const touch = useRef(null);
  return (
    <>
      <article
        className={`flashcard material-card ${flipped ? "flipped" : ""}`}
        aria-label={`Kartu ${tujuan.kode}`}
        onTouchStart={(e) => {
          if (e.target.closest("a,button,summary,select")) {
            touch.current = null;
            return;
          }
          touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        }}
        onTouchEnd={(e) => {
          if (!touch.current) return;
          const dx = e.changedTouches[0].clientX - touch.current.x,
            dy = e.changedTouches[0].clientY - touch.current.y;
          if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.4)
            onSwipe(dx < 0 ? 1 : -1);
          touch.current = null;
        }}
        onTouchCancel={() => (touch.current = null)}
      >
        <header className="material-heading">
          <span className="flash-icon">
            {flipped ? (
              <Target size={30} weight="duotone" aria-hidden="true" />
            ) : (
              <BookOpen size={30} weight="duotone" aria-hidden="true" />
            )}
          </span>
          <div>
            <p className="eyebrow">
              {flipped ? "TP DAN INDIKATOR" : "MATERI PEMBELAJARAN"}
            </p>
            <span className="material-code">{tujuan.kode}</span>
          </div>
        </header>
        {flipped ? (
          <div className="material-body">
            <h2>{tujuan.deskripsi}</h2>
            <h3>Indikator pembelajaran</h3>
            <ul className="material-indicators">
              {tujuan.indikator.map((i) => (
                <li key={i.id}>
                  <Badge level={i.level} />
                  <p>{i.teks}</p>
                  <small>
                    {progress[i.id] ? "Sudah dipelajari" : "Belum dipelajari"}
                  </small>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="material-body">
            <h2>{materi.judul}</h2>
            <ul className="material-points">
              {materi.poin.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <section className="material-related" aria-label="Konsep terkait">
              <h3>Konsep terkait</h3>
              <ul>
                {materi.pengayaan.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </section>
            {materi.bacaan && (
              <section className="material-recitation" aria-label="Bacaan doa">
                <p lang="ar" dir="rtl" className="arabic">
                  {materi.bacaan.arab}
                </p>
                <p className="transliteration">{materi.bacaan.latin}</p>
                <p>{materi.bacaan.arti}</p>
              </section>
            )}
            <section className="material-example">
              <h3>Contoh penerapan</h3>
              <ul>
                {materi.contohVariasi.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </section>
            <section
              className="material-misconception"
              aria-label="Kesalahan umum"
            >
              <h3>Kesalahan umum</h3>
              <p>{materi.kesalahanUmum}</p>
            </section>
            <section
              className="material-practice"
              aria-label="Latihan pemahaman"
            >
              <h3>Latihan pemahaman</h3>
              <p>{materi.latihan.pertanyaan}</p>
              <details className="practice-hint">
                <summary>Petunjuk berpikir</summary>
                <p>{materi.latihan.petunjuk}</p>
              </details>
            </section>
            {materi.rujukan.length > 0 && (
              <details className="material-sources">
                <summary>Rujukan</summary>
                <ul>
                  {materi.rujukan.map((id) => (
                    <li key={id}>
                      <a
                        href={rujukanMateri[id].url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {rujukanMateri[id].label}
                      </a>
                    </li>
                  ))}
                </ul>
              </details>
            )}
          </div>
        )}
      </article>
      <button
        className="button material-flip"
        aria-pressed={flipped}
        onClick={onFlip}
      >
        <ArrowCounterClockwise size={20} aria-hidden="true" />
        {flipped ? "Lihat materi" : "Lihat TP dan indikator"}
      </button>
    </>
  );
}
