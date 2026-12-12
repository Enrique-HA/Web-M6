import Link from "next/link";
import ContadorBolsa from "./ContadorBolsa";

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
        </div>

        <Link href="/carrito" className="cart-link">
          Bolsa (<ContadorBolsa />)
        </Link>
      </nav>
    </header>
  );
}