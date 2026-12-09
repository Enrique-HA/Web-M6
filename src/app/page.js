
import Link from "next/link";

export default function Home() {
  return (
    <main className="home-container">
      <section className="hero">
        <p className="hero-label">
          NUEVA TEMPORADA · 2026
        </p>

        <h1>Menos, pero mejor.</h1>

        <p className="hero-description">
          Prendas esenciales, diseño atemporal y una
          forma más sencilla de vestir.
        </p>

        <Link href="/productos" className="hero-button">
          DESCUBRIR LA COLECCIÓN
        </Link>
      </section>
    </main>
  );
}
