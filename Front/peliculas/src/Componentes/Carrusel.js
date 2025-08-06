import React, { useState, useEffect } from "react";
import imagen1 from '../Img/it.png';
import imagen2 from '../Img/monja.png';
import imagen3 from '../Img/conjuro.jpg';
import imagen4 from '../Img/ralf.png';
import imagen5 from '../Img/stich.png'
import '../Css/Carrusel.css'

const imagenes = [imagen1,imagen2,imagen3,imagen4,imagen5];

const Carrusel = () => {
  const [indice, setIndice] = useState(0);
  useEffect(() => {
    const intervalo = setInterval(() => {
      setIndice(prev => (prev + 1) % imagenes.length);
    }, 3000);

    return () => clearInterval(intervalo);
  }, []);

  return (
    <div style={{ textAlign: "center" }} className="carrusel">
      <img
        src={imagenes[indice]}
        alt={`Imagen ${indice}`}
        style={{ width: "80%", transition: "opacity 0.5s ease-in-out" }}
      />
    </div>
  );
};

export default Carrusel;
