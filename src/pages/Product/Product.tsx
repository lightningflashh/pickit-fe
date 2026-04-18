import ProductInteraction from '~/components/ProductInteraction'
import type { ProductType, VariantType } from '~/types'
import { useParams, useSearchParams } from 'react-router-dom'
import { useEffect, useMemo, useState } from 'react'
import PageLoadingSpinner from '~/components/Loading/PageLoadingSpinner'
import { getProductById, getVariantByProductId } from '~/apis'

const ProductPage = () => {
  const { id } = useParams()
  const [searchParams] = useSearchParams()

  const [product, setProduct] = useState<ProductType | null>(null)
  const [variants, setVariants] = useState<VariantType[]>([])
  const [loading, setLoading] = useState(false)

  const size = searchParams.get('size')
  const color = searchParams.get('color')

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)

        const [productRes, variantRes] = await Promise.all([
          getProductById(id as string),
          getVariantByProductId(id as string),
        ])

        setProduct(productRes.data)
        setVariants(variantRes.data || [])
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [id])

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

  const selectedSize = size || sizes[0] || ''
  const selectedColor = color || colors[0] || ''

  const selectedVariant = useMemo(() => {
    return variants.find(
      (v) =>
        v.size?.name === selectedSize &&
        v.color?.name === selectedColor
    )
  }, [variants, selectedSize, selectedColor])

  if (loading || !product) return <PageLoadingSpinner />

  return (
    <div className='max-w-6xl mx-auto px-4 py-10'>
      <div className='grid lg:grid-cols-2 gap-10'>
        
        <div className='flex flex-col gap-4'>
          <div className='bg-gray-100 rounded-xl overflow-hidden aspect-[2/3]'>
            <img
              src={selectedVariant?.images?.[0] || '/products/4w.png'}
              alt={product.name}
              className='w-full h-full object-contain hover:scale-105 transition duration-300'
            />
          </div>

          <div className='flex gap-2'>
            {/* {selectedVariant?.images?.map((img: string, i: number) => (
              <img
                key={i}
                src={img}
                className='w-16 h-20 object-cover rounded-md border cursor-pointer hover:opacity-80'
              />
            ))} */}
            <img
                key={selectedVariant?.product_id}
                src={selectedVariant?.images?.[0] || '/products/4w.png'}
                className='w-14 h-16 object-cover rounded-md border cursor-pointer hover:opacity-80'
            />
          </div>
        </div>

        <div className='flex flex-col gap-6'>
          
          <span className='text-xs uppercase tracking-wider text-gray-500'>
            {product.brand}
          </span>

          <h1 className='text-3xl font-semibold leading-tight'>
            {product.name}
          </h1>

          <div className='text-2xl font-bold text-black'>
            {selectedVariant ? `$${selectedVariant.price}` : 'Out of stock'}
          </div>

          <p className='text-gray-600 leading-relaxed'>
            {product.description}
          </p>

          <div className='border-t' />

          <ProductInteraction
            product={product}
            variants={variants}
            selectedSize={selectedSize}
            selectedColor={selectedColor}
          />

          <div className='flex items-center gap-3 pt-4'>
            <img src='/klarna.png' className='h-6' />
            <img src='/cards.png' className='h-6' />
            <img src='/stripe.png' className='h-6' />
          </div>

          {/* POLICY */}
          <p className='text-xs text-gray-400 leading-relaxed'>
            By clicking Pay Now, you agree to our{' '}
            <span className='underline cursor-pointer hover:text-black'>
              Terms & Conditions
            </span>{' '}
            and{' '}
            <span className='underline cursor-pointer hover:text-black'>
              Privacy Policy
            </span>.
          </p>
        </div>
      </div>
    </div>
  )
}

export default ProductPage