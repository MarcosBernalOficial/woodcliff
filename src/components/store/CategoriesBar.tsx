"use client"

import type { Category } from "@/lib/types"

interface Props {
  categories: Category[]
  active: string
  onSelect: (id: string) => void
}

export default function CategoriesBar({ categories, active, onSelect }: Props) {
  return (
    <div style={{ display: "flex", gap: 7, overflowX: "auto", scrollbarWidth: "none", padding: "0 14px 11px" }} className="cats-pad">
      <Pill label="Todos" active={active === "all"} onClick={() => onSelect("all")} />
      {categories.map((c) => (
        <Pill key={c.id} label={c.name} active={active === c.id} onClick={() => onSelect(c.id)} />
      ))}
      <style>{`.cats-pad::-webkit-scrollbar{display:none}`}</style>
    </div>
  )
}

function Pill({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      style={{
        flexShrink: 0, padding: "5px 14px", borderRadius: 2,
        border: `1px solid ${active ? "var(--text)" : "var(--bds)"}`,
        background: active ? "var(--text)" : "transparent",
        color: active ? "var(--bg)" : "var(--mid)",
        fontSize: 11.5, letterSpacing: "0.05em",
        transition: "all var(--tr)", whiteSpace: "nowrap",
        fontFamily: "var(--font-family-sans)",
      }}
    >
      {label}
    </button>
  )
}
