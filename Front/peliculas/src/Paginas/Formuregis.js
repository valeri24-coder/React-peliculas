import React, { useState } from 'react';
import Encabezadoformu from '../Componentes/Encabezadoformu';

const Formuregis = () => {
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [mensaje, setMensaje] = useState('');

  const manejarRegistro = async (e) => {
    e.preventDefault();
    if (!nombre || !correo || !contrasena) {
      setMensaje('Todos los campos son obligatorios.');
      return;
    }

    const datos = { nombre, correo, contrasena};

    try {
      const respuesta = await fetch('https://lmf640wz-5000.use2.devtunnels.ms/api/regisesion', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos),
      });

      const resultado = await respuesta.json();

      if (resultado.success) {
        setMensaje('Registro exitoso');
        setNombre('');
        setCorreo('');
        setContrasena('');
      } else {
        setMensaje(resultado.message || 'Error al registrar');
      }
    } catch (error) {
      setMensaje('Error al conectar con el servidor');
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: 'auto', padding: '1rem' }}>
      <Encabezadoformu />
      <div className="formulario">
        <h2>Registrate</h2>
        <form onSubmit={manejarRegistro}>
          <div>
            <label>Nombre:</label>
            <input
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
            />
          </div>
          <div>
            <label>Correo:</label>
            <input
              type="email"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              required
            />
          </div>
          <div>
            <label>Contraseña:</label>
            <input
              type="password"
              value={contrasena}
              onChange={(e) => setContrasena(e.target.value)}
              required
            />
          </div>
          <button type="submit">Registrarse</button>
        </form>
        {mensaje && <p style={{ marginTop: '10px', color: 'blue' }}>{mensaje}</p>}
      </div>
    </div>
  );
};

export default Formuregis;
