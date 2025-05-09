import { IProduct } from "../interfaces/product";

export const prototypeProducts: IProduct[] = [
  {
    id: 1,
    name: "iPhone 11",
    description: "Smartphone Apple",
    price: 699,
    stock: 10,
    image:
      "https://ik.imagekit.io/o9qjvzw7n/frank_frazetta_deathdealeriii.jpg_w=640?updatedAt=1746727297310",
    categoryId: 1,
  },
  {
    id: 2,
    name: "Galaxy S22",
    description: "Smartphone Samsung",
    price: 799,
    stock: 8,
    image:
      "https://ik.imagekit.io/o9qjvzw7n/images_q=tbn:ANd9GcT62BDNa7LFoxLKeKo3vGXcLTDQnsIj4MuHmw&s?updatedAt=1746727160452",
    categoryId: 1,
  },
];
