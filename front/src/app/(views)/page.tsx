import Card from "../components/Card";
import { IProduct } from "../interfaces/product";

const API_URL = process.env.API_URL;
console.log("API URL desde .env.local:", process.env.API_URL);

async function getProducts(): Promise<IProduct[]> {
  const res = await fetch(`${API_URL}/products`);
  console.log("Respuesta del servidor:", res.status);
  if (!res.ok) throw new Error("Error al obtener productos");
  return res.json();
}

export default async function Home() {
  const products = await getProducts();
  const featuredProducts = products.slice(0, 2);
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold underline font-medieval flex justify-center text-snow">
        Today&apos;s Featured Masterpieces
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-8">
        {featuredProducts.map((product) => (
          <Card key={product.id} {...product} />
        ))}
      </div>
    </main>
  );
}
