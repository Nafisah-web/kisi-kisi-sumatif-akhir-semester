import { useEffect, useState } from "react";
export function Ring({ value = 0, size = 52 }) {
  return (
    <span className="ring" style={{ width: size, height: size }}>
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r="20" className="ring-track" />
        <circle
          cx="24"
          cy="24"
          r="20"
          className="ring-value"
          strokeDasharray={`${value * 1.257} 125.7`}
        />
      </svg>
      <b>
        {value}
        <small>%</small>
      </b>
    </span>
  );
}
export function Count({ value }) {
  const [n, S] = useState(value);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let start;
    const step = (t) => {
      start ??= t;
      const f = Math.min((t - start) / 650, 1);
      S(Math.round(value * (1 - (1 - f) ** 3)));
      if (f < 1) id = requestAnimationFrame(step);
    };
    let id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, [value]);
  return n;
}
export function Highlight({ text, query }) {
  if (!query.trim()) return text;
  const q = query.trim().toLocaleLowerCase();
  let pos = 0,
    idx;
  const parts = [];
  while ((idx = text.toLocaleLowerCase().indexOf(q, pos)) !== -1) {
    parts.push(
      text.slice(pos, idx),
      <mark key={idx}>{text.slice(idx, idx + q.length)}</mark>,
    );
    pos = idx + q.length;
  }
  parts.push(text.slice(pos));
  return parts;
}
export function Badge({ level }) {
  return <span className={`badge level-${level.toLowerCase()}`}>{level}</span>;
}
