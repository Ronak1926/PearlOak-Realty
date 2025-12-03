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
      <div className="bg-pearl-card border border-pearl-border rounded-xl p-6 w-[90%] max-w-sm shadow-pearl text-pearl-text">
        <h2 className="text-lg font-semibold text-pearl-text mb-2">{title}</h2>
        {description ? (
          <p className="text-sm text-pearl-subtle mb-5">{description}</p>
        ) : null}
        <div className="flex justify-end gap-3">
          <button
            className="px-4 py-2 rounded-lg border border-pearl-border bg-pearl-mutedBtn text-pearl-text hover:bg-pearl-mutedHover"
            onClick={onCancel}
          >
            {cancelText}
          </button>
          <button
            className={
              confirmVariant === 'danger'
                ? 'px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600'
                : 'px-4 py-2 rounded-lg bg-pearl-primary text-pearl-bg hover:bg-pearl-primaryHover'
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
