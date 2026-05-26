"use client"

import Link from "next/link"
import ThemeToggle from "./ThemeToggle"
import ImageGallery from "./ImageGallery"
import WhatsAppButton from "./WhatsAppButton"
import { fmtPrice } from "@/lib/format"
import type { ProductWithImages } from "@/lib/types"

interface Props {
  product: ProductWithImages
  waNumber: string
}

export default function ProductDetail({ product: p, waNumber }: Props) {
  return (
    <>
      {/* Header */}
      <header style={{
        display: "flex", alignItems: "center", gap: 8,
        padding: "0 14px", height: 54,
        borderBottom: "1px solid var(--bdr)",
        position: "sticky", top: 0, zIndex: 50,
        background: "var(--bg)", transition: "background var(--tr)",
      }}>
        <Link
          href="/"
          style={{
            display: "flex", alignItems: "center", gap: 6,
            fontSize: 13, color: "var(--mid)", letterSpacing: "0.04em",
            padding: "6px 0", textDecoration: "none",
          }}
        >
          <svg width="16" height="16" fill="none" viewBox="0 0 24 24">
            <path d="M19 12H5M5 12l7 7M5 12l7-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Volver
        </Link>
        <div style={{ marginLeft: "auto" }}>
          <ThemeToggle />
        </div>
      </header>

      {/* Body */}
      <div style={{ padding: "0 14px 80px", maxWidth: 700, margin: "0 auto" }}>
        <ImageGallery images={p.images} productName={p.name} />

        {/* Info */}
        {p.categories.length > 0 && (
          <div style={{ fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--soft)", marginBottom: 6 }}>
            {p.categories.map((c) => c.name).join(" · ")}
          </div>
        )}
        <h1 style={{ fontFamily: "var(--font-family-sans)", fontSize: 26, fontWeight: 300, lineHeight: 1.2, marginBottom: 8, color: "var(--text)" }}>
          {p.name}
        </h1>
        <div style={{ fontSize: 22, fontWeight: 400, color: "var(--acc)", letterSpacing: "0.02em", marginBottom: 16 }}>
          {fmtPrice(p.price)}
        </div>

        <div style={{ height: 1, background: "var(--bdr)", margin: "16px 0" }} />

        <div style={{ fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--soft)", marginBottom: 8 }}>
          Descripción
        </div>
        <p style={{ fontSize: 14, color: "var(--mid)", lineHeight: 1.75 }}>
          {p.description}
        </p>

        <WhatsAppButton productName={p.name} price={p.price} waNumber={waNumber} />
      </div>
    </>
  )
}
