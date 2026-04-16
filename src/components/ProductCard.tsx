import useCartStore from "~/stores/cartStore";
import { ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { toast } from "react-toastify";
import type { ProductType } from "~/types";

const ProductCard = ({ product }: { product: ProductType }) => {
  const [productTypes, setProductTypes] = useState({
    size: product.sizes[0],
    color: product.colors[0],
  });

  const { addToCart } = useCartStore();

  const handleProductType = ({
    type,
    value,
  }: {
    type: string;
    value: string;
  }) => {
    setProductTypes((prev) => ({
      ...prev,
      [type]: value,
    }));
  };

  const handleAddToCart = () => {
    addToCart({
      ...product,
      quantity: 1,
      selectedSize: productTypes.size,
      selectedColor: productTypes.color,
    });

    toast.success("Product added to cart");
  };

  return (
    <div className= "shadow-lg rounded-lg overflow-hidden" >
    {/* IMAGE */ }
    < Link to = {`/products/${product.id}`
}>
  <div className="relative aspect-[2/3] overflow-hidden" >
    <img
            src={ product.images?.[productTypes.color] || "" }
alt = { product.name }
className = "w-full h-full object-cover hover:scale-105 transition-all duration-300"
  />
  </div>
  </Link>

{/* PRODUCT DETAIL */ }
<div className="flex flex-col gap-4 p-4" >
  <h1 className="font-medium" > { product.name } </h1>

    < p className = "text-sm text-gray-500" >
      { product.shortDescription }
      </p>

{/* PRODUCT TYPES */ }
<div className="flex items-center gap-4 text-xs" >
  {/* SIZE */ }
  < div className = "flex flex-col gap-1" >
    <span className="text-gray-500" > Size </span>

      < select
className = "ring ring-gray-300 rounded-md px-2 py-1"
onChange = {(e) =>
handleProductType({
  type: "size",
  value: e.target.value,
})
              }
            >
{
  product.sizes.map((size: string) => (
    <option key= { size } value = { size } >
    { size.toUpperCase() }
    </option>
  ))
}
  </select>
  </div>

{/* COLOR */ }
<div className="flex flex-col gap-1" >
  <span className="text-gray-500" > Color </span>

    < div className = "flex items-center gap-2" >
    {
      product.colors.map((color: string) => (
        <div
                  key= { color }
                  onClick = {() =>
        handleProductType({
          type: "color",
          value: color,
        })
                  }
className = {`cursor-pointer border rounded-full p-[2px] ${productTypes.color === color
    ? "border-gray-400"
    : "border-gray-200"
  }`}
                >
  <div
                    className="w-[14px] h-[14px] rounded-full"
style = {{ backgroundColor: color }}
                  />
  </div>
              ))}
</div>
  </div>
  </div>

{/* PRICE */ }
<div className="flex items-center justify-between" >
  <p className="font-medium" >
    ${ product.price.toFixed(2) }
</p>

  < button
onClick = { handleAddToCart }
className = "ring-1 ring-gray-200 shadow-lg rounded-md px-2 py-1 text-sm cursor-pointer hover:text-white hover:bg-black transition-all duration-300 flex items-center gap-2"
  >
  <ShoppingCart className="w-4 h-4" />
    Add to Cart
      </button>
      </div>
      </div>
      </div>
  );
};

export default ProductCard;