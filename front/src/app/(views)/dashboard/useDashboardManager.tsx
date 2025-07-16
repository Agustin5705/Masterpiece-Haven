"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { fetchOrders, fetchUser } from "./dashboardService";
import { IOrder } from "@/app/interfaces/order";
import { IUser } from "@/app/interfaces/user";

interface IOrderExtended extends IOrder {
  total: number;
}

export function useDashboardManager() {
  const router = useRouter();
  const [user, setUser] = useState<IUser | null>(null);
  const [orders, setOrders] = useState<IOrderExtended[]>([]);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [totalSpent, setTotalSpent] = useState(0);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userId = Number(localStorage.getItem("userId"));

    if (!token || !userId || userId === 0) {
      router.push("/login");
      return;
    }

    setIsCheckingAuth(false);

    fetchUser(userId, token).then(setUser);
    fetchOrders(token).then((data) => {
      const processed = data.map((order) => ({
        ...order,
        total: order.products.reduce((sum, p) => sum + p.price, 0),
      }));
      setOrders(processed);
    });
  }, [router]);

  useEffect(() => {
    const total = orders.reduce((sum, order) => sum + order.total, 0);
    setTotalSpent(total);
  }, [orders]);

  const groupedOrders = orders.reduce((acc, order) => {
    const date = new Date(order.date).toISOString().split("T")[0];
    if (!acc[date]) acc[date] = [];
    acc[date].push(order);
    return acc;
  }, {} as Record<string, IOrderExtended[]>);

  return {
    user,
    orders,
    groupedOrders,
    isCheckingAuth,
    totalSpent,
  };
}
