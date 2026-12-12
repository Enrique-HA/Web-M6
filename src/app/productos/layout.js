import { Suspense } from "react";
import Link from "next/link";
import EnlaceFiltro from "../../components/EnlaceFiltro";
import { CATEGORIAS, hrefFiltro } from "../../lib/categorias";

// Server Component: el layout solo pinta la lista. Cada enlace es una hoja de cliente.
export default function ProductosLayout({ children }) {
  return (
    <div className="products-layout">
      <aside className="products-sidebar">
        <p className="sidebar-title">EXPLORAR</p>

        <nav className="sidebar-navigation" aria-label="Filtrar por categoría">
          <p className="sidebar-category">Categorías</p>

          {/* useSearchParams (en EnlaceFiltro) exige un <Suspense>. El fallback
              pinta los mismos enlaces, solo que sin marcar el activo. */}
          <Suspense
            fallback={
              <ul>
                {CATEGORIAS.map((categoria) => (
                  <li key={categoria.etiqueta}>
                    <Link href={hrefFiltro(categoria.valor)} className="sidebar-link">
                      {categoria.etiqueta}
                    </Link>
                  </li>
                ))}
              </ul>
            }
          >
            <ul>
              {CATEGORIAS.map((categoria) => (
                <li key={categoria.etiqueta}>
                  <EnlaceFiltro categoria={categoria.valor}>
                    {categoria.etiqueta}
                  </EnlaceFiltro>
                </li>
              ))}
            </ul>
          </Suspense>
        </nav>
      </aside>

      <section className="products-content">
        {children}
      </section>
    </div>
  );
}
