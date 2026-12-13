import { notFound } from "next/navigation";
import BotonCarrito from "../../../components/BotonCarrito";
import { obtenerProducto } from "../../../lib/apiCliente";
import { formatoPrecio } from "../../../lib/categorias";

export default async function ProductoPage({ params }) {
  const { slug } = await params;

  // null → la API respondió 404; cualquier otro fallo lanza error (→ productos/error.js)
  const producto = await obtenerProducto(slug);

  if (!producto) {
    notFound();
  }

  return (
    <main className="max-w-3xl py-8 md:py-14">
      <p className="text-micro tracking-etiqueta text-tenue">
        ATELIER · {producto.categoria}
      </p>

      <h1 className="my-6 text-4xl md:text-5xl">{producto.nombre}</h1>

      <p className="leading-7 text-suave">
        {producto.descripcion}
      </p>

      <p className="mt-9 text-xl">
        {formatoPrecio(producto.precio)}
      </p>

      <BotonCarrito producto={producto} />
    </main>
  );
}
