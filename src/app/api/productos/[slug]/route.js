import { NextResponse } from "next/server";
import {
  buscarProducto,
  actualizarProducto,
  eliminarProducto,
  validarProducto,
} from "../../../../lib/productos";
import { leerJSON, errorJSON } from "../../../../lib/http";

// GET /api/productos/camisa-de-lino → 200 + producto | 404
export async function GET(request, { params }) {
  const { slug } = await params; // params es asíncrono desde Next.js 15

  const producto = buscarProducto(slug);

  if (!producto) {
    return errorJSON("Producto no encontrado", 404);
  }

  return NextResponse.json(producto);
}

// PUT /api/productos/camisa-de-lino → 200 + producto actualizado
//   Reemplaza el recurso completo: el cuerpo debe traer todos los campos.
//   404 si no existe · 400 si los datos no son válidos
export async function PUT(request, { params }) {
  const { slug } = await params;

  if (!buscarProducto(slug)) {
    return errorJSON("Producto no encontrado", 404);
  }

  const body = await leerJSON(request);

  if (body === undefined) {
    return errorJSON("El cuerpo de la petición no es un JSON válido", 400);
  }

  const { datos, errores } = validarProducto(body);

  if (errores.length > 0) {
    return errorJSON("Datos no válidos", 400, errores);
  }

  return NextResponse.json(actualizarProducto(slug, datos));
}

// DELETE /api/productos/camisa-de-lino → 204 sin cuerpo | 404
export async function DELETE(request, { params }) {
  const { slug } = await params;

  if (!eliminarProducto(slug)) {
    return errorJSON("Producto no encontrado", 404);
  }

  return new NextResponse(null, { status: 204 });
}
