import "./ProductCard.css"

export default function ProductCard({ product, onAdd }) {
  const price = product.price ?? product.sizes?.M ?? product.priceOptions?.[0]
  const hasOptions = !product.price

  return (
    <>
      <article className="product-card">
        <img src={product.image} alt={product.name} />
        <div className="product-card-body">
          <h3>{product.name}</h3>
          <div className="product-card-footer">
            <span className="product-card-price">
              {hasOptions ? "يبدأ من " : ""}
              {price} جنيه
            </span>
            <button
              className="product-card-add"
              type="button"
              onClick={() => onAdd(product)}
            >
              <i className="fa-solid fa-plus"></i>
              ضيف
            </button>
          </div>
        </div>
      </article>
    </>
  )
}