import { useEffect, useState } from "react"
import { getProducts } from "../services/productService"

export function Entities() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState("all")

  useEffect(() => {
    getProducts().then(setProducts).finally(() => setLoading(false))
  }, [])

  const categories = ["all", ...new Set(products.map(p => p.category))]
  const filtered = filter === "all" ? products : products.filter(p => p.category === filter)

  return (
    <div style={{ background: "#f8f7f4", minHeight: "100vh" }}>
      <main style={{ maxWidth: "1000px", margin: "0 auto", padding: "60px 32px" }}>

        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.5rem", color: "#1a1a2e", marginBottom: "8px" }}>
          Listado de Productos
        </h1>
        <p style={{ color: "#999", marginBottom: "32px" }}>Nombre, categoría, precio y rating de cada entidad.</p>

        {/* Filtros */}
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "32px" }}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              style={{
                padding: "8px 18px",
                borderRadius: "100px",
                border: filter === cat ? "none" : "1px solid #e0e0e0",
                background: filter === cat ? "#1a1a2e" : "white",
                color: filter === cat ? "white" : "#555",
                fontSize: "0.8rem",
                fontWeight: 500,
                cursor: "pointer",
                textTransform: "capitalize",
                transition: "all 0.2s"
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Lista */}
        {loading ? (
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} style={{ height: "80px", borderRadius: "12px", background: "#e5e5e5" }} />
            ))}
          </div>
        ) : (
          <div style={{ background: "white", borderRadius: "20px", border: "1px solid #f0f0f0", overflow: "hidden", boxShadow: "0 4px 20px rgba(0,0,0,0.04)" }}>
            {filtered.map((p, i) => (
              <div
                key={p.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "16px",
                  padding: "16px 24px",
                  borderTop: i !== 0 ? "1px solid #f5f5f5" : "none",
                  transition: "background 0.2s",
                  cursor: "pointer"
                }}
                onMouseEnter={e => e.currentTarget.style.background = "#fafafa"}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}
              >
                <div style={{
                  width: "56px", height: "56px",
                  background: "#fafafa", borderRadius: "12px",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  flexShrink: 0, padding: "8px"
                }}>
                  <img src={p.image} alt={p.title} style={{ maxHeight: "100%", objectFit: "contain" }} />
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: "0.9rem", fontWeight: 500, color: "#1a1a2e", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                    {p.title}
                  </p>
                  <span style={{
                    display: "inline-block", marginTop: "4px",
                    background: "#f0f0ff", color: "#4f46e5",
                    borderRadius: "100px", padding: "2px 10px",
                    fontSize: "0.7rem", fontWeight: 600,
                    textTransform: "capitalize"
                  }}>
                    {p.category}
                  </span>
                </div>

                <div style={{ textAlign: "right", flexShrink: 0 }}>
                  <p style={{ fontWeight: 700, color: "#1a1a2e", fontSize: "1rem" }}>${p.price}</p>
                  <p style={{ fontSize: "0.75rem", color: "#bbb", marginTop: "2px" }}>⭐ {p.rating?.rate}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}