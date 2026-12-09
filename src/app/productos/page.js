import Link from "next/link";
import { notFound } from "next/navigation";

async function obtenerProductos() {
  const respuesta = await fetch("http://localhost:3000/api/productos");

  if (!respuesta.ok) {
    throw new Error("No se pudieron obtener los productos");
  }

  return respuesta.json();
}

export default async function ProductosPage() {
  const productos = await obtenerProductos();

  if (!productos.length) {
    notFound();
  }

  return (
    <main>
      <div className="products-heading">
        <p className="products-label">ATELIER · COLECCIÓN</p>
        <h1>Todos los productos</h1>
        <p>Descubre nuestras prendas esenciales.</p>
      </div>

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
    </main>
  );
}