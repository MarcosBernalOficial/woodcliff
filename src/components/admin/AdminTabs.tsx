"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

const TABS = [
  { href: "/admin/panel", label: "Productos" },
  { href: "/admin/panel/categorias", label: "Categorías" },
]

export default function AdminTabs() {
  const pathname = usePathname()

  return (
    <nav style={{
      display: "flex", background: "var(--bg2)", borderRadius: 8,
      padding: 3, margin: "14px 14px 0", gap: 0,
    }}>
      {TABS.map((tab) => {
        const isActive =
          tab.href === "/admin/panel"
            ? pathname === "/admin/panel"
            : pathname.startsWith(tab.href)

        return (
          <Link
            key={tab.href}
            href={tab.href}
            style={{
              flex: 1, padding: 8, borderRadius: 6, textAlign: "center",
              fontSize: 11.5, letterSpacing: "0.08em", textTransform: "uppercase",
              color: isActive ? "var(--text)" : "var(--mid)",
              background: isActive ? "var(--surf)" : "transparent",
              boxShadow: isActive ? "0 1px 4px rgba(30,27,23,.08)" : "none",
              transition: "all var(--tr)",
              fontFamily: "var(--font-family-sans)",
              textDecoration: "none",
            }}
          >
            {tab.label}
          </Link>
        )
      })}
    </nav>
  )
}
