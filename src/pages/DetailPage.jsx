import { BackButton, DemoNote, PhotoPlaceholder } from '../components/PageParts.jsx';
import { ADDRESS } from '../data/places.js';
import { formatRupiah } from '../utils/filter.js';

export default function DetailPage({ place, backTo }) {
  return (
    <>
      <BackButton to={backTo} /><DemoNote />
      <PhotoPlaceholder />
      <h1 className="detail-title" tabIndex={-1}>{place.name}</h1>
      <p className="lead detail-description">{place.description}</p>
      <dl className="facts">
        <div><dt>Jam buka–tutup</dt><dd>{place.hours}</dd></div>
        <div><dt>Dari kampus</dt><dd>± {place.distance} m</dd></div>
      </dl>
      <p className="demo address-note">Alamat placeholder: {ADDRESS}</p>
      <a className="btn" href={`#peta/${place.id}`}>Lihat lokasi &amp; arah <span aria-hidden="true">↗</span></a>
      <div className="row menu-heading"><h2>Di menunya</h2><span className="supporting-label">Harga contoh</span></div>
      <ul className="menu">
        {place.menu.map(([item, price]) => <li key={item}><span>{item}</span><b>{formatRupiah(price)}</b></li>)}
      </ul>
      <section className="review" aria-label="Ulasan mahasiswa">
        <b>Ulasan</b><p className="review-status">Belum ada ulasan yang tersedia untuk contoh tempat ini.</p>
      </section>
    </>
  );
}
