import Image from "next/image";
import { notFound } from "next/navigation";
import { prototypeProducts } from "../../../helpers/prototypeproducts";

interface Params {
  params: Promise<{ id: string }>;
}

export default async function ProductDetail({ params }: Params) {
  const resolvedParams = await params;
  const product = prototypeProducts.find(
    (p) => p.id === Number(resolvedParams.id)
  );

  if (!product) {
    notFound();
  }

  return (
    <main className="p-8">
      <Image src={product.image} alt={product.name} width={256} height={256} />
      <h1 className="text-2xl font-bold mb-4">{product.name}</h1>
      <p>{product.description}</p>
      <p>Price: ${product.price}</p>
      <p>Stock: {product.stock}</p>
    </main>
  );
}
