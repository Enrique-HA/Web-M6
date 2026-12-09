import { NextResponse } from "next/server";

const productos = [
  {
    slug: "camisa-de-lino",
    nombre: "Camisa de lino",
    precio: "49,90 €",
    categoria: "CAMISAS",
    descripcion: "Una camisa ligera y versátil para el día a día.",
  },
  {
    slug: "pantalon-recto",
    nombre: "Pantalón recto",
    precio: "59,90 €",
    categoria: "PANTALONES",
    descripcion: "Un diseño atemporal con un corte cómodo.",
  },
  {
    slug: "chaqueta-ligera",
    nombre: "Chaqueta ligera",
    precio: "89,90 €",
    categoria: "CHAQUETAS",
    descripcion: "Una prenda esencial para completar cualquier conjunto.",
  },
];

export async function GET() {
  return NextResponse.json(productos);
}