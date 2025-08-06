import { useEffect, useState } from 'react';
import '../Css/It.css';

function Rapidos() {
    const id  = 1;
    const [peli, setPeli] = useState(null);

    useEffect(() => {
        fetch(`https://lmf640wz-5000.use2.devtunnels.ms/api/peliculas/${id}`)
            .then(res => res.json())
            .then(json => {
                if (json.success) setPeli(json.data);
                else console.error('Error:', json.message);
            })
            .catch(err => console.error('Error al cargar datos:', err));
    }, [id]);

    if (!peli) return <div>Cargando...</div>;

    return (
        <div>
            <div className="todo">
                <img src={peli.Imagen} className="porta" alt={`Portada de ${peli.Nombre}`} />
                <div className="contenido">
                    <h2 className="titu">{peli.Nombre}</h2>
                    <p className="text">{peli.Descripcion}</p>
                </div>
            </div>

            <div className="descrip">
                <h2 className="categoria">Categoría: {peli.NombreCate}</h2>
                    <a href={peli.Youtube} >
                        <img
                            src={peli.Video}
                            className="video"
                            alt={`Video de ${peli.Nombre}`}
                            style={{ cursor: 'pointer' }}
                        />
                    </a>
            </div>
        </div>
    );
}

export default Rapidos;