// Countdown to the end of Black Friday / Cyber Monday: Monday 30 November
// 2026, 23:59:59 Lisbon time (WET, UTC+0 in November).
const END = Date.parse("2026-11-30T23:59:59Z");

function parts(ms) {
  const total = Math.max(0, Math.floor(ms / 1000));
  const d = Math.floor(total / 86400);
  const h = Math.floor((total % 86400) / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return { d, h, m, s };
}

export function renderCountdown(el) {
  const { d, h, m, s } = parts(END - Date.now());
  const pad = (n) => String(n).padStart(2, "0");
  el.textContent = `${d}d ${pad(h)}h ${pad(m)}m ${pad(s)}s`;
}

export function startCountdown(el) {
  renderCountdown(el);
  setInterval(() => renderCountdown(el), 1000);
}
