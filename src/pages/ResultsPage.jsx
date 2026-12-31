import SearchBar from '../components/SearchBar.jsx';
import CategoryFilter from '../components/CategoryFilter.jsx';
import FoodList from '../components/FoodList.jsx';
import { BackButton, DemoNote } from '../components/PageParts.jsx';
import { CATEGORIES } from '../data/places.js';
import { rangeLabel } from '../utils/filter.js';

export default function ResultsPage({ filters, matches, onChange, onReset, onSelect }) {
  const query = filters.query.trim();
  const range = rangeLabel(filters);
  const clearPrice = () => onChange({ minPrice: '', maxPrice: '' });
  return (
    <>
      <BackButton to="cari" /><DemoNote />
      <h1 tabIndex={-1}>{query ? `Ada ${query} di dekatmu.` : 'Tempat makan di dekatmu.'}</h1>
      <div className="search-space" />
      <SearchBar value={filters.query} onChange={(value) => onChange({ query: value })} onSubmit={() => {}} />
      <CategoryFilter categories={CATEGORIES} selected={filters.category}
        onSelect={(category) => onChange({ category })} />
      {range && (
        <div className="row filter-summary">
          <span className="chip on filter-chip">{range}
            <button className="back" type="button" onClick={clearPrice} aria-label="Hapus filter harga">×</button>
          </span>
          <button className="link" type="button" onClick={clearPrice}>Hapus filter</button>
        </div>
      )}
      <div className="row result-summary"><b role="status">{matches.length} tempat ditemukan</b><span>Terdekat dulu</span></div>
      {matches.length > 0 ? (
        <FoodList places={matches} featureFirst onSelect={onSelect} />
      ) : (
        <div className="empty">
          <h2>Belum ada yang cocok.</h2>
          <p className="lead">Coba ubah kata pencarian, kategori, atau kisaran harganya.</p>
          <button className="link" type="button" onClick={onReset}>Tampilkan semua tempat</button>
        </div>
      )}
      <p className="notice"><span aria-hidden="true">ⓘ</span><span>Harga menunjukkan menu makanan termurah, belum termasuk minuman.</span></p>
    </>
  );
}
