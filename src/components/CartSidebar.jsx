import CartItem from './CartItem.jsx'

function CartSidebar({ isOpen, cart, onClose, onUpdateQuantity, onSetQuantity, onRemoveRequest, onCheckout }) {
  const total = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
  const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <>
      {isOpen && <div className="overlay" onClick={onClose} />}
      <div className={`cart-sidebar ${isOpen ? 'open' : ''}`}>
        <div className="cart-header">
          <h2>購物車</h2>
          <button className="close-cart" onClick={onClose}>×</button>
        </div>
        <div id="cartItems">
          {cart.length === 0 ? (
            <p className="empty-cart">購物車是空的</p>
          ) : (
            cart.map(item => (
              <CartItem
                key={item.product.id}
                item={item}
                onUpdateQuantity={onUpdateQuantity}
                onSetQuantity={onSetQuantity}
                onRemoveRequest={onRemoveRequest}
              />
            ))
          )}
        </div>
        <div className="cart-total">
          <div className="cart-summary">
            <span className="cart-summary-label">共 <strong>{totalQuantity}</strong> 件商品</span>
            <div className="total-price">總計: NT$ <span>{total}</span></div>
          </div>
          <button className="checkout-btn" onClick={onCheckout}>結帳</button>
        </div>
      </div>
    </>
  )
}

export default CartSidebar
