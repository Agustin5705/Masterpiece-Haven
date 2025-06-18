import Image from "next/image";
import { IProduct } from "../interfaces/product";

export default function CartItem({
  id,
  name,
  price,
  image,
  onRemove,
}: IProduct & { onRemove: () => void }) {
  return (
    <article className="border p-4 rounded shadow flex items-center bg-gradient-to-r from-oak/70 to-oak">
      <Image
        src={image}
        alt={name}
        width={120}
        height={160}
        className="w-[100px] h-[140px] object-cover rounded mr-4"
      />
      <div className="flex flex-col justify-between">
        <h2 className="font-bold font-medieval text-2xl">{name}</h2>
        <p className="font-bold font-medieval">Orders: 1</p>
        <p className="font-bold font-medieval">Price: ${price}</p>
        <button
          onClick={onRemove} // 🔹 Vincular la acción de eliminar
          className="mt-2 bg-red-500 text-snow font-medieval p-1 rounded-lg border-2 border-snow shadow-md transition-all duration-300 hover:bg-red-700 active:scale-95"
        >
          Remove from Cart
        </button>
      </div>
    </article>
  );
}
