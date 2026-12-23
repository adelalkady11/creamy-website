import { useState } from "react"
import { useSearchParams } from "react-router-dom"
import { categories, products, addons } from "../../data/menu.js"
import ProductCard from "../../components/ProductCard/ProductCard.jsx"
import menuImage from "../../assets/menu.jpg"
import "./Menu.css"

export default function Menu({ onAdd }) {
  const [searchParams] = useSearchParams()
  const [activeCategory, setActiveCategory] = useState(
    searchParams.get("category") || "all",
  )
  const [search, setSearch] = useState("")

  const visibleProducts = products.filter((product) => {
    const matchesCategory =
      activeCategory === "all" || product.category === activeCategory
    const matchesSearch = product.name.includes(search.trim())
    return matchesCategory && matchesSearch
  })

  return (
    <>
      <section className="menu-page">
        <div className="menu-container">
          <div className="menu-header">
            <h1>المنيو</h1>
            <a className="menu-download" href={menuImage} download="creamy-menu.jpg">
              <i className="fa-solid fa-download"></i>
              تنزيل المنيو
            </a>
          </div>

          <div className="menu-search">
            <i className="fa-solid fa-magnifying-glass"></i>
            <input
              type="text"
              placeholder="دور على صنف..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <div className="menu-categories">
            <button
              type="button"
              className={activeCategory === "all" ? "menu-cat-btn active" : "menu-cat-btn"}
              onClick={() => setActiveCategory("all")}
            >
              الكل
            </button>
            {categories.map((category) => (
              <button
                type="button"
                key={category.id}
                className={
                  activeCategory === category.id
                    ? "menu-cat-btn active"
                    : "menu-cat-btn"
                }
                onClick={() => setActiveCategory(category.id)}
              >
                {category.name}
              </button>
            ))}
          </div>

          {visibleProducts.length > 0 ? (
            <div className="menu-grid">
              {visibleProducts.map((product) => (
                <ProductCard key={product.id} product={product} onAdd={onAdd} />
              ))}
            </div>
          ) : (
            <p className="menu-empty">مفيش صنف بالاسم ده، جرّب كلمة تانية.</p>
          )}

          <div className="menu-addons">
            <h2>إضافات تقدر تزودها على طلبك</h2>
            <div className="menu-addons-list">
              {addons.map((addon) => (
                <span className="menu-addon-chip" key={addon.id}>
                  {addon.name} +{addon.price} جنيه
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}