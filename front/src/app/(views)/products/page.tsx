import { IProduct } from "../../interfaces/product";

import Card from "../../components/Card";

const API_URL = process.env.API_URL;

async function getProducts(): Promise<IProduct[]> {
  const res = await fetch(`${API_URL}/products`);
  if (!res.ok) throw new Error("Error al obtener productos");
  return res.json();
}

export default async function Products() {
  const products = await getProducts();
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold underline font-medieval flex justify-center text-snow">
        Explore Our Masterpieces
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-8">
        {products.map((product: IProduct) => (
          <Card key={product.id} {...product} />
        ))}
      </div>
    </main>
  );
}
