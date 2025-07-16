import { IOrder } from "@/app/interfaces/order";
import { IUser } from "@/app/interfaces/user";

export async function fetchUser(
  userId: number,
  token: string
): Promise<IUser | null> {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/users/${userId}`,
      {
        method: "GET",
        headers: {
          Authorization: token,
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      }
    );
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function fetchOrders(token: string): Promise<IOrder[]> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users/orders`, {
      method: "GET",
      headers: {
        Authorization: token,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
    });
    if (!res.ok) return [];
    return await res.json();
  } catch {
    return [];
  }
}
