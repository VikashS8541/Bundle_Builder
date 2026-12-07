import data from '../data/products.json'

const imageUrls = import.meta.glob('../assets/images/*.webp', { eager: true, import: 'default' })
const iconUrls = import.meta.glob('../assets/icons/*.svg', { eager: true, import: 'default' })

export const getImageUrl = (fileName) => imageUrls[`../assets/images/${fileName}`]
export const getIconUrl = (fileName) => iconUrls[`../assets/icons/${fileName}`]

export const { steps, reviewCategories, products, shipping, review, initialSelection } = data

export const quantityKey = (productId, variantId) =>
  variantId ? `${productId}:${variantId}` : productId

export const getStepProducts = (stepId) => products.filter((product) => product.stepId === stepId)

export const hasVariants = (product) => Boolean(product.variants && product.variants.length > 0)

export const allQuantityKeys = products.flatMap((product) =>
  hasVariants(product)
    ? product.variants.map((variant) => quantityKey(product.id, variant.id))
    : [quantityKey(product.id)],
)
