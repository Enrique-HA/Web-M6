import Link from "next/link";

export default function AdminNoEncontrado() {
  return (
    <main className="not-found-container">
      <p className="products-label">ATELIER · 404</p>

      <h1>Producto no encontrado</h1>

      <p>El producto que intentas editar no existe o ya ha sido eliminado.</p>

      <Link href="/admin" className="not-found-link">
        VOLVER A LA GESTIÓN
      </Link>
    </main>
  );
}
