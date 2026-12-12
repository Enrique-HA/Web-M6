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
    <form onSubmit={manejarEnvio} className="admin-form">
      {editando && (
        <p className="admin-form-slug">
          Identificador: <code>{producto.slug}</code> (no se puede cambiar)
        </p>
      )}

      <label>
        Nombre
        <input
          name="nombre"
          type="text"
          defaultValue={producto?.nombre}
          required
        />
      </label>

      <label>
        Categoría
        <select
          name="categoria"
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

      <label>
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

      <label>
        Descripción
        <textarea
          name="descripcion"
          rows={4}
          defaultValue={producto?.descripcion}
          required
        />
      </label>

      {error && (
        <div role="alert" className="admin-form-error">
          <p>{error.mensaje}</p>
          {error.detalles.length > 0 && (
            <ul>
              {error.detalles.map((detalle) => (
                <li key={detalle}>{detalle}</li>
              ))}
            </ul>
          )}
        </div>
      )}

      <button type="submit" disabled={enviando} className="admin-form-button">
        {enviando
          ? "Guardando…"
          : editando
            ? "GUARDAR CAMBIOS"
            : "CREAR PRODUCTO"}
      </button>
    </form>
  );
}
