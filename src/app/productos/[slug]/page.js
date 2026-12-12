import { notFound } from "next/navigation";
import BotonCarrito from "../../../components/BotonCarrito";
import { obtenerProducto } from "../../../lib/api";
import { formatoPrecio } from "../../../lib/formato";

export default async function ProductoPage({ params }) {
  const { slug } = await params;

  // null → la API respondió 404; cualquier otro fallo lanza error (→ productos/error.js)
  const producto = await obtenerProducto(slug);

  if (!producto) {
    notFound();
  }

  return (
    <main className="product-detail">
      <p className="products-label">
        ATELIER · {producto.categoria}
      </p>

      <h1>{producto.nombre}</h1>

      <p className="product-detail-description">
        {producto.descripcion}
      </p>

      <p className="product-detail-price">
        {formatoPrecio(producto.precio)}
      </p>

      <BotonCarrito producto={producto} />
    </main>
  );
}
