import { useState } from "react"
import { addons } from "../../data/menu.js"
import { useCart } from "../../context/CartContext.jsx"
import "./ProductModal.css"

export default function ProductModal({ product, onClose }) {
  const { addItem } = useCart()
  const [size, setSize] = useState(product.sizes ? "M" : null)
  const [priceOption, setPriceOption] = useState(
    product.priceOptions ? product.priceOptions[0] : null,
  )
  const [selectedAddons, setSelectedAddons] = useState([])
  const [quantity, setQuantity] = useState(1)

  const basePrice = product.price ?? product.sizes[size] ?? priceOption
  const addonsPrice = selectedAddons.reduce(
    (sum, addon) => sum + addon.price,
    0,
  )
  const unitPrice = basePrice + addonsPrice

  function toggleAddon(addon) {
    setSelectedAddons((current) =>
      current.some((item) => item.id === addon.id)
        ? current.filter((item) => item.id !== addon.id)
        : [...current, addon],
    )
  }

  function handleAdd() {
    const addonIds = selectedAddons
      .map((addon) => addon.id)
      .sort((a, b) => a - b)
      .join("-")
    addItem({
      key: `${product.id}-${size || priceOption || "base"}-${addonIds}`,
      productId: product.id,
      name: product.name,
      image: product.image,
      size,
      priceOption,
      addons: selectedAddons,
      unitPrice,
      quantity,
    })
    onClose()
  }

  return (
    <>
      <div className="product-modal-overlay" onClick={onClose}>
        <div
          className="product-modal"
          onClick={(event) => event.stopPropagation()}
        >
          <button
            className="product-modal-close"
            type="button"
            onClick={onClose}
          >
            <i className="fa-solid fa-xmark"></i>
          </button>

          <img src={product.image} alt={product.name} />

          <div className="product-modal-body">
            <h2>{product.name}</h2>

            {product.sizes && (
              <div className="product-modal-group">
                <h3>الحجم</h3>
                <div className="product-modal-options">
                  {Object.entries(product.sizes).map(([sizeName, sizePrice]) => (
                    <button
                      type="button"
                      key={sizeName}
                      className={
                        size === sizeName
                          ? "product-modal-option active"
                          : "product-modal-option"
                      }
                      onClick={() => setSize(sizeName)}
                    >
                      {sizeName} - {sizePrice} جنيه
                    </button>
                  ))}
                </div>
              </div>
            )}

            {product.priceOptions && (
              <div className="product-modal-group">
                <h3>اختار السعر</h3>
                <div className="product-modal-options">
                  {product.priceOptions.map((option) => (
                    <button
                      type="button"
                      key={option}
                      className={
                        priceOption === option
                          ? "product-modal-option active"
                          : "product-modal-option"
                      }
                      onClick={() => setPriceOption(option)}
                    >
                      {option} جنيه
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="product-modal-group">
              <h3>إضافات</h3>
              <div className="product-modal-options">
                {addons.map((addon) => (
                  <button
                    type="button"
                    key={addon.id}
                    className={
                      selectedAddons.some((item) => item.id === addon.id)
                        ? "product-modal-option active"
                        : "product-modal-option"
                    }
                    onClick={() => toggleAddon(addon)}
                  >
                    {addon.name} +{addon.price}
                  </button>
                ))}
              </div>
            </div>

            <div className="product-modal-footer">
              <div className="product-modal-quantity">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  <i className="fa-solid fa-minus"></i>
                </button>
                <span>{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  <i className="fa-solid fa-plus"></i>
                </button>
              </div>

              <button
                className="product-modal-add"
                type="button"
                onClick={handleAdd}
              >
                ضيف للسلة - {unitPrice * quantity} جنيه
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}