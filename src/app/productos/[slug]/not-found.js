import Link from "next/link";

export default function ProductoNoEncontrado() {
  return (
    <main className="flex min-h-[65vh] flex-col items-center justify-center px-5 py-20 text-center">
      <p className="text-micro tracking-etiqueta text-tenue">ATELIER · 404</p>

      <h1 className="my-5 text-4xl">Producto no encontrado</h1>

      <p className="max-w-md text-sm leading-7 text-suave">
        Lo sentimos, el producto que buscas no está disponible.
      </p>

      <Link href="/productos" className="mt-6 border border-tinta px-7 py-4 text-micro tracking-boton text-tinta transition-colors hover:bg-tinta hover:text-crema">
        VOLVER A LA TIENDA
      </Link>
    </main>
  );
}