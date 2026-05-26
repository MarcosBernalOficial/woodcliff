"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"

export default function AdminHeader() {
  const router = useRouter()
  const [loggingOut, setLoggingOut] = useState(false)

  async function handleLogout() {
    setLoggingOut(true)
    await fetch("/api/auth/logout", { method: "POST" })
    router.push("/admin/login")
  }

  return (
    <header style={{
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "0 14px", height: 54,
      background: "var(--surf)", borderBottom: "1px solid var(--bdr)",
      position: "sticky", top: 0, zIndex: 50,
    }}>
      <span style={{
        fontFamily: "var(--font-family-serif)", fontSize: 19,
        fontWeight: 700, letterSpacing: "0.06em", color: "var(--text)",
      }}>
        Panel Admin
      </span>

      <div style={{ display: "flex", gap: 4 }}>
        {/* Ver tienda */}
        <button
          onClick={() => window.open("/", "_blank")}
          title="Ver tienda"
          aria-label="Ver tienda"
          style={{
            width: 40, height: 40, display: "flex", alignItems: "center",
            justifyContent: "center", borderRadius: "50%",
            color: "var(--text)", transition: "background var(--tr)",
          }}
          onMouseEnter={e => (e.currentTarget.style.background = "var(--bg2)")}
          onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
        >
          <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
            <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
            <path d="M9 22V12h6v10" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
          </svg>
        </button>

        {/* Cerrar sesión */}
        <button
          onClick={handleLogout}
          disabled={loggingOut}
          title="Cerrar sesión"
          aria-label="Cerrar sesión"
          style={{
            width: 40, height: 40, display: "flex", alignItems: "center",
            justifyContent: "center", borderRadius: "50%",
            color: "var(--text)", transition: "background var(--tr)",
            opacity: loggingOut ? 0.4 : 1,
          }}
          onMouseEnter={e => (e.currentTarget.style.background = "var(--bg2)")}
          onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
        >
          <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
            <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </header>
  )
}
