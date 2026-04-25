import type { ProductType, VariantType } from '~/types'
import { Minus, Plus } from 'lucide-react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useMemo, useState } from 'react'
import { toast } from 'react-toastify'
import { useDispatch } from 'react-redux'
import { addToCart } from '~/redux/cart/cartSlice'
import type { AppDispatch } from '~/redux/store'

interface Props {
  product: ProductType
  variants: VariantType[]
  selectedSize: string
  selectedColor: string
}

const ProductInteraction = ({
  variants,
  selectedSize,
  selectedColor
}: Props) => {
  const navigate = useNavigate()
  const location = useLocation()
  const dispatch = useDispatch<AppDispatch>()

  const [quantity, setQuantity] = useState(1)

  const sizes = useMemo(
    () =>
      [...new Set(
        variants.map((v) => v.size?.name).filter(Boolean)
      )] as string[],
    [variants]
  )

  const colors = useMemo(
    () =>
      [...new Set(
        variants.map((v) => v.color?.name).filter(Boolean)
      )] as string[],
    [variants]
  )

  const availableSizes = useMemo(() => {
    return variants
      .filter((v) => v.color?.name === selectedColor)
      .map((v) => v.size?.name)
  }, [variants, selectedColor])

  const selectedVariant = useMemo(() => {
    return variants.find(
      (v) =>
        v.size?.name === selectedSize &&
        v.color?.name === selectedColor
    )
  }, [variants, selectedSize, selectedColor])

  const safeQuantity = useMemo(() => {
    if (!selectedVariant) return 1
    return Math.min(quantity, selectedVariant.stock)
  }, [quantity, selectedVariant])

  const handleTypeChange = (type: 'size' | 'color', value: string) => {
    const params = new URLSearchParams(location.search)

    params.set(type, value)

    if (type === 'color') {
      const validSizes = variants
        .filter((v) => v.color?.name === value)
        .map((v) => v.size?.name)

      if (!validSizes.includes(selectedSize)) {
        params.set('size', validSizes[0] || '')
      }
    }

    navigate(`${location.pathname}?${params.toString()}`, {
      replace: true
    })
  }

  const handleQuantityChange = (type: 'increment' | 'decrement') => {
    if (!selectedVariant) return

    if (type === 'increment') {
      if (quantity < selectedVariant.stock) {
        setQuantity((prev) => prev + 1)
      } else {
        toast.warning('Reached maximum stock')
      }
    } else if (quantity > 1) {
      setQuantity((prev) => prev - 1)
    }
  }

  const handleAddToCart = () => {
    if (!selectedVariant || selectedVariant.stock === 0) {
      toast.error('Out of stock')
      return
    }

    dispatch(
      addToCart({
        variant_id: selectedVariant.variant_id,
        quantity: safeQuantity
      })
    )

    toast.success('Product added to cart')
  }

  return (
    <div className='flex flex-col gap-4 mt-4'>
      {/* SIZE */}
      <div className='flex flex-col gap-2 text-xs'>
        <span className='text-gray-500'>Size</span>
        <div className='flex items-center gap-2'>
          {sizes.map((size) => {
            const disabled = !availableSizes.includes(size)

            return (
              <div
                key={size}
                className={`cursor-pointer border p-[2px] ${
                  selectedSize === size
                    ? 'border-gray-600'
                    : 'border-gray-300'
                } ${disabled ? 'opacity-40 cursor-not-allowed' : ''}`}
                onClick={() =>
                  !disabled && handleTypeChange('size', size)
                }
              >
                <div
                  className={`w-6 h-6 flex items-center justify-center ${
                    selectedSize === size
                      ? 'bg-black text-white'
                      : 'bg-white text-black'
                  }`}
                >
                  {size.toUpperCase()}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* COLOR */}
      <div className='flex flex-col gap-2 text-sm'>
        <span className='text-gray-500'>Color</span>
        <div className='flex items-center gap-2'>
          {colors.map((color) => (
            <div
              key={color}
              className={`cursor-pointer border p-[2px] ${
                selectedColor === color
                  ? 'border-gray-400'
                  : 'border-white'
              }`}
              onClick={() => handleTypeChange('color', color)}
            >
              <div
                className='w-6 h-6 rounded'
                style={{ backgroundColor: color }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* QUANTITY + STOCK */}
      <div className='flex justify-between items-center'>
        <div className='flex flex-col gap-2 text-sm'>
          <span className='text-gray-500'>Quantity</span>
          <div className='flex items-center gap-2'>
            <button
              className='border border-gray-300 p-1'
              onClick={() => handleQuantityChange('decrement')}
            >
              <Minus className='w-4 h-4' />
            </button>

            <span>{safeQuantity}</span>

            <button
              className='border border-gray-300 p-1 disabled:opacity-40'
              onClick={() => handleQuantityChange('increment')}
              disabled={safeQuantity >= (selectedVariant?.stock || 0)}
            >
              <Plus className='w-4 h-4' />
            </button>
          </div>
        </div>

        <div className='text-right'>
          <span className='text-gray-500 text-sm'>Stock: </span>
          <span>
            {selectedVariant && selectedVariant.stock > 0
              ? selectedVariant.stock
              : 'Out'}
          </span>
        </div>
      </div>

      {/* BUTTON */}
      <button
        onClick={handleAddToCart}
        disabled={!selectedVariant || selectedVariant.stock === 0}
        className='bg-black text-white px-4 py-2 rounded-md flex items-center justify-center gap-2 disabled:opacity-50'
      >
        Add to Cart
      </button>
    </div>
  )
}

export default ProductInteraction