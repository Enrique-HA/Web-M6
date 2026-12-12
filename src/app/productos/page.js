import Link from "next/link";
import { obtenerProductos } from "../../lib/api";
import { formatoPrecio } from "../../lib/formato";
import { CATEGORIAS } from "../../lib/categorias";

// searchParams es una Promise (Next.js 15+): /productos?categoria=camisas
export default async function ProductosPage({ searchParams }) {
  const { categoria: parametro } = await searchParams;

  // ?categoria=a&categoria=b llega como array; ?categoria= llega vacío
  const categoria =
    (Array.isArray(parametro) ? parametro[0] : parametro)?.toLowerCase() || null;

  // Si la API falla, obtenerProductos lanza un error y lo recoge productos/error.js
  const productos = await obtenerProductos(categoria);

  const filtro = CATEGORIAS.find((c) => c.valor === categoria);
  const titulo = categoria ? (filtro?.etiqueta ?? categoria) : "Todos los productos";

  return (
    <main>
      <div className="products-heading">
        <p className="products-label">ATELIER · COLECCIÓN</p>
        <h1>{titulo}</h1>
        <p>Descubre nuestras prendas esenciales.</p>
      </div>

      {/* Una lista vacía no es un 404: es un estado válido (categoría sin productos, catálogo vaciado...) */}
      {productos.length === 0 ? (
        <p className="products-empty">
          {categoria
            ? "Todavía no hay productos en esta categoría. "
            : "Todavía no hay productos disponibles. "}
          {categoria && <Link href="/productos">Ver todo</Link>}
        </p>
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
