import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light topbar">
      <div className="container-fluid">
        <Link className="navbar-brand d-flex align-items-center" to="/">
          <span className="logo-icon">🚗</span>
          <span className="ms-2 brand-text">CarFlair</span>
        </Link>

        <div className="d-flex">
          <Link to="/owner/login" className="btn btn-sm btn-outline-light me-2">Car Owner Portal</Link>
          <Link to="/" className="btn btn-sm btn-gradient">Rent a Car</Link>
        </div>
      </div>
    </nav>
  );
}