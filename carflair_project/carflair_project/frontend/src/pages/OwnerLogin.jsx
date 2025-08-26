import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function OwnerLogin() {
  const [email, setEmail] = useState('owner@carflair.com');
  const [password, setPassword] = useState('password');
  const nav = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem('token', 'fake-jwt-token');
    localStorage.setItem('role', 'ADMIN');
    nav('/owner/dashboard');
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card login-card p-4">
            <h3 className="card-title text-center">Car Owner Portal</h3>
            <p className="text-center text-muted">Manage your fleet and bookings</p>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label>Email</label>
                <div className="input-group">
                  <span className="input-group-text">📧</span>
                  <input className="form-control" value={email} onChange={e => setEmail(e.target.value)} />
                </div>
              </div>

              <div className="mb-3">
                <label>Password</label>
                <div className="input-group">
                  <span className="input-group-text">🔒</span>
                  <input type="password" className="form-control" value={password} onChange={e => setPassword(e.target.value)} />
                </div>
              </div>

              <button className="btn btn-gradient w-100">Login</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}