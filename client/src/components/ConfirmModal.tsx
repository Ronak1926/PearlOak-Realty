import React from 'react'

interface ConfirmModalProps {
  open: boolean
  title: string
  description?: string
  confirmText?: string
  cancelText?: string
  confirmVariant?: 'danger' | 'primary'
  onConfirm: () => void | Promise<void>
  onCancel: () => void
}

const ConfirmModal = ({
    open,
    title,
    description,
    confirmText = 'Confirm',
    cancelText = 'Cancel',
    confirmVariant = 'primary',
    onConfirm,
    onCancel,
}: ConfirmModalProps) => {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className="bg-lux-card border border-white/10 rounded-xl p-6 w-[90%] max-w-sm shadow-lux">
        <h2 className="text-lg font-semibold text-lux-text mb-2">{title}</h2>
        {description ? (
          <p className="text-sm text-lux-subtle mb-5">{description}</p>
        ) : null}
        <div className="flex justify-end gap-3">
          <button
            className="px-4 py-2 rounded-lg border border-white/10 bg-lux-surface text-white hover:opacity-90"
            onClick={onCancel}
          >
            {cancelText}
          </button>
          <button
            className={
              confirmVariant === 'danger'
                ? 'px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600'
                : 'px-4 py-2 rounded-lg bg-lux-gold text-black hover:bg-lux-goldMuted'
            }
            onClick={onConfirm}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ConfirmModal
