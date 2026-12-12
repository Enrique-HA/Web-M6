import Link from "next/link";
import ContadorBolsa from "./ContadorBolsa";

export default function Cabecera() {
  return (
    <header className="sticky top-0 z-50 border-b border-linea bg-crema/90 backdrop-blur">
      <nav className="mx-auto flex max-w-pagina flex-wrap items-center justify-between gap-y-4 px-5 py-5 md:flex-nowrap md:px-10 md:py-6">
        <Link href="/" className="text-xl font-semibold tracking-[0.2em] text-tinta">
          ATELIER
        </Link>

        <div className="order-last flex w-full justify-between md:order-none md:w-auto md:gap-9">
          <Link href="/" className="text-sm text-grafito transition-colors hover:text-salvia">Inicio</Link>
          <Link href="/productos" className="text-sm text-grafito transition-colors hover:text-salvia">Tienda</Link>
          <Link href="/admin" className="text-sm text-grafito transition-colors hover:text-salvia">Gestión</Link>
        </div>

        <Link href="/carrito" className="text-sm text-tinta transition-colors hover:text-salvia">
          Bolsa (<ContadorBolsa />)
        </Link>
      </nav>
    </header>
  );
}