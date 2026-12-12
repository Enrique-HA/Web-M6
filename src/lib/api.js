// Funciones para que los Server Components consuman la API propia (/api/productos).
//
// URL_BASE no lleva el prefijo NEXT_PUBLIC_ porque solo se usa en código de servidor.
// En local vale http://localhost:3000; en Vercel se define en
// Settings → Environment Variables.
const BASE = process.env.URL_BASE ?? "http://localhost:3000";

// cache: "no-store": el catálogo cambia con POST/PUT/DELETE, así que la página
// debe renderizarse por petición (SSR) y no prerenderizarse en el build
// (en el build la API todavía no está levantada).
// Con `categoria` pide a la API solo esa categoría: GET /api/productos?categoria=camisas
export async function obtenerProductos(categoria) {
  const consulta = categoria
    ? `?${new URLSearchParams({ categoria })}` // codifica el valor de forma segura
    : "";

  const respuesta = await fetch(`${BASE}/api/productos${consulta}`, {
    cache: "no-store",
  });

  if (!respuesta.ok) {
    throw new Error("No se pudieron obtener los productos"); // → error.js
  }

  return respuesta.json();
}

// Devuelve null si el producto no existe (la página decidirá llamar a notFound()).
// Cualquier otro fallo se lanza como error (→ error.js).
export async function obtenerProducto(slug) {
  const respuesta = await fetch(
    `${BASE}/api/productos/${encodeURIComponent(slug)}`,
    { cache: "no-store" }
  );

  if (respuesta.status === 404) return null;

  if (!respuesta.ok) {
    throw new Error("No se pudo obtener el producto");
  }

  return respuesta.json();
}
