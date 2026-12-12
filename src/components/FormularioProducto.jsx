"use client"; // formulario con estado (enviando, errores) y evento onSubmit

import { useState } from "react";
import { useRouter } from "next/navigation";
import { crearProducto, actualizarProducto } from "../lib/apiCliente";
import { CATEGORIAS_PRODUCTO } from "../lib/categorias";

// Sin prop `producto` → modo crear (POST). Con `producto` → modo editar (PUT).
export default function FormularioProducto({ producto }) {
  const router = useRouter();
  const editando = Boolean(producto);

  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState(null); // { mensaje, detalles }

  async function manejarEnvio(evento) {
    evento.preventDefault();
    setError(null);
    setEnviando(true);

    const formData = new FormData(evento.currentTarget);
    const datos = {
      nombre: formData.get("nombre"),
      categoria: formData.get("categoria"),
      precio: Number(formData.get("precio")),
      descripcion: formData.get("descripcion"),
    };

    const resultado = editando
      ? await actualizarProducto(producto.slug, datos)
      : await crearProducto(datos);

    if (!resultado.ok) {
      // 400 → detalles de validación · 409 → slug duplicado · 404 → ya no existe
      setError({ mensaje: resultado.error, detalles: resultado.detalles });
      setEnviando(false);
      return;
    }

    // Éxito: volvemos al listado y pedimos datos frescos al servidor.
    // (enviando se queda en true: el botón sigue desactivado hasta que cambie la página)
    router.push("/admin");
    router.refresh();
  }

  return (
    <form onSubmit={manejarEnvio} className="my-10 max-w-2xl border border-linea bg-arena p-6 md:p-10">
      {editando && (
        <p className="mb-8 border-b border-linea-fuerte pb-5 text-xs text-tenue">
          Identificador: <code className="text-tinta">{producto.slug}</code> (no se puede cambiar)
        </p>
      )}

      <label className="mb-7 flex flex-col gap-3 text-micro font-semibold tracking-boton text-grafito uppercase">
        Nombre
        <input
          name="nombre"
          type="text"
          defaultValue={producto?.nombre}
          required
        />
      </label>

      <label className="mb-7 flex flex-col gap-3 text-micro font-semibold tracking-boton text-grafito uppercase">
        Categoría
        <select
          name="categoria"
          className="cursor-pointer"
          defaultValue={producto?.categoria.toLowerCase() ?? ""}
          required
        >
          <option value="" disabled>
            Selecciona una categoría
          </option>
          {CATEGORIAS_PRODUCTO.map((categoria) => (
            <option key={categoria.valor} value={categoria.valor}>
              {categoria.etiqueta}
            </option>
          ))}
        </select>
      </label>

      <label className="mb-7 flex flex-col gap-3 text-micro font-semibold tracking-boton text-grafito uppercase">
        Precio (€)
        <input
          name="precio"
          type="number"
          step="0.01"
          min="0.01"
          defaultValue={producto?.precio}
          required
        />
      </label>

      <label className="mb-7 flex flex-col gap-3 text-micro font-semibold tracking-boton text-grafito uppercase">
        Descripción
        <textarea
          name="descripcion"
          className="min-h-32 resize-y leading-7"
          rows={4}
          defaultValue={producto?.descripcion}
          required
        />
      </label>

      {error && (
        <div role="alert" className="my-5 border border-arcilla-borde bg-arcilla-claro p-5 text-sm leading-7 text-arcilla-oscuro">
          <p className="font-semibold">{error.mensaje}</p>
          {error.detalles.length > 0 && (
            <ul className="mt-1 list-disc pl-5">
              {error.detalles.map((detalle) => (
                <li key={detalle}>{detalle}</li>
              ))}
            </ul>
          )}
        </div>
      )}

      <button type="submit" disabled={enviando} className="mt-2 w-full border border-tinta bg-tinta px-6 py-4 text-micro font-medium tracking-boton text-crema transition-colors hover:enabled:bg-transparent hover:enabled:text-tinta disabled:opacity-50">
        {enviando
          ? "Guardando…"
          : editando
            ? "GUARDAR CAMBIOS"
            : "CREAR PRODUCTO"}
      </button>
    </form>
  );
}
