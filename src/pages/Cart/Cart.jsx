import { useState } from "react"
import { Link } from "react-router-dom"
import { useCart } from "../../context/CartContext.jsx"
import { shop } from "../../data/shop.js"
import CartItem from "../../components/CartItem/CartItem.jsx"
import "./Cart.css"

export default function Cart() {
  const { items, totalPrice, clearCart } = useCart()
  const [orderType, setOrderType] = useState("delivery")
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [address, setAddress] = useState("")
  const [notes, setNotes] = useState("")
  const [error, setError] = useState("")

  function handleOrder() {
    if (!name.trim() || !phone.trim()) {
      setError("اكتب الاسم ورقم الموبايل الأول.")
      return
    }
    if (orderType === "delivery" && !address.trim()) {
      setError("اكتب العنوان عشان التوصيل يوصل صح.")
      return
    }
    setError("")

    const itemsText = items
      .map((item) => {
        const sizeText = item.size ? ` (${item.size})` : ""
        const addonsText =
          item.addons.length > 0
            ? ` + ${item.addons.map((addon) => addon.name).join("، ")}`
            : ""
        return `- ${item.name}${sizeText}${addonsText} × ${item.quantity} = ${item.unitPrice * item.quantity} جنيه`
      })
      .join("\n\n")

    const message = [
      "طلب جديد من موقع كريمي",
      itemsText,
      `الإجمالي: ${totalPrice} جنيه`,
      `نوع الطلب: ${orderType === "delivery" ? "توصيل" : "استلام من المحل"}`,
      `الاسم: ${name}`,
      `الموبايل: ${phone}`,
      orderType === "delivery" ? `العنوان: ${address}` : "",
      notes.trim() ? `ملاحظات: ${notes}` : "",
    ]
      .filter(Boolean)
      .join("\n\n")

    window.open(
      `https://wa.me/${shop.whatsappNumber}?text=${encodeURIComponent(message)}`,
      "_blank",
    )
  }

  if (items.length === 0) {
    return (
      <>
        <section className="cart-page">
          <div className="cart-empty">
            <i className="fa-solid fa-cart-shopping"></i>
            <h1>السلة فاضية</h1>
            <p>لسه مضفتش أي صنف، شوف المنيو واختار اللي نفسك فيه.</p>
            <Link className="cart-empty-btn" to="/menu">
              شوف المنيو
            </Link>
          </div>
        </section>
      </>
    )
  }

  return (
    <>
      <section className="cart-page">
        <div className="cart-container">
          <h1>السلة وإتمام الطلب</h1>

          <div className="cart-layout">
            <div className="cart-items">
              {items.map((item) => (
                <CartItem key={item.key} item={item} />
              ))}
              <button className="cart-clear" type="button" onClick={clearCart}>
                فضي السلة كلها
              </button>
            </div>

            <div className="cart-checkout">
              <h2>بيانات الطلب</h2>

              <div className="cart-order-type">
                <button
                  type="button"
                  className={orderType === "delivery" ? "active" : ""}
                  onClick={() => setOrderType("delivery")}
                >
                  توصيل
                </button>
                <button
                  type="button"
                  className={orderType === "pickup" ? "active" : ""}
                  onClick={() => setOrderType("pickup")}
                >
                  استلام من المحل
                </button>
              </div>

              <label>
                الاسم
                <input
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="اسمك"
                />
              </label>

              <label>
                رقم الموبايل
                <input
                  type="tel"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  placeholder="01xxxxxxxxx"
                />
              </label>

              {orderType === "delivery" && (
                <label>
                  العنوان
                  <input
                    type="text"
                    value={address}
                    onChange={(event) => setAddress(event.target.value)}
                    placeholder="الشارع ورقم العمارة والشقة"
                  />
                </label>
              )}

              <label>
                ملاحظات على الطلب
                <textarea
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                  placeholder="أي حاجة تحب نعرفها؟"
                  rows="3"
                />
              </label>

              <div className="cart-total">
                <span>الإجمالي</span>
                <strong>{totalPrice} جنيه</strong>
              </div>

              {error && <p className="cart-error">{error}</p>}

              <button className="cart-order-btn" type="button" onClick={handleOrder}>
                <i className="fa-brands fa-whatsapp"></i>
                ابعت الطلب على واتساب
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}