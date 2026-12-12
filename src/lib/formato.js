export function formatoPrecio(precio) {
  return precio.toFixed(2).replace(".", ",") + " €";
}
