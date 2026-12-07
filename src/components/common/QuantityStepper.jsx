import { MinusIcon, PlusIcon } from './Icons'

export default function QuantityStepper({
  quantity,
  productName,
  onDecrease,
  onIncrease,
  disableDecrease,
  disableIncrease,
}) {
  return (
    <div className="quantity-stepper">
      <button
        type="button"
        onClick={onDecrease}
        disabled={disableDecrease}
        aria-label={`Decrease quantity of ${productName}`}
      >
        <MinusIcon />
      </button>
      <span aria-live="polite">{quantity}</span>
      <button
        type="button"
        onClick={onIncrease}
        disabled={disableIncrease}
        aria-label={`Increase quantity of ${productName}`}
      >
        <PlusIcon />
      </button>
    </div>
  )
}
