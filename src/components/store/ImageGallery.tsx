"use client"

import { useState } from "react"
import Image from "next/image"

interface Props {
  images: string[]
  productName: string
}

export default function ImageGallery({ images, productName }: Props) {
  const [active, setActive] = useState(0)
  const [errs, setErrs] = useState<boolean[]>(images.map(() => false))

  function markErr(i: number) {
    setErrs((prev) => prev.map((v, idx) => (idx === i ? true : v)))
  }

  const showPlaceholder = images.length === 0 || errs[active]

  return (
    <>
      {/* Main image */}
      {showPlaceholder ? (
        <div style={{
          width: "100%", aspectRatio: "3/4", maxHeight: "70vh",
          background: "var(--bg2)", display: "flex", alignItems: "center",
          justifyContent: "center", borderRadius: 2, marginBottom: 12, color: "var(--soft)",
        }}>
          <svg width="40" height="40" fill="none" viewBox="0 0 24 24">
            <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="1.5"/>
            <circle cx="8.5" cy="8.5" r="1.5" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M21 15l-5-5L5 21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </div>
      ) : (
        <div style={{
          position: "relative", width: "100%", aspectRatio: "3/4", maxHeight: "70vh",
          borderRadius: 2, overflow: "hidden", background: "var(--bg2)", marginBottom: 12,
        }}>
          <Image
            src={images[active]}
            alt={productName}
            fill
            sizes="(max-width:768px) 100vw, 700px"
            style={{ objectFit: "cover" }}
            priority
            onError={() => markErr(active)}
          />
        </div>
      )}

      {/* Thumbnails */}
      {images.length > 1 && (
        <div style={{ display: "flex", gap: 8, overflowX: "auto", scrollbarWidth: "none", marginBottom: 20 }}>
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              style={{
                flexShrink: 0, width: 70, height: 93, borderRadius: 2,
                overflow: "hidden", padding: 0, background: "var(--bg2)",
                border: `2px solid ${i === active ? "var(--acc)" : "transparent"}`,
                transition: "border-color var(--tr)",
              }}
            >
              {!errs[i] ? (
                <div style={{ position: "relative", width: "100%", height: "100%" }}>
                  <Image
                    src={img}
                    alt={`${productName} ${i + 1}`}
                    fill
                    sizes="70px"
                    style={{ objectFit: "cover" }}
                    onError={() => markErr(i)}
                  />
                </div>
              ) : (
                <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--soft)" }}>
                  <svg width="16" height="16" fill="none" viewBox="0 0 24 24">
                    <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="1.5"/>
                  </svg>
                </div>
              )}
            </button>
          ))}
          <style>{`.thumbs-scroll::-webkit-scrollbar{display:none}`}</style>
        </div>
      )}
    </>
  )
}
