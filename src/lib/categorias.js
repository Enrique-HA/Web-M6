// Filtros de la barra lateral de la tienda. Única fuente de verdad:
// para añadir o quitar un filtro basta con editar este array.
// `valor` es lo que va en la URL (?categoria=camisas) y se compara sin distinguir
// mayúsculas con la categoría de cada producto (que en la API va en mayúsculas).
export const CATEGORIAS = [
  { etiqueta: "Todo", valor: null },
  { etiqueta: "Camisas", valor: "camisas" },
  { etiqueta: "Pantalones", valor: "pantalones" },
  { etiqueta: "Accesorios", valor: "accesorios" },
  { etiqueta: "Chaquetas", valor: "chaquetas" },
];
export const CATEGORIAS_PRODUCTO = CATEGORIAS.filter((c) => c.valor !== null);
// URL de cada filtro: "Todo" no lleva parámetro.
export function hrefFiltro(valor) {
  return valor ? `/productos?categoria=${valor}` : "/productos";
}
