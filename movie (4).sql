-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 06-08-2025 a las 17:09:33
-- Versión del servidor: 10.4.32-MariaDB
-- Versión de PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `movie`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `categorias`
--

CREATE TABLE `categorias` (
  `Id_Categoria` int(5) NOT NULL,
  `Nombre` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `categorias`
--

INSERT INTO `categorias` (`Id_Categoria`, `Nombre`) VALUES
(1, 'Accion'),
(2, 'Comedia'),
(3, 'Animada'),
(4, 'Terror'),
(5, 'Romantico'),
(6, 'Fantasia');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `peliculas`
--

CREATE TABLE `peliculas` (
  `Id_Pelicula` int(5) NOT NULL,
  `Nombre` varchar(255) NOT NULL,
  `Descripcion` text NOT NULL,
  `Imagen` text NOT NULL,
  `Link` text NOT NULL,
  `Video` text NOT NULL,
  `Youtube` text NOT NULL,
  `Id_Usuario` int(5) NOT NULL,
  `Id_Categoria` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `peliculas`
--

INSERT INTO `peliculas` (`Id_Pelicula`, `Nombre`, `Descripcion`, `Imagen`, `Link`, `Video`, `Youtube`, `Id_Usuario`, `Id_Categoria`) VALUES
(1, 'Rápidos y furiosos 7', 'Rápidos y Furiosos es una película de acción sobre carreras callejeras. Un policía encubierto, Brian O’Conner, se infiltra en un grupo de corredores liderado por Dominic Toretto para investigar unos robos. Pero pronto se ve dividido entre su deber y su lealtad al grupo, al que empieza a considerar su familia.', 'https://static.wikia.nocookie.net/doblaje/images/2/24/R%C3%A1pidos_Y_Furiosos_7_Poster_Final_Latino_JPosters.jpg/revision/latest?cb=20150318220033&path-prefix=es', '/accion', 'https://i.imgur.com/DZj8h1u.jpeg', 'https://youtu.be/5knpy1naqmc', 1, 1),
(2, 'El paseo 7', 'El Paseo 7 es una comedia colombiana que cuenta la historia de una familia que va a un paseo de olla junto a dos documentalistas. Durante el paseo, se viven momentos divertidos, competencias y situaciones caóticas que muestran las tradiciones, los conflictos familiares y el choque entre lo moderno y lo tradicional.', 'https://m.media-amazon.com/images/M/MV5BYjI0NTBhZDMtYWRmYy00ZTcyLWFjZjAtMmIzOGZiNWRiYzE4XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg', '/comedia', 'https://i.imgur.com/niuU31j.jpeg', 'https://youtu.be/fikJ17hGASA', 3, 2),
(3, 'Ralph el demoledor', 'Ralph y Vanellope abandonan su arcade para adentrarse en la vasta ciudad del Internet buscando una pieza para salvar el juego Sugar Rush. Allí se enfrentan a virus digitales, redes sociales y personajes como Yesss y Shank, mientras luchan por su amistad y descubren que crecer a veces implica dejar ir.', 'https://m.media-amazon.com/images/M/MV5BMDQxNWIxZTktNTNlZC00NDk5LTg3NDUtYjk4NWUzNTY1NGY4XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg', '/animada', 'https://i.imgur.com/EoPRr8b.jpeg', 'https://youtu.be/5agfN_13crk', 4, 3),
(4, 'It', '\"it\"(2017) es una pelicula de terror donde un grupo de niños enfrenta a un ente maigno que toma forma de payaso, llamado pennywise, y aterroriza su pueblo. Esta basada en la novela de Stephen King.', 'https://m.media-amazon.com/images/M/MV5BZGZmOTZjNzUtOTE4OS00OGM3LWJiNGEtZjk4Yzg2M2Q1YzYxXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg', '/terror', 'https://i.imgur.com/MqdbKdG.jpeg', 'https://youtu.be/_oBZ_zTz0Nw', 5, 4),
(5, 'A dos metros de ti', 'Una adolescente que padece de fibrosis quística cambia radicalmente su rutina diaria y desafía los protocolos hospitalarios cuando se enamora de otro', 'https://cartelera.elpais.com/assets/uploads/2019/09/13030202/C_21333.jpg', '/romantico', 'https://i.imgur.com/729dxOt.jpeg', 'https://youtu.be/9smnsh8MKQM', 6, 5),
(6, 'Alicia en el pais de las maravillas', 'Alicia Kingsleigh se siente atrapada por las expectativas victorianas y un compromiso arreglado. Cuando sigue a un conejo blanco hasta una madriguera, regresa al mundo mágico conocido como el País de las Maravillas.', 'https://m.media-amazon.com/images/M/MV5BZTllYThmMDYtYzU1ZC00MmRkLWI2OGItNjc0NTcxNGY3Y2M4XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg', '/fantasia', 'https://i.imgur.com/2gl7Rga.jpeg', 'https://youtu.be/Gyu7zvy8leg', 7, 6);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `usuarios`
--

CREATE TABLE `usuarios` (
  `Id_Usuario` int(5) NOT NULL,
  `Nombre` varchar(255) NOT NULL,
  `Correo` varchar(255) NOT NULL,
  `Contraseña` varchar(255) NOT NULL,
  `Rol` enum('Usuario','Admin') NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `usuarios`
--

INSERT INTO `usuarios` (`Id_Usuario`, `Nombre`, `Correo`, `Contraseña`, `Rol`) VALUES
(1, 'fe', 'ff@gmail.com', '11', 'Usuario'),
(2, 'ghfg', 'ggg@gmail.com', '88', 'Admin'),
(3, 'vale', 'val@gmail.com', '22', 'Usuario'),
(4, 'Nicol', 'Nik@gmail.com', '123', 'Usuario'),
(5, 'May', 'May@gmail.com', '76', 'Usuario'),
(6, 'Sebas', 'Sj@gmail.com', '73', 'Usuario'),
(7, 'Jero', 'Jero@gmail.com', '33', 'Usuario');

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `categorias`
--
ALTER TABLE `categorias`
  ADD PRIMARY KEY (`Id_Categoria`);

--
-- Indices de la tabla `peliculas`
--
ALTER TABLE `peliculas`
  ADD PRIMARY KEY (`Id_Pelicula`),
  ADD UNIQUE KEY `Id_Usuario` (`Id_Usuario`),
  ADD KEY `fk_categoria` (`Id_Categoria`);

--
-- Indices de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  ADD PRIMARY KEY (`Id_Usuario`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `categorias`
--
ALTER TABLE `categorias`
  MODIFY `Id_Categoria` int(5) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT de la tabla `peliculas`
--
ALTER TABLE `peliculas`
  MODIFY `Id_Pelicula` int(5) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=30;

--
-- AUTO_INCREMENT de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  MODIFY `Id_Usuario` int(5) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `peliculas`
--
ALTER TABLE `peliculas`
  ADD CONSTRAINT `fk_categoria` FOREIGN KEY (`Id_Categoria`) REFERENCES `categorias` (`Id_Categoria`) ON DELETE CASCADE,
  ADD CONSTRAINT `peliculas_ibfk_1` FOREIGN KEY (`Id_Usuario`) REFERENCES `usuarios` (`Id_Usuario`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
