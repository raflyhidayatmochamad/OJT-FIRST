import React from 'react'
import '../styles/Gallery.css'

function Gallery() {
  return (
    <section className="gallery-section">
      <h2><b>Best Seller Product</b></h2>
      <div className="gallery">
        <div className="card"><img src="/image/polisi2.jpg" alt="Map" /></div>
        <div className="card"><img src="/image/polisi3.jpg" alt="Map" /></div>
        <div className="card"><img src="/image/polisi4.jpg" alt="Map" /></div>
        <div className="card"><img src="/image/Polisi1.jpg" alt="Map" /></div>
      </div>
    </section>
  );
}

export default Gallery;
