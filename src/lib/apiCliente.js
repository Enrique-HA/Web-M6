async function peticion(url, opciones) {
  try {
    const respuesta = await fetch(url, opciones);

    // 204 No Content (DELETE) no trae cuerpo; si el cuerpo no es JSON, tratamos como null
    const cuerpo = respuesta.status === 204 ? null : await respuesta.json().catch(() => null);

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
  return peticion(`/api/productos/${encodeURIComponent(slug)}`,conJSON("PUT", datos));
}

export function eliminarProducto(slug) {
  return peticion(`/api/productos/${encodeURIComponent(slug)}`, {method: "DELETE",});
}
// Funciones para que los Server Components consuman la API propia (/api/productos).

const BASE = process.env.URL_BASE ?? "http://localhost:3000";

// cache: "no-store": el catálogo cambia con POST/PUT/DELETE, así que la página debe renderizarse por petición (SSR)

export async function obtenerProductos(categoria) {
  const consulta = categoria
    ? `?${new URLSearchParams({categoria})}` // codifica el valor de forma segura
    : ""; //Todos

  const respuesta = await fetch(`${BASE}/api/productos${consulta}`, {cache: "no-store",});

  if (!respuesta.ok) {
    throw new Error("No se pudieron obtener los productos");
  }

  return respuesta.json();
}

export async function obtenerProducto(slug) {
  const respuesta = await fetch(`${BASE}/api/productos/${encodeURIComponent(slug)}`,{ cache: "no-store" });

  if (respuesta.status === 404) return null;

  if (!respuesta.ok) {
    throw new Error("No se pudo obtener el producto");
  }

  return respuesta.json();
}
