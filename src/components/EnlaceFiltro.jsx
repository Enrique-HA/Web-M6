"use client"; // necesita leer la URL (usePathname / useSearchParams) para marcar el filtro activo

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { hrefFiltro } from "../lib/categorias";

// Un layout no recibe searchParams, y el sidebar vive en el layout (para no
// remontarse al filtrar). Por eso esta pequeña hoja de cliente lee la URL.
export default function EnlaceFiltro({ categoria, children }) {
  const pathname = usePathname();
  const actual = useSearchParams().get("categoria")?.toLowerCase() || null;

  // Solo hay filtro activo en el listado; en /productos/[slug] no se marca ninguno
  const activo = pathname === "/productos" && actual === categoria;

  return (
    <Link
      href={hrefFiltro(categoria)}
      className="text-sm text-suave transition-colors hover:text-tinta aria-[current=true]:font-semibold aria-[current=true]:text-tinta"
      aria-current={activo ? "true" : undefined}
    >
      {children}
    </Link>
  );
}
