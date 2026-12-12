import { Suspense } from "react";
import Link from "next/link";
import EnlaceFiltro from "../../components/EnlaceFiltro";
import { CATEGORIAS, hrefFiltro } from "../../lib/categorias";

// Server Component: el layout solo pinta la lista. Cada enlace es una hoja de cliente.
export default function ProductosLayout({ children }) {
  return (
    <div className="flex min-h-[calc(100vh-4.5rem)] flex-col md:flex-row">
      <aside className="shrink-0 border-b border-linea px-5 py-6 md:w-64 md:border-r md:border-b-0 md:px-8 md:py-12">
        <p className="mb-4 text-micro tracking-etiqueta text-tenue md:mb-9">EXPLORAR</p>

        <nav aria-label="Filtrar por categoría">
          <p className="mb-4 text-xs font-semibold text-tinta">Categorías</p>

          <Suspense
            fallback={
              <ul className="flex flex-wrap gap-x-6 gap-y-3 md:flex-col md:gap-3.5">
                {CATEGORIAS.map((categoria) => (
                  <li key={categoria.etiqueta}>
                    <Link href={hrefFiltro(categoria.valor)} className="text-sm text-suave transition-colors hover:text-tinta">
                      {categoria.etiqueta}
                    </Link>
                  </li>
                ))}
              </ul>
            }
          >
            <ul className="flex flex-wrap gap-x-6 gap-y-3 md:flex-col md:gap-3.5">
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

      <section className="min-w-0 flex-1 px-5 py-9 md:px-14 md:py-14">
        {children}
      </section>
    </div>
  );
}
