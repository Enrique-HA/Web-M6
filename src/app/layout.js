import "./globals.css";
import Header from "../components/Cabecera";
import { ProovedorCarrito } from "../components/Carrito";

export const metadata = {
  title: "ATELIER | Moda esencial",
  description: "Prendas esenciales y diseño atemporal.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <ProovedorCarrito>
          <Header />
          {children}
        </ProovedorCarrito>
      </body>
    </html>
  );
}