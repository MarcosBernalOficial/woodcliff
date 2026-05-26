"use client"

import { useEffect } from "react"

interface ConfirmDialogProps {
  open: boolean
  title: string
  message: string
  confirmLabel?: string
  danger?: boolean
  onConfirm: () => void
  onCancel: () => void
}

export default function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = "Confirmar",
  danger = false,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  useEffect(() => {
    if (!open) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCancel()
      if (e.key === "Enter") onConfirm()
    }
    window.addEventListener("keydown", handler)
    return () => window.removeEventListener("keydown", handler)
  }, [open, onCancel, onConfirm])

  if (!open) return null

  return (
    <div
      onClick={onCancel}
      style={{
        position: "fixed", inset: 0, background: "rgba(0,0,0,.46)",
        zIndex: 300, display: "flex", alignItems: "center", justifyContent: "center",
        padding: 24, backdropFilter: "blur(3px)",
      }}
    >
      <div
        role="alertdialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "var(--surf)", borderRadius: 8,
          padding: "28px 24px", width: "100%", maxWidth: 340,
          textAlign: "center", animation: "su .24s ease",
        }}
      >
        <div style={{ fontFamily: "var(--font-family-serif)", fontSize: 22, fontWeight: 700, marginBottom: 8, color: "var(--text)" }}>
          {title}
        </div>
        <div style={{ fontSize: 13, color: "var(--mid)", lineHeight: 1.6, marginBottom: 22 }}>
          {message}
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button
            onClick={onCancel}
            style={{
              flex: 1, padding: 11, border: "1px solid var(--bds)", borderRadius: 3,
              fontSize: 12, letterSpacing: "0.07em", textTransform: "uppercase",
              color: "var(--text)", transition: "background var(--tr)",
            }}
            onMouseEnter={e => (e.currentTarget.style.background = "var(--bg2)")}
            onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
          >
            Cancelar
          </button>
          <button
            onClick={onConfirm}
            style={{
              flex: 1, padding: 11, borderRadius: 3,
              fontSize: 12, letterSpacing: "0.07em", textTransform: "uppercase",
              background: danger ? "#DC2626" : "var(--acc)", color: "#fff",
              transition: "opacity var(--tr)",
            }}
            onMouseEnter={e => (e.currentTarget.style.opacity = "0.85")}
            onMouseLeave={e => (e.currentTarget.style.opacity = "1")}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}
