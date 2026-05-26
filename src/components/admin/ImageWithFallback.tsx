"use client"

import { useState } from "react"
import Image from "next/image"

const Placeholder = () => (
  <svg
    width="100%"
    height="100%"
    viewBox="0 0 80 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect width="80" height="80" fill="var(--bg2)" />
    <path
      d="M28 52l10-14 8 10 5-6 11 10H28z"
      fill="var(--bds)"
    />
    <circle cx="50" cy="32" r="5" fill="var(--bds)" />
  </svg>
)

interface Props {
  src: string
  alt: string
  fill?: boolean
  sizes?: string
  className?: string
}

export default function ImageWithFallback({ src, alt, fill, sizes, className }: Props) {
  const [error, setError] = useState(false)

  if (!src || error) {
    return (
      <span className="block w-full h-full">
        <Placeholder />
      </span>
    )
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill={fill}
      sizes={sizes}
      className={className}
      onError={() => setError(true)}
    />
  )
}
