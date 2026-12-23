import { Link } from "react-router-dom"
import "./NotFound.css"

export default function NotFound() {
  return (
    <>
      <section className="not-found">
        <h1>404</h1>
        <p>الصفحة دي مش موجودة، يمكن الرابط اتكتب غلط.</p>
        <Link className="not-found-btn" to="/">
          ارجع للرئيسية
        </Link>
      </section>
    </>
  )
}