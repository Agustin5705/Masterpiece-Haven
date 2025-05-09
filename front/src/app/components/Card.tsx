import Image from "next/image";
import { IProduct } from "../interfaces/product";

export default function Card({
  id,
  name,
  description,
  price,
  stock,
  image,
}: IProduct) {
  return (
    <article className="border p-4 rounded shadow">
      <Image
        src={image}
        alt={name}
        width={500}
        height={300}
        className="w-full h-auto mb-2"
      />
      <h2 className="font-bold">{name}</h2>
      <p>{description}</p>
      <p className="text-sm">Precio: ${price}</p>
      <p className="text-sm">Stock: {stock}</p>
    </article>
  );
}
