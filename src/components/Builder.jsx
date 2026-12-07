import { getStepProducts, hasVariants, steps } from '../utils/catalog'
import { countSelectedProducts } from '../utils/pricing'
import ProductCard from './ProductCard'
import StepSection from './StepSection'

export default function Builder({
  quantities,
  activeVariants,
  openStepId,
  onToggleStep,
  onNextStep,
  onSelectVariant,
  onChangeQuantity,
}) {
  return (
    <section className="builder">
      {steps.map((step, index) => {
        const stepProducts = getStepProducts(step.id)

        return (
          <StepSection
            key={step.id}
            step={step}
            stepNumber={index + 1}
            totalSteps={steps.length}
            isOpen={openStepId === step.id}
            selectedCount={countSelectedProducts(stepProducts, quantities)}
            onToggle={() => onToggleStep(step.id)}
            onNext={() => onNextStep(step.id)}
          >
            {stepProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                quantities={quantities}
                activeVariantId={
                  hasVariants(product)
                    ? (activeVariants[product.id] ?? product.variants[0].id)
                    : null
                }
                onSelectVariant={(variantId) => onSelectVariant(product.id, variantId)}
                onChangeQuantity={onChangeQuantity}
              />
            ))}
          </StepSection>
        )
      })}
    </section>
  )
}
