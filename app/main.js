// Entry point: fills the filter controls, reads the filter state from the
// URL hash (so a filtered view is a link), and re-renders the grid on every
// change. No network: everything shown comes from deals.js.
import { CATEGORIES, DEALS, STORES, VERDICTS } from "./deals.js";
import { applyFilters, sortDeals } from "./filters.js";
import { renderGrid } from "./cards.js";
import { startCountdown } from "./countdown.js";

const grid = document.getElementById("grid");
const stats = document.getElementById("stats");
const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");
const storeSelect = document.getElementById("store");
const minDiscountSelect = document.getElementById("minDiscount");
const sortSelect = document.getElementById("sort");

function fillSelect(select, options, allLabel) {
  select.innerHTML =
    `<option value="all">${allLabel}</option>` +
    options.map((o) => `<option value="${o.id ?? o}">${o.label ?? o}</option>`).join("");
}
fillSelect(categorySelect, CATEGORIES, "All categories");
fillSelect(storeSelect, STORES, "All stores");

function readState() {
  const params = new URLSearchParams(location.hash.slice(1));
  return {
    query: params.get("q") ?? "",
    category: params.get("cat") ?? "all",
    store: params.get("store") ?? "all",
    minDiscount: Number(params.get("min") ?? 0),
    sort: params.get("sort") ?? "best",
  };
}

function writeState(state) {
  const params = new URLSearchParams();
  if (state.query) params.set("q", state.query);
  if (state.category !== "all") params.set("cat", state.category);
  if (state.store !== "all") params.set("store", state.store);
  if (state.minDiscount > 0) params.set("min", String(state.minDiscount));
  if (state.sort !== "best") params.set("sort", state.sort);
  const hash = params.toString();
  history.replaceState(null, "", hash ? `#${hash}` : location.pathname + location.search);
}

function currentState() {
  return {
    query: searchInput.value,
    category: categorySelect.value,
    store: storeSelect.value,
    minDiscount: Number(minDiscountSelect.value),
    sort: sortSelect.value,
  };
}

function render() {
  const state = currentState();
  const shown = sortDeals(applyFilters(DEALS, state), state.sort);
  renderGrid(grid, shown);
  const newLows = DEALS.filter((d) => d.verdict === "NEW_LOW").length;
  const strong = DEALS.filter((d) => d.verdict === "STRONG").length;
  stats.innerHTML =
    `<b>${shown.length}</b> of <b>${DEALS.length}</b> deals shown · ` +
    `<b>${newLows}</b> new lows · <b>${strong}</b> strong · all prices checked 28 Nov 2026`;
}

function applyStateToControls(state) {
  searchInput.value = state.query;
  categorySelect.value = CATEGORIES.some((c) => c.id === state.category) ? state.category : "all";
  storeSelect.value = STORES.includes(state.store) ? state.store : "all";
  minDiscountSelect.value = ["0", "10", "20", "30", "40"].includes(String(state.minDiscount))
    ? String(state.minDiscount)
    : "0";
  sortSelect.value = ["best", "discount", "saving", "price-asc", "price-desc"].includes(state.sort)
    ? state.sort
    : "best";
}

for (const el of [searchInput, categorySelect, storeSelect, minDiscountSelect, sortSelect]) {
  el.addEventListener("input", () => {
    writeState(currentState());
    render();
  });
}
window.addEventListener("hashchange", () => {
  applyStateToControls(readState());
  render();
});

applyStateToControls(readState());
render();
startCountdown(document.getElementById("countdown"));
