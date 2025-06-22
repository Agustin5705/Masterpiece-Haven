import Card from "../components/Card";
import { IProduct } from "../interfaces/product";

const API_URL = process.env.API_URL;

async function getProducts(): Promise<IProduct[]> {
  const res = await fetch(`${API_URL}/products`);

  if (!res.ok) throw new Error("Error al obtener productos");
  return res.json();
}

export default async function Home() {
  const products = await getProducts();
  const featuredProducts = products.slice(12, 18);
  return (
    <main className="p-8 font-medieval">
      <p className="text-2xl font-bold font-medieval flex justify-center text-snow mb-3">
        Welcome to Masterpiece Haven. Today&apos;s curation invites you into the
        creative minds of six artists, each with their own vision of beauty,
        silence, and chaos. Let your journey begin.
      </p>

      <h1 className="text-2xl font-bold underline font-medieval flex justify-center text-snow">
        Today&apos;s Featured Masterpieces
      </h1>
      <div className="flex flex-col gap-12 mt-10">
        {featuredProducts.map((product, index) => (
          <div
            key={product.id}
            className={`flex flex-col md:flex-row items-center gap-6 ${
              index % 2 !== 0 ? "md:flex-row-reverse" : ""
            }`}
          >
            <div className="flex-shrink-0 w-full md:w-1/2">
              <Card {...product} />
            </div>
            <div className="w-full md:w-1/2 text-snow text-center md:text-left">
              <h2 className="text-xl font-semibold mb-2 underline decoration-oak flex justify-center">
                {product.name}
              </h2>
              <p className="bg-gradient-to-tr from-sky/10 to-sky/80 min-h-[calc(60vh)] flex items-center justify-center rounded-3xl p-4 text-snow text-justify leading-relaxed">
                {product.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
