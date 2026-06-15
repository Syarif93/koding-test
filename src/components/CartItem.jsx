import { useState } from 'react'

function CartItem({ item, onUpdateQuantity, onSetQuantity, onRemoveRequest }) {
  const [inputValue, setInputValue] = useState(String(item.quantity))

  const handleBlur = () => {
    const num = parseInt(inputValue, 10)
    if (isNaN(num) || num < 1) {
      setInputValue(String(item.quantity))
      return
    }
    onSetQuantity(item.product.id, num)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.target.blur()
    }
  }

  return (
    <div className="cart-item">
      <div className="cart-item-image">圖片</div>
      <div className="cart-item-details">
        <div className="cart-item-title">{item.product.name}</div>
        <div className="cart-item-price">NT$ {item.product.price}</div>
        <div className="quantity-controls">
          <button className="quantity-btn" onClick={() => onUpdateQuantity(item.product.id, -1)}>-</button>
          <input
            type="number"
            className="quantity-input"
            value={inputValue}
            onChange={e => setInputValue(e.target.value)}
            onBlur={handleBlur}
            onKeyDown={handleKeyDown}
            min="1"
          />
          <button className="quantity-btn" onClick={() => onUpdateQuantity(item.product.id, 1)}>+</button>
        </div>
      </div>
      <button
        className="cart-item-remove"
        onClick={() => onRemoveRequest(item.product.id, item.product.name)}
        title="移除商品"
      >
        ✕
      </button>
    </div>
  )
}

export default CartItem
