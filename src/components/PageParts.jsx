export const DemoNote = () => <p className="demo">Data contoh • bukan informasi tempat sebenarnya</p>;

export const BackButton = ({ to }) => (
  <button className="back" type="button" onClick={() => { window.location.hash = to; }}>
    <span aria-hidden="true">←</span> Kembali
  </button>
);

export const PhotoPlaceholder = () => (
  <div className="photo" role="img" aria-label="Placeholder foto makanan">
    <small>FOTO MAKANAN</small><b>Nasi &amp; lauk rumahan</b><i>Placeholder foto • dapat diganti</i>
  </div>
);
