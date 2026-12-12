"use client"; // error.js siempre es un Client Component

export default function Error({ error, reset }) {
  return (
    <main className="flex min-h-[65vh] flex-col items-center justify-center px-5 py-20 text-center">
      <p className="text-micro tracking-etiqueta text-tenue">ATELIER · ERROR</p>

      <h1 className="my-5 text-4xl">No se ha podido cargar la gestión</h1>

      <p className="max-w-md text-sm leading-7 text-suave">Ha fallado la comunicación con la API de productos.</p>

      <button onClick={reset} className="mt-6 border border-tinta px-7 py-4 text-micro tracking-boton text-tinta transition-colors hover:bg-tinta hover:text-crema">
        VOLVER A INTENTAR
      </button>
    </main>
  );
}
