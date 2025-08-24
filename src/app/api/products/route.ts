import { NextResponse } from "next/server";

export async function GET() {
  const products = [
    { id: 1, name: "Camiseta", price: 50 },
    { id: 2, name: "Gorra", price: 30 },
    { id: 3, name: "Zapatos", price: 120 },
  ];

  return NextResponse.json(products);
}
