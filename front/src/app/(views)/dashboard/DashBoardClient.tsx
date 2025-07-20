"use client";
import { useDashboardManager } from "./useDashboardManager";
import Image from "next/image";

export default function DashboardClient() {
  const { user, groupedOrders, totalSpent, isCheckingAuth } =
    useDashboardManager();

  if (isCheckingAuth) {
    return (
      <div className="h-screen flex items-center justify-center bg-oak">
        <p className="text-snow font-medieval text-2xl">Loading dashboard...</p>
      </div>
    );
  }

  return (
    <main className="p-8 text-snow flex flex-col items-center">
      {user && (
        <section className="bg-oak/90 p-6 rounded w-[400px] mb-6">
          <h2 className="text-2xl font-bold font-medieval">User Info</h2>
          <p>
            <strong>Name:</strong> {user.name}
          </p>
          <p>
            <strong>Email:</strong> {user.email}
          </p>
          <p>
            <strong>Address:</strong> {user.address}
          </p>
          <p>
            <strong>Phone:</strong> {user.phone}
          </p>
        </section>
      )}

      <section className="bg-oak/90 p-6 rounded mb-3">
        <h2 className="text-2xl font-bold">Total Spent</h2>
        <p className="text-xl font-semibold">${totalSpent.toFixed(2)}</p>
      </section>

      <section className="bg-oak/90 p-6 rounded font-medieval w-full max-w-2xl">
        <h2 className="text-2xl font-bold">Order History</h2>
        {Object.entries(groupedOrders).map(([date, orders]) => (
          <div key={date} className="mt-4">
            <h3 className="text-xl underline">{date}</h3>
            <ul className="space-y-3">
              {orders.map((order) => (
                <li key={order.id} className="border p-3 rounded bg-oak/80">
                  <p className="font-bold">Order ID: {order.id}</p>
                  <ul className="mt-2">
                    {order.products.map((product) => (
                      <li
                        key={product.id}
                        className="flex items-center space-x-4"
                      >
                        <Image
                          src={product.image}
                          alt={product.name}
                          width={64}
                          height={64}
                          className="rounded w-[100px] h-[150px] object-cover m-1"
                          priority
                          unoptimized
                        />
                        <span>
                          - {product.name} (${product.price})
                        </span>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </main>
  );
}
