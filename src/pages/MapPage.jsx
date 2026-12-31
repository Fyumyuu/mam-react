import { useState } from 'react';
import { BackButton, DemoNote } from '../components/PageParts.jsx';
import { PinIcon } from '../components/Icons.jsx';
import { ADDRESS } from '../data/places.js';

export default function MapPage({ place }) {
  const [clicked, setClicked] = useState(false);
  return (
    <>
      <BackButton to={`tempat/${place.id}`} /><DemoNote />
      <p className="eyebrow">PETA &amp; PETUNJUK ARAH</p>
      <h1 className="map-title" tabIndex={-1}>{place.name}</h1>
      <div className="map" role="img" aria-label={`Skema lokasi ilustratif: ${place.name} dan area kampus`}>
        <div>SKEMA LOKASI</div>
        <div className="pin"><PinIcon />{place.name}</div>
        <div className="campus"><span><b>Area kampus</b>Ilustratif</span></div>
        <div />
      </div>
      <p className="demo map-note">Peta ilustratif • bukan navigasi aktual. Tidak menunjukkan rute atau lokasi sebenarnya.</p>
      <p className="map-distance">± {place.distance} m dari kampus · contoh</p>
      <p className="demo map-address">Alamat placeholder: {ADDRESS}</p>
      <button className="btn" type="button" onClick={() => setClicked(true)}>Buka Petunjuk Arah <span aria-hidden="true">↗</span></button>
      <p className="demo" role="status">
        {clicked ? 'Ini hanya pratinjau tombol. Petunjuk arah nyata belum tersedia.' : 'Pratinjau tombol saja; petunjuk arah nyata belum tersedia.'}
      </p>
    </>
  );
}
