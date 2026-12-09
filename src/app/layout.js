
import "./globals.css";
import Cabecera from "../components/Cabecera";

export const metadata = {
  title: "ATELIER | Moda esencial",
  description: "Prendas esenciales y diseño atemporal.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <Cabecera />
        {children}
      </body>
    </html>
  );
}
