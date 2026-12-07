import { getIconUrl, getImageUrl } from '../utils/catalog'
import { formatPrice } from '../utils/pricing'
import PriceBox from './common/PriceBox'
import QuantityStepper from './common/QuantityStepper'

function ProductName({ name, accent }) {
  if (!accent || !name.endsWith(accent)) return name
  return (
    <>
      {name.slice(0, -accent.length)}
      <span>{accent}</span>
    </>
  )
}

export default function ReviewLine({ line, onChangeQuantity }) {
  const { product, variant, quantity, price, compareAtPrice, variantLabel } = line
  const { pricePeriod = '' } = product
  const maxQuantity = product.maxQuantity ?? Infinity
  const isLocked = Boolean(product.required)
  const showStepper = product.reviewStepper !== false

  const thumbnail = variant?.thumbnail ?? product.image.src
  const name = variantLabel ? `${product.name} – ${variantLabel}` : product.name

  return (
    <li>
      <div className={product.nameAccent ? 'item-info plan-name' : 'item-info'}>
        <div className={thumbnail ? 'item-thumb' : 'item-thumb plan-icon'}>
          {thumbnail ? (
            <img
              src={getImageUrl(thumbnail)}
              alt=""
              style={{ transform: product.image.zoom ? `scale(${product.image.zoom})` : undefined }}
            />
          ) : (
            <img src={getIconUrl(product.icon)} alt="" />
          )}
        </div>
        <p>
          <ProductName name={name} accent={product.nameAccent} />
        </p>
        {showStepper && (
          <QuantityStepper
            quantity={quantity}
            productName={name}
            onDecrease={() => onChangeQuantity(line.key, -1, maxQuantity)}
            onIncrease={() => onChangeQuantity(line.key, 1, maxQuantity)}
            disableDecrease={isLocked}
            disableIncrease={isLocked || quantity >= maxQuantity}
          />
        )}
      </div>
      <PriceBox
        comparePrice={compareAtPrice != null && formatPrice(compareAtPrice, pricePeriod)}
        price={formatPrice(price, pricePeriod)}
      />
    </li>
  )
}
