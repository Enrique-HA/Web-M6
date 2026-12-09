import "./globals.css";
import GestorCarrito from "../components/Carrito";

export const metadata = {
  title: "ATELIER | Moda esencial",
  description: "Prendas esenciales y diseño atemporal.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <GestorCarrito>
          {children}
        </GestorCarrito>
      </body>
    </html>
  );
}