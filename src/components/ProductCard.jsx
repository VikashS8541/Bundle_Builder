import { getIconUrl, getImageUrl, hasVariants, quantityKey } from '../utils/catalog'
import { formatPrice, getProductQuantity, toCents } from '../utils/pricing'
import PriceBox from './common/PriceBox'
import QuantityStepper from './common/QuantityStepper'
import VariantSelector from './VariantSelector'

export default function ProductCard({
  product,
  quantities,
  activeVariantId,
  onSelectVariant,
  onChangeQuantity,
}) {
  const { image, price, compareAtPrice, pricePeriod = '' } = product

  const key = quantityKey(product.id, hasVariants(product) ? activeVariantId : null)
  const quantity = quantities[key] ?? 0

  const isSelected = getProductQuantity(product, quantities) > 0

  const maxQuantity = product.maxQuantity ?? Infinity
  const isLocked = Boolean(product.required)

  return (
    <div
      className={isSelected ? 'product-card selected' : 'product-card'}
      style={{ '--card-gap': `${image.gap}px` }}
    >
      <div
        className={image.src ? 'product-image' : 'product-image has-icon'}
        style={{ '--image-height': `${image.height}px` }}
      >
        {image.src ? (
          <img
            src={getImageUrl(image.src)}
            alt={product.name}
            style={{ '--image-fit': image.fit, '--image-zoom': image.zoom ?? 1 }}
          />
        ) : (
          <img src={getIconUrl(product.icon)} alt={product.name} />
        )}
        {product.badge && <span>{product.badge}</span>}
      </div>

      <div className="product-info">
        <div className="product-text">
          <h3>{product.name}</h3>
          {product.description && (
            <p>
              {product.description}{' '}
              <a href="#learn-more" onClick={(event) => event.preventDefault()}>
                Learn More
              </a>
            </p>
          )}
        </div>

        {hasVariants(product) && (
          <VariantSelector
            variants={product.variants}
            activeVariantId={activeVariantId}
            onSelect={onSelectVariant}
          />
        )}

        <div className="product-actions">
          <QuantityStepper
            quantity={quantity}
            productName={product.name}
            onDecrease={() => onChangeQuantity(key, -1, maxQuantity)}
            onIncrease={() => onChangeQuantity(key, 1, maxQuantity)}
            disableDecrease={isLocked || quantity <= 0}
            disableIncrease={isLocked || quantity >= maxQuantity}
          />
          <PriceBox
            comparePrice={compareAtPrice != null && formatPrice(toCents(compareAtPrice), pricePeriod)}
            price={formatPrice(toCents(price), pricePeriod)}
          />
        </div>
      </div>
    </div>
  )
}
