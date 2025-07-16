"use client";
import { useState, useEffect } from "react";
import { IProduct } from "@/app/interfaces/product";
import { getAllProducts } from "./productService";

const ITEMS_PER_PAGE = 6;
export const categoryNames = [
  "Frank Frazetta",
  "Boris Vallejo",
  "Julie Bell",
  "Rebecca Guay",
  "Donato Giancola",
  "Ken Kelly",
];

export function useProductBrowser() {
  const [products, setProducts] = useState<IProduct[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [categories, setCategories] = useState<number[]>([]);

  useEffect(() => {
    getAllProducts().then((productData) => {
      setProducts(productData);
      const uniqueCategories = Array.from(
        new Set(productData.map((p) => p.categoryId))
      );
      setCategories(uniqueCategories);
    });
  }, []);

  const filtered = selectedCategory
    ? products.filter((p) => p.categoryId === selectedCategory)
    : products;

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const paginated = filtered.slice(startIndex, endIndex);

  return {
    paginated,
    categories,
    currentPage,
    selectedCategory,
    setCurrentPage,
    setSelectedCategory,
    filteredTotal: filtered.length,
  };
}
