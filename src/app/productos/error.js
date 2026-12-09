"use client";

export default function Error({ error, reset }) {
  return (
    <main className="error-container">
      <p className="products-label">ATELIER · ERROR</p>

      <h1>Algo ha salido mal</h1>

      <p>
        No hemos podido cargar esta sección.
        Inténtalo de nuevo dentro de unos instantes.
      </p>

      <button onClick={reset} className="error-button">
        VOLVER A INTENTAR
      </button>
    </main>
  );
}