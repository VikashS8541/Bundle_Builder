import { useState } from 'react'
import Builder from './components/Builder'
import ReviewPanel from './components/ReviewPanel'
import { initialSelection, steps } from './utils/catalog'
import { loadSystem, saveSystem } from './utils/storage'

export default function App() {
  const [startingPoint] = useState(() => loadSystem() ?? initialSelection)

  const [quantities, setQuantities] = useState(startingPoint.quantities)
  const [activeVariants, setActiveVariants] = useState(startingPoint.activeVariants)
  const [openStepId, setOpenStepId] = useState(startingPoint.openStepId)

  const changeQuantity = (key, delta, maxQuantity = Infinity) => {
    setQuantities((current) => {
      const next = Math.min(Math.max((current[key] ?? 0) + delta, 0), maxQuantity)
      return { ...current, [key]: next }
    })
  }

  const selectVariant = (productId, variantId) => {
    setActiveVariants((current) => ({ ...current, [productId]: variantId }))
  }

  const toggleStep = (stepId) => {
    setOpenStepId((current) => (current === stepId ? null : stepId))
  }

  const goToNextStep = (stepId) => {
    const index = steps.findIndex((step) => step.id === stepId)
    setOpenStepId(steps[index + 1]?.id ?? null)
  }

  const saveForLater = () => saveSystem({ quantities, activeVariants, openStepId })

  return (
    <main>
      <div className="container">
        <h1>Let’s get started!</h1>
        <section className="layout-main">
          <Builder
            quantities={quantities}
            activeVariants={activeVariants}
            openStepId={openStepId}
            onToggleStep={toggleStep}
            onNextStep={goToNextStep}
            onSelectVariant={selectVariant}
            onChangeQuantity={changeQuantity}
          />
          <ReviewPanel quantities={quantities} onChangeQuantity={changeQuantity} onSave={saveForLater} />
        </section>
      </div>
    </main>
  )
}
