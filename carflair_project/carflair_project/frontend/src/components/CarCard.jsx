import React from 'react';

export default function CarCard({car}) {
  return (
    <div className="card car-card shadow-sm">
      <div className="position-relative">
        <img src={car.imageUrl || 'https://via.placeholder.com/800x450?text=Car+Image'} alt={car.model} className="card-img-top car-image"/>
        <span className={`badge availability-badge ${car.availability === 'AVAILABLE' ? 'bg-success' : 'bg-secondary'}`}>
          {car.availability || 'UNKNOWN'}
        </span>
      </div>
      <div className="card-body">
        <h5 className="card-title">{car.model}</h5>
        <p className="text-muted mb-1">{car.regNumber || '—'}</p>
        <div className="d-flex justify-content-between align-items-center">
          <div className="fw-bold">₹{car.pricePerDay || '-'}/day</div>
          <div>
            <button className="btn btn-sm btn-outline-primary me-2">Edit</button>
            <button className="btn btn-sm btn-primary">View</button>
          </div>
        </div>
      </div>
    </div>
  );
}