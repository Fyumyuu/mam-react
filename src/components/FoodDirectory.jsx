import { useEffect, useRef, useState } from 'react';
import Header from './Header.jsx';
import { BackButton } from './PageParts.jsx';
import HomePage from '../pages/HomePage.jsx';
import SearchPage from '../pages/SearchPage.jsx';
import ResultsPage from '../pages/ResultsPage.jsx';
import DetailPage from '../pages/DetailPage.jsx';
import MapPage from '../pages/MapPage.jsx';
import { PLACES } from '../data/places.js';
import { EMPTY_FILTERS, filterPlaces } from '../utils/filter.js';

const readRoute = () => window.location.hash.replace(/^#\/?/, '');

export default function FoodDirectory() {
  const [route, setRoute] = useState(readRoute);
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [detailBack, setDetailBack] = useState('');
  const mainRef = useRef(null);
  const previousRoute = useRef(route);

  useEffect(() => {
    const onHashChange = () => setRoute(readRoute());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Setiap pindah halaman: perbarui judul, gulir ke atas, dan fokuskan judul halaman.
  useEffect(() => {
    const heading = mainRef.current.querySelector('h1');
    document.title = `${heading.textContent} · MAM`;
    if (previousRoute.current !== route) {
      previousRoute.current = route;
      window.scrollTo(0, 0);
      heading.focus({ preventScroll: true });
    }
  }, [route]);

  const [view, id] = route.split('/');
  const place = PLACES.find((p) => p.id === id);
  const matches = filterPlaces(PLACES, filters);
  const updateFilters = (changes) => setFilters((current) => ({ ...current, ...changes }));
  const resetFilters = () => setFilters(EMPTY_FILTERS);
  const goToResults = () => { window.location.hash = 'hasil'; };
  const rememberPage = () => setDetailBack(view);

  // Tautan "#app" akan dibaca router sebagai nama halaman, jadi dicegah di sini.
  function skipToContent(event) {
    event.preventDefault();
    mainRef.current.focus();
  }

  let page;
  if (view === '') {
    page = <HomePage query={filters.query} onQueryChange={(query) => updateFilters({ query })}
      onSearch={goToResults} onSelect={rememberPage} />;
  } else if (view === 'cari') {
    page = <SearchPage filters={filters} matches={matches} onChange={updateFilters}
      onReset={resetFilters} onSearch={goToResults} onSelect={rememberPage} />;
  } else if (view === 'hasil') {
    page = <ResultsPage filters={filters} matches={matches} onChange={updateFilters}
      onReset={resetFilters} onSelect={rememberPage} />;
  } else if (view === 'tempat' && place) {
    page = <DetailPage place={place} backTo={detailBack} />;
  } else if (view === 'peta' && place) {
    page = <MapPage key={place.id} place={place} />;
  } else {
    page = <><BackButton to="" /><h1 tabIndex={-1}>Halaman tidak ditemukan.</h1></>;
  }

  return (
    <>
      <a className="skip" href="#app" onClick={skipToContent}>Lewati ke konten</a>
      <Header activeView={view} />
      <main id="app" className="wrap" tabIndex={-1} ref={mainRef}>{page}</main>
      <footer className="site-footer">
        <div className="wrap">Makan enak, nggak perlu jauh-jauh.<br /><small>MAM · Demonstrasi proyek pembelajaran. Bukan layanan pemesanan.</small></div>
      </footer>
    </>
  );
}
