
import Link from "next/link";

export default function Cabecera() {
  return (
    <header className="site-header">
      <nav className="navigation">
        <Link href="/" className="logo">
          ATELIER
        </Link>

        <div className="navigation-links">
          <Link href="/">Inicio</Link>
          <Link href="/productos">Tienda</Link>
          <Link href="/coleccion">Colección</Link>
          <Link href="/nosotros">Nosotros</Link>
        </div>

        <Link href="/carrito" className="cart-link">
          Bolsa (0)
        </Link>
      </nav>
    </header>
  );
}
