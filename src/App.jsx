import { useState, useEffect, useCallback, useRef, useMemo } from 'react'
import Header from './components/Header.jsx'
import ProductsGrid from './components/ProductsGrid.jsx'
import CartSidebar from './components/CartSidebar.jsx'
import ConfirmDialog from './components/ConfirmDialog.jsx'
import Notification from './components/Notification.jsx'
import SearchBar from './components/SearchBar.jsx'
import { showToast } from './lib/toast.js'
import './App.css'

const INITIAL_PRODUCTS = [
  { id: 1, name: '無線藍牙耳機', price: 2999 },
  { id: 2, name: '智慧手錶', price: 8999 },
  { id: 3, name: '便攜式充電器', price: 1299 },
  { id: 4, name: '無線滑鼠', price: 899 },
  { id: 5, name: '機械鍵盤', price: 3999 },
  { id: 6, name: '網路攝影機', price: 2199 },
  { id: 7, name: 'USB隨身碟', price: 599 },
  { id: 8, name: '桌面擴音器', price: 1599 },
]

function App() {
  const [products, setProducts] = useState([])
  const [cart, setCart] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [dialog, setDialog] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const pendingAction = useRef(null)

  useEffect(() => {
    const timer = setTimeout(() => {
      setProducts(INITIAL_PRODUCTS)
      setIsLoading(false)
    }, 1500)
    return () => clearTimeout(timer)
  }, [])

  const addToCart = useCallback((productId) => {
    const product = products.find(p => p.id === productId)
    if (!product) return

    setCart(prev => {
      const existing = prev.find(item => item.product.id === productId)
      if (existing) {
        return prev.map(item =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [...prev, { product, quantity: 1 }]
    })
    showToast(`「${product.name}」已加入購物車`)
  }, [products])

  const updateQuantity = useCallback((productId, change) => {
    setCart(prev => {
      const updated = prev.map(item =>
        item.product.id === productId
          ? { ...item, quantity: Math.max(0, item.quantity + change) }
          : item
      ).filter(item => item.quantity > 0)
      return updated
    })
  }, [])

  const setQuantity = useCallback((productId, quantity) => {
    const q = Math.max(1, quantity)
    setCart(prev => prev.map(item =>
      item.product.id === productId
        ? { ...item, quantity: q }
        : item
    ))
  }, [])

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  const filteredProducts = useMemo(() => {
    if (!searchQuery.trim()) return products
    const q = searchQuery.trim().toLowerCase()
    return products.filter(p => p.name.toLowerCase().includes(q))
  }, [products, searchQuery])

  const showDialog = useCallback((config) => {
    setDialog(config)
    return new Promise(resolve => {
      pendingAction.current = resolve
    })
  }, [])

  const handleDialogConfirm = useCallback(() => {
    if (pendingAction.current) {
      pendingAction.current(true)
      pendingAction.current = null
    }
    setDialog(null)
  }, [])

  const handleDialogCancel = useCallback(() => {
    if (pendingAction.current) {
      pendingAction.current(false)
      pendingAction.current = null
    }
    setDialog(null)
  }, [])

  const handleCheckout = useCallback(async () => {
    if (cart.length === 0) {
      showToast('購物車是空的！', 'error')
      return
    }

    const confirmed = await showDialog({
      title: '確認結帳',
      message: `共 ${cartCount} 件商品，總計 NT$ ${cart.reduce((s, i) => s + i.product.price * i.quantity, 0)}。確定要結帳嗎？`,
      confirmLabel: '確定結帳',
      cancelLabel: '繼續購物',
    })

    if (!confirmed) return

    showToast('結帳成功！感謝您的購買。')
    setCart([])
    setIsCartOpen(false)
  }, [cart, cartCount, showDialog])

  const handleRemoveRequest = useCallback((productId, productName) => {
    showDialog({
      title: '移除商品',
      message: `確定要從購物車移除「${productName}」嗎？`,
      confirmLabel: '移除',
      cancelLabel: '取消',
    }).then(confirmed => {
      if (confirmed) {
        setCart(prev => prev.filter(item => item.product.id !== productId))
        showToast(`已移除「${productName}」`)
      }
    })
  }, [showDialog])

  useEffect(() => {
    function handleClickOutside(e) {
      if (e.target.closest('.cart-icon')) return
      if (e.target.closest('.cart-sidebar')) return
      if (e.target.closest('.overlay')) return
      setIsCartOpen(false)
    }
    document.addEventListener('click', handleClickOutside)
    return () => document.removeEventListener('click', handleClickOutside)
  }, [])

  return (
    <div className="container">
      <Header cartCount={cartCount} onCartClick={() => setIsCartOpen(prev => !prev)} />

      <Notification />

      <SearchBar value={searchQuery} onChange={setSearchQuery} />

      {!isLoading && searchQuery && filteredProducts.length === 0 && (
        <div className="search-empty">找不到符合「{searchQuery}」的商品</div>
      )}

      <ProductsGrid
        products={filteredProducts}
        isLoading={isLoading}
        onAddToCart={addToCart}
      />

      <CartSidebar
        isOpen={isCartOpen}
        cart={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={updateQuantity}
        onSetQuantity={setQuantity}
        onRemoveRequest={handleRemoveRequest}
        onCheckout={handleCheckout}
      />

      <ConfirmDialog
        isOpen={!!dialog}
        title={dialog?.title}
        message={dialog?.message}
        confirmLabel={dialog?.confirmLabel}
        cancelLabel={dialog?.cancelLabel}
        onConfirm={handleDialogConfirm}
        onCancel={handleDialogCancel}
      />
    </div>
  )
}

export default App
