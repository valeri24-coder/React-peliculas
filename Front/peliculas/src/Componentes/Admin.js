import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import '../Css/Admin.css';

function Adminis() {
  const [usuarios, setUsuarios] = useState([]);
  const [peliculas, setPeliculas] = useState([]);
  const [editandoPeliculaId, setEditandoPeliculaId] = useState(null);
  const [peliculaEditada, setPeliculaEditada] = useState('');
  const [descripcionEditada, setDescripcionEditada] = useState('');
  const [imagenEditada, setImagenEditada] = useState('');
  const [linkEditado, setLinkEditado] = useState('');
  const [videoEditado, setVideoEditado] = useState('');
  const [youtubeEditado, setYoutubeEditado] = useState('');

  const navigate = useNavigate();

  useEffect(() => {
    try {
      cargarUsuarios();
      cargarPeliculas();
    } catch (err) {
      console.error('Error:', err);
      navigate('/');
    }
  }, [navigate]);

  const cargarUsuarios = () => {
    fetch('https://lmf640wz-5000.use2.devtunnels.ms/api/todos-usuarios', {
      method: 'GET',
      credentials: 'include'
    })
      .then(res => res.json())
      .then(usuariosData => {
        if (usuariosData.success) {
          setUsuarios(usuariosData.data);
        } else {
          console.error('Error al cargar usuarios:', usuariosData.message);
        }
      });
  };
  const eliminarUsuario = (id) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este usuario?')) {
      fetch(`https://lmf640wz-5000.use2.devtunnels.ms/api/eliminar-usuario/${id}`, {
        method: 'DELETE',
        credentials: 'include'
      })
        .then(res => res.json())
        .then(data => {
          if (data.success) {
            alert('Usuario eliminado con éxito');
            cargarUsuarios();
          } else {
            alert('No se pudo eliminar el usuario.');
          }
        })
        .catch(err => console.error('Error al eliminar usuario:', err));
    }
  };

  const cargarPeliculas = () => {
    fetch('https://lmf640wz-5000.use2.devtunnels.ms/api/peliculas', {
      method: 'GET',
      credentials: 'include'
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setPeliculas(data.data);
        } else {
          console.error('Error al cargar películas:', data.message);
        }
      })
      .catch(err => console.error('Error al cargar películas:', err));
  };

  const iniciarEdicionPelicula = (id, nombre, descripcion, imagen, link, video, youtube,) => {
    setEditandoPeliculaId(id);
    setPeliculaEditada(nombre);
    setDescripcionEditada(descripcion);
    setImagenEditada(imagen);
     setLinkEditado(link);
    setVideoEditado(video);
    setYoutubeEditado(youtube);
  };

  const cancelarEdicionPelicula = () => {
    setEditandoPeliculaId(null);
    setPeliculaEditada('');
    setDescripcionEditada('');
    setImagenEditada('');
    setLinkEditado('');
    setVideoEditado('');
    setYoutubeEditado('');
  };

  const guardarPeliculaEditada = () => {
    fetch(`https://lmf640wz-5000.use2.devtunnels.ms/api/pelicula/${editandoPeliculaId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({
        Nombre: peliculaEditada.trim(),
        Descripcion: descripcionEditada.trim(),
        Imagen: imagenEditada.trim(),
        Link: linkEditado.trim(),
        Video: videoEditado.trim(),
        Youtube: youtubeEditado.trim(),
      })
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          cargarPeliculas();
          cancelarEdicionPelicula();
        } else {
          alert('No se pudo editar la película.');
        }
      });
  };

  const eliminarPelicula = (id) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar esta película?')) {
      fetch(`https://lmf640wz-5000.use2.devtunnels.ms/api/pelicula/${id}`, {
        method: 'DELETE',
        credentials: 'include'
      })
        .then(res => res.json())
        .then(data => {
          if (data.success) {
            alert('Película eliminada con éxito');
            cargarPeliculas();
          } else {
            alert('No se pudo eliminar la película.');
          }
        })
        .catch(err => console.error('Error al eliminar película:', err));
    }
  };


  return (
    <div>
  <h2 className="titulo3">Películas</h2>

  <table className="tabla">
    <thead>
      <tr>
        <th>Título</th>
        <th>Imagen</th>
        <th style={{ textAlign: 'center' }}>Descripción</th>
        <th>Acciones</th>
      </tr>
    </thead>
    <tbody>
      {peliculas.map((peli) => (
        <tr key={peli.Id_Pelicula}>
          <td>{peli.Nombre}</td>
          <td>
            <img src={peli.Imagen} alt={peli.Nombre} width="80" />
          </td>
          <td>{peli.Descripcion}</td>
          <td>
            <button
              className="boton-editar mr-2"
              onClick={() =>
                iniciarEdicionPelicula(
                  peli.Id_Pelicula,
                  peli.Nombre,
                  peli.Descripcion,
                  peli.Imagen,
                  peli.Link,
                  peli.Video,
                  peli.Youtube
                )
              }
            >
              Editar
            </button>
            <button
              className="boton-eliminar"
              onClick={() => eliminarPelicula(peli.Id_Pelicula)}
            >
              Eliminar
            </button>
          </td>
        </tr>
      ))}
    </tbody>
  </table>

  {editandoPeliculaId && (
    <div style={{ marginTop: '20px', padding: '10px', border: '1px solid gray' }}>
      <h3>Editar Película</h3>
      <input
        type="text"
        value={peliculaEditada}
        onChange={(e) => setPeliculaEditada(e.target.value)}
        placeholder="Nombre"
      /><br />
      <input
        type="text"
        value={descripcionEditada}
        onChange={(e) => setDescripcionEditada(e.target.value)}
        placeholder="Descripción"
      /><br />
      <input
        type="text"
        value={imagenEditada}
        onChange={(e) => setImagenEditada(e.target.value)}
        placeholder="URL de imagen"
      /><br />
        <input
        type="text"
        value={linkEditado}
        onChange={(e) => setLinkEditado(e.target.value)}
        placeholder="Link de categoria"
      /><br />
        <input
        type="text"
        value={videoEditado}
        onChange={(e) => setVideoEditado(e.target.value)}
        placeholder="URL de video"
      /><br />
        <input
        type="text"
        value={youtubeEditado}
        onChange={(e) => setYoutubeEditado(e.target.value)}
        placeholder="URL de youtube"
      /><br />
      <br />
      <button className="boton-editar" onClick={guardarPeliculaEditada}>Guardar</button>
      <button className="boton-cancelar" onClick={cancelarEdicionPelicula}>Cancelar</button>
    </div>
  )}

  <div style={{ marginTop: '40px', padding: '10px', border: '1px solid #ccc' }}>
    <h2 className="titulo3">Usuarios</h2>
    <table className="tabla">
      <thead>
        <tr>
          <th>Nombre</th>
          <th>Correo</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {usuarios.map((usuario) => (
          <tr key={usuario.Id_Usuario}>
            <td>{usuario.Nombre}</td>
            <td>{usuario.Correo}</td>
            <td>
              <button
                className="boton-eliminar"
                onClick={() => eliminarUsuario(usuario.Id_Usuario)}
              >
                Eliminar
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>

  </div>
</div>
  );
}
export default Adminis;
