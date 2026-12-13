import Link from "next/link";
import { obtenerProductos } from "../../lib/apiCliente";
import { formatoPrecio } from "../../lib/categorias";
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
      <div>
        <p className="text-micro tracking-etiqueta text-tenue">ATELIER · COLECCIÓN</p>
        <h1 className="my-5 text-4xl md:text-5xl">{titulo}</h1>
        <p className="text-sm text-suave">Descubre nuestras prendas esenciales.</p>
      </div>

      {/* Una lista vacía no es un 404: es un estado válido (categoría sin productos, catálogo vaciado...) */}
      {productos.length === 0 ? (
        <p className="mt-16 border-t border-linea px-5 py-16 text-center text-sm text-tenue">
          {categoria
            ? "Todavía no hay productos en esta categoría. "
            : "Todavía no hay productos disponibles. "}
          {categoria && <Link href="/productos" className="text-tinta underline underline-offset-4 transition-colors hover:text-tenue">Ver todo</Link>}
        </p>
      ) : (
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {productos.map((producto) => (
            <Link
              href={`/productos/${producto.slug}`}
              className="block min-h-56 bg-arena p-8 text-tinta transition-colors hover:bg-arena-oscura"
              key={producto.slug}
            >
              <p className="text-micro tracking-boton text-tenue">{producto.categoria}</p>
              <h2 className="my-4 text-2xl">{producto.nombre}</h2>
              <p className="text-sm text-suave">{formatoPrecio(producto.precio)}</p>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
