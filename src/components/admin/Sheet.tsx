"use client"

import { useEffect, useRef, type ReactNode } from "react"

interface SheetProps {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
}

export default function Sheet({ open, onClose, title, children }: SheetProps) {
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (open) {
      const prev = document.body.style.overflow
      document.body.style.overflow = "hidden"
      return () => { document.body.style.overflow = prev }
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose() }
    window.addEventListener("keydown", handler)
    return () => window.removeEventListener("keydown", handler)
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed", inset: 0, background: "rgba(0,0,0,.46)",
        zIndex: 200, display: "flex", alignItems: "flex-end", justifyContent: "center",
        backdropFilter: "blur(3px)",
      }}
      className="sheet-overlay-inner"
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "var(--surf)", width: "100%", maxWidth: 500,
          maxHeight: "92vh", borderRadius: "18px 18px 0 0",
          display: "flex", flexDirection: "column",
          animation: "su .28s ease",
        }}
        className="sheet-inner"
      >
        {/* Handle */}
        <div style={{ width: 34, height: 4, background: "var(--bds)", borderRadius: 2, margin: "10px auto 0", flexShrink: 0 }} className="sheet-handle-bar" />

        {/* Header */}
        <div style={{
          padding: "14px 18px 12px", borderBottom: "1px solid var(--bdr)",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          flexShrink: 0,
        }}>
          <span style={{ fontFamily: "var(--font-family-serif)", fontSize: 20, fontWeight: 700, color: "var(--text)" }}>
            {title}
          </span>
          <button
            onClick={onClose}
            aria-label="Cerrar"
            style={{
              width: 40, height: 40, display: "flex", alignItems: "center",
              justifyContent: "center", borderRadius: "50%", color: "var(--text)",
              transition: "background var(--tr)",
            }}
            onMouseEnter={e => (e.currentTarget.style.background = "var(--bg2)")}
            onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
          >
            <svg width="16" height="16" fill="none" viewBox="0 0 24 24">
              <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        {/* Body */}
        <div style={{ overflowY: "auto", padding: 18, flex: 1 }}>
          {children}
        </div>
      </div>

      <style>{`
        @media(min-width:600px){
          .sheet-overlay-inner{align-items:center}
          .sheet-inner{border-radius:8px !important;max-height:85vh !important}
          .sheet-handle-bar{display:none}
        }
      `}</style>
    </div>
  )
}
