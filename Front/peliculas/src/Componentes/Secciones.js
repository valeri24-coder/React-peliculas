import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../Css/Secciones.css";

function Secciones() {
  const [peliculas, setPeliculas] = useState(null);

  useEffect(() => {
    fetch("https://lmf640wz-5000.use2.devtunnels.ms/api/peliculas/", {
      method: "GET",
      credentials: "include",
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setPeliculas(data.data); 
        }
      })
      .catch((err) => console.error("Error al cargar películas:", err));
  }, []);

  if (!peliculas) return <p>Cargando películas...</p>;

  return (
    <div className="contenedorPeliculas">
      {Object.entries(peliculas).map(([key, peli]) => (
        <div className="pelicula-card" key={peli.Id_Pelicula}>
          <h3>{peli.NombreCate}</h3>
          <Link to={peli.Link}>
            <img
              src={peli.Imagen}
              alt={peli.Nombre}
              />
          </Link>
          <h3 style={{ textAlign: "center", marginTop: "10px" }}>{peli.Nombre}</h3>
        </div>
      ))}
    </div>
  );
}

export default Secciones;
