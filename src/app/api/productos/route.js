import { NextResponse } from "next/server";
import {
  listarProductos,
  buscarProducto,
  crearProducto,
  validarProducto,
} from "../../../lib/productos";
import { leerJSON, errorJSON } from "../../../lib/http";

// GET /api/productos            → 200 + lista
// GET /api/productos?categoria=camisas → 200 + lista filtrada
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const categoria = searchParams.get("categoria");

  return NextResponse.json(listarProductos(categoria));
}

// POST /api/productos → 201 + producto creado
//   400 si el JSON o los datos no son válidos
//   409 si ya existe un producto con ese slug
export async function POST(request) {
  const body = await leerJSON(request);

  if (body === undefined) {
    return errorJSON("El cuerpo de la petición no es un JSON válido", 400);
  }

  const { datos, errores } = validarProducto(body);

  if (errores.length > 0) {
    return errorJSON("Datos no válidos", 400, errores);
  }

  if (buscarProducto(datos.slug)) {
    return errorJSON(`Ya existe un producto con el slug "${datos.slug}"`, 409);
  }

  const nuevo = crearProducto(datos);

  return NextResponse.json(nuevo, {
    status: 201,
    headers: { Location: `/api/productos/${nuevo.slug}` },
  });
}
