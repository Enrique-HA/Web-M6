export default function Loading() {
  return (
    <main className="flex min-h-[65vh] flex-col items-center justify-center gap-5">
      <p className="text-micro tracking-etiqueta text-tenue">ATELIER</p>

      <h1 className="text-3xl">Cargando colección...</h1>

      <div className="relative h-0.5 w-30 overflow-hidden bg-linea-fuerte after:absolute after:h-full after:w-2/5 after:animate-cargando after:bg-tinta"></div>
    </main>
  );
}