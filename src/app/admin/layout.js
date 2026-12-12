import Link from "next/link";

export const metadata = {
  title: "Gestión de productos | ATELIER",
  robots: { index: false, follow: false }, // zona de gestión: fuera de los buscadores
};

// Layout anidado: envuelve /admin, /admin/nuevo y /admin/editar/[slug]
export default function AdminLayout({ children }) {
  return (
    <div className="mx-auto max-w-pagina px-5 py-10 md:px-10 md:py-16">
      <div className="mb-10">
        <p className="text-micro tracking-etiqueta text-tenue">ATELIER · GESTIÓN</p>
        <h1 className="my-4 text-4xl md:text-5xl">Gestión de productos</h1>
        <nav className="mt-6 flex gap-6">
          <Link href="/admin" className="border-b border-transparent pb-0.5 text-sm text-suave transition-colors hover:border-tinta hover:text-tinta">Todos los productos</Link>
          <Link href="/admin/nuevo" className="border-b border-transparent pb-0.5 text-sm text-suave transition-colors hover:border-tinta hover:text-tinta">Nuevo producto</Link>
        </nav>
      </div>

      {children}
    </div>
  );
}
