import Link from "next/link";

export default function ColeccionPage() {
  return (
    <main className="collection-page">
      <section className="collection-hero">
        <p className="products-label">
          ATELIER · NUESTRA FILOSOFÍA
        </p>

        <h1>La esencia de lo sencillo.</h1>

        <p>
          Diseñamos prendas que trascienden las temporadas.
          Piezas versátiles, materiales cuidados y una estética
          que encuentra su valor en los detalles.
        </p>

        <Link href="/productos" className="hero-button">
          EXPLORAR PRODUCTOS
        </Link>
      </section>

      <section className="collection-values">
        <article>
          <span>01</span>
          <h2>Esencialidad</h2>
          <p>
            Diseños limpios que permiten construir un armario
            versátil y personal.
          </p>
        </article>

        <article>
          <span>02</span>
          <h2>Versatilidad</h2>
          <p>
            Prendas pensadas para acompañarte en diferentes
            momentos y ocasiones.
          </p>
        </article>

        <article>
          <span>03</span>
          <h2>Atención al detalle</h2>
          <p>
            Una estética sencilla donde cada elemento tiene
            su razón de ser.
          </p>
        </article>
      </section>
    </main>
  );
}