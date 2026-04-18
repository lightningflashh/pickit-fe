import { ShoppingCart } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import type { ProductType } from "~/types";

const ProductCard = ({ product }: { product: ProductType }) => {
  const navigate = useNavigate();

  const handleGoToDetail = () => {
    navigate(`/products/${product.product_id}`);
  };

  return (
    <div className="group shadow-md hover:shadow-xl rounded-xl overflow-hidden transition-all duration-300">
      <Link to={`/products/${product.product_id}`}>
        <div className="relative aspect-[2/3] overflow-hidden">
          {/* IMAGE */}
          <img
            src={product.images?.[0] || "/products/1g.png"}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />

          <span className="absolute top-2 left-2 bg-black/70 backdrop-blur-sm text-white text-[10px] px-2 py-1 rounded-md">
            {product.brand}
          </span>

          <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
            <button
              onClick={(e) => {
                e.preventDefault();
                handleGoToDetail();
              }}
              className="bg-white text-black px-3 py-1 rounded-md text-sm font-medium flex items-center gap-2 shadow"
            >
              <ShoppingCart className="w-4 h-4" />
              View
            </button>
          </div>
        </div>
      </Link>

      {/* INFO */}
      <div className="p-4 flex flex-col gap-1">
        <h1 className="font-medium line-clamp-1">{product.name}</h1>

        <p className="text-sm text-gray-500 line-clamp-2">
          {product.short_description}
        </p>
      </div>
    </div>
  );
};

export default ProductCard;