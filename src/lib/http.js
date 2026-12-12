import { NextResponse } from "next/server";

export async function leerJSON(request) {
  try {
    return await request.json();
  } catch {
    return undefined;
  }
}

export function errorJSON(mensaje, status, detalles) {
  const cuerpo = detalles ? { error: mensaje, detalles } : { error: mensaje };
  return NextResponse.json(cuerpo, { status });
}
