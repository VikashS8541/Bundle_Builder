import { useEffect, useState } from 'react'
import { getIconUrl, getImageUrl, review, shipping } from '../utils/catalog'
import {
  buildReviewLines,
  calculateTotals,
  formatPrice,
  formatTotal,
  groupLinesByCategory,
  toCents,
} from '../utils/pricing'
import PriceBox from './common/PriceBox'
import ReviewLine from './ReviewLine'

const STATUS_MESSAGES = {
  saved: 'Your system was saved on this device.',
  saveFailed: 'Your system could not be saved in this browser.',
  checkout: 'Checkout is a placeholder in this prototype.',
}

export default function ReviewPanel({ quantities, onChangeQuantity, onSave }) {
  const [status, setStatus] = useState('')

  useEffect(() => {
    if (!status) return undefined
    const timer = setTimeout(() => setStatus(''), 3500)
    return () => clearTimeout(timer)
  }, [status])

  const lines = buildReviewLines(quantities)
  const groups = groupLinesByCategory(lines)
  const { total, originalTotal, savings } = calculateTotals(lines)

  const handleSave = () => setStatus(onSave() ? 'saved' : 'saveFailed')

  return (
    <section className="review-panel">
      <p>Review</p>

      <div className="review-content">
        <hgroup>
          <h2>{review.title}</h2>
          <p>{review.description}</p>
        </hgroup>

        <div className="review-columns">
          <div className="review-groups">
            {groups.map((group) => (
              <section key={group.id} className="review-group">
                <h3>{group.label}</h3>
                <ul>
                  {group.lines.map((line) => (
                    <ReviewLine key={line.key} line={line} onChangeQuantity={onChangeQuantity} />
                  ))}
                </ul>
              </section>
            ))}

            <section className="review-group">
              <ul>
                <li>
                  <div className="item-info">
                    <div className="item-thumb delivery-icon">
                      <img src={getIconUrl(shipping.icon)} alt="" />
                    </div>
                    <p>{shipping.name}</p>
                  </div>
                  <PriceBox
                    comparePrice={formatPrice(toCents(shipping.compareAtPrice))}
                    price={formatPrice(toCents(shipping.price))}
                  />
                </li>
              </ul>
            </section>
          </div>

          <div className="order-summary">
            <div className="summary-top">
              <img
                src={getImageUrl(review.badgeImage)}
                alt="100% Wyze satisfaction guarantee"
              />
              <div className="guarantee-text">
                <h3>{review.guaranteeTitle}</h3>
                <p>{review.guaranteeText}</p>
              </div>
              <div className="summary-pricing">
                <p>{review.financing}</p>
                <div className="total-row">
                  {savings > 0 && <del>{formatTotal(originalTotal)}</del>}
                  <strong>{formatTotal(total)}</strong>
                </div>
              </div>
            </div>

            <div className="summary-actions">
              {savings > 0 && (
                <p>Congrats! You’re saving {formatTotal(savings)} on your security bundle!</p>
              )}
              <button type="button" onClick={() => setStatus('checkout')}>
                Checkout
              </button>
            </div>

            <button type="button" onClick={handleSave}>
              Save my system for later
            </button>
            <p role="status">{STATUS_MESSAGES[status]}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
