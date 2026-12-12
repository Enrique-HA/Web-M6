"use client";

import { useCart } from "./Carrito";

export default function BotonCarrito({ producto }) {
  const { addToCart } = useCart();

  return (
    <button
      onClick={() => addToCart(producto)}
      className="mt-9 w-full max-w-xs border border-tinta bg-tinta px-6 py-5 text-micro tracking-boton text-crema uppercase transition hover:bg-transparent hover:text-tinta active:scale-98"
    >
      Añadir a la bolsa
    </button>
  );
}