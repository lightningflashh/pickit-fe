import { Link } from 'react-router-dom'
import { ShoppingCart } from 'lucide-react'
import { useSelector } from 'react-redux'
import { selectCartMeta } from '~/redux/cart/cartSlice'

const ShoppingCartIcon = () => {
  const meta = useSelector(selectCartMeta) || {}

  const totalQuantity = meta?.uniqueVariants || 0

  return (
    <Link to='/cart' className='relative'>
      <ShoppingCart className='w-4 h-4 text-gray-600' />
      {totalQuantity > 0 && (
        <span className='absolute -top-3 -right-3 bg-amber-400 text-gray-600 rounded-full w-4 h-4 flex items-center justify-center text-xs font-medium'>
          {totalQuantity}
        </span>
      )}
    </Link>
  )
}

export default ShoppingCartIcon