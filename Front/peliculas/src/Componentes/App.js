import React from "react";
import Formuini from '../Paginas/Formuini';
import Formuregis from "../Paginas/Formuregis";
import Pagina from "../Paginas/Pagina";
import Paginaterror from '../Paginas/Paginaterror';
import Paginaaccion from '../Paginas/Paginaaccion';
import Paginacomedia from "../Paginas/Paginacomedia";
import Paginaanimada from "../Paginas/Paginaanimada";
import Paginaromantico from "../Paginas/Paginaromantico";
import Paginafantasia from "../Paginas/Paginafantasia";
import Admin from "../Paginas/Admin";
import Busqueda from "./Busqueda";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
function App(){
    return(
        <Router>
            <Routes>
               <Route path="/" element={<Formuini/>}/>
               <Route path="/registro" element={<Formuregis/>}/>
               <Route path="/busqueda" element={<Busqueda/>}/>
               <Route path="/principal" element={<Pagina/>}/>
               <Route path="/accion" element={<Paginaaccion/>}/>
               <Route path="/comedia" element={<Paginacomedia/>}/>
               <Route path="/animada" element={<Paginaanimada/>}/>
               <Route path="/terror" element={<Paginaterror/>}/>
               <Route path="/romantico" element={<Paginaromantico/>}/>
               <Route path="/fantasia" element={<Paginafantasia/>}/>
               <Route path="/admin" element={<Admin/>}/>         
            </Routes>
        </Router>
    )
}
export default App;