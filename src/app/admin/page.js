import Link from "next/link";
import { obtenerProductos } from "../../lib/api";
import { formatoPrecio } from "../../lib/formato";
import BotonEliminar from "../../components/BotonEliminar";

export default async function AdminPage() {
  // Server Component: si la API falla, lo recoge admin/error.js
  const productos = await obtenerProductos();

  if (productos.length === 0) {
    return (
      <p className="products-empty">
        No hay productos. <Link href="/admin/nuevo">Crea el primero</Link>.
      </p>
    );
  }

  return (
    <table className="admin-table">
      <thead>
        <tr>
          <th>Producto</th>
          <th>Categoría</th>
          <th>Precio</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {productos.map((producto) => (
          <tr key={producto.slug}>
            <td>{producto.nombre}</td>
            <td>{producto.categoria}</td>
            <td>{formatoPrecio(producto.precio)}</td>
            <td>
              <Link href={`/productos/${producto.slug}`}>Ver</Link>{" "}
              <Link href={`/admin/editar/${producto.slug}`}>Editar</Link>{" "}
              {/* Única hoja de cliente de la fila */}
              <BotonEliminar slug={producto.slug} nombre={producto.nombre} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
