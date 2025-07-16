"use client";
import { useCartManager } from "./serverComponent";
import CartItem from "@/app/components/CartItem";
import Link from "next/link";

export default function Cart() {
  const { cart, totalPrice, isCheckingAuth, handlePurchase, handleRemove } =
    useCartManager();

  if (isCheckingAuth) {
    return (
      <div className="h-screen flex items-center justify-center bg-gradient-to-b from-oak/70 to-oak">
        <p className="text-snow font-medieval text-2xl">
          Your cart is loading...
        </p>
      </div>
    );
  }

  return (
    <main className="p-8 min-h-screen flex flex-col items-center text-center">
      <h1 className="text-3xl font-bold font-medieval text-snow mb-6">
        Your Current Orders
      </h1>

      {cart.length > 0 ? (
        <>
          <ul className="space-y-4">
            {cart.map((item) => (
              <CartItem
                key={item.product.id}
                {...item.product}
                onRemove={() => handleRemove(item.product.id)}
              />
            ))}
          </ul>

          <p className="text-2xl text-snow font-bold mt-6">
            Total: ${totalPrice}
          </p>

          <button
            onClick={handlePurchase}
            className="mt-4 bg-sky text-deepBlack font-medieval p-2 rounded-lg border-2 border-snow shadow-md hover:bg-snow hover:text-oak active:scale-95"
          >
            Complete Purchase
          </button>
        </>
      ) : (
        <div>
          <p className="text-xl font-medieval text-snow">No items in cart.</p>
          <Link
            href="/products"
            className="bg-oak text-snow font-bold py-2 px-4 rounded-lg mt-4 hover:scale-105 transition-transform"
          >
            Browse Products
          </Link>
        </div>
      )}
    </main>
  );
}
