export const dynamic = "force-dynamic"

import { prisma } from "@/lib/prisma"
import { parseProductImages } from "@/lib/types"
import ProductsManager from "@/components/admin/ProductsManager"

const CATEGORIES_INCLUDE = {
  categories: { include: { category: true } },
} as const

export default async function AdminProductsPage() {
  const [rawProducts, categories] = await Promise.all([
    prisma.product.findMany({
      include: CATEGORIES_INCLUDE,
      orderBy: { createdAt: "desc" },
    }),
    prisma.category.findMany({ orderBy: { name: "asc" } }),
  ])

  const products = rawProducts.map(parseProductImages)

  return <ProductsManager initialProducts={products} categories={categories} />
}
