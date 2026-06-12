import React from "react";

function ListadoContraseñas({ contraseñas, copiarContraseña, eliminarContraseña }) {
  return (
    <section className="listado-contraseñas tarjeta">
      <div className="titulo-seccion">
        <span className="icono-seccion" aria-hidden="true">02</span>
        <div>
          <p>Acceso rápido</p>
          <h2>Contraseñas guardadas</h2>
        </div>
        <span className="contador">{contraseñas.length}</span>
      </div>

      {contraseñas.length === 0 ? (
        <div className="estado-vacio">
          <span aria-hidden="true">+</span>
          <p>Aún no guardaste ninguna contraseña.</p>
          <small>Usa el botón Guardar para añadir la primera.</small>
        </div>
      ) : (
        <ul>
          {contraseñas.map((c, i) => (
            <li key={i}>
              <input type="text" value={c} readOnly aria-label={`Contraseña guardada ${i + 1}`} />
              <button onClick={() => copiarContraseña(c)} className="btn-contraseña">Copiar</button>
              <button onClick={() => eliminarContraseña(i)} className="btn-contraseña btn-eliminar">Eliminar</button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default ListadoContraseñas;
