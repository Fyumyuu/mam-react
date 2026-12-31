import SearchBar from '../components/SearchBar.jsx';
import CategoryFilter from '../components/CategoryFilter.jsx';
import FoodCard from '../components/FoodCard.jsx';
import { BackButton, DemoNote } from '../components/PageParts.jsx';
import { CATEGORIES } from '../data/places.js';
import { formatNumber, isRangeValid } from '../utils/filter.js';

const QUICK_RANGES = [
  { label: 'Semua harga', min: '', max: '' },
  { label: '≤ Rp15.000', min: '', max: '15000' },
  { label: 'Rp10.000–18.000', min: '10000', max: '18000' },
  { label: 'Rp18.000–25.000', min: '18000', max: '25000' },
];

function PriceInput({ label, value, placeholder, onChange }) {
  // Nilai disimpan sebagai angka saja, titik ribuan hanya untuk tampilan.
  return (
    <label>{label}
      <span className="box">Rp
        <input inputMode="numeric" autoComplete="off" placeholder={placeholder}
          value={formatNumber(value)}
          onChange={(e) => onChange(e.target.value.replace(/\D/g, ''))} />
      </span>
    </label>
  );
}

export default function SearchPage({ filters, matches, onChange, onReset, onSearch, onSelect }) {
  const valid = isRangeValid(filters);
  return (
    <>
      <BackButton to="" /><DemoNote />
      <h1 tabIndex={-1}>Cari yang pas.</h1>
      <p className="lead">Pas di selera, pas di kantong.</p>
      <SearchBar value={filters.query} onChange={(query) => onChange({ query })}
        onSubmit={onSearch} showFilterLink={false} />
      <CategoryFilter categories={CATEGORIES} selected={filters.category}
        onSelect={(category) => onChange({ category })} />
      <div className="row"><h2>Anggaran makan</h2><button className="link" type="button" onClick={onReset}>Reset</button></div>
      <div className="field">
        <PriceInput label="Harga minimum" placeholder="0" value={filters.minPrice}
          onChange={(minPrice) => onChange({ minPrice })} />
        <PriceInput label="Harga maksimum" placeholder="Tanpa batas" value={filters.maxPrice}
          onChange={(maxPrice) => onChange({ maxPrice })} />
      </div>
      {!valid && <p className="field-error" role="alert">Harga minimum tidak boleh lebih besar daripada harga maksimum.</p>}
      <p className="hint">Berdasarkan harga makanan termurah.</p>
      <div className="chips" role="group" aria-label="Pilihan cepat kisaran harga">
        {QUICK_RANGES.map((range) => (
          <button key={range.label} type="button" className="chip"
            aria-pressed={filters.minPrice === range.min && filters.maxPrice === range.max}
            onClick={() => onChange({ minPrice: range.min, maxPrice: range.max })}>
            {range.label}
          </button>
        ))}
      </div>
      <p className="hint hint--spaced" role="status">
        {valid ? `${matches.length} tempat cocok · pratinjau` : 'Periksa kembali rentang harga.'}
      </p>
      {matches[0] && <FoodCard place={matches[0]} onSelect={onSelect} />}
      <div className="apply-wrap">
        <button className="btn" type="button" disabled={!valid} onClick={onSearch}>
          Terapkan Filter · {matches.length} tempat <span aria-hidden="true">→</span>
        </button>
      </div>
    </>
  );
}
