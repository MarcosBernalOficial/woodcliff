"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Sheet from "./Sheet"
import ConfirmDialog from "./ConfirmDialog"
import CategoryForm from "./CategoryForm"
import { useToast } from "./Toast"

interface Category {
  id: string
  name: string
  _count?: { products: number }
}

interface Props {
  initialCategories: Category[]
}

export default function CategoriesManager({ initialCategories }: Props) {
  const { showToast } = useToast()
  const router = useRouter()
  const [categories, setCategories] = useState<Category[]>(initialCategories)
  const [sheetOpen, setSheetOpen] = useState(false)
  const [editingCat, setEditingCat] = useState<Category | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<Category | null>(null)
  const [deleting, setDeleting] = useState(false)

  function openCreate() {
    setEditingCat(null)
    setSheetOpen(true)
  }

  function openEdit(cat: Category) {
    setEditingCat(cat)
    setSheetOpen(true)
  }

  function handleSaved(saved: Category) {
    setCategories((prev) => {
      const exists = prev.find((c) => c.id === saved.id)
      if (exists) return prev.map((c) => c.id === saved.id ? { ...saved, _count: c._count } : c)
      return [...prev, { ...saved, _count: { products: 0 } }].sort((a, b) => a.name.localeCompare(b.name))
    })
    setSheetOpen(false)
    setEditingCat(null)
    showToast(editingCat ? "Categoría actualizada" : "Categoría creada")
  }

  async function handleDelete() {
    if (!deleteTarget) return
    setDeleting(true)
    try {
      const res = await fetch(`/api/categories/${deleteTarget.id}`, { method: "DELETE" })
      if (res.ok) {
        setCategories((prev) => prev.filter((c) => c.id !== deleteTarget.id))
        showToast("Categoría eliminada")
        router.refresh()  // Invalida el cache del Server Component para que al volver no aparezcan datos viejos
      } else {
        const data = await res.json().catch(() => ({})) as { error?: string }
        showToast(data.error || "Error al eliminar", "error")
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
          Categorías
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
      {categories.length === 0 ? (
        <div style={{ textAlign: "center", padding: "56px 20px", border: "1px dashed var(--bds)", borderRadius: 5 }}>
          <p style={{ fontFamily: "var(--font-family-serif)", fontSize: 20, fontWeight: 300, color: "var(--mid)", marginBottom: 8 }}>
            Sin categorías todavía
          </p>
          <button
            onClick={openCreate}
            style={{
              padding: "8px 18px", background: "var(--text)", color: "var(--bg)",
              borderRadius: 3, fontSize: 11.5, letterSpacing: "0.08em", textTransform: "uppercase",fontFamily: "var(--font-family-sans)", fontWeight: 600,
            }}
          >
            + Agregar categoría
          </button>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
          {categories.map((cat) => (
            <div
              key={cat.id}
              style={{
                background: "var(--surf)", border: "1px solid var(--bds)",
                borderRadius: 5, padding: "11px 13px",
                display: "flex", alignItems: "center", gap: 11,
              }}
            >
              {/* Icon box */}
              <div style={{
                width: 44, height: 44, borderRadius: 2, background: "var(--bg2)",
                display: "flex", alignItems: "center", justifyContent: "center",
                flexShrink: 0, color: "var(--acc)",
                fontFamily: "var(--font-family-serif)", fontSize: 20, fontWeight: 700,
                userSelect: "none",
              }}>
                {cat.name.charAt(0).toUpperCase()}
              </div>

              {/* Info */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{
                  fontFamily: "var(--font-family-serif)", fontSize: 16, fontWeight: 700,
                  whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
                  color: "var(--text)",
                }}>
                  {cat.name}
                </div>
                <div style={{ fontSize: 12, color: "var(--soft)", marginTop: 2 }}>
                  {!cat._count || cat._count.products === 0 ? "Sin productos" : cat._count.products === 1 ? "1 producto" : `${cat._count.products} productos`}
                </div>
              </div>

              {/* Actions */}
              <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
                <IconBtn onClick={() => openEdit(cat)} title="Editar">
                  <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
                    <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </IconBtn>
                <IconBtn onClick={() => setDeleteTarget(cat)} title="Eliminar" danger>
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
        onClose={() => { setSheetOpen(false); setEditingCat(null) }}
        title={editingCat ? "Editar categoría" : "Nueva categoría"}
      >
        <CategoryForm
          category={editingCat}
          onSave={handleSaved}
          onClose={() => { setSheetOpen(false); setEditingCat(null) }}
        />
      </Sheet>

      <ConfirmDialog
        open={!!deleteTarget}
        title="Eliminar categoría"
        message={
          deleteTarget && deleteTarget._count && deleteTarget._count.products > 0
            ? `"${deleteTarget.name}" tiene ${deleteTarget._count.products} producto(s). Al eliminarla, esos productos quedarán sin categoría. ¿Continuar?`
            : `¿Eliminar la categoría "${deleteTarget?.name}"?`
        }
        confirmLabel={deleting ? "Eliminando…" : "Eliminar"}
        danger
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </>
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
