import Link from "next/link";

export default function Header({ totalProductos }) {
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
        </div>

        <Link href="/carrito" className="cart-link">
          Bolsa ({totalProductos})
        </Link>
      </nav>
    </header>
  );
}