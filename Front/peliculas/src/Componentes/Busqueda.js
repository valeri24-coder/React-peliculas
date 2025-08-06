import React, { useState } from 'react';
import axios from 'axios';
import { Link } from "react-router-dom";
import '../Css/Busqueda.css'

function Busqueda() {
  const [query, setQuery] = useState('');
  const [peliculas, setPeliculas] = useState([]);
  const [mensaje, setMensaje] = useState('');

  const manejarEnvio = async (e) => {
    e.preventDefault();
    if (query.trim()) {
      try {
        const respuesta = await axios.get(`https://lmf640wz-5000.use2.devtunnels.ms/busqueda?query=${query}&type=movie`
);
        if (respuesta.data.Response === 'True') {
          setPeliculas(respuesta.data.Search);
          setMensaje('');
        } else {
          setPeliculas([]);
          setMensaje('No se encontraron películas.');
        }
      } catch (error) {
        setPeliculas([]);
        setMensaje('Error al buscar las películas.');
      }
    } else {
      setPeliculas([]);
      setMensaje('');
    }
  };

  return (
    <div>
      <form onSubmit={manejarEnvio} className="formu">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar películas..."
        />
        <button type="submit" className=''>Buscar</button>
      </form>
      {mensaje && <p>{mensaje}</p>}
      <div className="portadas">
        {peliculas.map((pelicula) => (
          <div key={pelicula.imdbID}>
            <h3>{pelicula.Nombre}</h3>
            <Link to={pelicula.Link}>
              <img src={pelicula.Imagen} alt={pelicula.Nombre} className="busquedas"/>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Busqueda;
