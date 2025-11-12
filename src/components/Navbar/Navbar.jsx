import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Navbar.css";
import logoML from "../../assets/mercadolibre.svg"; // Asegúrate de tener el logo

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-ml shadow-sm">
      <div className="container-fluid px-4">
        {/* Logo */}
        <a className="navbar-brand d-flex align-items-center" href="#">
          <img src={logoML} alt="Mercado Libre" className="navbar-logo me-2" />
        </a>

        {/* Botón menú móvil */}
        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Enlaces */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center">
            <li className="nav-item mx-2">
              <a className="nav-link nav-text" href="#">
                Categorías
              </a>
            </li>
            <li className="nav-item mx-2">
              <a className="nav-link nav-text" href="#">
                Ofertas
              </a>
            </li>
            <li className="nav-item mx-2">
              <a className="nav-link nav-text" href="#">
                Historial
              </a>
            </li>
            <li className="nav-item mx-2">
              <a className="nav-link nav-text" href="#">
                Supermercado
              </a>
            </li>
            <li className="nav-item mx-2">
              <a className="nav-link nav-text" href="#">
                Moda
              </a>
            </li>
            <li className="nav-item mx-2">
              <a className="btn btn-outline-dark btn-sm px-3" href="#">
                Ingresar
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
