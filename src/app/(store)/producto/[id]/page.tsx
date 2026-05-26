import { prisma } from "@/lib/prisma"
import { parseProductImages } from "@/lib/types"
import { notFound } from "next/navigation"
import ProductDetail from "@/components/store/ProductDetail"

interface Props {
  params: Promise<{ id: string }>
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params
  const raw = await prisma.product.findUnique({
    where: { id },
    include: { categories: { include: { category: true } } },
  })

  if (!raw) notFound()

  const product = parseProductImages(raw)
  const waNumber = process.env.WA_NUMBER ?? ""

  return <ProductDetail product={product} waNumber={waNumber} />
}
