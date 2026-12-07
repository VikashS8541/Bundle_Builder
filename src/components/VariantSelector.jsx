import { getImageUrl } from '../utils/catalog'

export default function VariantSelector({ variants, activeVariantId, onSelect }) {
  return (
    <div className="color-options" role="group" aria-label="Colour">
      {variants.map((variant) => (
        <button
          key={variant.id}
          type="button"
          aria-pressed={variant.id === activeVariantId}
          onClick={() => onSelect(variant.id)}
        >
          <img src={getImageUrl(variant.swatch)} alt="" />
          <span>{variant.label}</span>
        </button>
      ))}
    </div>
  )
}
