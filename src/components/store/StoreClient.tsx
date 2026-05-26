"use client"

import { useState, useMemo } from "react"
import StoreHeader from "./StoreHeader"
import ProductGrid from "./ProductGrid"
import type { ProductWithImages, Category } from "@/lib/types"

interface Props {
  products: ProductWithImages[]
  categories: Category[]
  isAdmin: boolean
}

export default function StoreClient({ products, categories, isAdmin }: Props) {
  const [catFilter, setCatFilter] = useState("all")
  const [search, setSearch] = useState("")

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    return products.filter((p) => {
      const matchCat = catFilter === "all" || p.categories.some((c) => c.id === catFilter)
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      return matchCat && matchSearch
    })
  }, [products, catFilter, search])

  const grouped = useMemo(() => {
    if (catFilter !== "all" || search) {
      return [{ label: "", items: filtered }]
    }

    const map = new Map<string, ProductWithImages[]>()
    for (const p of filtered) {
      const key = p.categories[0]?.id ?? "__none__"
      if (!map.has(key)) map.set(key, [])
      map.get(key)!.push(p)
    }

    const result: { label: string; items: ProductWithImages[] }[] = []
    for (const cat of categories) {
      const items = map.get(cat.id)
      if (items?.length) result.push({ label: cat.name, items })
    }
    const uncategorized = map.get("__none__")
    if (uncategorized?.length) result.push({ label: "Otros", items: uncategorized })
    return result
  }, [filtered, catFilter, search, categories])

  return (
    <>
      <StoreHeader
        categories={categories}
        search={search}
        onSearch={setSearch}
        activeCategory={catFilter}
        onSelectCategory={setCatFilter}
        isAdmin={isAdmin}
      />

      <main style={{ padding: "2px 10px 90px" }} className="store-main">
        <ProductGrid groups={grouped} search={search} />
      </main>

      <footer style={{ borderTop: "1px solid var(--bdr)", padding: "24px 14px", textAlign: "center", fontSize: 12, color: "var(--soft)" }}>
        © {new Date().getFullYear()} WoodCliff. Todos los derechos reservados.
      </footer>

      <style>{`@media(min-width:768px){.store-main{padding-left:24px !important;padding-right:24px !important}}`}</style>
    </>
  )
}
