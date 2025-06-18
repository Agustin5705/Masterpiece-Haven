"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { IOrder } from "../../interfaces/order"; // 🔹 Importar `IOrder`
import { IUser } from "../../interfaces/user";

interface IOrderExtended extends IOrder {
  total: number;
}

export default function Dashboard() {
  const router = useRouter();
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [orders, setOrders] = useState<IOrderExtended[]>([]); // 🔹 Historial de compras
  const [user, setUser] = useState<IUser | null>(null);
  const [totalSpent, setTotalSpent] = useState(0); // 🔹 Definir el estado

  useEffect(() => {
    console.log("Orders state before total calculation:", orders);

    const total = orders.reduce(
      (sum: number, order) => sum + Number(order.total || 0),
      0
    );

    if (!isNaN(total)) {
      setTotalSpent(total);
    } else {
      console.error("Total purchase calculation resulted in NaN.");
    }
  }, [orders]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
      return;
    }
    setIsCheckingAuth(false);

    const fetchUserData = async () => {
      try {
        const token = localStorage.getItem("token");
        const userId = Number(localStorage.getItem("userId")); // 🔹 Asegurar que es numérico

        console.log("User ID before request:", userId); // 🔹 Verificar el valor en consola
        console.log("Token before request:", token);

        if (!token || !userId || userId === 0) {
          console.error("Error: Missing authentication details.");
          setUser(null);
          return;
        }

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/users/${userId}`,
          {
            method: "GET",
            headers: {
              Authorization: token,
              Accept: "application/json",
              "Content-Type": "application/json",
            },
          }
        );

        if (!response.ok) {
          console.warn(
            `Warning: Failed to fetch user data. Status: ${response.status}`
          );
          setUser(null);
          return;
        }

        const userData = await response.json();
        console.log("Fetched user data:", userData); // 🔹 Verificar qué llega del backend
        console.log("Response status:", response.status);
        console.log("Full response data:", userData); // ✔ Ya tenemos la respuesta guardada

        setUser(userData || null);
      } catch (error) {
        console.error("Error fetching user data:", error);
        setUser(null);
      }
    };

    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) throw new Error("No token found.");

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/users/orders`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
              Authorization: token,
            },
          }
        );

        console.log(
          "🚀 Fetching order history, response status:",
          response.status
        );
        const data = await response.json();
        console.log("📝 Full order response data:", data);

        if (!response.ok) {
          console.warn(`⚠️ Order history returned status ${response.status}`);
          setOrders([]);
          return;
        }

        // 🔹 Calcular el `total` de cada orden antes de pasarla a `setOrders`
        const processedOrders = data.map((order: IOrder) => ({
          ...order,
          total: order.products.reduce(
            (sum, product) => sum + product.price,
            0
          ),
        }));

        setOrders(processedOrders);
      } catch (error) {
        console.error("❌ Error fetching orders:", error);
        setOrders([]);
      }
    };

    fetchOrders();
    fetchUserData();
  }, [router]);

  const groupedOrders = orders.reduce((acc, order) => {
    const date = new Date(order.date).toISOString().split("T")[0]; // 🔹 Extraer solo la fecha

    if (!acc[date]) {
      acc[date] = [];
    }

    acc[date].push(order);
    return acc;
  }, {} as Record<string, IOrderExtended[]>);

  if (isCheckingAuth) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-gradient-to-b from-oak/70 to-oak">
        <p className="text-snow font-medieval text-2xl text-center">
          Your orders are loading, please wait...
        </p>
      </div>
    );
  }

  return (
    <main className="p-8 flex flex-col items-center text-snow">
      {/* Sección de Información del Usuario */}
      {user && (
        <section className="bg-oak/90 p-6 rounded-lg shadow-md w-[400px] mb-6">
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

      <section className="bg-oak/90 p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold">Total Spent</h2>
        <p className="text-xl font-semibold">${totalSpent.toFixed(2)}</p>
      </section>

      {/* Sección de Pedidos */}
      <section className="bg-oak/90 p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold">Order History</h2>
        {Object.entries(groupedOrders).map(([date, orders]) => (
          <div key={date} className="mt-4">
            <h3 className="text-xl font-semibold underline">{date}</h3>
            <ul className="space-y-3">
              {orders.map((order) => (
                <li key={order.id} className="border p-3 rounded-lg bg-oak/80">
                  <p className="font-bold">Order ID: {order.id}</p>
                  <ul className="mt-2">
                    {order.products.map((product) => (
                      <li
                        key={product.id}
                        className="text-sm flex items-center space-x-4"
                      >
                        <Image
                          src={product.image}
                          alt={product.name}
                          width={64}
                          height={64}
                          className="rounded object-contain"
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
