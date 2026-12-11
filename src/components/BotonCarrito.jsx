"use client";

import { useCart } from "./Carrito";

export default function BotonCarrito({ producto }) {
  const { addToCart } = useCart();

  return (
    <button
      onClick={() => addToCart(producto)}
      className="add-cart-button"
    >
      Añadir a la bolsa
    </button>
  );
}