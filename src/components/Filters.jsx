import { mapel } from "../data/kisiKisi";
import { levels } from "../utils/stats";
export default function Filters({
  global = false,
  filter,
  setFilter,
  level,
  setLevel,
  status,
  setStatus,
}) {
  return (
    <div className="filters">
      {global && (
        <label>
          Mapel
          <select
            aria-label="Mapel"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="all">Semua mapel</option>
            {mapel.map((m) => (
              <option key={m.id} value={m.id}>
                {m.nama}
              </option>
            ))}
          </select>
        </label>
      )}
      <label>
        Level kognitif
        <select
          aria-label="Level kognitif"
          value={level}
          onChange={(e) => setLevel(e.target.value)}
        >
          <option value="all">Semua level</option>
          {levels.map((l) => (
            <option key={l}>{l}</option>
          ))}
        </select>
      </label>
      <label>
        Status belajar
        <select
          aria-label="Status belajar"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="all">Semua status</option>
          <option value="done">Sudah dipelajari</option>
          <option value="todo">Belum dipelajari</option>
        </select>
      </label>
      {(level !== "all" || status !== "all" || filter !== "all") && (
        <button
          className="text-button"
          onClick={() => {
            setLevel("all");
            setStatus("all");
            setFilter("all");
          }}
        >
          Hapus filter
        </button>
      )}
    </div>
  );
}
