"use client"

import { useRouter } from "next/navigation"

export default function LogoutButton() {
  const router = useRouter()

  async function handleLogout() {
    await fetch("/api/auth", { method: "DELETE" })
    router.push("/admin/login")
  }

  return (
    <button
      onClick={handleLogout}
      className="w-full px-3 py-2 text-sm text-left rounded transition-colors hover:bg-[var(--bg2)]"
      style={{ color: "var(--soft)" }}
    >
      Cerrar sesión
    </button>
  )
}
