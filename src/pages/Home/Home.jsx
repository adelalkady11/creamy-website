import { Link } from "react-router-dom"
import { categories, products } from "../../data/menu.js"
import ProductCard from "../../components/ProductCard/ProductCard.jsx"
import ScrollStory from "../../components/ScrollStory/ScrollStory.jsx"
import heroImage from "../../assets/products/rice-pudding.jpg"
import "./Home.css"

const marqueeItems = [
  "رز بلبن",
  "أم علي",
  "قشطوطة",
  "وافل",
  "زلابية",
  "مولتن كيك",
  "آيس كريم",
  "حلي وعلي",
]

export default function Home({ onAdd }) {
  const featuredProducts = products.filter((product) => product.featured)

  return (
    <>
      <ScrollStory />

      <section className="home-hero">
        <i className="fa-solid fa-ice-cream home-float home-float-1"></i>
        <i className="fa-solid fa-candy-cane home-float home-float-2"></i>
        <i className="fa-solid fa-cookie home-float home-float-3"></i>
        <i className="fa-solid fa-cake-candles home-float home-float-4"></i>

        <div className="home-hero-container">
          <div className="home-hero-text">
            <span className="home-hero-badge">حلي وعلي</span>
            <h1>طعم يفتح النفس </h1>
            <p>
              اختار من المنيو، ضيف اللي نفسك فيه للسلة، وابعت طلبك على
              واتساب في ثواني.
            </p>
            <div className="home-hero-buttons">
              <Link className="home-hero-primary" to="/menu">
                اطلب دلوقتي
              </Link>
              <Link className="home-hero-secondary" to="/menu">
                شوف المنيو
              </Link>
            </div>
            <p className="home-hero-location">
              <i className="fa-solid fa-location-dot"></i>
              تقاطع شارع الحلو مع شارع المعتصم، أمام أبو دشيش
            </p>
          </div>

          <div className="home-hero-image">
            <img src={heroImage} alt="رز بلبن كريمي" />
          </div>
        </div>
      </section>

      <div className="home-marquee" aria-hidden="true">
        <div className="home-marquee-track">
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <span key={index}>
              {item}
              <i className="fa-solid fa-star"></i>
            </span>
          ))}
        </div>
      </div>

      <section className="home-section">
        <div className="home-container">
          <h2 className="home-section-title reveal">اختار على مزاجك</h2>
          <div className="home-categories">
            {categories.map((category, index) => (
              <Link
                className="home-category-card reveal"
                style={{ transitionDelay: `${index * 70}ms` }}
                key={category.id}
                to={`/menu?category=${category.id}`}
              >
                <img src={category.image} alt={category.name} />
                <span>{category.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section home-featured">
        <div className="home-container">
          <h2 className="home-section-title reveal">أصناف مميزة</h2>
          <div className="home-products">
            {featuredProducts.map((product, index) => (
              <div
                className="reveal"
                style={{ transitionDelay: `${(index % 4) * 80}ms` }}
                key={product.id}
              >
                <ProductCard product={product} onAdd={onAdd} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="home-container">
          <h2 className="home-section-title reveal">إزاي تطلب؟</h2>
          <div className="home-steps">
            <div className="home-step reveal">
              <span className="home-step-icon">
                <i className="fa-solid fa-utensils"></i>
              </span>
              <h3>اختار من المنيو</h3>
              <p>تصفح الأصناف واختار اللي نفسك فيه.</p>
            </div>
            <div
              className="home-step reveal"
              style={{ transitionDelay: "100ms" }}
            >
              <span className="home-step-icon">
                <i className="fa-solid fa-cart-plus"></i>
              </span>
              <h3>ضيف للسلة</h3>
              <p>حدد الكمية والإضافات اللي تحبها.</p>
            </div>
            <div
              className="home-step reveal"
              style={{ transitionDelay: "200ms" }}
            >
              <span className="home-step-icon">
                <i className="fa-brands fa-whatsapp"></i>
              </span>
              <h3>ابعت على واتساب</h3>
              <p>طلبك بيتبعت للمحل جاهز بكل تفاصيله.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}