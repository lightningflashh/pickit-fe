import { Trash } from "lucide-react"
import { useDispatch } from "react-redux"
import { removeFromCart } from "~/redux/cart/cartSlice"
import type { AppDispatch } from "~/redux/store"
import type { CartItem } from "~/types"

interface CartItemProps {
  item: CartItem
  checked: boolean
  onToggle: (id: string) => void
}

const CartItemCard = ({ item, checked, onToggle }: CartItemProps) => {
  const dispatch = useDispatch<AppDispatch>()

  const handleRemove = () => {
    dispatch(removeFromCart({ id: item.id }))
  }

  return (
    <div className="flex items-center gap-4 border-b p-4">

      {/* Checkbox */}
      <input
        type="checkbox"
        checked={checked}
        onChange={() => onToggle(item.id)}
        className="w-4 h-4 cursor-pointer"
      />

      {/* Image */}
      <img
        src={"/products/1g.png"}
        alt={item.product_name}
        className="w-20 h-20 object-cover rounded"
      />

      {/* Info */}
      <div className="flex-1">
        <h3 className="text-sm font-medium">{item.product_name}</h3>

        <p className="text-xs text-gray-500">
          Size: {item.size} | Color: {item.color}
        </p>

        <p className="text-sm font-semibold mt-1">
          ${item.price}
        </p>
      </div>

      {/* Quantity */}
      <div className="text-sm">
        x{item.quantity}
      </div>

      {/* Total */}
      <div className="text-sm font-semibold w-20 text-right">
        ${(Number(item.price))}
      </div>

      {/* Remove */}
      <button
        onClick={handleRemove}
        className="text-red-500 text-xs hover:text-gray-500 cursor-pointer"
      >
        <Trash size={16} />
      </button>
    </div>
  )
}

export default CartItemCard