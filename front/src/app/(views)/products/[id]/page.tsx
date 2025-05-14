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
    <main className="p-8 flex justify-center">
      <article className="border p-4 rounded shadow flex flex-col items-center w-[50vw] h-[45vw] bg-gradient-to-b from-oak/70 to-oak animate-fadeImage">
        <Image
          src={product.image}
          alt={product.name}
          width={250}
          height={350}
          className="w-[250px] h-[350px] object-cover mb-2 cursor-pointer"
        />
        <h1 className="text-2xl font-bold mb-4 font-medieval">
          {product.name}
        </h1>
        <p className="font-medieval font-bold">{product.description}</p>
        <p className="font-medieval font-bold">Price: ${product.price}</p>
        <p className="font-medieval font-bold">Stock: {product.stock}</p>
        <button className="mt-4 bg-sky text-deepBlack font-medieval p-2 rounded-lg border-2 border-snow shadow-md transition-all duration-300 hover:bg-snow hover:text-oak active:scale-95 animate-glowEffect">
          Add to Cart
        </button>
      </article>
    </main>
  );
}
