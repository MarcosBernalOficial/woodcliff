"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { fmtPrice } from "@/lib/format"
import type { ProductWithImages } from "@/lib/types"

interface Props {
  product: ProductWithImages
  index: number
}

export default function ProductCard({ product: p, index }: Props) {
  const [imgErr, setImgErr] = useState(false)

  return (
    <Link
      href={`/producto/${p.id}`}
      style={{
        textDecoration: "none", color: "inherit",
        animation: "fu .38s ease both",
        animationDelay: `${Math.min(index, 5) * 0.04}s`,
      }}
    >
      {/* Image 3:4 */}
      <div style={{
        aspectRatio: "3/4", overflow: "hidden", background: "var(--bg2)",
        borderRadius: 2, marginBottom: 9, position: "relative",
      }}>
        {p.images[0] && !imgErr ? (
          <Image
            src={p.images[0]}
            alt={p.name}
            fill
            sizes="(max-width:640px) 50vw, (max-width:1024px) 33vw, 25vw"
            loading="lazy"
            className="pcard-img"
            style={{ objectFit: "cover", transition: "transform .55s ease" }}
            onError={() => setImgErr(true)}
          />
        ) : (
          <ImgPlaceholder />
        )}
      </div>

      <div style={{ fontSize: 10, letterSpacing: "0.09em", textTransform: "uppercase", color: "var(--soft)", marginBottom: 2 }}>
        {p.categories[0]?.name ?? ""}
      </div>
      <div style={{ fontFamily: "var(--font-family-sans)", fontSize: 14, fontWeight: 300, lineHeight: 1.3, marginBottom: 3, color: "var(--text)" }}>
        {p.name}
      </div>
      <div style={{ fontSize: 13, fontWeight: 400, color: "var(--acc)", letterSpacing: "0.02em" }}>
        {fmtPrice(p.price)}
      </div>

      <style>{`.pcard-img:hover{transform:scale(1.05)}`}</style>
    </Link>
  )
}

function ImgPlaceholder() {
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--soft)" }}>
      <svg width="32" height="32" fill="none" viewBox="0 0 24 24">
        <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="1.5"/>
        <circle cx="8.5" cy="8.5" r="1.5" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M21 15l-5-5L5 21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    </div>
  )
}
