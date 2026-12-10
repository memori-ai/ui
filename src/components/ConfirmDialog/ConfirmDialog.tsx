import React from 'react'
import { useTranslation } from 'react-i18next'
import { Modal } from '../Modal/Modal'
import Button from '../Button'
import type { Theme } from '../../theme/useTheme'

export interface ConfirmDialogProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
  title: string
  message: React.ReactNode
  /**
   * Confirm action label. Falls back to i18n `overlay.confirm`.
   */
  confirmText?: string
  /**
   * Cancel action label. Falls back to i18n `overlay.cancel`.
   */
  cancelText?: string
  /**
   * Visual variant for the confirm button. Defaults to `'primary'`.
   */
  confirmVariant?: 'primary' | 'danger'
  /**
   * Action button that receives focus when the dialog opens.
   * When omitted, `Modal` keeps its default initial focus behavior.
   */
  initialFocus?: 'cancel' | 'confirm'
  loading?: boolean
  /**
   * Container element used as the portal root. Defaults to the nearest
   * `PortalContainerProvider` value, then to `document.body`.
   */
  container?: HTMLElement | null
  /**
   * Theme stamped on the portal popup (as `data-theme`) so design tokens
   * resolve correctly regardless of where the portal mounts. Falls back to
   * the nearest `ThemeProvider` / `MemoriUIProvider` value.
   */
  theme?: Theme
}

const ConfirmDialog = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText,
  cancelText,
  confirmVariant = 'primary',
  initialFocus,
  loading = false,
  container,
  theme,
}: ConfirmDialogProps) => {
  const { t } = useTranslation()
  const cancelButtonRef = React.useRef<HTMLButtonElement>(null)
  const confirmButtonRef = React.useRef<HTMLButtonElement>(null)
  const resolvedConfirmText =
    confirmText ?? t('overlay.confirm', { defaultValue: 'Confirm' })
  const resolvedCancelText =
    cancelText ?? t('overlay.cancel', { defaultValue: 'Cancel' })
  const handleOpenChange = (open: boolean) => {
    if (!open) onClose()
  }

  const modalInitialFocus =
    initialFocus === 'cancel'
      ? cancelButtonRef
      : initialFocus === 'confirm'
        ? confirmButtonRef
        : undefined

  const footer = (
    <>
      <Button
        ref={cancelButtonRef}
        variant="toolbar"
        onClick={onClose}
        disabled={loading}
      >
        {resolvedCancelText}
      </Button>
      <Button
        ref={confirmButtonRef}
        variant={confirmVariant}
        onClick={onConfirm}
        loading={loading}
      >
        {resolvedConfirmText}
      </Button>
    </>
  )

  return (
    <Modal
      open={isOpen}
      onOpenChange={handleOpenChange}
      title={title}
      size="sm"
      footer={footer}
      closable={!loading}
      closeOnEsc={!loading}
      closeOnOverlayClick={!loading}
      initialFocus={modalInitialFocus}
      container={container}
      theme={theme}
    >
      <div>{message}</div>
    </Modal>
  )
}

export default ConfirmDialog
