"use client"

import Link from "next/link"
import ThemeToggle from "./ThemeToggle"
import SearchBar from "./SearchBar"
import CategoriesBar from "./CategoriesBar"
import type { Category } from "@/lib/types"

interface Props {
  categories: Category[]
  search: string
  onSearch: (v: string) => void
  activeCategory: string
  onSelectCategory: (id: string) => void
  isAdmin: boolean
}

export default function StoreHeader({ categories, search, onSearch, activeCategory, onSelectCategory, isAdmin }: Props) {
  return (
    <header style={{
      position: "sticky", top: 0, zIndex: 50,
      background: "var(--bg)", borderBottom: "1px solid var(--bdr)",
      transition: "background var(--tr)",
    }}>
      {/* Top row */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 14px", height: 54 }} className="hdr-row">
        <ThemeToggle />
        <span style={{
          fontFamily: "var(--font-family-brand)", fontSize: 24,
          letterSpacing: "0.1em", textTransform: "uppercase",
          fontWeight: 800, userSelect: "none", cursor: "default",
        }}>
          WoodCliff
        </span>
        {isAdmin ? (
          <Link
            href="/admin/panel"
            title="Panel Admin"
            style={{
              width: 40, height: 40, display: "flex", alignItems: "center",
              justifyContent: "center", borderRadius: "50%",
              color: "var(--text)", transition: "background var(--tr)",
            }}
            onMouseEnter={e => (e.currentTarget.style.background = "var(--bg2)")}
            onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
          >
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
              <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.8"/>
              <path d="M4 20c0-4 3.58-7 8-7s8 3 8 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
            </svg>
          </Link>
        ) : (
          <div style={{ width: 40 }} />
        )}
      </div>

      <SearchBar value={search} onChange={onSearch} />
      <CategoriesBar categories={categories} active={activeCategory} onSelect={onSelectCategory} />

      <style>{`@media(min-width:768px){.hdr-row,.srch-pad,.cats-pad{padding-left:24px !important;padding-right:24px !important}}`}</style>
    </header>
  )
}
