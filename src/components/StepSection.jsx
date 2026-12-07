import { getIconUrl } from '../utils/catalog'
import { ChevronIcon } from './common/Icons'

export default function StepSection({
  step,
  stepNumber,
  totalSteps,
  isOpen,
  selectedCount,
  onToggle,
  onNext,
  children,
}) {
  const panelId = `step-panel-${step.id}`

  return (
    <section className={isOpen ? 'step open' : 'step'}>
      <p>
        Step {stepNumber} of {totalSteps}
      </p>

      <div className="step-content">
        <h2>
          <button type="button" aria-expanded={isOpen} aria-controls={panelId} onClick={onToggle}>
            <img src={getIconUrl(step.icon)} alt="" />
            {step.title}
            {isOpen && <span>{selectedCount} selected</span>}
            <ChevronIcon direction={isOpen ? 'up' : 'down'} />
          </button>
        </h2>

        {isOpen && (
          <>
            <div id={panelId} className="product-grid">
              {children}
            </div>
            {step.nextLabel && (
              <button type="button" onClick={onNext}>
                {step.nextLabel}
              </button>
            )}
          </>
        )}
      </div>
    </section>
  )
}
