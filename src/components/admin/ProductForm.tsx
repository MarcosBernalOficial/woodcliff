"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import type { ProductWithImages, Category } from "@/lib/types"

interface Props {
  product?: ProductWithImages | null
  categories: Category[]
  onSave: (product: ProductWithImages) => void
  onClose: () => void
}

const formatPrice = (price: number) =>
  new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price)

export default function ProductForm({ product, categories, onSave, onClose }: Props) {
  const isEdit = !!product

  const [name, setName] = useState("")
  const [price, setPrice] = useState("")
  const [description, setDescription] = useState("")
  const [categoryIds, setCategoryIds] = useState<string[]>([])
  const [images, setImages] = useState<string[]>([])
  const [uploading, setUploading] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (product) {
      setName(product.name)
      setPrice(String(product.price))
      setDescription(product.description)
      setCategoryIds(product.categories.map((c) => c.id))
      setImages(product.images)
    } else {
      setName("")
      setPrice("")
      setDescription("")
      setCategoryIds([])
      setImages([])
    }
    setError("")
  }, [product])

  function toggleCategory(id: string) {
    setCategoryIds((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    )
  }

  function removeImage(url: string) {
    setImages((prev) => prev.filter((i) => i !== url))
  }

  async function handleFiles(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? [])
    if (!files.length) return
    e.target.value = ""

    setUploading(files.length)
    const uploaded: string[] = []

    for (const file of files) {
      try {
        const fd = new FormData()
        fd.append("file", file)
        const res = await fetch("/api/upload", { method: "POST", body: fd })
        if (res.ok) {
          const { url } = await res.json()
          uploaded.push(url)
        }
      } finally {
        setUploading((u) => u - 1)
      }
    }

    setImages((prev) => [...prev, ...uploaded])
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim() || !price || !description.trim()) {
      setError("Completá los campos requeridos")
      return
    }

    setError("")
    setLoading(true)

    const body = {
      name: name.trim(),
      price: Number(price),
      description: description.trim(),
      categoryIds,
      images,
    }

    try {
      const res = await fetch(
        isEdit ? `/api/products/${product!.id}` : "/api/products",
        {
          method: isEdit ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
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

  const inputStyle = {
    background: "var(--bg2)",
    border: "1px solid var(--bds)",
    color: "var(--text)",
    borderRadius: "2px",
    width: "100%",
    padding: "8px 12px",
    fontSize: "14px",
    outline: "none",
  } as const

  const labelStyle = {
    display: "block",
    fontSize: "11px",
    textTransform: "uppercase" as const,
    letterSpacing: "0.1em",
    color: "var(--mid)",
    marginBottom: "6px",
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Name */}
      <div>
        <label style={labelStyle}>Nombre *</label>
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={inputStyle}
          placeholder="Bolso Tote Cuero Natural"
        />
      </div>

      {/* Price */}
      <div>
        <label style={labelStyle}>Precio ARS *</label>
        <input
          type="number"
          required
          min="0"
          step="0.01"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          style={inputStyle}
          placeholder="89900"
        />
      </div>

      {/* Description */}
      <div>
        <label style={labelStyle}>Descripción *</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
          style={{ ...inputStyle, resize: "vertical" }}
          placeholder="Descripción del producto..."
        />
      </div>

      {/* Categories */}
      <div>
        <label style={labelStyle}>Categorías</label>
        {categories.length === 0 ? (
          <p style={{ fontSize: 12, color: "var(--soft)" }}>
            No hay categorías. Crealas primero en la pestaña Categorías.
          </p>
        ) : (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {categories.map((cat) => {
              const checked = categoryIds.includes(cat.id)
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => toggleCategory(cat.id)}
                  style={{
                    padding: "5px 13px",
                    fontSize: 12,
                    borderRadius: 2,
                    border: `1px solid ${checked ? "var(--acc)" : "var(--bds)"}`,
                    background: checked ? "var(--acc)" : "transparent",
                    color: checked ? "#fff" : "var(--mid)",
                    cursor: "pointer",
                    transition: "all var(--tr)",
                  }}
                >
                  {cat.name}
                </button>
              )
            })}
          </div>
        )}
      </div>

      {/* Images */}
      <div>
        <label style={labelStyle}>Fotos</label>

        {(images.length > 0 || uploading > 0) && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 10 }}>
            {images.map((url) => (
              <div
                key={url}
                style={{
                  width: 72, height: 96, position: "relative",
                  borderRadius: 2, overflow: "hidden", flexShrink: 0,
                  border: "1px solid var(--bds)",
                }}
              >
                <Image
                  src={url}
                  alt=""
                  fill
                  sizes="72px"
                  style={{ objectFit: "cover" }}
                  unoptimized
                />
                <button
                  type="button"
                  onClick={() => removeImage(url)}
                  style={{
                    position: "absolute", top: 3, right: 3,
                    width: 20, height: 20, borderRadius: "50%",
                    background: "rgba(0,0,0,0.6)", color: "#fff",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 14, lineHeight: 1, border: "none", cursor: "pointer",
                  }}
                >
                  ×
                </button>
              </div>
            ))}
            {Array.from({ length: uploading }).map((_, i) => (
              <div
                key={`up-${i}`}
                style={{
                  width: 72, height: 96, borderRadius: 2, flexShrink: 0,
                  background: "var(--bg2)", border: "1px solid var(--bds)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "var(--soft)", fontSize: 11,
                }}
              >
                •••
              </div>
            ))}
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          style={{ display: "none" }}
          onChange={handleFiles}
        />
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={uploading > 0}
          style={{
            display: "flex", alignItems: "center", gap: 7,
            padding: "8px 14px",
            border: "1px dashed var(--bds)",
            borderRadius: 2,
            background: "transparent",
            color: "var(--mid)",
            fontSize: 12,
            cursor: uploading > 0 ? "not-allowed" : "pointer",
            opacity: uploading > 0 ? 0.5 : 1,
          }}
        >
          <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
            <path
              d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          {uploading > 0 ? `Subiendo ${uploading}…` : "Agregar fotos"}
        </button>
        <p style={{ fontSize: 11, color: "var(--soft)", marginTop: 6 }}>
          La primera foto es la principal. Podés agregar varias.
        </p>
      </div>

      {/* Price preview */}
      {price && !isNaN(Number(price)) && Number(price) > 0 && (
        <p style={{ fontSize: 12, color: "var(--soft)" }}>
          Precio a mostrar:{" "}
          <span style={{ color: "var(--acc)" }}>{formatPrice(Number(price))}</span>
        </p>
      )}

      {error && (
        <p style={{ fontSize: 12, color: "#b91c1c" }}>{error}</p>
      )}

      {/* Actions */}
      <div
        style={{
          display: "flex", alignItems: "center", justifyContent: "flex-end",
          gap: 12, paddingTop: 8, borderTop: "1px solid var(--bds)",
        }}
      >
        <button
          type="button"
          onClick={onClose}
          style={{
            padding: "8px 16px", fontSize: 11, textTransform: "uppercase",
            letterSpacing: "0.1em", color: "var(--mid)",
            background: "transparent", border: "none", cursor: "pointer",
          }}
        >
          Cancelar
        </button>
        <button
          type="submit"
          disabled={loading || uploading > 0}
          style={{
            padding: "8px 24px", fontSize: 11, textTransform: "uppercase",
            letterSpacing: "0.1em", background: "var(--acc)", color: "#fff",
            borderRadius: 2, border: "none", cursor: "pointer",
            opacity: loading || uploading > 0 ? 0.5 : 1,
          }}
        >
          {loading ? "Guardando…" : "Guardar"}
        </button>
      </div>
    </form>
  )
}
