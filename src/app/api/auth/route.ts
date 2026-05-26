import { NextRequest, NextResponse } from "next/server"
import { verifyAdminCredentials, setAdminSession, clearAdminSession } from "@/lib/auth"

export async function POST(req: NextRequest) {
  const { username, password } = await req.json()

  if (!username || !password) {
    return NextResponse.json({ error: "Usuario y contraseña requeridos" }, { status: 400 })
  }

  try {
    const valid = await verifyAdminCredentials(username, password)
    if (!valid) {
      return NextResponse.json({ error: "Credenciales inválidas" }, { status: 401 })
    }
    await setAdminSession()
    return NextResponse.json({ ok: true })
  } catch (e) {
    console.error("[auth]", e)
    return NextResponse.json({ error: "Error de conexión con la base de datos" }, { status: 500 })
  }
}

export async function DELETE(_req: NextRequest) {
  await clearAdminSession()
  return NextResponse.json({ ok: true })
}
