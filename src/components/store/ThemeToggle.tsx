"use client"

import { useEffect, useState } from "react"

export default function ThemeToggle({ className }: { className?: string }) {
  const [dark, setDark] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem("atelier_theme")
    setDark(saved === "dark")
  }, [])

  function toggle() {
    const next = dark ? "light" : "dark"
    setDark(!dark)
    document.documentElement.setAttribute("data-theme", next)
    localStorage.setItem("atelier_theme", next)
  }

  return (
    <button
      onClick={toggle}
      className={className}
      aria-label={dark ? "Activar modo claro" : "Activar modo oscuro"}
      style={{
        width: 40, height: 40,
        display: "flex", alignItems: "center", justifyContent: "center",
        borderRadius: "50%", color: "var(--text)",
        transition: "background var(--tr)",
      }}
      onMouseEnter={e => (e.currentTarget.style.background = "var(--bg2)")}
      onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
    >
      {dark ? (
        /* Sun icon */
        <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="1.8"/>
          <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"
            stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
        </svg>
      ) : (
        /* Moon icon */
        <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
          <path d="M21 12.79A9 9 0 1111.21 3a7 7 0 009.79 9.79z"
            stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )}
    </button>
  )
}
