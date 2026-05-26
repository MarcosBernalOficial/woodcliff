"use client"

import { useState, Suspense } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"

function LoginForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const redirect = searchParams.get("redirect") ?? "/admin/panel"

  const [form, setForm] = useState({ username: "", password: "" })
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError("")
    setLoading(true)
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        router.push(redirect)
      } else {
        const data = await res.json()
        setError(data.error ?? "Usuario o contraseña incorrectos")
      }
    } catch {
      setError("Error de conexión. Intentá de nuevo.")
    } finally {
      setLoading(false)
    }
  }

  const inputStyle: React.CSSProperties = {
    width: "100%", padding: "11px 13px",
    border: "1px solid var(--bds)", borderRadius: 3,
    background: "var(--surf)", color: "var(--text)",
    fontSize: 14, fontWeight: 300, outline: "none",
    transition: "border-color var(--tr)",
    marginBottom: 14, fontFamily: "var(--font-family-sans)",
  }

  return (
    <main style={{ minHeight: "100dvh", display: "flex", alignItems: "center", justifyContent: "center", padding: 24, background: "var(--bg)" }}>
      <div style={{ width: "100%", maxWidth: 340 }}>
        <div style={{ fontFamily: "var(--font-family-brand)", fontSize: 28, letterSpacing: "0.1em", textTransform: "uppercase", textAlign: "center", marginBottom: 6, color: "var(--text)" }}>
          WoodCliff
        </div>
        <div style={{ textAlign: "center", fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--soft)", marginBottom: 36 }}>
          Panel Administrativo
        </div>

        <form onSubmit={handleSubmit}>
          <label style={{ display: "block", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--soft)", marginBottom: 5 }}>
            Usuario
          </label>
          <input
            type="text"
            required
            autoComplete="username"
            placeholder="admin"
            value={form.username}
            onChange={(e) => setForm((f) => ({ ...f, username: e.target.value }))}
            style={inputStyle}
            onFocus={e => (e.currentTarget.style.borderColor = "var(--acc)")}
            onBlur={e => (e.currentTarget.style.borderColor = "var(--bds)")}
          />

          <label style={{ display: "block", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--soft)", marginBottom: 5 }}>
            Contraseña
          </label>
          <input
            type="password"
            required
            autoComplete="current-password"
            placeholder="••••••••"
            value={form.password}
            onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
            style={inputStyle}
            onFocus={e => (e.currentTarget.style.borderColor = "var(--acc)")}
            onBlur={e => (e.currentTarget.style.borderColor = "var(--bds)")}
          />

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%", padding: 13,
              background: "var(--text)", color: "var(--bg)",
              borderRadius: 3, fontSize: 11.5, fontWeight: 400,
              letterSpacing: "0.12em", textTransform: "uppercase",
              transition: "opacity var(--tr)",
              opacity: loading ? 0.5 : 1,
            }}
            onMouseEnter={e => { if (!loading) e.currentTarget.style.opacity = "0.82" }}
            onMouseLeave={e => { if (!loading) e.currentTarget.style.opacity = "1" }}
          >
            {loading ? "Ingresando…" : "Ingresar"}
          </button>

          {error && (
            <p style={{ color: "#C0392B", fontSize: 12, textAlign: "center", marginTop: 10 }}>
              {error}
            </p>
          )}
        </form>

        <div style={{ textAlign: "center", marginTop: 20, fontSize: 12, color: "var(--soft)" }}>
          <Link href="/" style={{ color: "var(--acc)" }}>← Volver a la tienda</Link>
        </div>
      </div>
    </main>
  )
}

export default function AdminLoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  )
}
