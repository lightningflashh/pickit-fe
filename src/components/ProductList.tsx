import { useEffect, useState } from "react";
import Categories from "~/components/Categories";
import ProductCard from "~/components/ProductCard";
import Filter from "~/components/Filter";
import type { ProductType } from "~/types";
import { getProducts } from "~/apis";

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
  const [products, setProducts] = useState<ProductType[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);

        const response = await getProducts({ slug: category, sort, search });

        let data = response.data;

        console.log("Fetched products:", data);

        if (params === "homepage") {
          data = data.slice(0, 8);
        }

        setProducts(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [category, sort, search, params]);

  return (
    <div className="w-full">
      <Categories />

      {params === "products" && <Filter />}

      {/* LOADING */}
      {loading && <p className="text-center">Loading...</p>}

      {/* EMPTY */}
      {!loading && products.length === 0 && (
        <p className="text-center text-gray-500">No products found</p>
      )}

      {/* LIST */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-12">
        {products.map((product) => (
          <ProductCard key={product.product_id} product={product} />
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