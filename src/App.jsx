import { useEffect, useState } from "react"
import { Routes, Route, useLocation } from "react-router-dom"
import { CartProvider } from "./context/CartContext.jsx"
import Navbar from "./components/Navbar/Navbar.jsx"
import Footer from "./components/Footer/Footer.jsx"
import ProductModal from "./components/ProductModal/ProductModal.jsx"
import Home from "./pages/Home/Home.jsx"
import Menu from "./pages/Menu/Menu.jsx"
import Cart from "./pages/Cart/Cart.jsx"
import About from "./pages/About/About.jsx"
import NotFound from "./pages/NotFound/NotFound.jsx"

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState(null)
  const location = useLocation()

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal:not(.visible)")
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible")
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 },
    )
    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [location.pathname])

  return (
    <>
      <CartProvider>
        <Navbar />
        <div className="page-transition" key={location.pathname}>
          <Routes>
            <Route path="/" element={<Home onAdd={setSelectedProduct} />} />
            <Route path="/menu" element={<Menu onAdd={setSelectedProduct} />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
        <Footer />
        {selectedProduct && (
          <ProductModal
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
          />
        )}
      </CartProvider>
    </>
  )
}