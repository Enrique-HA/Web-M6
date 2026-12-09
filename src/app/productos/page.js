import Link from "next/link";

const productos = [
  {
    slug: "camisa-de-lino",
    nombre: "Camisa de lino",
    categoria: "CAMISAS",
    precio: "49,90 €",
  },
  {
    slug: "pantalon-recto",
    nombre: "Pantalón recto",
    categoria: "PANTALONES",
    precio: "59,90 €",
  },
  {
    slug: "chaqueta-ligera",
    nombre: "Chaqueta ligera",
    categoria: "CHAQUETAS",
    precio: "89,90 €",
  },
];

export default function ProductosPage() {
  return (
    <main>
      <div className="products-heading">
        <p className="products-label">ATELIER · CATÁLOGO</p>
        <h1>Todos los productos</h1>
        <p>Descubre nuestra selección de prendas esenciales.</p>
      </div>

      <div className="products-grid">
        {productos.map((producto) => (
          <article className="product-card" key={producto.slug}>
            <p className="product-category">{producto.categoria}</p>

            <h2>{producto.nombre}</h2>

            <p>{producto.precio}</p>

            <Link href={`/productos/${producto.slug}`}>
              VER PRODUCTO
            </Link>
          </article>
        ))}
      </div>
    </main>
  );
}