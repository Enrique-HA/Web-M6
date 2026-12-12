import Link from "next/link";

export default function PaginaNoEncontrada() {
  return (
    <main className="not-found-container">
      <p className="products-label">ATELIER · 404</p>

      <h1>Esta página no existe</h1>

      <p>La página que intentas acceder no existe o ya no está disponible.</p>

      <Link href="/" className="not-found-link">
        Volver a la página principal
      </Link>
    </main>
  );
}
