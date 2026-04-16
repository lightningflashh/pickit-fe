import ProductList from "~/components/ProductList"

const HomePage = () => {
  return (
    <>
      <div className="relative aspect-3/1 mb-12">
        <img src="/featured.png" alt="Featured Product" className="object-cover w-full h-full" />
      </div>
      <ProductList />
    </>
  )
}

export default HomePage