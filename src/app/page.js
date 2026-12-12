
import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto max-w-pagina px-5 md:px-10">
      <section className="flex min-h-[75vh] flex-col items-start justify-center">
        <p className="mb-6 text-micro tracking-etiqueta text-tenue">
          NUEVA TEMPORADA · 2026
        </p>

        <h1 className="max-w-3xl text-5xl md:text-7xl">Menos, pero mejor.</h1>

        <p className="mt-6 max-w-md leading-7 text-suave">
          Prendas esenciales, diseño atemporal y una
          forma más sencilla de vestir.
        </p>

        <Link href="/productos" className="mt-9 border border-tinta px-7 py-4 text-micro tracking-boton text-tinta transition-colors hover:bg-tinta hover:text-crema">
          DESCUBRIR LA COLECCIÓN
        </Link>
      </section>
    </main>
  );
}
