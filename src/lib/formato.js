// Un único formato de precio para toda la tienda: 49,90 €
export function formatoPrecio(precio) {
  return precio.toFixed(2).replace(".", ",") + " €";
}
