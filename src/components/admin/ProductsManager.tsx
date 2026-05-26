"use client"

import { useState } from "react"
import Image from "next/image"
import Sheet from "./Sheet"
import ConfirmDialog from "./ConfirmDialog"
import ProductForm from "./ProductForm"
import { useToast } from "./Toast"
import type { ProductWithImages, Category } from "@/lib/types"

interface Props {
  initialProducts: ProductWithImages[]
  categories: Category[]
}

const fmt = (n: number) => "$" + Number(n).toLocaleString("es-AR")

export default function ProductsManager({ initialProducts, categories }: Props) {
  const { showToast } = useToast()
  const [products, setProducts] = useState<ProductWithImages[]>(initialProducts)
  const [sheetOpen, setSheetOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState<ProductWithImages | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<ProductWithImages | null>(null)
  const [deleting, setDeleting] = useState(false)

  function openCreate() {
    setEditingProduct(null)
    setSheetOpen(true)
  }

  function openEdit(product: ProductWithImages) {
    setEditingProduct(product)
    setSheetOpen(true)
  }

  function handleSaved(saved: ProductWithImages) {
    setProducts((prev) => {
      const exists = prev.find((p) => p.id === saved.id)
      return exists ? prev.map((p) => (p.id === saved.id ? saved : p)) : [saved, ...prev]
    })
    setSheetOpen(false)
    setEditingProduct(null)
    showToast(editingProduct ? "Producto actualizado" : "Producto creado")
  }

  async function handleDelete() {
    if (!deleteTarget) return
    setDeleting(true)
    try {
      const res = await fetch(`/api/products/${deleteTarget.id}`, { method: "DELETE" })
      if (res.ok) {
        setProducts((prev) => prev.filter((p) => p.id !== deleteTarget.id))
        showToast("Producto eliminado")
      } else {
        showToast("Error al eliminar", "error")
      }
    } catch {
      showToast("Error de conexión", "error")
    } finally {
      setDeleting(false)
      setDeleteTarget(null)
    }
  }

  return (
    <>
      {/* Section header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
        <h2 style={{ fontFamily: "var(--font-family-serif)", fontSize: 22, fontWeight: 700, color: "var(--text)" }}>
          Productos
        </h2>
        <button
          onClick={openCreate}
          style={{
            display: "flex", alignItems: "center", gap: 5,
            padding: "8px 14px", background: "var(--text)", color: "var(--bg)",
            borderRadius: 3, fontSize: 11.5, letterSpacing: "0.08em",
            textTransform: "uppercase", transition: "opacity var(--tr)",
          }}
          onMouseEnter={e => (e.currentTarget.style.opacity = "0.8")}
          onMouseLeave={e => (e.currentTarget.style.opacity = "1")}
        >
          <svg width="13" height="13" fill="none" viewBox="0 0 24 24">
            <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          Agregar
        </button>
      </div>

      {/* List */}
      {products.length === 0 ? (
        <EmptyState onAdd={openCreate} />
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
          {products.map((p) => (
            <div
              key={p.id}
              style={{
                background: "var(--surf)", border: "1px solid var(--bds)",
                borderRadius: 5, padding: "11px 13px",
                display: "flex", alignItems: "center", gap: 11,
              }}
            >
              <Thumb src={p.images[0]} alt={p.name} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{
                  fontFamily: "var(--font-family-serif)", fontSize: 16, fontWeight: 700,
                  whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
                  color: "var(--text)",
                }}>
                  {p.name}
                </div>
                <div style={{ fontSize: 12, color: "var(--soft)", marginTop: 2 }}>
                  {fmt(p.price)}{p.categories.length > 0 ? ` · ${p.categories.map((c) => c.name).join(", ")}` : ""}
                </div>
              </div>
              <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
                <IconBtn onClick={() => openEdit(p)} title="Editar">
                  <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
                    <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </IconBtn>
                <IconBtn onClick={() => setDeleteTarget(p)} title="Eliminar" danger>
                  <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
                    <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </IconBtn>
              </div>
            </div>
          ))}
        </div>
      )}

      <Sheet
        open={sheetOpen}
        onClose={() => { setSheetOpen(false); setEditingProduct(null) }}
        title={editingProduct ? "Editar producto" : "Nuevo producto"}
      >
        <ProductForm
          product={editingProduct}
          categories={categories}
          onSave={handleSaved}
          onClose={() => { setSheetOpen(false); setEditingProduct(null) }}
        />
      </Sheet>

      <ConfirmDialog
        open={!!deleteTarget}
        title="Eliminar producto"
        message={`¿Querés eliminar "${deleteTarget?.name}"? Esta acción no se puede deshacer.`}
        confirmLabel={deleting ? "Eliminando…" : "Eliminar"}
        danger
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </>
  )
}

function Thumb({ src, alt }: { src?: string; alt: string }) {
  const [err, setErr] = useState(false)
  if (src && !err) {
    return (
      <div style={{ width: 44, height: 58, flexShrink: 0, borderRadius: 2, overflow: "hidden", position: "relative", background: "var(--bg2)" }}>
        <Image src={src} alt={alt} fill sizes="44px" style={{ objectFit: "cover" }} onError={() => setErr(true)} />
      </div>
    )
  }
  return (
    <div style={{ width: 44, height: 58, flexShrink: 0, borderRadius: 2, background: "var(--bg2)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--soft)" }}>
      <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
        <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="1.5"/>
        <circle cx="8.5" cy="8.5" r="1.5" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M21 15l-5-5L5 21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    </div>
  )
}

function IconBtn({ onClick, title, danger, children }: { onClick: () => void; title: string; danger?: boolean; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      title={title}
      style={{
        width: 32, height: 32, border: "1px solid var(--bds)", borderRadius: 3,
        color: "var(--mid)", display: "flex", alignItems: "center", justifyContent: "center",
        transition: "all var(--tr)", flexShrink: 0,
      }}
      onMouseEnter={e => {
        e.currentTarget.style.background = danger ? "#FEE2E2" : "var(--bg2)"
        e.currentTarget.style.borderColor = danger ? "#FCA5A5" : "var(--bds)"
        e.currentTarget.style.color = danger ? "#DC2626" : "var(--mid)"
      }}
      onMouseLeave={e => {
        e.currentTarget.style.background = "transparent"
        e.currentTarget.style.borderColor = "var(--bds)"
        e.currentTarget.style.color = "var(--mid)"
      }}
    >
      {children}
    </button>
  )
}

function EmptyState({ onAdd }: { onAdd: () => void }) {
  return (
    <div style={{ textAlign: "center", padding: "56px 20px", border: "1px dashed var(--bds)", borderRadius: 5 }}>
      <p style={{ fontFamily: "var(--font-family-serif)", fontSize: 20, fontWeight: 300, color: "var(--mid)", marginBottom: 8 }}>
        Sin productos todavía
      </p>
      <button
        onClick={onAdd}
        style={{
          padding: "8px 18px", background: "var(--text)", color: "var(--bg)",
          borderRadius: 3, fontSize: 11.5, letterSpacing: "0.08em", textTransform: "uppercase", fontFamily: "var(--font-family-sans)", fontWeight: 600
        }}
      >
        + Agregar producto
      </button>
    </div>
  )
}
