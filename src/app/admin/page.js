import Link from "next/link";
import { obtenerProductos } from "../../lib/apiCliente";
import { formatoPrecio } from "../../lib/categorias";
import BotonEliminar from "../../components/BotonEliminar";

export default async function AdminPage() {
  // Server Component: si la API falla, lo recoge admin/error.js
  const productos = await obtenerProductos();

  if (productos.length === 0) {
    return (
      <p className="mt-10 border-t border-linea px-5 py-16 text-center text-sm text-tenue">
        No hay productos. <Link href="/admin/nuevo" className="text-tinta underline underline-offset-4 transition-colors hover:text-tenue">Crea el primero</Link>.
      </p>
    );
  }

  return (
    <div className="overflow-x-auto border-t border-linea">
      <table className="w-full min-w-160 border-collapse text-left">
        <thead className="bg-arena">
          <tr>
            <th className="px-4 py-5 text-left text-micro font-semibold tracking-boton text-tenue uppercase md:px-5">Producto</th>
            <th className="px-4 py-5 text-left text-micro font-semibold tracking-boton text-tenue uppercase md:px-5">Categoría</th>
            <th className="px-4 py-5 text-left text-micro font-semibold tracking-boton text-tenue uppercase md:px-5">Precio</th>
            <th className="px-4 py-5 text-left text-micro font-semibold tracking-boton text-tenue uppercase md:px-5">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {productos.map((producto) => (
            <tr key={producto.slug} className="border-b border-linea transition-colors hover:bg-arena">
              <td className="px-4 py-5 text-base font-medium text-tinta md:px-5">{producto.nombre}</td>
              <td className="px-4 py-5 text-sm text-grafito md:px-5">{producto.categoria}</td>
              <td className="px-4 py-5 text-sm text-grafito tabular-nums md:px-5">{formatoPrecio(producto.precio)}</td>
              <td className="px-4 py-5 text-sm whitespace-nowrap md:px-5">
                <Link href={`/productos/${producto.slug}`} className="mr-2 inline-block border-b border-transparent text-xs text-suave transition-colors hover:border-tinta hover:text-tinta">Ver</Link>{" "}
                <Link href={`/admin/editar/${producto.slug}`} className="mr-2 inline-block border-b border-transparent text-xs text-suave transition-colors hover:border-tinta hover:text-tinta">Editar</Link>{" "}
                <BotonEliminar slug={producto.slug} nombre={producto.nombre} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
