import SearchBar from '../components/SearchBar.jsx';
import FoodList from '../components/FoodList.jsx';
import FoodCard from '../components/FoodCard.jsx';
import { DemoNote, PhotoPlaceholder } from '../components/PageParts.jsx';
import { PLACES } from '../data/places.js';

export default function HomePage({ query, onQueryChange, onSearch, onSelect }) {
  const [featured, ...others] = PLACES;
  return (
    <div className="home">
      <section aria-labelledby="home-title">
        <DemoNote />
        <h1 id="home-title" tabIndex={-1}>Mau makan apa hari ini?</h1>
        <p className="lead">Temukan tempat makan di sekitar kampus.</p>
        <SearchBar value={query} onChange={onQueryChange} onSubmit={onSearch} />
        <PhotoPlaceholder />
      </section>
      <section aria-label="Pilihan tempat makan">
        <FoodCard place={featured} onSelect={onSelect} />
        <h2 className="sec">Masih di sekitar sini</h2>
        <FoodList places={others} onSelect={onSelect} />
        <p className="tag">Makan enak, nggak perlu jauh-jauh.</p>
      </section>
    </div>
  );
}
