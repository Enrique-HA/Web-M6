"use client"; // onClick + hooks

import { useState } from "react";
import { useRouter } from "next/navigation";
import { eliminarProducto } from "../lib/apiCliente";

export default function BotonEliminar({ slug, nombre }) {
  const router = useRouter();
  const [eliminando, setEliminando] = useState(false);
  const [error, setError] = useState(null);

  async function eliminar() {

    setError(null);
    setEliminando(true);

    const resultado = await eliminarProducto(slug);

    // 404 = ya no existía (por ejemplo, borrado desde otra pestaña): objetivo cumplido
    if (resultado.ok || resultado.status === 404) {
      router.refresh();
      return;
    }

    setError(resultado.error);
    setEliminando(false);
  }

  return (
    <>
      <button
        type="button"
        onClick={eliminar}
        disabled={eliminando}
        className="border border-arcilla-borde px-3 py-1.5 text-micro text-arcilla transition-colors hover:border-arcilla hover:bg-arcilla hover:text-crema disabled:opacity-50"
      >
        {eliminando ? "Eliminando…" : "Eliminar"}
      </button>
      {error && <span role="alert" className="ml-2 text-xs text-arcilla-oscuro">{error}</span>}
    </>
  );
}
