
"use client";

import Link from "next/link";
import { useCart } from "../../components/Carrito";

export default function CarritoPage() {
  const { cart, addToCart, removeFromCart, setCart } = useCart();

  // Disminuir la cantidad de un producto
  function disminuirCantidad(slug) {
    setCart((cartActual) =>
      cartActual
        .map((producto) =>
          producto.slug === slug
            ? { ...producto, cantidad: producto.cantidad - 1 }
            : producto
        )
        .filter((producto) => producto.cantidad > 0)
    );
  }

  // Calcular el total de la compra
  const total = cart.reduce(
    (acumulado, producto) =>
      acumulado + producto.precio * producto.cantidad,
    0
  );

  // Formatear precios
  function formatoPrecio(precio) {
    return precio.toFixed(2).replace(".", ",") + " €";
  }

  // Si el carrito está vacío
  if (cart.length === 0) {
    return (
      <main className="cart-page">
        <section className="cart-empty">
          <p className="products-label">ATELIER · TU COMPRA</p>

          <h1>Tu bolsa está vacía</h1>

          <p>
            Parece que todavía no has añadido ninguna prenda.
            Descubre nuestra colección y encuentra tus esenciales.
          </p>

          <Link href="/productos" className="cart-empty-button">
            DESCUBRIR PRODUCTOS
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="cart-page">

      {/* CABECERA */}

      <div className="cart-heading">
        <p className="products-label">ATELIER · TU COMPRA</p>

        <h1>Tu bolsa</h1>

        <p>
          Tienes {cart.reduce((total, producto) => total + producto.cantidad, 0)}
          {" "}prendas en tu bolsa.
        </p>
      </div>

      <div className="cart-content">

        {/* LISTADO DE PRODUCTOS */}

        <section className="cart-items">

          {cart.map((producto) => (

            <article className="cart-item" key={producto.slug}>

              <div className="cart-item-image">
                ATELIER
              </div>

              <div className="cart-item-info">

                <p className="cart-item-category">
                  {producto.categoria}
                </p>

                <h2>{producto.nombre}</h2>

                <p className="cart-item-price">
                  {formatoPrecio(producto.precio)}
                </p>

                <div className="cart-item-actions">

                  <div className="quantity-control">

                    <button
                      onClick={() => disminuirCantidad(producto.slug)}
                      aria-label="Disminuir cantidad"
                    >
                      −
                    </button>

                    <span>{producto.cantidad}</span>

                    <button
                      onClick={() => addToCart(producto)}
                      aria-label="Aumentar cantidad"
                    >
                      +
                    </button>

                  </div>

                  <button
                    className="cart-remove"
                    onClick={() => removeFromCart(producto.slug)}
                  >
                    Eliminar
                  </button>

                </div>

              </div>

              <p className="cart-item-subtotal">
                {formatoPrecio(producto.precio * producto.cantidad)}
              </p>

            </article>

          ))}

        </section>

        {/* RESUMEN DE COMPRA */}

        <aside className="cart-summary">

          <h2>Resumen de compra</h2>

          <div className="cart-summary-row">
            <span>Subtotal</span>
            <span>{formatoPrecio(total)}</span>
          </div>

          <div className="cart-summary-row">
            <span>Envío</span>
            <span>Por calcular</span>
          </div>

          <div className="cart-summary-total">
            <span>Total</span>
            <span>{formatoPrecio(total)}</span>
          </div>

          <button
            className="cart-checkout-button"
            onClick={() => alert("¡Próximamente podrás finalizar tu compra!")}
          >
            CONTINUAR CON LA COMPRA
          </button>

          <Link href="/productos" className="cart-continue">
            Seguir comprando
          </Link>

        </aside>

      </div>

    </main>
  );
}
