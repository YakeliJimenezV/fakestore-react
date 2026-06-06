import { useEffect, useState } from "react"
import { getProducts } from "../services/productService"
import { ProductCard } from "../components/ProductCard"

export function Home() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getProducts().then(setProducts).finally(() => setLoading(false))
  }, [])

  return (
    <div style={{ background: "#f8f7f4", minHeight: "100vh" }}>
      {/* Hero */}
      <section style={{
        background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
        padding: "100px 20px",
        textAlign: "center",
        position: "relative",
        overflow: "hidden"
      }}>
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
          backgroundImage: "radial-gradient(circle at 20% 50%, rgba(99,102,241,0.15) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(168,85,247,0.1) 0%, transparent 50%)"
        }} />
        <div style={{ position: "relative", zIndex: 1 }}>
          <span style={{
            display: "inline-block", background: "rgba(255,255,255,0.1)",
            color: "rgba(255,255,255,0.8)", borderRadius: "100px",
            padding: "6px 16px", fontSize: "0.75rem", letterSpacing: "0.15em",
            textTransform: "uppercase", marginBottom: "24px", border: "1px solid rgba(255,255,255,0.15)"
          }}>
            Nueva colección 2026
          </span>
          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(2.5rem, 6vw, 5rem)",
            color: "white", fontWeight: 700,
            lineHeight: 1.1, marginBottom: "20px"
          }}>
            FakeStore Catalog
          </h1>
          <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "1.1rem", maxWidth: "480px", margin: "0 auto" }}>
            Descubre nuestra colección de productos. Electrónica, ropa, joyería y más.
          </p>
        </div>
      </section>

      {/* Grid */}
      <main style={{ maxWidth: "1280px", margin: "0 auto", padding: "60px 32px" }}>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: "32px" }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", color: "#1a1a2e" }}>
            Todos los productos
          </h2>
          <span style={{ color: "#999", fontSize: "0.875rem" }}>{products.length} items</span>
        </div>

        {loading ? (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "24px" }}>
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} style={{ height: "360px", borderRadius: "16px", background: "#e5e5e5", animation: "pulse 1.5s infinite" }} />
            ))}
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "24px" }}>
            {products.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </main>
    </div>
  )
}