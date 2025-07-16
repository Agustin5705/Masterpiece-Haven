import ProductClient from "./ProductClient";
import { getProductById } from "./productService";
import { notFound } from "next/navigation";

export default async function ProductServer({ id }: { id: string }) {
  const product = await getProductById(id);

  if (!product) {
    return notFound();
  }

  return <ProductClient product={product} />;
}
