import ProductCard from './ProductCard.jsx'

function ProductsGrid({ products, isLoading, onAddToCart }) {
  if (isLoading) {
    return <div className="loading">載入中...</div>
  }

  return (
    <div className="products-grid">
      {products.map(product => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  )
}

export default ProductsGrid
