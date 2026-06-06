import { useState } from "react"

export function ProductCard({ product }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "white",
        borderRadius: "16px",
        overflow: "hidden",
        border: "1px solid #f0f0f0",
        transition: "all 0.3s ease",
        transform: hovered ? "translateY(-6px)" : "translateY(0)",
        boxShadow: hovered ? "0 20px 40px rgba(0,0,0,0.12)" : "0 2px 8px rgba(0,0,0,0.04)",
        cursor: "pointer",
        display: "flex",
        flexDirection: "column"
      }}
    >
      {/* Image */}
      <div style={{
        background: "#fafafa",
        padding: "32px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        height: "220px"
      }}>
        <img
          src={product.image}
          alt={product.title}
          style={{
            maxHeight: "160px",
            maxWidth: "100%",
            objectFit: "contain",
            transition: "transform 0.3s ease",
            transform: hovered ? "scale(1.08)" : "scale(1)"
          }}
        />
      </div>

      {/* Info */}
      <div style={{ padding: "20px", flex: 1, display: "flex", flexDirection: "column", gap: "10px" }}>
        <span style={{
          display: "inline-block",
          background: "#f0f0ff",
          color: "#4f46e5",
          borderRadius: "100px",
          padding: "3px 12px",
          fontSize: "0.7rem",
          fontWeight: 600,
          textTransform: "uppercase",
          letterSpacing: "0.05em",
          width: "fit-content"
        }}>
          {product.category}
        </span>

        <p style={{
          fontSize: "0.9rem",
          color: "#1a1a2e",
          fontWeight: 500,
          lineHeight: 1.4,
          display: "-webkit-box",
          WebkitLineClamp: 2,
          WebkitBoxOrient: "vertical",
          overflow: "hidden"
        }}>
          {product.title}
        </p>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "auto" }}>
          <span style={{ fontSize: "1.3rem", fontWeight: 700, color: "#1a1a2e" }}>
            ${product.price}
          </span>
          <span style={{ fontSize: "0.75rem", color: "#999" }}>
            ⭐ {product.rating?.rate} ({product.rating?.count})
          </span>
        </div>
      </div>
    </div>
  )
}