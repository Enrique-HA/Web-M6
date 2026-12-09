import { notFound } from "next/navigation";
const productos = {
  "camisa-de-lino": {
    nombre: "Camisa de lino",
    precio: "49,90 €",
    descripcion: "Una camisa ligera y versátil para el día a día.",
    categoria: "CAMISAS",
  },

  "pantalon-recto": {
    nombre: "Pantalón recto",
    precio: "59,90 €",
    descripcion: "Un diseño atemporal con un corte cómodo.",
    categoria: "PANTALONES",
  },

  "chaqueta-ligera": {
    nombre: "Chaqueta ligera",
    precio: "89,90 €",
    descripcion: "Una prenda esencial para completar cualquier conjunto.",
    categoria: "CHAQUETAS",
  },
};

export default async function ProductoPage({ params }) {
  const { detalles } = await params;
  const producto = productos[detalles];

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