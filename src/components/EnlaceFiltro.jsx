"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { hrefFiltro } from "../lib/categorias";

export default function EnlaceFiltro({ categoria, children }) {
  const pathname = usePathname();
  const actual = useSearchParams().get("categoria")?.toLowerCase() || null;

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
