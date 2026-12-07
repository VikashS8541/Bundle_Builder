import { allQuantityKeys, products, steps } from './catalog'

const STORAGE_KEY = 'bundle-builder:saved-system'

export function saveSystem(system) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(system))
    return true
  } catch {
    return false
  }
}

export function loadSystem() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    if (!saved || typeof saved !== 'object') return null

    const quantities = {}
    for (const key of allQuantityKeys) {
      const value = saved.quantities?.[key]
      if (Number.isInteger(value) && value > 0) quantities[key] = value
    }

    const activeVariants = {}
    for (const product of products) {
      const variantId = saved.activeVariants?.[product.id]
      if (product.variants?.some((variant) => variant.id === variantId)) {
        activeVariants[product.id] = variantId
      }
    }

    const openStepId = steps.some((step) => step.id === saved.openStepId) ? saved.openStepId : null

    return { quantities, activeVariants, openStepId }
  } catch {
    return null
  }
}
