import React from 'react';

export default function Home() {
  return (
    <>
      <header className="hero d-flex align-items-center">
        <div className="container text-center text-white">
          <h1 className="hero-title">Premium Car <span className="hero-accent">Rental Service</span></h1>
          <p className="lead mt-3">Discover the freedom of the road with our premium fleet. From luxury sedans to family SUVs, find your perfect ride today.</p>
          <div className="mt-4">
            <button className="btn btn-gradient btn-lg me-3">Start Booking Now</button>
            <button className="btn btn-outline-light btn-lg">List Your Car</button>
          </div>
        </div>
      </header>

      <section className="features container mt-5">
        <div className="row">
          <div className="col-md-4">
            <div className="feature-card">
              <div className="icon">📍</div>
              <h5>Multiple Locations</h5>
              <p className="text-muted">Available across major cities in India</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="feature-card">
              <div className="icon">⏰</div>
              <h5>Flexible Timing</h5>
              <p className="text-muted">Book by the hour or by the day</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="feature-card">
              <div className="icon">🤝</div>
              <h5>Trusted Service</h5>
              <p className="text-muted">Verified cars and trusted owners</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}