import React, { useEffect, useRef, useState } from "react";
import {
  GraduationCap,
  ChalkboardTeacher,
  CalendarBlank,
  BookOpen,
  SquaresFour,
  Stack,
  ChartBar,
  Printer,
  Moon,
  Sun,
  MagnifyingGlass,
  HandCoins,
  GlobeHemisphereEast,
  Flag,
  Scroll,
  PaintBrushBroad,
  Translate,
  HandsPraying,
  CaretRight,
  CaretLeft,
  CaretDown,
  Check,
  CheckCircle,
  X,
  ArrowCounterClockwise,
  Target,
  Lightbulb,
  Sparkle,
  Buildings,
} from "@phosphor-icons/react";
import { mapel, identitas as school } from "./data/kisiKisi";
import { useStorage } from "./hooks/useStorage";
import { indicators, percentage, levels } from "./utils/stats";
import { Ring, Count, Highlight, Badge } from "./components/UI";
import PrintView from "./features/PrintView";
import Indicator from "./components/Indicator";
import Filters from "./components/Filters";
import StudyCard from "./features/StudyCard";
import { materiPerTp } from "./data/materi";
const icons = {
  HandCoins,
  GlobeHemisphereEast,
  Flag,
  Scroll,
  PaintBrushBroad,
  Translate,
  HandsPraying,
};
const all = mapel.flatMap(indicators);
function Icon({ as: C, ...p }) {
  return <C aria-hidden="true" size={22} {...p} />;
}
export default function App() {
  const [page, setPage] = useState("home"),
    [subject, setSubject] = useState("fiqih"),
    [query, setQuery] = useState(""),
    [level, setLevel] = useState("all"),
    [status, setStatus] = useState("all"),
    [filter, setFilter] = useState("all"),
    [open, setOpen] = useState({}),
    [toast, setToast] = useState(""),
    [modal, setModal] = useState(false),
    [printScope, setPrintScope] = useState("all"),
    [printPreview, setPrintPreview] = useState(false),
    [card, setCard] = useState(0),
    [flipped, setFlipped] = useState(false);
  const [stored, setStored, storageFailed] = useStorage("sas-progress-v1", {});
  const progress =
    stored && typeof stored === "object" && !Array.isArray(stored)
      ? stored
      : {};
  const [theme, setTheme] = useStorage(
    "sas-theme-v1",
    matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light",
  );
  const dialog = useRef(null),
    touch = useRef(null),
    heading = useRef(null);
  const current = mapel.find((m) => m.id === subject),
    completed = all.filter((i) => progress[i.id]).length,
    pct = percentage(completed, all.length);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document
      .querySelectorAll('meta[name="theme-color"]')
      .forEach((m) => (m.content = theme === "dark" ? "#24182d" : "#eaf5f0"));
  }, [theme]);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2400);
    return () => clearTimeout(t);
  }, [toast]);
  useEffect(() => {
    if (modal) dialog.current?.showModal();
    else dialog.current?.close();
  }, [modal]);
  const navigate = (p) => {
    setPage(p);
    setQuery("");
    setLevel("all");
    setStatus("all");
    setFilter("all");
    setCard(0);
    setFlipped(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  };
  const choose = (m) => {
    setSubject(m.id);
    navigate("detail");
    setOpen({ [m.tujuan[0].kode]: true });
  };
  const toggle = (id, value) => {
    setStored((p) => ({
      ...(p && typeof p === "object" ? p : {}),
      [id]: value ?? !p?.[id],
    }));
    setToast(
      storageFailed
        ? "Progres diperbarui untuk sesi ini"
        : "Progres belajar diperbarui",
    );
  };
  const print = (scope) => {
    setPrintScope(scope);
    setPrintPreview(true);
    window.scrollTo({ top: 0, behavior: "instant" });
  };
  const match = (i) =>
    (level === "all" || i.level === level) &&
    (status === "all" ||
      (status === "done" ? !!progress[i.id] : !progress[i.id])) &&
    (filter === "all" || i.mapelId === filter) &&
    (!query.trim() ||
      `${i.teks} ${i.tp} ${i.kode} ${i.mapel}`
        .toLowerCase()
        .includes(query.trim().toLowerCase()));
  const searched = all.filter(match),
    deck = indicators(current),
    studyDeck = current.tujuan,
    activeStudy = studyDeck[card % studyDeck.length];
  const move = (d) => {
    setCard((n) => (n + d + studyDeck.length) % studyDeck.length);
    setFlipped(false);
    requestAnimationFrame(() => document.querySelector('.flash-area')?.scrollIntoView({block:'start',behavior:'auto'}));
  };
  useEffect(() => {
    if (page !== "cards") return;
    const key = (e) => {
      if (["INPUT", "SELECT", "TEXTAREA"].includes(e.target.tagName)) return;
      if (e.key === "ArrowRight") move(1);
      if (e.key === "ArrowLeft") move(-1);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [page, studyDeck.length]);
  const markStudy = (value) => {
    setStored((previous) => {
      const next = {
        ...(previous && typeof previous === "object" ? previous : {}),
      };
      for (const item of activeStudy.indikator) next[item.id] = value;
      return next;
    });
    setToast(
      storageFailed
        ? "Progres diperbarui untuk sesi ini"
        : "Progres belajar diperbarui",
    );
    move(1);
  };
  const nav = [
    ["home", SquaresFour, "Ringkasan"],
    ["subjects", BookOpen, "Mata pelajaran"],
    ["cards", Stack, "Kartu belajar"],
    ["progress", ChartBar, "Progres saya"],
  ];
  const Cards = () => (
    <div className="subject-grid">
      {mapel.map((m, n) => {
        const C = icons[m.icon],
          list = indicators(m),
          done = list.filter((i) => progress[i.id]).length;
        return (
          <button
            key={m.id}
            className={`subject-card tone-${n}`}
            style={{ "--order": n }}
            onClick={() => choose(m)}
          >
            <div className="card-top">
              <span className="subject-icon">
                <Icon as={C} size={32} weight="duotone" />
              </span>
              <span className="subject-count">
                {m.tujuan.length} tujuan pembelajaran
              </span>
              <Icon as={CaretRight} size={19} />
            </div>
            <h3>{m.nama}</h3>
            <div className="composition">
              {Object.entries(m.komposisi)
                .filter(([, v]) => v)
                .map(([k, v]) => (
                  <span key={k}>
                    {v} {{ pg: "PG", isian: "Isian", uraian: "Uraian" }[k]}
                  </span>
                ))}
            </div>
            <div className="card-bottom">
              <span>
                <strong>{done}</strong> / {list.length} indikator dipelajari
              </span>
              <Ring value={percentage(done, list.length)} size={43} />
            </div>
          </button>
        );
      })}
    </div>
  );
  const empty = (
    <div className="empty">
      <Icon as={MagnifyingGlass} size={56} weight="duotone" />
      <h3>Belum ada yang cocok</h3>
      <p>Coba kata kunci lain atau ubah filter belajarmu.</p>
    </div>
  );
  return (
    <>
      <div className={`app-shell ${printPreview ? "hide-for-preview" : ""}`}>
        <aside className="sidebar">
          <button className="brand" onClick={() => navigate("home")}>
            <span className="brand-icon">
              <Icon as={BookOpen} weight="duotone" size={29} />
            </span>
            <span>
              Kisi-Kisi
              <small>SAS · KELAS 5 AKHWAT</small>
            </span>
          </button>
          <div className="sidebar-label">RUANG BELAJARMU</div>
          <nav aria-label="Navigasi utama">
            {nav.map(([id, C, label]) => (
              <button
                key={id}
                aria-current={
                  page === id || (id === "subjects" && page === "detail")
                    ? "page"
                    : undefined
                }
                className={
                  page === id || (id === "subjects" && page === "detail")
                    ? "selected"
                    : ""
                }
                onClick={() => navigate(id)}
              >
                <Icon as={C} weight={page === id ? "fill" : "regular"} />
                {label}
                {id === "subjects" && (
                  <span className="nav-count">{mapel.length}</span>
                )}
              </button>
            ))}
          </nav>
          <div className="school-side">
            <Icon as={Buildings} weight="duotone" size={28} />
            <span>
              {school.sekolah}
              <small>{school.alamat}</small>
            </span>
          </div>
        </aside>
        <div className="workspace">
          <header className="topbar">
            <div className="breadcrumb">
              Ruang belajar <Icon as={CaretRight} size={14} />
              <strong>
                {page === "detail"
                  ? current.nama
                  : nav.find((n) => n[0] === page)?.[2]}
              </strong>
            </div>
            <div className="top-actions">
              <span className="term">
                <Icon as={CalendarBlank} size={18} />
                Ganjil 2026/2027
              </span>
              <button
                className="icon-button"
                aria-label={
                  theme === "dark"
                    ? "Aktifkan mode terang"
                    : "Aktifkan mode gelap"
                }
                onClick={() =>
                  setTheme((t) => (t === "dark" ? "light" : "dark"))
                }
              >
                <Icon as={theme === "dark" ? Sun : Moon} />
              </button>
              <span className="avatar">5A</span>
            </div>
          </header>
          <main id="main" tabIndex={-1} ref={heading}>
            <a className="skip-link" href="#content">
              Lewati ke konten
            </a>
            <div className="search-row">
              <label className="search">
                <Icon as={MagnifyingGlass} />
                <input
                  aria-label="Cari mapel, tujuan, atau indikator"
                  type="search"
                  enterKeyHint="search"
                  placeholder="Cari mapel, tujuan, atau indikator belajar…"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                <span className="search-hint">
                  Cari di {mapel.length} mapel
                </span>
              </label>
              <button
                className="button print-button"
                onClick={() => print(page === "detail" ? subject : "all")}
              >
                <Icon as={Printer} />
                Cetak {page === "detail" ? "mapel" : "kisi-kisi"}
              </button>
            </div>
            <div id="content" tabIndex={-1} className="page" key={page}>
              {query.trim() ? (
                <>
                  <div className="section-heading">
                    <div>
                      <p className="eyebrow">PENCARIAN GLOBAL</p>
                      <h1>Temukan bahan belajarmu</h1>
                      <p>
                        {searched.length} indikator ditemukan untuk “{query}”
                      </p>
                    </div>
                  </div>
                  <Filters
                    global
                    {...{
                      filter,
                      setFilter,
                      level,
                      setLevel,
                      status,
                      setStatus,
                    }}
                  />
                  {searched.length ? (
                    <div className="results">
                      {searched.map((i) => (
                        <article key={i.id}>
                          <p className="result-source">
                            {i.mapel} · {i.kode}
                          </p>
                          <h3>
                            <Highlight text={i.tp} query={query} />
                          </h3>
                          <Indicator i={i} {...{ progress, toggle, query }} />
                        </article>
                      ))}
                    </div>
                  ) : (
                    empty
                  )}
                </>
              ) : (
                <>
                  {(page === "home" || page === "subjects") && (
                    <>
                      {page === "home" ? (
                        <>
                          <section className="hero">
                            <div className="hero-copy">
                              <span className="hero-pill">
                                <span />
                                SEMESTER GANJIL 2026/2027
                              </span>
                              <h1>{school.judul}</h1>
                              <div className="hero-actions">
                                <button
                                  className="button primary"
                                  onClick={() => {
                                    setSubject("fiqih");
                                    navigate("cards");
                                  }}
                                >
                                  <Icon as={Stack} weight="duotone" />
                                  Mulai belajar
                                </button>
                                <span className="hero-note">
                                  <Icon as={CheckCircle} size={18} />
                                  Progres tersimpan otomatis
                                </span>
                              </div>
                              <div className="hero-teacher">
                                <Icon as={ChalkboardTeacher} size={18} />
                                Disusun oleh {school.guru}
                              </div>
                            </div>
                            <div className="hero-art" aria-hidden="true">
                              <span className="orbit orbit-one" />
                              <span className="orbit orbit-two" />
                              <span className="art-spark spark-one">
                                <Icon as={Sparkle} weight="fill" size={25} />
                              </span>
                              <span className="art-spark spark-two">
                                <Icon as={Sparkle} weight="fill" size={17} />
                              </span>
                              <div className="book back-book" />
                              <div className="book front-book">
                                <span className="book-spine" />
                                <Icon
                                  as={GraduationCap}
                                  size={70}
                                  weight="duotone"
                                />
                                <span className="book-lines" />
                              </div>
                              <div className="art-seal">
                                <Icon
                                  as={GraduationCap}
                                  weight="duotone"
                                  size={26}
                                />
                                <b>5</b>
                                <span>AKHWAT</span>
                              </div>
                            </div>
                          </section>
                          <div className="identity-strip">
                            <span>
                              <Icon as={Buildings} />
                              <strong>{school.sekolah}</strong>
                            </span>
                            <span>
                              <Icon as={GraduationCap} />
                              Kelas {school.kelas}
                            </span>
                            <span>
                              <Icon as={CalendarBlank} />
                              {school.semester}
                            </span>
                            <span className="identity-detail">
                              <Icon as={ChalkboardTeacher} />
                              Kepala Sekolah: {school.kepala} · {school.alamat}
                            </span>
                          </div>
                          <section
                            className="stats"
                            aria-label="Statistik kisi-kisi"
                          >
                            {[
                              [BookOpen, mapel.length, "Mata pelajaran"],
                              [
                                Target,
                                mapel.reduce((n, m) => n + m.tujuan.length, 0),
                                "Tujuan pembelajaran",
                              ],
                              [CheckCircle, all.length, "Indikator belajar"],
                              [
                                Scroll,
                                mapel.reduce((n, m) => n + m.jumlahSoal, 0),
                                "Total soal",
                              ],
                            ].map(([C, v, l]) => (
                              <div className="stat" key={l}>
                                <span className="stat-icon">
                                  <Icon as={C} weight="duotone" size={25} />
                                </span>
                                <div>
                                  <strong>
                                    <Count value={v} />
                                  </strong>
                                  <b>{l}</b>
                                </div>
                              </div>
                            ))}
                          </section>
                        </>
                      ) : (
                        <div className="section-heading">
                          <div>
                            <p className="eyebrow">EKSPLORASI MATERI</p>
                            <h1>Semua mata pelajaran</h1>
                            <p>
                              Pilih mapel dan kenali setiap tujuan
                              pembelajarannya.
                            </p>
                          </div>
                        </div>
                      )}
                      <div className="dashboard-grid">
                        <section>
                          <div className="section-heading compact">
                            <div>
                              <h2>Mau belajar apa hari ini?</h2>
                              <p>
                                Pilih mata pelajaran untuk mulai menjelajah.
                              </p>
                            </div>
                            <span className="label-pill">
                              {mapel.length} mata pelajaran
                            </span>
                          </div>
                          <Cards />
                        </section>
                        <aside className="right-column">
                          <section className="progress-panel">
                            <div className="panel-heading">
                              <h3>Perjalanan belajarmu</h3>
                              <Icon as={ChartBar} weight="duotone" />
                            </div>
                            <Ring value={pct} size={132} />
                            <p>
                              <strong>{completed}</strong> dari {all.length}{" "}
                              indikator sudah kamu pelajari.
                            </p>
                            <div className="linear-progress">
                              <span style={{ width: `${pct}%` }} />
                            </div>
                            <button
                              className="text-button"
                              onClick={() => navigate("progress")}
                            >
                              Lihat progres lengkap{" "}
                              <Icon as={CaretRight} size={15} />
                            </button>
                          </section>
                        </aside>
                      </div>
                    </>
                  )}
                  {page === "detail" && (
                    <>
                      <button
                        className="text-button back"
                        onClick={() => navigate("subjects")}
                      >
                        <Icon as={CaretLeft} />
                        Semua mata pelajaran
                      </button>
                      <section className="detail-hero">
                        <span className="subject-icon">
                          <Icon
                            as={icons[current.icon]}
                            size={40}
                            weight="duotone"
                          />
                        </span>
                        <div>
                          <p className="eyebrow">KISI-KISI MATA PELAJARAN</p>
                          <h1>{current.nama}</h1>
                          <p>
                            {current.subtitle} · {current.tujuan.length} TP ·{" "}
                            {deck.length} indikator
                          </p>
                        </div>
                        <button
                          className="button primary"
                          onClick={() => navigate("cards")}
                        >
                          <Icon as={Stack} />
                          Kartu belajar
                        </button>
                      </section>
                      <div className="detail-charts">
                        <section className="chart-panel">
                          <h2>Komposisi {current.jumlahSoal} soal</h2>
                          <div className="stacked">
                            {Object.entries(current.komposisi)
                              .filter(([, v]) => v)
                              .map(([k, v]) => (
                                <span
                                  key={k}
                                  className={`seg-${k}`}
                                  style={{
                                    width: `${(v / current.jumlahSoal) * 100}%`,
                                  }}
                                >
                                  {v}
                                </span>
                              ))}
                          </div>
                          <div className="chart-legend">
                            {Object.entries(current.komposisi)
                              .filter(([, v]) => v)
                              .map(([k, v]) => (
                                <span key={k}>
                                  {v}{" "}
                                  {
                                    {
                                      pg: "Pilihan ganda",
                                      isian: "Isian",
                                      uraian: "Uraian",
                                    }[k]
                                  }
                                </span>
                              ))}
                          </div>
                        </section>
                        <section className="chart-panel">
                          <h2>Distribusi level kognitif</h2>
                          <div className="level-bars">
                            {levels.map((l) => (
                              <div key={l}>
                                <Badge level={l} />
                                <div className="mini-track">
                                  <span
                                    className={`level-${l.toLowerCase()}`}
                                    style={{
                                      width: `${(deck.filter((i) => i.level === l).length / deck.length) * 100}%`,
                                    }}
                                  />
                                </div>
                                <b>
                                  {deck.filter((i) => i.level === l).length}
                                </b>
                              </div>
                            ))}
                          </div>
                        </section>
                      </div>
                      <div className="section-heading compact">
                        <div>
                          <h2>Tujuan pembelajaran</h2>
                          <p>Centang indikator yang sudah kamu pelajari.</p>
                        </div>
                        <button
                          className="button"
                          onClick={() => {
                            const isAll = current.tujuan.every(
                              (t) => open[t.kode],
                            );
                            setOpen(
                              Object.fromEntries(
                                current.tujuan.map((t) => [t.kode, !isAll]),
                              ),
                            );
                          }}
                        >
                          {current.tujuan.every((t) => open[t.kode])
                            ? "Tutup semua"
                            : "Buka semua"}
                        </button>
                      </div>
                      <Filters
                        {...{
                          filter,
                          setFilter,
                          level,
                          setLevel,
                          status,
                          setStatus,
                        }}
                      />
                      <div
                        className="level-chips"
                        aria-label="Filter cepat level"
                      >
                        {["all", ...levels].map((l) => (
                          <button
                            key={l}
                            aria-pressed={level === l}
                            onClick={() => setLevel(l)}
                          >
                            {l === "all" ? "Semua level" : l}
                          </button>
                        ))}
                      </div>
                      {!deck.filter(match).length
                        ? empty
                        : current.tujuan
                            .filter((t) =>
                              t.indikator.some((i) =>
                                match({
                                  ...i,
                                  mapelId: subject,
                                  tp: t.deskripsi,
                                  mapel: current.nama,
                                }),
                              ),
                            )
                            .map((t) => (
                              <section className="accordion" key={t.kode}>
                                <h3>
                                  <button
                                    aria-expanded={!!open[t.kode]}
                                    aria-controls={`panel-${t.kode}`}
                                    onClick={() =>
                                      setOpen((o) => ({
                                        ...o,
                                        [t.kode]: !o[t.kode],
                                      }))
                                    }
                                  >
                                    <span>
                                      <small>{t.kode}</small>
                                      {t.deskripsi}
                                    </span>
                                    <span className="accordion-meta">
                                      {
                                        t.indikator.filter(
                                          (i) => progress[i.id],
                                        ).length
                                      }
                                      /{t.indikator.length}
                                      <Icon
                                        as={CaretDown}
                                        style={{
                                          transform: open[t.kode]
                                            ? "rotate(180deg)"
                                            : "",
                                        }}
                                      />
                                    </span>
                                  </button>
                                </h3>
                                <div
                                  id={`panel-${t.kode}`}
                                  hidden={!open[t.kode]}
                                >
                                  {t.indikator
                                    .filter((i) =>
                                      match({
                                        ...i,
                                        mapelId: subject,
                                        tp: t.deskripsi,
                                        mapel: current.nama,
                                      }),
                                    )
                                    .map((i) => (
                                      <Indicator
                                        key={i.id}
                                        i={i}
                                        {...{ progress, toggle, query }}
                                      />
                                    ))}
                                </div>
                              </section>
                            ))}
                    </>
                  )}
                  {page === "cards" && (
                    <>
                      <div className="section-heading">
                        <div>
                          <p className="eyebrow">
                            MATERI PER TUJUAN PEMBELAJARAN
                          </p>
                          <h1>Kartu belajar</h1>
                          <p>
                            Materi dan contoh sesuai TP pada setiap mata
                            pelajaran.
                          </p>
                        </div>
                        <label className="subject-select">
                          Mata pelajaran
                          <select
                            aria-label="Pilih mata pelajaran kartu belajar"
                            value={subject}
                            onChange={(e) => {
                              setSubject(e.target.value);
                              setCard(0);
                              setFlipped(false);
                            }}
                          >
                            {mapel.map((m) => (
                              <option key={m.id} value={m.id}>
                                {m.nama}
                              </option>
                            ))}
                          </select>
                        </label>
                      </div>
                      <label className="study-tp-select">
                        Tujuan pembelajaran
                        <select
                          aria-label="Pilih tujuan pembelajaran"
                          value={activeStudy.kode}
                          onChange={(e) => {
                            setCard(
                              studyDeck.findIndex(
                                (t) => t.kode === e.target.value,
                              ),
                            );
                            setFlipped(false);
                          }}
                        >
                          {studyDeck.map((t) => (
                            <option key={t.kode} value={t.kode}>
                              {t.kode} · {materiPerTp[t.kode].judul}
                            </option>
                          ))}
                        </select>
                      </label>
                      <div className="flash-area">
                        <div
                          className="flash-meta"
                          aria-live="polite"
                          aria-atomic="true"
                        >
                          <span>{current.nama}</span>
                          <strong>
                            {card + 1} / {studyDeck.length} TP
                          </strong>
                        </div>
                        <StudyCard
                          key={`${subject}-${activeStudy.kode}`}
                          tujuan={activeStudy}
                          materi={materiPerTp[activeStudy.kode]}
                          flipped={flipped}
                          onFlip={() => setFlipped((v) => !v)}
                          onSwipe={move}
                          progress={progress}
                        />
                        <div className="flash-navigation">
                          <button
                            className="icon-button"
                            aria-label="Kartu sebelumnya"
                            onClick={() => move(-1)}
                          >
                            <Icon as={CaretLeft} />
                          </button>
                          <span>Geser kartu atau gunakan tombol navigasi</span>
                          <button
                            className="icon-button"
                            aria-label="Kartu berikutnya"
                            onClick={() => move(1)}
                          >
                            <Icon as={CaretRight} />
                          </button>
                        </div>
                        <p className="study-progress-note">
                          Pilihan di bawah berlaku untuk seluruh indikator pada
                          TP ini.
                        </p>
                        <div className="flash-actions">
                          <button
                            className="button"
                            onClick={() => {
                              markStudy(false);
                            }}
                          >
                            <Icon as={ArrowCounterClockwise} />
                            Ulangi lagi
                          </button>
                          <button
                            className="button primary"
                            onClick={() => {
                              markStudy(true);
                            }}
                          >
                            <Icon as={CheckCircle} />
                            Sudah paham
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                  {page === "progress" && (
                    <>
                      <div className="section-heading">
                        <div>
                          <p className="eyebrow">SETIAP LANGKAH BERARTI</p>
                          <h1>Progres belajarmu</h1>
                          <p>
                            {completed} dari {all.length} indikator sudah
                            dipelajari. Teruskan dengan ritmemu.
                          </p>
                        </div>
                        <button
                          className="button"
                          onClick={() => setModal(true)}
                        >
                          <Icon as={ArrowCounterClockwise} />
                          Reset progres
                        </button>
                      </div>
                      <div className="progress-summary">
                        <Ring value={pct} size={100} />
                        <div>
                          <h2>{pct}% perjalanan selesai</h2>
                          <p>Progres tersimpan di browser perangkat ini.</p>
                        </div>
                      </div>
                      <Cards />
                    </>
                  )}
                </>
              )}
            </div>
            <footer>
              <div>
                <strong>{school.sekolah}</strong>
                <p>
                  {school.alamat} · Kelas {school.kelas} · {school.semester}
                </p>
                <p>Kepala Sekolah: {school.kepala}</p>
              </div>
              <span>
                &copy; 2026 {school.sekolah}
                <br />
                Disusun oleh {school.guru}
              </span>
            </footer>
          </main>
        </div>
        <nav
          className="mobile-nav"
          aria-label="Navigasi mobile"
          style={{
            "--tab-index":
              page === "detail"
                ? 1
                : Math.max(
                    0,
                    nav.findIndex((n) => n[0] === page),
                  ),
          }}
        >
          {nav.map(([id, C, l]) => (
            <button
              key={id}
              aria-current={page === id ? "page" : undefined}
              className={
                page === id || (page === "detail" && id === "subjects")
                  ? "selected"
                  : ""
              }
              onClick={() => navigate(id)}
            >
              <Icon as={C} weight="duotone" />
              <span>
                {
                  {
                    home: "Ringkasan",
                    subjects: "Mapel",
                    cards: "Kartu",
                    progress: "Progres",
                  }[id]
                }
              </span>
            </button>
          ))}
        </nav>
      </div>
      <dialog
        aria-labelledby="reset-title"
        aria-describedby="reset-description"
        ref={dialog}
        onCancel={() => setModal(false)}
        onClick={(e) => {
          if (e.target === dialog.current) setModal(false);
        }}
      >
        <div
          className="sheet-handle"
          aria-hidden="true"
          onTouchStart={(e) => (touch.current = { y: e.touches[0].clientY })}
          onTouchEnd={(e) => {
            if (
              touch.current &&
              e.changedTouches[0].clientY - touch.current.y > 55
            )
              setModal(false);
            touch.current = null;
          }}
        />
        <div className="dialog-inner">
          <span className="dialog-icon">
            <Icon as={ArrowCounterClockwise} size={36} weight="duotone" />
          </span>
          <h2 id="reset-title">Mulai dari awal?</h2>
          <p id="reset-description">
            Semua checklist belajar akan dihapus dari perangkat ini. Tindakan
            ini tidak dapat dibatalkan.
          </p>
          <div>
            <button
              autoFocus
              className="button"
              onClick={() => setModal(false)}
            >
              Batal
            </button>
            <button
              className="button primary"
              onClick={() => {
                setStored({});
                setModal(false);
                setToast("Semua progres telah direset");
              }}
            >
              Ya, reset progres
            </button>
          </div>
        </div>
      </dialog>
      <div
        role="status"
        aria-live="polite"
        className={`toast ${toast ? "visible" : ""}`}
      >
        {toast && (
          <>
            <Icon as={CheckCircle} />
            {toast}
          </>
        )}
      </div>
      {storageFailed && (
        <div role="status" className="storage-notice">
          Penyimpanan browser tidak tersedia. Progres hanya bertahan selama sesi
          ini.
        </div>
      )}
      <PrintView
        scope={printScope}
        preview={printPreview}
        onClose={() => setPrintPreview(false)}
      />
    </>
  );
}
