// One deal card: everything a shopper needs to judge a deal — product, store,
// sale price, usual price, discount computed from the two, saving, the honest
// verdict with its evidence, when it was checked, and the store link.
import { CATEGORIES, VERDICTS } from "./deals.js";

export function discountPct(deal) {
  return Math.round(((deal.was - deal.price) / deal.was) * 100);
}

export function saving(deal) {
  return Math.round((deal.was - deal.price) * 100) / 100;
}

export function formatPrice(value) {
  return "€" + value.toFixed(2).replace(".", ",");
}

export function formatChecked(iso) {
  const d = new Date(iso);
  const day = d.getUTCDate();
  const month = d.toLocaleString("en-GB", { month: "short", timeZone: "UTC" });
  const hh = String(d.getUTCHours()).padStart(2, "0");
  const mm = String(d.getUTCMinutes()).padStart(2, "0");
  return `${day} ${month} 2026, ${hh}:${mm} UTC`;
}

function escapeHtml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function dealCard(deal) {
  const pct = discountPct(deal);
  const save = saving(deal);
  const category = CATEGORIES.find((c) => c.id === deal.category);
  const verdict = VERDICTS[deal.verdict];
  const offText = pct > 0 ? `−${pct}%` : pct < 0 ? `+${-pct}%` : "0%";
  const offClass = pct > 0 ? "off" : "off up";
  const savingHtml =
    save > 0
      ? `<p class="saving">You save ${formatPrice(save)}</p>`
      : save < 0
        ? `<p class="saving none">${formatPrice(-save)} above the usual price</p>`
        : `<p class="saving none">No saving against the usual price</p>`;
  return `<article class="card">
    <div class="topline">
      <span class="chip">${escapeHtml(category ? category.label : deal.category)}</span>
      <span class="badge ${deal.verdict}">${escapeHtml(verdict.label)}</span>
    </div>
    <h2>${escapeHtml(deal.title)}</h2>
    <p class="store"><b>${escapeHtml(deal.store)}</b></p>
    <div class="prices">
      <span class="sale">${formatPrice(deal.price)}</span>
      <span class="was">${formatPrice(deal.was)}</span>
      <span class="${offClass}">${offText}</span>
    </div>
    ${savingHtml}
    <p class="evidence">${escapeHtml(deal.evidence)}</p>
    <p class="meta">Checked ${formatChecked(deal.checked)} · Source: ${escapeHtml(deal.source)}<br>
    <a href="${escapeHtml(deal.url)}" target="_blank" rel="noopener">View at ${escapeHtml(deal.store)} →</a></p>
  </article>`;
}

export function renderGrid(grid, deals) {
  if (deals.length === 0) {
    grid.innerHTML =
      `<div class="empty"><p><b>No deals match those filters.</b></p><p>Try a lower minimum discount or clear the search.</p></div>`;
    return;
  }
  grid.innerHTML = deals.map(dealCard).join("");
}
