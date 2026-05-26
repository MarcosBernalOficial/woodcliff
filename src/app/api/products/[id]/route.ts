import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { isAdminAuthenticated } from "@/lib/auth"
import { parseProductImages } from "@/lib/types"

interface Params {
  params: Promise<{ id: string }>
}

const CATEGORIES_INCLUDE = {
  categories: { include: { category: true } },
} as const

export async function GET(_req: NextRequest, { params }: Params) {
  const { id } = await params
  const product = await prisma.product.findUnique({
    where: { id },
    include: CATEGORIES_INCLUDE,
  })

  if (!product) return NextResponse.json({ error: "No encontrado" }, { status: 404 })
  return NextResponse.json(parseProductImages(product))
}

export async function PUT(req: NextRequest, { params }: Params) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 })
  }

  const { id } = await params
  const body = await req.json()
  const { name, price, description, categoryIds, images } = body

  const product = await prisma.product.update({
    where: { id },
    data: {
      ...(name != null && { name }),
      ...(price != null && { price: Number(price) }),
      ...(description != null && { description }),
      ...(images != null && {
        images: Array.isArray(images) ? JSON.stringify(images) : images,
      }),
      ...(categoryIds !== undefined && {
        categories: {
          deleteMany: {},
          create: (categoryIds as string[]).map((cid) => ({ categoryId: cid })),
        },
      }),
    },
    include: CATEGORIES_INCLUDE,
  })

  return NextResponse.json(parseProductImages(product))
}

export async function DELETE(_req: NextRequest, { params }: Params) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 })
  }

  const { id } = await params
  await prisma.product.delete({ where: { id } })
  return NextResponse.json({ ok: true })
}
