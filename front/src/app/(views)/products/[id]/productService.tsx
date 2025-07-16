import { IProduct } from "@/app/interfaces/product";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function getProductById(id: string): Promise<IProduct | null> {
  try {
    if (!id) return null;
    const res = await fetch(`${API_URL}/products/${id}`);
    if (!res.ok) return null;
    return res.json();
  } catch (error) {
    console.error("❌ Error al obtener producto:", error);
    return null;
  }
}
