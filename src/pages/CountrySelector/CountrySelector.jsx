import { useNavigate } from "react-router-dom";
import LogoMercadoLibre from "../../assets/logo_homecom_v2.png";
import "./CountrySelector.css";

const CountrySelector = () => {
  const navigate = useNavigate();

  //Una vez tengamos el valor de la opción seleccionada, por medio de navigate, nos redireccionaremos a la vista home y como parámetro mandaremos el valor del país seleccionado
  const handleSelectCountry = (countryCode) => {
    navigate(`/home?country=${countryCode}`);
  };

  //Estructura de ejemplo de api que consumiríamos según los paises según la disponibilidad del producto
  const COUNTRIES = [
    { code: "MLA", name: "Argentina", flag: "https://flagcdn.com/w40/ar.png" },
    { code: "MBO", name: "Bolivia", flag: "https://flagcdn.com/w40/bo.png" },
    { code: "MLB", name: "Brasil", flag: "https://flagcdn.com/w40/br.png" },
    { code: "MLC", name: "Chile", flag: "https://flagcdn.com/w40/cl.png" },
    { code: "MCO", name: "Colombia", flag: "https://flagcdn.com/w40/co.png" },
    { code: "MCR", name: "Costa Rica", flag: "https://flagcdn.com/w40/cr.png" },
    {
      code: "MRD",
      name: "República Dominicana",
      flag: "https://flagcdn.com/w40/do.png",
    },
    { code: "MEC", name: "Ecuador", flag: "https://flagcdn.com/w40/ec.png" },
    { code: "MGT", name: "Guatemala", flag: "https://flagcdn.com/w40/gt.png" },
    { code: "MHO", name: "Honduras", flag: "https://flagcdn.com/w40/hn.png" },
    { code: "MLM", name: "México", flag: "https://flagcdn.com/w40/mx.png" },
    { code: "MNI", name: "Nicaragua", flag: "https://flagcdn.com/w40/ni.png" },
    { code: "MPA", name: "Panamá", flag: "https://flagcdn.com/w40/pa.png" },
    { code: "MPY", name: "Paraguay", flag: "https://flagcdn.com/w40/py.png" },
    { code: "MPE", name: "Perú", flag: "https://flagcdn.com/w40/pe.png" },
    {
      code: "MSV",
      name: "El Salvador",
      flag: "https://flagcdn.com/w40/sv.png",
    },
    { code: "MUY", name: "Uruguay", flag: "https://flagcdn.com/w40/uy.png" },
    { code: "MLV", name: "Venezuela", flag: "https://flagcdn.com/w40/ve.png" },
  ];

  return (
    <div className="container mt-5 text-center flex">
      <div className="mb-4 aligmentJustifyCenter">
        <img
          src={LogoMercadoLibre}
          alt="logo-mercado-libre"
          style={{ width: "180px" }}
        />
      </div>

      {/* Paises siendo iterados por el método map  */}
      <div className="d-flex justify-content-center flex-wrap gap-4 marginFlags">
        {COUNTRIES.map((country) => (
          <div
            key={country.code}
            className="country-card"
            //Manejamos el evento onClick para que según el valor que el usuario seleccione, el valor sea proporcionado a esta funcion
            onClick={() => handleSelectCountry(country.code)}
          >
            <img
              src={country.flag}
              alt={`Bandera de ${country.name}`}
              className="country-flag"
            />
            <span className="country-name">{country.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CountrySelector;
