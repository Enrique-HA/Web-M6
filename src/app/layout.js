import "./globals.css";
import CarritoProvider from "../components/Carrito";
import Cabecera from "../components/Cabecera";

export const metadata = {
  title: "ATELIER | Moda esencial",
  description: "Prendas esenciales y diseño atemporal.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <CarritoProvider>
          <Cabecera />
          {children}
        </CarritoProvider>
      </body>
    </html>
  );
}