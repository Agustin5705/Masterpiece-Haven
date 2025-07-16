import { IProduct } from "@/app/interfaces/product";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function getAllProducts(): Promise<IProduct[]> {
  const res = await fetch(`${API_URL}/products`);
  if (!res.ok) throw new Error("Error al obtener productos");
  return res.json();
}
