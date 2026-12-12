import { notFound } from "next/navigation";
import { obtenerProducto } from "../../../../lib/api";
import FormularioProducto from "../../../../components/FormularioProducto";

// Ruta dinámica: /admin/editar/camisa-de-lino
// (se usa /editar/[slug] y no /[slug] para que un producto llamado "nuevo" no choque con /admin/nuevo)
export default async function EditarProductoPage({ params }) {
  const { slug } = await params;

  const producto = await obtenerProducto(slug); // null si la API responde 404

  if (!producto) {
    notFound();
  }

  return (
    <section>
      <h2>Editar «{producto.nombre}»</h2>
      {/* key: al pasar de editar un producto a otro, el formulario se reinicia con sus valores */}
      <FormularioProducto key={producto.slug} producto={producto} />
    </section>
  );
}
