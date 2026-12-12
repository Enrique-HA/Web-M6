"use client"; // error.js siempre es un Client Component

export default function Error({ error, reset }) {
  return (
    <main className="error-container">
      <p className="products-label">ATELIER · ERROR</p>

      <h1>No se ha podido cargar la gestión</h1>

      <p>Ha fallado la comunicación con la API de productos.</p>

      <button onClick={reset} className="error-button">
        VOLVER A INTENTAR
      </button>
    </main>
  );
}
