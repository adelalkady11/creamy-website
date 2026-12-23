import { Link } from "react-router-dom"
import { shop } from "../../data/shop.js"
import logo from "../../assets/logo-blue.svg"
import "./About.css"

export default function About() {
  return (
    <>
      <section className="about-page">
        <div className="about-container">
          <div className="about-intro">
            <img src={logo} alt="كريمي" />
            <h1>من نحن</h1>
            <p>
              كريمي محل حلويات بيقدم رز بلبن وأم علي وقشطوطة ووافل وزلابية
              وأصناف تانية كتير، وتقدر تطلب من الموقع ويوصلك طلبك لحد عندك
              أو تستلمه من المحل.
            </p>
            <Link className="about-menu-btn" to="/menu">
              شوف المنيو واطلب
            </Link>
          </div>

          <div className="about-cards">
            <div className="about-card">
              <span className="about-card-icon">
                <i className="fa-solid fa-location-dot"></i>
              </span>
              <h2>العنوان</h2>
              <p>تقاطع شارع الحلو مع شارع المعتصم، أمام أبو دشيش</p>
            </div>

            <div className="about-card">
              <span className="about-card-icon">
                <i className="fa-solid fa-clock"></i>
              </span>
              <h2>مواعيد العمل</h2>
              <p>يوميًا من 12 ظهرًا حتى 2 بعد منتصف الليل</p>
            </div>

            <div className="about-card">
              <span className="about-card-icon">
                <i className="fa-brands fa-whatsapp"></i>
              </span>
              <h2>تواصل معنا</h2>
              <p>اطلب أو اسألنا على واتساب، أو تابعنا على السوشيال ميديا.</p>
              <div className="about-social">
                <a
                  href={shop.facebook}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="فيسبوك"
                >
                  <i className="fa-brands fa-facebook-f"></i>
                </a>
                <a
                  href={shop.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="انستجرام"
                >
                  <i className="fa-brands fa-instagram"></i>
                </a>
                <a
                  href={shop.tiktok}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="تيك توك"
                >
                  <i className="fa-brands fa-tiktok"></i>
                </a>
                <a
                  href={`https://wa.me/${shop.whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="واتساب"
                >
                  <i className="fa-brands fa-whatsapp"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}