import { useState } from "react"
import { useSelector } from "react-redux"
import { selectCart } from "~/redux/cart/cartSlice"
import CartItemCard from "~/components/CartItemCard"
import type { CartItem } from "~/types"

const CartPage = () => {
  const cart = useSelector(selectCart)

  const [selectedIds, setSelectedIds] = useState<string[]>([])

  const handleToggle = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id)
        ? prev.filter((i) => i !== id)
        : [...prev, id]
    )
  }

  const totalPrice = cart
    .filter((item: CartItem) => selectedIds.includes(item.id))
    .reduce(
      (acc: number, item: CartItem) =>
        acc + Number(item.price) * item.quantity,
      0
    )

  return (
    <div className="max-w-3xl mx-auto p-4">
      <h1 className="text-lg font-semibold mb-4">Your Cart</h1>

      {cart.map((item: CartItem) => (
        <CartItemCard
          key={item.id}
          item={item}
          checked={selectedIds.includes(item.id)}
          onToggle={handleToggle}
        />
      ))}

      <div className="mt-4 text-right">
        <p className="text-sm">Total selected:</p>
        <p className="text-lg font-bold">
          ${totalPrice.toFixed(2)}
        </p>
      </div>
    </div>
  )
}

export default CartPage