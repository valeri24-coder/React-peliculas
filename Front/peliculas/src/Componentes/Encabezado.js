import React from 'react';
import { useNavigate } from 'react-router-dom';
import logo from '../Img/logo.png';
import lupa from '../Img/lupa.png';
import '../Css/Encabezado.css';

function Encabezado() {
  const navigate = useNavigate();

  const manejarClick = () => {
    navigate('/busqueda');
  };
  const cerrarSesion = () => {
    fetch('https://lmf640wz-5000.use2.devtunnels.ms/api/cerrarsesi', {
      method: 'POST',
      credentials: 'include'
       })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          alert('Sesión cerrada correctamente');
          navigate('/'); 
        } else {
          alert('No se pudo cerrar la sesión');
        }
      })
      .catch(err => {
        console.error('Error al cerrar sesión:', err);
        alert('Error al cerrar sesión');
      });
  };
  return (
    <div className="imagenes">
      <img src={logo} alt="Logo" className="imagen1" />
      <h2 className="ti">MovieLink</h2>
      <a onClick={manejarClick} className="botoncito">
        <img src={lupa} alt="Buscar" className="imagen2" />
      </a>
      <button className="cerrarsesi" onClick={cerrarSesion}>
        Cerrar Sesión
    </button>
    </div>
  );
}

export default Encabezado;
