import Link from "next/link";
import { obtenerProductos } from "../../lib/api";
import { formatoPrecio } from "../../lib/formato";

export default async function ProductosPage() {
  // Si la API falla, obtenerProductos lanza un error y lo recoge productos/error.js
  const productos = await obtenerProductos();

  return (
    <main>
      <div className="products-heading">
        <p className="products-label">ATELIER · COLECCIÓN</p>
        <h1>Todos los productos</h1>
        <p>Descubre nuestras prendas esenciales.</p>
      </div>

      {/* Un catálogo vacío no es un 404: es un estado válido (ahora se puede vaciar con DELETE) */}
      {productos.length === 0 ? (
        <p className="products-empty">Todavía no hay productos disponibles.</p>
      ) : (
        <div className="products-grid">
          {productos.map((producto) => (
            <Link
              href={`/productos/${producto.slug}`}
              className="product-card"
              key={producto.slug}
            >
              <p className="product-category">{producto.categoria}</p>
              <h2>{producto.nombre}</h2>
              <p>{formatoPrecio(producto.precio)}</p>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
