import { Link } from "react-router-dom"
import { shop } from "../../data/shop.js"
import logo from "../../assets/logo-white.svg"
import "./Footer.css"

export default function Footer() {
  return (
    <>
      <footer className="site-footer">
        <div className="site-footer-container">
          <div className="site-footer-brand">
            <img src={logo} alt="كريمي" />
            <p>رز بلبن وأم علي وحلويات بطعم مختلف، اطلبها وتوصلك لحد عندك.</p>
            <div className="site-footer-social">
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

          <div className="site-footer-column">
            <h3>روابط سريعة</h3>
            <Link to="/">الرئيسية</Link>
            <Link to="/menu">المنيو</Link>
            <Link to="/about">من نحن</Link>
            <Link to="/about">تواصل معنا</Link>
          </div>

          <div className="site-footer-column">
            <h3>تواصل معنا</h3>
            <p>
              <i className="fa-solid fa-location-dot"></i>
              تقاطع شارع الحلو مع شارع المعتصم، أمام أبو دشيش
            </p>
            <p>
              <i className="fa-solid fa-clock"></i>
              يوميًا من 12 ظهرًا حتى 2 بعد منتصف الليل
            </p>
          </div>
        </div>

        <div className="site-footer-bottom">
          <p>© كريمي. كل الحقوق محفوظة.</p>
        </div>
      </footer>
    </>
  )
}