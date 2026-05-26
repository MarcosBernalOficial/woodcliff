"use client"

import { useState, useEffect } from "react"

interface Category {
  id: string
  name: string
  _count?: { products: number }
}

interface Props {
  category?: Category | null
  onSave: (category: Category) => void
  onClose: () => void
}

export default function CategoryForm({ category, onSave, onClose }: Props) {
  const isEdit = !!category
  const [name, setName] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    setName(category?.name ?? "")
    setError("")
  }, [category])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim()) {
      setError("El nombre es requerido")
      return
    }

    setError("")
    setLoading(true)

    try {
      const res = await fetch(
        isEdit ? `/api/categories/${category!.id}` : "/api/categories",
        {
          method: isEdit ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: name.trim() }),
        }
      )

      if (!res.ok) {
        const data = await res.json()
        setError(data.error ?? "Error al guardar")
        return
      }

      const saved = await res.json()
      onSave(saved)
    } catch {
      setError("Error de conexión")
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label
          style={{
            display: "block",
            fontSize: "11px",
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            color: "var(--mid)",
            marginBottom: "6px",
          }}
        >
          Nombre *
        </label>
        <input
          type="text"
          required
          autoFocus
          value={name}
          onChange={(e) => { setName(e.target.value); setError("") }}
          style={{
            background: "var(--bg2)",
            border: "1px solid var(--bds)",
            color: "var(--text)",
            borderRadius: "2px",
            width: "100%",
            padding: "8px 12px",
            fontSize: "14px",
            outline: "none",
          }}
          placeholder="ej. Bolsos"
        />
      </div>

      {error && (
        <p className="text-xs" style={{ color: "#b91c1c" }}>
          {error}
        </p>
      )}

      <div
        className="flex items-center justify-end gap-3 pt-2"
        style={{ borderTop: "1px solid var(--bds)" }}
      >
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 text-xs uppercase tracking-widest transition-opacity hover:opacity-70"
          style={{ color: "var(--mid)" }}
        >
          Cancelar
        </button>
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-2 text-xs uppercase tracking-widest transition-opacity hover:opacity-80 disabled:opacity-40"
          style={{ background: "var(--acc)", color: "#fff", borderRadius: "2px" }}
        >
          {loading ? "Guardando…" : "Guardar"}
        </button>
      </div>
    </form>
  )
}
