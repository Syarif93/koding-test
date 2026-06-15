import { useState, useEffect, useCallback } from 'react'
import { setAddToast } from '../lib/toast.js'

let toastId = 0

function Toast({ toast, onRemove }) {
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setExiting(true)
      setTimeout(() => onRemove(toast.id), 300)
    }, 2500)
    return () => clearTimeout(timer)
  }, [toast.id, onRemove])

  return (
    <div className={`toast ${toast.type || 'success'} ${exiting ? 'toast-exit' : ''}`}>
      <span className="toast-icon">
        {toast.type === 'error' ? '✕' : '✓'}
      </span>
      <span className="toast-message">{toast.message}</span>
      <button
        className="toast-close"
        onClick={() => {
          setExiting(true)
          setTimeout(() => onRemove(toast.id), 300)
        }}
      >
        ×
      </button>
    </div>
  )
}

function Notification() {
  const [toasts, setToasts] = useState([])

  useEffect(() => {
    setAddToast((message, type) => {
      const id = ++toastId
      setToasts(prev => [...prev, { id, message, type }])
    })
  }, [])

  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id))
  }, [])

  if (toasts.length === 0) return null

  return (
    <div className="toast-container">
      {toasts.map(t => (
        <Toast key={t.id} toast={t} onRemove={removeToast} />
      ))}
    </div>
  )
}

export default Notification
