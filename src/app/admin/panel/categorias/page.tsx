import { prisma } from "@/lib/prisma"
import CategoriesManager from "@/components/admin/CategoriesManager"

export default async function AdminCategoriasPage() {
  const categories = await prisma.category.findMany({
    include: { _count: { select: { products: true } } },
    orderBy: { name: "asc" },
  })

  return <CategoriesManager initialCategories={categories} />
}
