"use client";

import { useState, useEffect } from "react";
import { IProduct } from "../../interfaces/product";
import Card from "../../components/Card";

const ITEMS_PER_PAGE = 3; // 🔹 Número de productos por página
const API_URL = process.env.NEXT_PUBLIC_API_URL;

const categoryNames = [
  "Smartphones", // categoryId: 1
  "Laptops", // categoryId: 2
  "Tablets", // categoryId: 3
  "Headphones", // categoryId: 4
  "Cameras", // categoryId: 5
  "Printers", // categoryId: 6
  "Monitors", // categoryId: 7
  "Storage", // categoryId: 8
  "Accessories", // categoryId: 9
];

async function fetchProducts(): Promise<IProduct[]> {
  const res = await fetch(`${API_URL}/products`);
  if (!res.ok) throw new Error("Error al obtener productos");
  return res.json();
}

export default function ProductsPage() {
  const [products, setProducts] = useState<IProduct[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [categories, setCategories] = useState<number[]>([]); // 🔹 Extraer categorías desde los productos

  useEffect(() => {
    const loadData = async () => {
      try {
        const productData = await fetchProducts();
        setProducts(productData);

        // 🔹 Obtener categorías únicas desde los productos
        const uniqueCategories = Array.from(
          new Set(productData.map((product) => product.categoryId))
        );
        setCategories(uniqueCategories);
      } catch (error) {
        console.error("Error loading data:", error);
      }
    };

    loadData();
  }, []);

  // 🔹 Aplicar filtrado si hay una categoría seleccionada
  const filteredProducts = selectedCategory
    ? products.filter((product) => product.categoryId === selectedCategory)
    : products;

  // 🔹 Calcular índices para la paginación
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const paginatedProducts = filteredProducts.slice(startIndex, endIndex);

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold underline font-medieval flex justify-center text-snow">
        Explore Our Masterpieces
      </h1>

      {/* 🔹 Menú de categorías basado en los productos */}
      <div className="flex justify-center mb-6 space-x-4">
        {categories.map((categoryId) => (
          <button
            key={categoryId}
            onClick={() => setSelectedCategory(categoryId)}
            className={`px-4 py-2 rounded-lg shadow-md ${
              selectedCategory === categoryId
                ? "bg-oak text-snow"
                : "bg-gray-700 text-white"
            }`}
          >
            {categoryNames[categoryId - 1]}{" "}
            {/* 🔹 Aquí aplicamos el nombre real */}
          </button>
        ))}
        <button
          onClick={() => setSelectedCategory(null)}
          className="px-4 py-2 rounded-lg shadow-md bg-gray-500 text-white"
        >
          All Categories
        </button>
      </div>

      {/* 🔹 Lista de productos paginados */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-8">
        {paginatedProducts.map((product: IProduct) => (
          <Card key={product.id} {...product} />
        ))}
      </div>

      {/* 🔹 Botones de navegación */}
      <div className="flex justify-center mt-6 space-x-4">
        <button
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          disabled={currentPage === 1}
          className="bg-oak text-snow px-4 py-2 rounded-lg shadow-md disabled:opacity-50"
        >
          Previous
        </button>
        <button
          onClick={() =>
            setCurrentPage((prev) =>
              prev * ITEMS_PER_PAGE < filteredProducts.length ? prev + 1 : prev
            )
          }
          disabled={endIndex >= filteredProducts.length}
          className="bg-oak text-snow px-4 py-2 rounded-lg shadow-md disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </main>
  );
}
