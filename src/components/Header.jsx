import { SearchIcon } from './Icons.jsx';

export default function Header({ activeView }) {
  return (
    <header className="top">
      <div className="wrap top-inner">
        <a className="brand" href="#" aria-label="MAM, ke beranda">mam.</a>
        <nav className="nav" aria-label="Navigasi utama">
          <a href="#hasil" aria-current={activeView === 'hasil' ? 'page' : undefined}>Jelajah</a>
          <a className="ibtn" href="#cari" aria-label="Cari dan filter"><SearchIcon size={20} /></a>
        </nav>
      </div>
    </header>
  );
}
