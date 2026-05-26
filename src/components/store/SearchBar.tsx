"use client"

interface Props {
  value: string
  onChange: (v: string) => void
}

export default function SearchBar({ value, onChange }: Props) {
  return (
    <div style={{ padding: "0 14px 10px" }} className="srch-pad">
      <div style={{ position: "relative" }}>
        <svg
          style={{ position: "absolute", left: 11, top: "50%", transform: "translateY(-50%)", color: "var(--soft)", pointerEvents: "none" }}
          width="14" height="14" fill="none" viewBox="0 0 24 24"
        >
          <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="1.8"/>
          <path d="M21 21l-4.35-4.35" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
        </svg>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Buscar productos..."
          style={{
            width: "100%", padding: "9px 12px 9px 36px",
            border: "1px solid var(--bds)", borderRadius: 2,
            background: "var(--surf)", color: "var(--text)",
            fontSize: 13, fontWeight: 300, outline: "none",
            fontFamily: "var(--font-family-sans)",
            transition: "border-color var(--tr), box-shadow var(--tr)",
          }}
          onFocus={e => {
            e.currentTarget.style.borderColor = "var(--acc)"
            e.currentTarget.style.boxShadow = "0 0 0 3px rgba(154,123,94,.14)"
          }}
          onBlur={e => {
            e.currentTarget.style.borderColor = "var(--bds)"
            e.currentTarget.style.boxShadow = "none"
          }}
        />
      </div>
    </div>
  )
}
