"use client"

import ProductCard from "./ProductCard"
import type { ProductWithImages } from "@/lib/types"

interface Group {
  label: string
  items: ProductWithImages[]
}

interface Props {
  groups: Group[]
  search: string
}

export default function ProductGrid({ groups, search }: Props) {
  const isEmpty = groups.every((g) => g.items.length === 0)

  if (isEmpty) return <EmptyState search={search} />

  return (
    <>
      {groups.map((group) => (
        <section key={group.label || "__all__"} style={{ marginBottom: 32 }}>
          {group.label && (
            <div style={{
              fontFamily: "var(--font-family-sans)", fontSize: 13,
              fontWeight: 300, letterSpacing: "0.12em", textTransform: "uppercase",
              padding: "14px 4px 10px", borderBottom: "1px solid var(--bdr)", marginBottom: 14,
              color: "var(--soft)",
            }}>
              {group.label}
            </div>
          )}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 10 }} className="pgrid">
            {group.items.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </section>
      ))}

      <style>{`
        @media(min-width:560px){.pgrid{gap:14px !important}}
        @media(min-width:768px){.pgrid{grid-template-columns:repeat(3,1fr) !important}}
        @media(min-width:1024px){.pgrid{grid-template-columns:repeat(4,1fr) !important}}
        @media(min-width:1280px){.pgrid{grid-template-columns:repeat(5,1fr) !important}}
      `}</style>
    </>
  )
}

function EmptyState({ search }: { search: string }) {
  return (
    <div style={{ textAlign: "center", padding: "72px 20px" }}>
      <svg style={{ margin: "0 auto 16px", opacity: 0.3 }} width="48" height="48" fill="none" viewBox="0 0 24 24">
        <path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
        <line x1="7" y1="7" x2="7.01" y2="7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
      </svg>
      <h3 style={{ fontFamily: "var(--font-family-serif)", fontSize: 26, fontWeight: 300, color: "var(--mid)", marginBottom: 6 }}>
        Sin productos
      </h3>
      <p style={{ fontSize: 13, color: "var(--soft)" }}>
        {search ? `No encontramos "${search}"` : "Esta categoría está vacía"}
      </p>
    </div>
  )
}
