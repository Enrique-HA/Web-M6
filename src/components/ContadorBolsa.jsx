"use client";

import { useCart } from "./Carrito";

export default function ContadorBolsa() {
  const { totalProductos } = useCart();
  return totalProductos;
}
