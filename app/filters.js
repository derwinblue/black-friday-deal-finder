// Search, filters and sorting. Pure functions over the deal list — no DOM here,
// so the same rules drive the page and any test of it.
import { VERDICTS } from "./deals.js";
import { discountPct, saving } from "./cards.js";

export function applyFilters(deals, state) {
  const q = state.query.trim().toLowerCase();
  return deals.filter((deal) => {
    if (state.category !== "all" && deal.category !== state.category) return false;
    if (state.store !== "all" && deal.store !== state.store) return false;
    if (state.minDiscount > 0 && discountPct(deal) < state.minDiscount) return false;
    if (q) {
      const hay = `${deal.title} ${deal.store} ${deal.category}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

export function sortDeals(deals, sortKey) {
  const list = [...deals];
  switch (sortKey) {
    case "discount":
      return list.sort((a, b) => discountPct(b) - discountPct(a) || saving(b) - saving(a));
    case "saving":
      return list.sort((a, b) => saving(b) - saving(a) || discountPct(b) - discountPct(a));
    case "price-asc":
      return list.sort((a, b) => a.price - b.price);
    case "price-desc":
      return list.sort((a, b) => b.price - a.price);
    case "best":
    default:
      return list.sort(
        (a, b) =>
          VERDICTS[a.verdict].rank - VERDICTS[b.verdict].rank ||
          discountPct(b) - discountPct(a) ||
          saving(b) - saving(a),
      );
  }
}
