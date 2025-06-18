import { IProduct } from "./product";
import { eOrderStatus } from "./orderstatus";

export interface IOrder {
  id: number;
  status: eOrderStatus;
  date: string;
  userId: string;
  products: IProduct[];
}
