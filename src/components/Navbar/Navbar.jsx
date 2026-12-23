import { useState } from "react"
import { Link, NavLink } from "react-router-dom"
import { useCart } from "../../context/CartContext.jsx"
import logo from "../../assets/logo-blue.svg"
import "./Navbar.css"

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { totalItems } = useCart()

  return (
    <>
      <header className="site-nav">
        <div className="site-nav-container">
          <Link className="site-nav-logo" to="/">
            <img src={logo} alt="كريمي" />
          </Link>

          <nav className={menuOpen ? "site-nav-links open" : "site-nav-links"}>
            <NavLink to="/" onClick={() => setMenuOpen(false)}>
              الرئيسية
            </NavLink>
            <NavLink to="/menu" onClick={() => setMenuOpen(false)}>
              المنيو
            </NavLink>
            <NavLink to="/about" onClick={() => setMenuOpen(false)}>
              من نحن
            </NavLink>
            <NavLink to="/about" onClick={() => setMenuOpen(false)}>
              تواصل معنا
            </NavLink>
          </nav>

          <Link className="site-nav-cart" to="/cart">
            <i className="fa-solid fa-cart-shopping"></i>
            <span className="site-nav-cart-count" key={totalItems}>
              {totalItems}
            </span>
          </Link>

          <button
            className="site-nav-menu-btn"
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <i className={menuOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars"}></i>
          </button>
        </div>
      </header>
    </>
  )
}