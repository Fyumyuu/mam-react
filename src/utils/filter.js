export const EMPTY_FILTERS = { query: '', category: 'Semua', minPrice: '', maxPrice: '' };

export const formatNumber = (value) => (value ? Number(value).toLocaleString('id-ID') : '');
export const formatRupiah = (value) => 'Rp' + Number(value).toLocaleString('id-ID');

export const isRangeValid = ({ minPrice, maxPrice }) =>
  !minPrice || !maxPrice || Number(minPrice) <= Number(maxPrice);

export function filterPlaces(places, filters) {
  if (!isRangeValid(filters)) return [];
  const query = filters.query.trim().toLowerCase();
  const min = Number(filters.minPrice || 0);
  const max = filters.maxPrice ? Number(filters.maxPrice) : Infinity;

  return places
    .filter((p) =>
      (filters.category === 'Semua' || p.category === filters.category) &&
      `${p.name} ${p.keywords}`.toLowerCase().includes(query) &&
      p.price >= min && p.price <= max)
    .sort((a, b) => a.distance - b.distance);
}

export function rangeLabel({ minPrice, maxPrice }) {
  if (minPrice && maxPrice) return `${formatRupiah(minPrice)}–${formatRupiah(maxPrice)}`;
  if (maxPrice) return `≤ ${formatRupiah(maxPrice)}`;
  if (minPrice) return `≥ ${formatRupiah(minPrice)}`;
  return '';
}
