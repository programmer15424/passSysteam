import React from "react";


function MostrarContraseña({ contraseña, copiarContraseña, regenerarContraseña, guardarContraseña }) {
  return (
    <section className="mostrar-contraseña">
      <div className="salida-contraseña">
        <span>Tu contraseña segura</span>
        <input
          type="text"
          value={contraseña}
          readOnly
          className="campo-contraseña"
          aria-label="Contraseña generada"
        />
      </div>
      <div className="acciones-principales">
        <button onClick={copiarContraseña} className="boton-secundario">Copiar</button>
        <button onClick={regenerarContraseña} className="boton-principal">Regenerar</button>
        <button onClick={guardarContraseña} className="boton-secundario">Guardar</button>
      </div>
    </section>
  );
}

export default MostrarContraseña;
