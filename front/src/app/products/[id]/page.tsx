import { notFound } from "next/navigation";
import { prototypeProducts } from "../../helpers/prototypeproducts";

interface Params {
  params: {
    id: string;
  };
}

export default function ProductDetail({ params }: Params) {
  const product = prototypeProducts.find((p) => p.id === Number(params.id));

  if (!product) {
    notFound();
  }

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-4">{product.name}</h1>
      <p>{product.description}</p>
      <p>Price: ${product.price}</p>
      <p>Stock: {product.stock}</p>
    </main>
  );
}
