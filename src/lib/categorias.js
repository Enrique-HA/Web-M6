export const CATEGORIAS = [
  { etiqueta: "Todo", valor: null },
  { etiqueta: "Camisas", valor: "camisas" },
  { etiqueta: "Pantalones", valor: "pantalones" },
  { etiqueta: "Accesorios", valor: "accesorios" },
  { etiqueta: "Chaquetas", valor: "chaquetas" },
];
export const CATEGORIAS_PRODUCTO = CATEGORIAS.filter((c) => c.valor !== null);

export function hrefFiltro(valor) {
  return valor ? `/productos?categoria=${valor}` : "/productos";
}
export function formatoPrecio(precio) {
  return precio.toFixed(2).replace(".", ",") + " €";
}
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
