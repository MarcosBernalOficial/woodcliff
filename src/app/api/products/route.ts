import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { isAdminAuthenticated } from "@/lib/auth"
import { parseProductImages } from "@/lib/types"

const CATEGORIES_INCLUDE = {
  categories: { include: { category: true } },
} as const

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const categoryId = searchParams.get("categoryId")

  const products = await prisma.product.findMany({
    where: categoryId
      ? { categories: { some: { categoryId } } }
      : undefined,
    include: CATEGORIES_INCLUDE,
    orderBy: { createdAt: "desc" },
  })

  return NextResponse.json(products.map(parseProductImages))
}

export async function POST(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 })
  }

  const body = await req.json()
  const { name, price, description, categoryIds, images } = body

  if (!name || price == null || !description) {
    return NextResponse.json(
      { error: "Campos requeridos: name, price, description" },
      { status: 400 }
    )
  }

  const product = await prisma.product.create({
    data: {
      name,
      price: Number(price),
      description,
      images: Array.isArray(images) ? JSON.stringify(images) : (images ?? "[]"),
      categories: {
        create: ((categoryIds as string[]) ?? []).map((id) => ({ categoryId: id })),
      },
    },
    include: CATEGORIES_INCLUDE,
  })

  return NextResponse.json(parseProductImages(product), { status: 201 })
}
