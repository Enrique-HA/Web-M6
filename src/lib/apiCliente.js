// Llamadas a /api/productos desde Client Components (rutas relativas: van al navegador).
// Cada función devuelve siempre un objeto con la misma forma, sin lanzar excepciones:
//   { ok: true,  status, datos }
//   { ok: false, status, error, detalles }   (status 0 = no hubo respuesta del servidor)

async function peticion(url, opciones) {
  try {
    const respuesta = await fetch(url, opciones);

    // 204 No Content (DELETE) no trae cuerpo; si el cuerpo no es JSON, tratamos como null
    const cuerpo =
      respuesta.status === 204 ? null : await respuesta.json().catch(() => null);

    if (respuesta.ok) {
      return { ok: true, status: respuesta.status, datos: cuerpo };
    }

    return {
      ok: false,
      status: respuesta.status,
      error: cuerpo?.error ?? "Ha ocurrido un error inesperado",
      detalles: cuerpo?.detalles ?? [],
    };
  } catch {
    return {
      ok: false,
      status: 0,
      error: "No se pudo conectar con el servidor",
      detalles: [],
    };
  }
}

function conJSON(metodo, datos) {
  return {
    method: metodo,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(datos),
  };
}

export function crearProducto(datos) {
  return peticion("/api/productos", conJSON("POST", datos));
}

export function actualizarProducto(slug, datos) {
  return peticion(
    `/api/productos/${encodeURIComponent(slug)}`,
    conJSON("PUT", datos)
  );
}

export function eliminarProducto(slug) {
  return peticion(`/api/productos/${encodeURIComponent(slug)}`, {
    method: "DELETE",
  });
}
