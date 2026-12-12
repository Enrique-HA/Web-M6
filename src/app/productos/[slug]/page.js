import { notFound } from "next/navigation";
import BotonCarrito from "../../../components/BotonCarrito";
import { obtenerProducto } from "../../../lib/api";


export default async function ProductoPage({ params }) {
  const { slug } = await params;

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
        {producto.precio.toFixed(2)} €
      </p>

      <BotonCarrito producto={producto} />
    </main>
  );
}
