"use client"; // onClick + confirmación + estado

import { useState } from "react";
import { useRouter } from "next/navigation";
import { eliminarProducto } from "../lib/apiCliente";

export default function BotonEliminar({ slug, nombre }) {
  const router = useRouter();
  const [eliminando, setEliminando] = useState(false);
  const [error, setError] = useState(null);

  async function eliminar() {
    if (!window.confirm(`¿Eliminar "${nombre}"? Esta acción no se puede deshacer.`)) {
      return;
    }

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
        className="admin-delete-button"
      >
        {eliminando ? "Eliminando…" : "Eliminar"}
      </button>
      {error && <span role="alert">{error}</span>}
    </>
  );
}
