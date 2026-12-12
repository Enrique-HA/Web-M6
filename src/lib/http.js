import { NextResponse } from "next/server";

// request.json() lanza una excepción si el cuerpo no es JSON válido.
// Devolvemos undefined para poder responder 400 en vez de un 500.
export async function leerJSON(request) {
  try {
    return await request.json();
  } catch {
    return undefined;
  }
}

// Formato de error uniforme para toda la API: { error, detalles? }
export function errorJSON(mensaje, status, detalles) {
  const cuerpo = detalles ? { error: mensaje, detalles } : { error: mensaje };
  return NextResponse.json(cuerpo, { status });
}
