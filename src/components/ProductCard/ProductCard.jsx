// src/components/ProductCard.jsx
import React from "react";

const ProductCard = ({ title, price, condition, location, image }) => {
  const conditionLabel =
    condition === "new" ? "Nuevo" : condition === "used" ? "Usado" : "N/A";

  return (
    <div
      className="card mb-4 shadow-sm d-flex flex-column "
      style={{ width: "300px", height: "420px" }}
    >
      {/* Imagen del producto */}
      <img
        src={image || "https://via.placeholder.com/300x180?text=Producto"}
        className="card-img-top"
        alt={title}
        style={{ objectFit: "cover", height: "180px" }}
      />

      <div className="card-body d-flex flex-column justify-content-between">
        {/* Título */}
        <h5 className="card-title text-primary fw-bold">{title}</h5>

        {/* Precio */}
        <p className="card-text mb-1">
          <strong>Precio:</strong> ${price.toLocaleString()}
        </p>

        {/* Condición */}
        <p className="card-text mb-1">
          <strong>Condición:</strong> {conditionLabel}
        </p>

        {/* Ubicación */}
        <p className="card-text text-muted mb-2">
          <i className="bi bi-geo-alt-fill text-danger me-1"></i>
          {location}
        </p>

        {/* Botón opcional */}
        <button className="btn btn-primary mt-auto">Ver más</button>
      </div>
    </div>
  );
};

export default ProductCard;
