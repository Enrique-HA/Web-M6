import Link from "next/link";

export default function ProductoNoEncontrado() {
  return (
    <main className="not-found-container">
      <p className="products-label">ATELIER · 404</p>

      <h1>Producto no encontrado</h1>

      <p>
        Lo sentimos, el producto que buscas no está disponible.
      </p>

      <Link href="/productos" className="not-found-link">
        VOLVER A LA TIENDA
      </Link>
    </main>
  );
}