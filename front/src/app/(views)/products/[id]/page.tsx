import ProductServer from "./ProductServer";

export default async function ProductPage({
  params,
}: {
  params: { id: string };
}) {
  const id = (await params).id;
  return <ProductServer id={id} />;
}

export async function generateStaticParams() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products`);
  const products = await res.json();

  return products.map((product: { id: string }) => ({
    id: product.id.toString(),
  }));
}
