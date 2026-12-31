import { formatRupiah } from '../utils/filter.js';

export default function FoodCard({ place, showThumbnail = false, onSelect }) {
  return (
    <a className="place" href={`#tempat/${place.id}`} onClick={onSelect}>
      {showThumbnail && <div className="thumb" aria-hidden="true">{place.thumbnail}</div>}
      <div className="info">
        <h3>{place.name}</h3>
        <p className="price">Mulai {formatRupiah(place.price)} · {place.distance} m</p>
        <p>Buka {place.hours}</p>
      </div>
      <span className="go" aria-hidden="true">↗</span>
    </a>
  );
}
