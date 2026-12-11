"use client";

import { createContext, useContext, useState } from "react";
import Header from "./Cabecera";

const CartContext = createContext();

export function useCart() {
  return useContext(CartContext);
}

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

  function removeFromCart(slug) {
    setCart((cartActual) =>
      cartActual.filter((item) => item.slug !== slug)
    );
  }

  const totalProductos = cart.reduce(
    (total, producto) => total + producto.cantidad,
    0
  );

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, setCart, totalProductos }}
    >
      <Header totalProductos={totalProductos} />

      {children}
    </CartContext.Provider>
  );
}