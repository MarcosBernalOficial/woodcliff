export interface Category {
  id: string
  name: string
  createdAt: Date
}

export interface ProductWithImages {
  id: string
  name: string
  price: number
  description: string
  categories: Category[]
  images: string[]
  createdAt: Date
}

export type Product = ProductWithImages

export function parseProductImages(product: {
  id: string
  name: string
  price: number
  description: string
  images: string
  createdAt: Date
  categories: { category: { id: string; name: string; createdAt: Date } }[]
}): ProductWithImages {
  return {
    id: product.id,
    name: product.name,
    price: product.price,
    description: product.description,
    categories: product.categories.map((pc) => pc.category),
    images: JSON.parse(product.images) as string[],
    createdAt: product.createdAt,
  }
}
