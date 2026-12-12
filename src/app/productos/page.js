import Link from "next/link";
import { obtenerProductos } from "../../lib/api";


export default async function ProductosPage() {
  const productos = await obtenerProductos();

  return (
    <main>
      <div className="products-heading">
        <p className="products-label">ATELIER · COLECCIÓN</p>
        <h1>Todos los productos</h1>
        <p>Descubre nuestras prendas esenciales.</p>
      </div>

      {productos.length === 0 ? (
        <p>Todavía no hay productos disponibles.</p>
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
              <p>{producto.precio}</p>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}