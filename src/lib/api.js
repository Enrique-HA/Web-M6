const BASE = process.env.URL_BASE ?? "http://localhost:3000";

// cache: "no-store": el catálogo cambia con POST/PUT/DELETE, así que la página
// debe renderizarse por petición (SSR) y no prerenderizarse en el build
export async function obtenerProductos() {
  const respuesta = await fetch(`${BASE}/api/productos`, { cache: "no-store" });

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
