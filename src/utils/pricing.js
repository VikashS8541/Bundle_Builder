import { hasVariants, products, quantityKey, reviewCategories } from './catalog'

export const toCents = (dollars) => Math.round(dollars * 100)

export const formatPrice = (cents, period = '') =>
  cents === 0 ? 'FREE' : `$${(cents / 100).toFixed(2)}${period}`

export const formatTotal = (cents) => `$${(cents / 100).toFixed(2)}`

const getProductKeys = (product) =>
  hasVariants(product)
    ? product.variants.map((variant) => quantityKey(product.id, variant.id))
    : [quantityKey(product.id)]

export const getProductQuantity = (product, quantities) =>
  getProductKeys(product).reduce((sum, key) => sum + (quantities[key] ?? 0), 0)

export const countSelectedProducts = (stepProducts, quantities) =>
  stepProducts.filter((product) => getProductQuantity(product, quantities) > 0).length

export function buildReviewLines(quantities) {
  const lines = []

  for (const product of products) {
    const variants = hasVariants(product) ? product.variants : [null]

    for (const variant of variants) {
      const key = quantityKey(product.id, variant?.id)
      const quantity = quantities[key] ?? 0
      if (quantity <= 0) continue

      const unitPrice = toCents(product.reviewPrice ?? product.price)
      const unitCompareAt = product.reviewCompareAtPrice ?? product.compareAtPrice

      lines.push({
        key,
        product,
        variant,
        quantity,
        price: unitPrice * quantity,
        compareAtPrice: unitCompareAt == null ? null : toCents(unitCompareAt) * quantity,
      })
    }
  }

  return lines.map((line) => {
    const sameProductLines = lines.filter((other) => other.product.id === line.product.id)
    const isDefaultVariant = !line.variant || line.variant === line.product.variants[0]
    const showVariant = sameProductLines.length > 1 || !isDefaultVariant
    return { ...line, variantLabel: showVariant ? line.variant?.label : null }
  })
}

export const groupLinesByCategory = (lines) =>
  reviewCategories
    .map((category) => ({
      ...category,
      lines: lines.filter((line) => line.product.category === category.id),
    }))
    .filter((group) => group.lines.length > 0)

export function calculateTotals(lines) {
  const total = lines.reduce((sum, line) => sum + line.price, 0)
  const originalTotal = lines.reduce((sum, line) => sum + (line.compareAtPrice ?? line.price), 0)
  return { total, originalTotal, savings: originalTotal - total }
}
