const express = require('express');
const bodyParser = require('body-parser');
const mysql = require('mysql2/promise');
const app = express();
const session = require('express-session');
const path = require('path');
const cors = require('cors');

app.use(cors({
  origin: 'https://lmf640wz-3000.use2.devtunnels.ms',
  credentials: true
}));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(session({
  secret: 'clave-ultra-secretaa',
  resave: false,
  saveUninitialized: true,
  cookie: {
    secure: true,
    sameSite: 'none'
  }
}));

//configuracio base de datos
const db = {
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'movie'
};
const handleDbError = (error, res) => {
  console.error('Error de base de datos:', error);
  res.status(500).json({
    success: false,
    message: 'Error interno del servidor'
  });
};
//api registrar
app.post('/api/regisesion', async (req, res) => {
  console.log("hola")
  const { nombre, correo, contrasena } = req.body;
  console.log(nombre, correo, contrasena)
  if (!nombre || !correo || !contrasena) {
    return res.status(400).json({ success: false, message: 'Datos incompletos' });
  }
  let connection;
  try {
    connection = await mysql.createConnection(db);
    const [rows] = await connection.execute(
      'SELECT * FROM usuarios WHERE Correo = ? AND Contraseña = ?',
      [correo, contrasena]
    );
    if (rows.length > 0) {
      return res.status(409).json({ success: false, message: 'Usuario ya existe' });
    }
    await connection.execute(
      `INSERT INTO usuarios (Nombre, Correo, Contraseña) VALUES (?, ?, ?)`,
      [nombre, correo, contrasena]
    );
    res.status(201).json({
      success: true,
      message: 'Usuario registrado exitosamente',
      data: { nombre, correo, contrasena }
    });
  }
  catch (error) {
    handleDbError(error, res);
  } finally {
    if (connection) await connection.end();
  }
})
//api iniciar sesion
app.post('/api/inisesion', async (req, res) => {
  const { correo, contrasena } = req.body;

  if (!correo || !contrasena) {
    return res.status(400).json({ success: false, message: 'Correo y Contraseña son requeridos' });
  }

  let connection;
  try {
    connection = await mysql.createConnection(db);
    const [rows] = await connection.execute(
      'SELECT * FROM usuarios WHERE Correo = ? AND Contraseña = ?',
      [correo, contrasena]
    );
    console.log(rows)
    if (rows.length > 0) {
      const usuario = rows[0];

      req.session.usuario = usuario;
      console.log("Sesión guardada:", req.session.usuario);

      return res.status(200).json({
        success: true,
        message: 'Inicio de sesión exitoso',
        data: usuario,
      });
    } else {
      return res.status(401).json({
        success: false,
        message: 'Usuario no encontrado',
      });
    }
  } catch (error) {
    console.error('Error al iniciar sesión:', error);
    return res.status(500).json({
      success: false,
      message: 'Error del servidor',
    });
  } finally {
    if (connection) await connection.end();
  }
});


app.get('/api/usuarios', (req, res) => {
  if (req.session.usuario) {
    res.json({ success: true, data: req.session.usuario });
  } else {
    res.status(401).json({ success: false, message: 'No hay sesión activa' });
  }
});
//api inicio de administrador
app.get('/api/admin', (req, res) => {
  console.log("Session completa:", req.session.usuario);
  if (req.session.usuario && req.session.usuario.Rol === 'Admin') {
    res.json({ success: true, message: 'Bienvenido, administrador' });
  } else {
    res.status(403).json({ success: false, message: 'Acceso denegado AA' });
  }

});

// obtener los usuarios (administrador)
app.get('/api/todos-usuarios', async (req, res) => {
  let connection;
  try {
    connection = await mysql.createConnection(db);
    const [usuarios] = await connection.execute(`
      SELECT 
        usuarios.Id_Usuario, 
        usuarios.Nombre, 
        usuarios.Correo, 
        usuarios.Contraseña 
        FROM usuarios
    `);
    res.json({ success: true, data: usuarios });
  } catch (error) {
    handleDbError(error, res);
  } finally {
    if (connection) await connection.end();
  }
});
// Eliminar usuario
app.delete('/api/eliminar-usuario/:id', async (req, res) => {
  const { id } = req.params;
  let connection;
  try {
    connection = await mysql.createConnection(db);
    await connection.execute('DELETE FROM usuarios WHERE Id_Usuario = ?', [id]);
    res.json({ success: true, message: 'Usuario eliminado' });
  } catch (error) {
    handleDbError(error, res);
  } finally {
    if (connection) await connection.end();
  }
});


//obtener todas las peliculas
app.get('/api/peliculas', async (req, res) => {
  let connection;
  try {
    connection = await mysql.createConnection(db);
    const [peliculas] = await connection.execute('SELECT categorias.Nombre AS NombreCate,peliculas.Id_Pelicula, peliculas.Nombre, peliculas.Descripcion, peliculas.Imagen,  peliculas.Link, peliculas.Video, peliculas.Youtube FROM peliculas INNER JOIN categorias ON peliculas.Id_Categoria = categorias.Id_Categoria');
    res.json({ success: true, data: peliculas });
    console.log(peliculas)
  } catch (error) {
    console.error('Error al obtener peliculas:', error);
    res.status(500).json({ success: false, message: 'Error al obtener peliculas' });
  } finally {
    if (connection) await connection.end();
  }
});

// Obtener una sola película por ID
app.get('/api/peliculas/:id', async (req, res) => {
  const  {id} = req.params;
  console.log(id)
  let connection;

  try {
    connection = await mysql.createConnection(db);
    const [rows] = await connection.execute(
      `SELECT peliculas.Id_Pelicula, peliculas.Nombre, peliculas.Descripcion, peliculas.Imagen, peliculas.Link,peliculas.Video,peliculas.Youtube, categorias.Nombre AS NombreCate
       FROM peliculas
       INNER JOIN categorias ON peliculas.Id_Categoria = categorias.Id_Categoria
       WHERE Id_Pelicula = ?`,
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Película no encontrada' });
    }

    res.json({ success: true, data: rows[0] });
  } catch (error) {
    handleDbError(error, res);
  } finally {
    if (connection) await connection.end();
  }
});

// Endpoint para obtener categorías
app.get('/api/categorias', async (req, res) => {
  let connection;
  try {
    connection = await mysql.createConnection(db);
    const [categorias] = await connection.execute('SELECT Id_Categoria, Nombre FROM categorias');
    res.json({ success: true, data: categorias });
  } catch (error) {
    handleDbError(error, res);
  } finally {
    if (connection) await connection.end();
  }
});

app.get('/busqueda', async (req, res) => {
  const { query } = req.query;

  if (!query) {
    return res.status(400).json({ Response: 'False', Error: 'Falta el parámetro de búsqueda' });
  }

  let connection;
  try {
    connection = await mysql.createConnection(db);
    const [resultados] = await connection.execute(
      `SELECT Id_Pelicula AS imdbID, Nombre, Imagen,Link FROM peliculas WHERE Nombre LIKE ?`,
      [`%${query}%`]
    );

    if (resultados.length > 0) {
      res.json({ Response: 'True', Search: resultados });
    } else {
      res.json({ Response: 'False', Error: 'No se encontraron resultados' });
    }
  } catch (err) {
    console.error('Error al consultar la base de datos:', err);
    res.status(500).json({ Response: 'False', Error: 'Error interno en el servidor' });
  } finally {
    if (connection) await connection.end();
  }
});



// Eliminar pelicula
app.delete('/api/pelicula/:id', async (req, res) => {
  const { id } = req.params;
  let connection;
  try {
    connection = await mysql.createConnection(db);
    await connection.execute('DELETE FROM peliculas WHERE Id_Pelicula = ?', [id]);
    res.json({ success: true, message: 'Pelicula eliminada' });
  } catch (error) {
    handleDbError(error, res);
  } finally {
    if (connection) await connection.end();
  }
});

// Editar película
app.put('/api/pelicula/:id', async (req, res) => {
  const { id } = req.params;
  const { Nombre, Descripcion, Imagen, Link, Video, Youtube} = req.body;

  if (!Nombre || !Descripcion || !Imagen || !Link || !Video || !Youtube) {
    return res.status(400).json({ success: false, message: 'Todos los campos (Nombre, Descripcion, Imagen, Link, Video, Youtube) son requeridos' });
  }

  let connection;
  try {
    connection = await mysql.createConnection(db);
    await connection.execute(
      'UPDATE peliculas SET Nombre = ?, Descripcion = ?, Imagen = ?, Link = ?, Video = ?, Youtube = ?,   WHERE Id_Pelicula = ?',
      [Nombre, Descripcion, Imagen, Link, Video, Youtube, id]
    );
    res.json({ success: true, message: 'Película actualizada exitosamente' });
  } catch (error) {
    handleDbError(error, res);
  } finally {
    if (connection) await connection.end();
  }
});

//cerrar sesion
app.post('/api/cerrarsesi', (req, res) => {
  req.session.destroy(err => {
    if (err) {
      console.error('Error al destruir sesión:', err);
      return res.status(500).json({ success: false, message: 'Error al cerrar la sesión' });
    }
    res.clearCookie('connect.sid'); 
    res.json({ success: true, message: 'Sesión cerrada' });
  });
});


app.listen(5000, () => { });