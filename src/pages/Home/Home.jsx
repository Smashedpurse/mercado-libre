import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Carrusel from "../../components/Carrusel/Carrusel";
import "./Home.css";

const Home = () => {
  //Uso de useState para manejar el evento que se presenten en estas variables
  const [country, setCountry] = useState("");
  const [query, setQuery] = useState("");

  //Nuevamente el uso de navigate para la navegación
  const navigate = useNavigate();

  const location = useLocation();

  useEffect(() => {
    //Recuperación de la ubicación por medio de URLSearchParams creando un objeto que nos permit acceder de manera sencilla a los datos provenientes en los parámetros
    const params = new URLSearchParams(location.search);
    const selectedCountry = params.get("country") || "";
    console.log("selectedCountry", selectedCountry);

    setCountry(selectedCountry);
  }, [location.search]);

  const handleSearch = (e) => {
    e.preventDefault();
    //Navegación a la vista de results acompañado de los valores recuperados de los parámetros
    navigate(`/results?country=${country}&query=${query}`);
  };

  return (
    <>
      <div className="container mt-5">
        <form onSubmit={handleSearch} className="search-bar">
          <input
            type="text"
            className="search-input"
            placeholder="Buscar productos, marcas y más..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />

          <button type="submit" className="search-button">
            🔍
          </button>
        </form>
      </div>
      <div>
        <Carrusel />
      </div>
      ;
    </>
  );
};

export default Home;
