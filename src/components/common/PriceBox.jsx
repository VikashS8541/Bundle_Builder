export default function PriceBox({ comparePrice, price }) {
  return (
    <div className="price-box">
      {comparePrice && <del>{comparePrice}</del>}
      <span>{price}</span>
    </div>
  )
}
