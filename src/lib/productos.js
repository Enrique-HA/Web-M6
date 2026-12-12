// Almacén en memoria + validación del catálogo.
//
// Se guarda en globalThis (no en un const del módulo) porque Next.js empaqueta
// por separado cada Route Handler y cada página: con un array de módulo,
// lo que crea POST /api/productos no lo vería GET /api/productos/[slug].
// Es persistencia efímera: se pierde al reiniciar (en producción iría una BD).

const SEMILLA = [
  {
    slug: "camisa-de-lino",
    nombre: "Camisa de lino",
    precio: 49.9,
    categoria: "CAMISAS",
    descripcion: "Una camisa ligera y versátil para el día a día.",
  },
  {
    slug: "pantalon-recto",
    nombre: "Pantalón recto",
    precio: 59.9,
    categoria: "PANTALONES",
    descripcion: "Un diseño atemporal con un corte cómodo.",
  },
  {
    slug: "chaqueta-ligera",
    nombre: "Chaqueta ligera",
    precio: 89.9,
    categoria: "CHAQUETAS",
    descripcion: "Una prenda esencial para completar cualquier conjunto.",
  },
];

const almacen = globalThis;
const productos = (almacen.__productos ??= SEMILLA);

// ---------- Acceso a datos (siempre se muta el mismo array) ----------

export function listarProductos(categoria) {
  if (!categoria) return [...productos];
  return productos.filter(
    (p) => p.categoria.toLowerCase() === categoria.toLowerCase()
  );
}

export function buscarProducto(slug) {
  return productos.find((p) => p.slug === slug) ?? null;
}

export function crearProducto(datos) {
  productos.push(datos);
  return datos;
}

export function actualizarProducto(slug, datos) {
  const indice = productos.findIndex((p) => p.slug === slug);
  if (indice === -1) return null;
  // El slug identifica el recurso en la URL: no cambia con un PUT.
  productos[indice] = { ...datos, slug };
  return productos[indice];
}

export function eliminarProducto(slug) {
  const indice = productos.findIndex((p) => p.slug === slug);
  if (indice === -1) return false;
  productos.splice(indice, 1);
  return true;
}

// ---------- Validación ----------

export function generarSlug(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // quita tildes
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// Devuelve { datos, errores }. Si errores.length > 0, los datos no son válidos.
export function validarProducto(body) {
  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return { datos: null, errores: ["El cuerpo debe ser un objeto JSON"] };
  }

  const errores = [];

  const nombre = typeof body.nombre === "string" ? body.nombre.trim() : "";
  if (!nombre) errores.push("nombre es obligatorio");

  const categoria =
    typeof body.categoria === "string" ? body.categoria.trim() : "";
  if (!categoria) errores.push("categoria es obligatoria");

  const descripcion =
    typeof body.descripcion === "string" ? body.descripcion.trim() : "";
  if (!descripcion) errores.push("descripcion es obligatoria");

  if (
    typeof body.precio !== "number" ||
    !Number.isFinite(body.precio) ||
    body.precio <= 0
  ) {
    errores.push("precio debe ser un número mayor que 0");
  }

  const origenSlug =
    typeof body.slug === "string" && body.slug.trim() ? body.slug : nombre;
  const slug = generarSlug(origenSlug);
  if (nombre && !slug) {
    errores.push("no se puede generar un slug a partir del nombre");
  }

  if (errores.length > 0) return { datos: null, errores };

  return {
    datos: {
      slug,
      nombre,
      precio: Math.round(body.precio * 100) / 100,
      categoria: categoria.toUpperCase(), // el catálogo usa mayúsculas
      descripcion,
    },
    errores: [],
  };
}
