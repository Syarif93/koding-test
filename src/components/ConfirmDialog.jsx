import { useEffect, useRef } from 'react'

function ConfirmDialog({ isOpen, title, message, confirmLabel, cancelLabel, onConfirm, onCancel }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    if (isOpen) {
      const handleKey = (e) => { if (e.key === 'Escape') onCancel() }
      document.addEventListener('keydown', handleKey)
      return () => document.removeEventListener('keydown', handleKey)
    }
  }, [isOpen, onCancel])

  if (!isOpen) return null

  return (
    <>
      <div className="dialog-overlay" onClick={onCancel} />
      <div className="dialog" ref={dialogRef} role="dialog" aria-modal="true">
        <h3 className="dialog-title">{title}</h3>
        <p className="dialog-message">{message}</p>
        <div className="dialog-actions">
          <button className="dialog-btn dialog-btn-cancel" onClick={onCancel}>
            {cancelLabel || '取消'}
          </button>
          <button className="dialog-btn dialog-btn-confirm" onClick={onConfirm}>
            {confirmLabel || '確認'}
          </button>
        </div>
      </div>
    </>
  )
}

export default ConfirmDialog
