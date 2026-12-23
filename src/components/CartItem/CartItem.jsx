import { useCart } from "../../context/CartContext.jsx"
import "./CartItem.css"

export default function CartItem({ item }) {
  const { updateQuantity, removeItem } = useCart()

  return (
    <>
      <article className="cart-item">
        <img src={item.image} alt={item.name} />

        <div className="cart-item-info">
          <h3>{item.name}</h3>
          {item.size && <p>الحجم: {item.size}</p>}
          {item.addons.length > 0 && (
            <p>إضافات: {item.addons.map((addon) => addon.name).join("، ")}</p>
          )}
          <span className="cart-item-price">
            {item.unitPrice * item.quantity} جنيه
          </span>
        </div>

        <div className="cart-item-actions">
          <div className="cart-item-quantity">
            <button
              type="button"
              onClick={() => updateQuantity(item.key, item.quantity - 1)}
            >
              <i className="fa-solid fa-minus"></i>
            </button>
            <span>{item.quantity}</span>
            <button
              type="button"
              onClick={() => updateQuantity(item.key, item.quantity + 1)}
            >
              <i className="fa-solid fa-plus"></i>
            </button>
          </div>
          <button
            className="cart-item-remove"
            type="button"
            onClick={() => removeItem(item.key)}
          >
            <i className="fa-solid fa-trash"></i>
            حذف
          </button>
        </div>
      </article>
    </>
  )
}