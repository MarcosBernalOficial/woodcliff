export const dynamic = "force-dynamic"

import { cookies } from "next/headers"
import { prisma } from "@/lib/prisma"
import { parseProductImages } from "@/lib/types"
import { SESSION_COOKIE, SESSION_VALUE } from "@/lib/session"
import StoreClient from "@/components/store/StoreClient"

const CATEGORIES_INCLUDE = {
  categories: { include: { category: true } },
} as const

export default async function StorePage() {
  const cookieStore = await cookies()
  const isAdmin = cookieStore.get(SESSION_COOKIE)?.value === SESSION_VALUE

  const [rawProducts, categories] = await Promise.all([
    prisma.product.findMany({ include: CATEGORIES_INCLUDE, orderBy: { createdAt: "desc" } }),
    prisma.category.findMany({ orderBy: { name: "asc" } }),
  ])
  const products = rawProducts.map(parseProductImages)
  return <StoreClient products={products} categories={categories} isAdmin={isAdmin} />
}
