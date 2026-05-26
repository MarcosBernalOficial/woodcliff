import { NextRequest, NextResponse } from "next/server"
import { isAdminAuthenticated } from "@/lib/auth"

const BUCKET = "product-images"

export async function POST(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 })
  }

  const supabaseUrl = process.env.SUPABASE_URL
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!supabaseUrl || !serviceRoleKey) {
    return NextResponse.json({ error: "Supabase Storage no configurado" }, { status: 500 })
  }

  const formData = await req.formData()
  const file = formData.get("file") as File | null

  if (!file) {
    return NextResponse.json({ error: "No se recibió archivo" }, { status: 400 })
  }

  const ext = (file.name.split(".").pop() ?? "jpg").toLowerCase()
  const path = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`
  const arrayBuffer = await file.arrayBuffer()

  const uploadRes = await fetch(
    `${supabaseUrl}/storage/v1/object/${BUCKET}/${path}`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${serviceRoleKey}`,
        "Content-Type": file.type || "image/jpeg",
      },
      body: arrayBuffer,
    }
  )

  if (!uploadRes.ok) {
    const err = await uploadRes.text()
    console.error("[upload]", err)
    return NextResponse.json({ error: "Error al subir imagen" }, { status: 500 })
  }

  const url = `${supabaseUrl}/storage/v1/object/public/${BUCKET}/${path}`
  return NextResponse.json({ url })
}
