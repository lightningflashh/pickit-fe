import { products } from "~/mock/products";
import Categories from "~/components/Categories";
import ProductCard from "~/components/ProductCard";
import Filter from "~/components/Filter";

const ProductList = ({
  category,
  sort,
  search,
  params,
}: {
  category?: string;
  sort?: string;
  search?: string;
  params?: string;
}) => {
  let filteredProducts = [...products];

  // Filter category
  if (category) {
    filteredProducts = filteredProducts.filter(
      (product) => product.categorySlug === category
    );
  }

  // Search by name
  if (search) {
    filteredProducts = filteredProducts.filter((product) =>
      product.name.toLowerCase().includes(search.toLowerCase())
    );
  }

  // Sort
  if (sort === "price_asc") {
    filteredProducts.sort((a, b) => a.price - b.price);
  }

  if (sort === "price_desc") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  // Homepage limit
  if (params === "homepage") {
    filteredProducts = filteredProducts.slice(0, 8);
  }

  return (
    <div className="w-full">
      <Categories />

      {params === "products" && <Filter />}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-12">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <a
        href={category ? `/products?category=${category}` : "/products"}
        className="flex justify-end mt-4 underline text-sm text-gray-500"
      >
        View all products
      </a>
    </div>
  );
};

export default ProductList;