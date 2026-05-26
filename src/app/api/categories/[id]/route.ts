import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { isAdminAuthenticated } from "@/lib/auth"

interface Params {
  params: Promise<{ id: string }>
}

export async function GET(_req: NextRequest, { params }: Params) {
  const { id } = await params
  const category = await prisma.category.findUnique({
    where: { id },
    include: { _count: { select: { products: true } } },
  })
  if (!category) return NextResponse.json({ error: "No encontrada" }, { status: 404 })
  return NextResponse.json(category)
}

export async function PUT(req: NextRequest, { params }: Params) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 })
  }

  const { id } = await params
  const { name } = await req.json()

  if (!name?.trim()) {
    return NextResponse.json({ error: "El nombre es requerido" }, { status: 400 })
  }

  const category = await prisma.category.update({
    where: { id },
    data: { name: name.trim() },
    include: { _count: { select: { products: true } } },
  })
  return NextResponse.json(category)
}

export async function DELETE(_req: NextRequest, { params }: Params) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 })
  }

  const { id } = await params

  try {
    await prisma.category.delete({ where: { id } })
  } catch (e) {
    const code = e && typeof e === "object" && "code" in e ? e.code : null
    if (code === "P2025") {
      return NextResponse.json({ error: "Categoría no encontrada" }, { status: 404 })
    }
    return NextResponse.json({ error: "No se pudo eliminar la categoría" }, { status: 500 })
  }
  return NextResponse.json({ ok: true })
}
