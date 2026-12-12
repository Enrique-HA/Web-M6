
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
      <main className="mx-auto min-h-[75vh] max-w-pagina px-5 py-12 md:px-10 md:py-20">
        <section className="flex min-h-[55vh] flex-col items-center justify-center text-center">
          <p className="text-micro tracking-etiqueta text-tenue">ATELIER · TU COMPRA</p>

          <h1 className="my-5 text-4xl">Tu bolsa está vacía</h1>

          <p className="max-w-md text-sm leading-7 text-suave">
            Parece que todavía no has añadido ninguna prenda.
            Descubre nuestra colección y encuentra tus esenciales.
          </p>

          <Link href="/productos" className="mt-6 border border-tinta px-7 py-4 text-micro tracking-boton text-tinta transition-colors hover:bg-tinta hover:text-crema">
            DESCUBRIR PRODUCTOS
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="mx-auto min-h-[75vh] max-w-pagina px-5 py-12 md:px-10 md:py-20">


      <div className="mb-12 border-b border-linea pb-8">
        <p className="text-micro tracking-etiqueta text-tenue">ATELIER · TU COMPRA</p>

        <h1 className="my-5 text-4xl md:text-5xl">Tu bolsa</h1>

        <p className="text-sm text-suave">
          Tienes {cart.reduce((total, producto) => total + producto.cantidad, 0)}
          {" "}prendas en tu bolsa.
        </p>
      </div>

      <div className="grid items-start gap-12 lg:grid-cols-[1fr_22rem] lg:gap-16">

        <section className="flex flex-col">

          {cart.map((producto) => (

            <article className="grid grid-cols-[90px_1fr] items-center gap-4 border-b border-linea py-6 first:pt-0 md:grid-cols-[130px_1fr_auto] md:gap-6" key={producto.slug}>

              <div className="flex h-30 items-center justify-center bg-arena text-micro tracking-widest text-tenue md:h-39">
                ATELIER
              </div>

              <div>

                <p className="mb-3 text-micro tracking-boton text-tenue">
                  {producto.categoria}
                </p>

                <h2 className="mb-3 text-xl">{producto.nombre}</h2>

                <p className="text-sm text-suave">
                  {formatoPrecio(producto.precio)}
                </p>

                <div className="mt-5 flex items-center gap-3">

                  <div className="flex items-center border border-linea-fuerte">

                    <button
                      onClick={() => disminuirCantidad(producto.slug)}
                      aria-label="Disminuir cantidad"
                      className="size-9 text-lg text-tinta transition-colors hover:bg-arena"
                    >
                      −
                    </button>

                    <span className="min-w-8 text-center text-sm">{producto.cantidad}</span>

                    <button
                      onClick={() => addToCart(producto)}
                      aria-label="Aumentar cantidad"
                      className="size-9 text-lg text-tinta transition-colors hover:bg-arena"
                    >
                      +
                    </button>

                  </div>

                  <button
                    className="text-micro text-tenue underline transition-colors hover:text-tinta"
                    onClick={() => removeFromCart(producto.slug)}
                  >
                    Eliminar
                  </button>

                </div>

              </div>

              <p className="col-start-2 text-base font-medium whitespace-nowrap md:col-start-3">
                {formatoPrecio(producto.precio * producto.cantidad)}
              </p>

            </article>

          ))}

        </section>


        <aside className="bg-arena p-6 md:p-8 lg:sticky lg:top-28">

          <h2 className="mb-8 text-lg">Resumen de compra</h2>

          <div className="my-5 flex justify-between text-sm text-suave">
            <span>Subtotal</span>
            <span>{formatoPrecio(total)}</span>
          </div>

          <div className="my-5 flex justify-between text-sm text-suave">
            <span>Envío</span>
            <span>Por calcular</span>
          </div>

          <div className="mt-6 flex justify-between border-t border-linea-fuerte pt-5 text-lg font-medium">
            <span>Total</span>
            <span>{formatoPrecio(total)}</span>
          </div>

          <button
            className="mt-8 w-full border border-tinta bg-tinta px-5 py-4 text-micro tracking-boton text-crema transition-colors hover:bg-transparent hover:text-tinta"
          >
            CONTINUAR CON LA COMPRA
          </button>

          <Link href="/productos" className="mt-5 block text-center text-xs text-suave transition-colors hover:text-tinta">
            Seguir comprando
          </Link>

        </aside>

      </div>

    </main>
  );
}
