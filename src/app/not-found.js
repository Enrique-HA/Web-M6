import Link from "next/link";

export default function PaginaNoEncontrada() {
  return (
    <main className="flex min-h-[65vh] flex-col items-center justify-center px-5 py-20 text-center">
      <p className="text-micro tracking-etiqueta text-tenue">ATELIER · 404</p>

      <h1 className="my-5 text-4xl">Esta página no existe</h1>

      <p className="max-w-md text-sm leading-7 text-suave">La página que intentas acceder no existe o ya no está disponible.</p>

      <Link href="/" className="mt-6 border border-tinta px-7 py-4 text-micro tracking-boton text-tinta transition-colors hover:bg-tinta hover:text-crema">
        Volver a la página principal
      </Link>
    </main>
  );
}
