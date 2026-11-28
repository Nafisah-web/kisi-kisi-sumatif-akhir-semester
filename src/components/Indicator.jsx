import { Badge, Highlight } from "./UI";
export default function Indicator({ i, progress, toggle, query }) {
  return (
    <label className={`indicator ${progress[i.id] ? "checked" : ""}`}>
      <input
        type="checkbox"
        checked={!!progress[i.id]}
        onChange={() => toggle(i.id)}
      />
      <span className="check-box">
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <path d="m4 10 4 4 8-8" />
        </svg>
      </span>
      <span className="indicator-copy">
        <Badge level={i.level} />
        <span>
          <Highlight text={i.teks} query={query} />
        </span>
        <small>
          {progress[i.id] ? "Sudah dipelajari" : "Tandai sudah dipelajari"}
        </small>
      </span>
    </label>
  );
}
