import { notFound } from "next/navigation";

async function obtenerProductos() {
  const respuesta = await fetch("http://localhost:3000/api/productos");

  if (!respuesta.ok) {
    throw new Error("No se pudieron obtener los productos");
  }

  return respuesta.json();
}

export default async function ProductoPage({ params }) {
  const { slug } = await params;

const productos = await obtenerProductos();

console.log("SLUG DE LA URL:", slug);
console.log("SLUGS DE LA API:", productos.map((p) => p.slug));

const producto = productos.find(
  (producto) => producto.slug === slug
);

console.log("PRODUCTO ENCONTRADO:", producto);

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
        {producto.precio}
      </p>
    </main>
  );
}