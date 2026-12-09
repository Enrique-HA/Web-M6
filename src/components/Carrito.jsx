"use client";

import { useState } from "react";
import Header from "./Cabecera";

export default function CartManager({ children }) {
  const [cart, setCart] = useState([]);

  function addToCart(producto) {
    setCart((cartActual) => {
      const productoExistente = cartActual.find(
        (item) => item.slug === producto.slug
      );

      if (productoExistente) {
        return cartActual.map((item) =>
          item.slug === producto.slug
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        );
      }

      return [...cartActual, { ...producto, cantidad: 1 }];
    });
  }

  const totalProductos = cart.reduce(
    (total, producto) => total + producto.cantidad,
    0
  );

  return (
    <>
      <Header totalProductos={totalProductos} />

      {children}
    </>
  );
}