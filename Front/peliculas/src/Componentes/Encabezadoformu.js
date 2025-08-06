import React from "react";
import logo  from'../Img/logo.png';
import '../Css/Encabezadoformu.css'

function Encabezadoformu(){
    return(
        <div className="arriba"> 
        <img src={logo} alt="hola" className="logito"/>
        <h3 className="nombre">MovieLink</h3>
        </div>
    )
}
export default Encabezadoformu;