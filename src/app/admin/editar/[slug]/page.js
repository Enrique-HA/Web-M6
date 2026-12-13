import { notFound } from "next/navigation";
import { obtenerProducto } from "../../../../lib/apiCliente";
import FormularioProducto from "../../../../components/FormularioProducto";

// Ruta dinámica: /admin/editar/camisa-de-lino
// (se usa /editar/[slug] y no /[slug] para que un producto llamado "nuevo" no choque con /admin/nuevo)
export default async function EditarProductoPage({ params }) {
  const { slug } = await params;

  const producto = await obtenerProducto(slug);

  if (!producto) {
    notFound();
  }

  return (
    <section>
      <h2 className="text-2xl">Editar «{producto.nombre}»</h2>
      <FormularioProducto key={producto.slug} producto={producto} />
    </section>
  );
}
