import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import CarCard from '../components/CarCard';

export default function OwnerDashboard(){
  const [cars, setCars] = useState([]);

  useEffect(() => {
    fetchCars();
  }, []);

  async function fetchCars() {
    try {
      const res = await api.get('/cars/view');
      setCars(res.data);
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <div className="container mt-4 mb-5">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <div>
          <h2>CarFlair Owner</h2>
          <div className="text-muted">Welcome, Car Owner</div>
        </div>
        <button className="btn btn-outline-secondary">Logout</button>
      </div>

      <div className="row mb-4">
        <div className="col-md-4">
          <div className="stat-card">
            <div className="stat-title">Total Cars</div>
            <div className="stat-value">{cars.length}</div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="stat-card">
            <div className="stat-title">Active Bookings</div>
            <div className="stat-value">0</div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="stat-card">
            <div className="stat-title">Total Revenue</div>
            <div className="stat-value">₹0</div>
          </div>
        </div>
      </div>

      <div className="card fleet-card p-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <div>
            <h4>Car Fleet</h4>
            <div className="text-muted">Manage your car listings</div>
          </div>
          <button className="btn btn-gradient">+ Add Car</button>
        </div>

        <div className="row">
          {cars.map(car => (
            <div className="col-md-6 mb-4" key={car.id}>
              <CarCard car={car} />
            </div>
          ))}
          {cars.length === 0 && <div className="text-muted p-4">No cars yet — add one via POST /cars/add or use Add Car button (demo).</div>}
        </div>
      </div>
    </div>
  );
}