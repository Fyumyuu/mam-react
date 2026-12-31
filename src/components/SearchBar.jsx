import { SearchIcon, SlidersIcon } from './Icons.jsx';

export default function SearchBar({ value, onChange, onSubmit, showFilterLink = true }) {
  function handleSubmit(event) {
    event.preventDefault();
    onSubmit();
  }
  return (
    <form className="search" role="search" onSubmit={handleSubmit}>
      <label>
        <SearchIcon />
        <span className="visually-hidden">Cari makanan atau tempat</span>
        <input type="search" maxLength={60} autoComplete="off" placeholder="Cari makanan atau tempat"
          value={value} onChange={(e) => onChange(e.target.value)} />
      </label>
      {showFilterLink && <a className="ibtn" href="#cari" aria-label="Buka filter"><SlidersIcon /></a>}
    </form>
  );
}
