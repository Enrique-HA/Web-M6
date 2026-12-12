import Link from "next/link";

export const metadata = {
  title: "Gestión de productos | ATELIER",
  robots: { index: false, follow: false }, // zona de gestión: fuera de los buscadores
};

// Layout anidado: envuelve /admin, /admin/nuevo y /admin/editar/[slug]
export default function AdminLayout({ children }) {
  return (
    <div className="admin-layout">
      <div className="products-heading">
        <p className="products-label">ATELIER · GESTIÓN</p>
        <h1>Gestión de productos</h1>
        <nav className="admin-nav">
          <Link href="/admin">Todos los productos</Link>
          <Link href="/admin/nuevo">Nuevo producto</Link>
        </nav>
      </div>

      {children}
    </div>
  );
}
