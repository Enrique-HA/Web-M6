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
