function Header({ cartCount, onCartClick }) {
  return (
    <header className="header">
      <h1>精品商店</h1>
      <button className="cart-icon" onClick={onCartClick}>
        🛒 購物車
        <span className="cart-count">{cartCount}</span>
      </button>
    </header>
  )
}

export default Header
