import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import productsData from "../../data/products";
import FilterButton from "../../components/FilterButton/FilterButton";
import ProductCard from "../../components/ProductCard/ProductCard";

const Results = () => {
  const [filtered, setFiltered] = useState([]);
  const location = useLocation();

  //Declaración de filtros solicitados en el ejercicio
  const [filters, setFilters] = useState({
    condition: false,
    location: false,
    order: false,
  });

  //Recuperación de los valores obtenidos en la URL (obteniendo país así como valor ingresado en nuestro input)
  const params = new URLSearchParams(location.search);
  const country = params.get("country");
  const query = params.get("query");

  console.log("productsData", productsData);

  useEffect(() => {
    //Variable que mostrará los valores filtrados

    let results = [...productsData];

    //Validación a aplicar en caso de tener un valor en nuestro parámetro query

    if (query) {
      results = results.filter((p) =>
        p.title.toLowerCase().includes(query.toLowerCase())
      );
    }

    //Filtro para la condición
    if (filters.condition) {
      results = results.filter((p) => p.condition === "new");
    }

    // Filtro para la ubicación
    if (filters.location) {
      results = results.filter((p) =>
        p.location.toLowerCase().includes("ciudad de méxico")
      );
    }
    //  Orden por precio

    if (filters.order) {
      results = results.sort((a, b) => b.price - a.price);
    }

    //Actualización del estado filtered por medio de setFiltered al recibir el arreglo ya filtrado para posteriormente ser iterado según también las condicionales ingresadas
    setFiltered(results);
    console.log("VALORES FILTRADOS NUEVAMENTE", results);
  }, [query, filters]);

  // 🔹 Manejar activación de filtros
  const toggleFilter = (key) => {
    setFilters((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="container mt-5">
      <div>
        <div>
          <h2 className="text-center mt-3 mb-4">Resultados para "{query}"</h2>
        </div>
        <div className="d-flex justify-content-end">
          <FilterButton
            label="Solo nuevos"
            isActive={filters.condition}
            onClick={() => toggleFilter("condition")}
          />
          <FilterButton
            label="Ubicación: CDMX"
            isActive={filters.location}
            onClick={() => toggleFilter("location")}
          />
          <FilterButton
            label="Ordenar por precio ↓"
            isActive={filters.order}
            onClick={() => toggleFilter("order")}
          />
        </div>
      </div>

      <div className="mt-3 d-flex flex-wrap gap-3 justify-content-center">
        {filtered.length > 0 ? (
          filtered.map((p) => (
            <ProductCard
              key={p.id}
              image={p.image}
              title={p.title}
              price={p.price}
              condition={p.condition}
              location={p.location}
            />
          ))
        ) : (
          <p className="mt-3 text-center text-muted">
            No se encontraron resultados.
          </p>
        )}
      </div>
    </div>
  );
};

export default Results;
