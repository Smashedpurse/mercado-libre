import { useState, useEffect } from "react";
import "./Carrusel.css";
import banner1 from "../../assets/banner1.webp";
import banner2 from "../../assets/banner2.webp";
import banner3 from "../../assets/banner3.webp";

const images = [banner1, banner2, banner3];

const Carousel = () => {
  const [current, setCurrent] = useState(0);

  // Autoplay cada 3 segundos
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % images.length);
  const prevSlide = () =>
    setCurrent((prev) => (prev - 1 + images.length) % images.length);

  return (
    <div className="carousel">
      <div
        className="carousel-inner"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {images.map((img, index) => (
          <div key={index} className="carousel-item">
            <img src={img} alt={`Slide ${index}`} />
          </div>
        ))}
      </div>

      <button onClick={prevSlide} className="btnCarrusel prev">
        ‹
      </button>
      <button onClick={nextSlide} className="btnCarrusel next">
        ›
      </button>
    </div>
  );
};

export default Carousel;
