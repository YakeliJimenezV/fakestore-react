import { Link, useLocation } from "react-router-dom"

export function Navbar() {
  const { pathname } = useLocation()
  return (
    <nav style={{ fontFamily: "'DM Sans', sans-serif" }} className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.5rem", color: "#1a1a2e", fontWeight: 700 }}>
            FAKESTORE
          </span>
        </Link>
        <div className="flex items-center gap-1">
          {[{ label: "Home", to: "/" }, { label: "Products", to: "/entities" }].map(({ label, to }) => (
            <Link
              key={to}
              to={to}
              style={pathname === to ? {
                background: "#1a1a2e",
                color: "white",
                borderRadius: "8px",
                padding: "8px 20px",
                fontSize: "0.875rem",
                fontWeight: 500
              } : {
                color: "#555",
                padding: "8px 20px",
                fontSize: "0.875rem",
                fontWeight: 500,
                borderRadius: "8px"
              }}
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  )
}