import { NextResponse } from "next/server";

const productos = [
  {
    slug: "camisa-de-lino",
    nombre: "Camisa de lino",
    precio: "49,90 €",
    descripcion: "Una camisa ligera y versátil para el día a día.",
    categoria: "CAMISAS",
  },
  {
    slug: "pantalon-recto",
    nombre: "Pantalón recto",
    precio: "59,90 €",
    descripcion: "Un diseño atemporal con un corte cómodo.",
    categoria: "PANTALONES",
  },
  {
    slug: "chaqueta-ligera",
    nombre: "Chaqueta ligera",
    precio: "89,90 €",
    descripcion: "Una prenda esencial para completar cualquier conjunto.",
    categoria: "CHAQUETAS",
  },
];

export async function GET() {
  return NextResponse.json(productos);
}