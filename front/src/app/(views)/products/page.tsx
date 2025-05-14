import Card from "../../components/Card";
import { prototypeProducts } from "../../helpers/prototypeproducts";

export default function Products() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold underline font-medieval flex justify-center text-snow">
        Explore Our Masterpieces
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-8">
        {prototypeProducts.map((product) => (
          <Card key={product.id} {...product} />
        ))}
      </div>
    </main>
  );
}
