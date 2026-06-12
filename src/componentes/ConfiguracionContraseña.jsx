import React from "react";

function ConfiguracionContraseña({ longitud, setLongitud, mayusculas, setMayusculas, minusculas, setMinusculas, numeros, setNumeros, simbolos, setSimbolos, error }) {
  return (
    <section className="configuracion tarjeta">
      <div className="titulo-seccion">
        <span className="icono-seccion" aria-hidden="true">01</span>
        <div>
          <p>Personaliza tu clave</p>
          <h2>Configuración</h2>
        </div>
      </div>

      <label className="control-longitud">
        <span>Longitud</span>
        <strong>{longitud} caracteres</strong>
        <input
          type="range"
          min={8}
          max={32}
          value={longitud}
          onChange={e => setLongitud(Number(e.target.value))}
        />
      </label>

      <div className="opciones">
        <label>
          <input type="checkbox" checked={mayusculas} onChange={e => setMayusculas(e.target.checked)} />
          <span>Mayúsculas</span>
          <small>A B C</small>
        </label>
        <label>
          <input type="checkbox" checked={minusculas} onChange={e => setMinusculas(e.target.checked)} />
          <span>Minúsculas</span>
          <small>a b c</small>
        </label>
        <label>
          <input type="checkbox" checked={numeros} onChange={e => setNumeros(e.target.checked)} />
          <span>Números</span>
          <small>1 2 3</small>
        </label>
        <label>
          <input type="checkbox" checked={simbolos} onChange={e => setSimbolos(e.target.checked)} />
          <span>Símbolos</span>
          <small># &amp; %</small>
        </label>
      </div>
      {error && <div className="error">{error}</div>}
    </section>
  );
}

export default ConfiguracionContraseña;
