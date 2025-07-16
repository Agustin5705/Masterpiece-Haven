"use client";
import { useProductBrowser, categoryNames } from "./useProductBrowser";
import Card from "@/app/components/Card";

export default function ProductsClient() {
  const {
    paginated,
    categories,
    currentPage,
    selectedCategory,
    setCurrentPage,
    setSelectedCategory,
    filteredTotal,
  } = useProductBrowser();

  const ITEMS_PER_PAGE = 6;
  const endIndex = currentPage * ITEMS_PER_PAGE;

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold underline font-medieval flex justify-center text-snow">
        Explore Our Masterpieces
      </h1>

      <div className="flex justify-center mb-6 space-x-4">
        {categories.map((id) => (
          <button
            key={id}
            onClick={() => {
              setSelectedCategory(id);
              setCurrentPage(1);
            }}
            className={`px-4 py-2 rounded-lg shadow-md ${
              selectedCategory === id
                ? "bg-oak text-snow"
                : "bg-gray-700 text-white"
            }`}
          >
            {categoryNames[id - 1]}
          </button>
        ))}
        <button
          onClick={() => setSelectedCategory(null)}
          className="px-4 py-2 rounded-lg shadow-md bg-gray-500 text-white"
        >
          All Categories
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-8">
        {paginated.map((product) => (
          <Card key={product.id} {...product} />
        ))}
      </div>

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
              prev * ITEMS_PER_PAGE < filteredTotal ? prev + 1 : prev
            )
          }
          disabled={endIndex >= filteredTotal}
          className="bg-oak text-snow px-4 py-2 rounded-lg shadow-md disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </main>
  );
}
