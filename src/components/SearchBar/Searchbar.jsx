// src/components/SearchBar/SearchBar.jsx
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./SearchBar.css";

const SearchBar = ({ initialCountry = "" }) => {
  const [query, setQuery] = useState("");
  const [country, setCountry] = useState(initialCountry);

  const navigate = useNavigate();
  const location = useLocation();

  // Mantener country actualizado si la URL cambia
  useState(() => {
    const params = new URLSearchParams(location.search);
    const selectedCountry = params.get("country") || initialCountry;
    setCountry(selectedCountry);
  }, [location.search]);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/results?country=${country}&query=${query}`);
  };

  return (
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
  );
};

export default SearchBar;
