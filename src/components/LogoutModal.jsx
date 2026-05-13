import { useEffect } from 'react'

export default function LogoutModal({ onCancel, onConfirm }) {
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        onCancel()
      }
    }

    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener('keydown', handleEscape)
    }
  }, [onCancel])

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/40 backdrop-blur-sm px-4"
      onClick={onCancel}
    >
      <div
        className="w-full max-w-[420px] rounded-xl bg-white p-6 shadow-xl"
        onClick={(event) => event.stopPropagation()}
      >
        <h2 className="border-b border-[var(--color-border)] pb-4 text-lg font-semibold text-[var(--color-text)]">
          Leaving already?
        </h2>

        <p className="mt-5 max-w-[320px] text-sm leading-relaxed text-[var(--color-muted)]">
          You can log back in anytime to continue your meetings with Hintro.
        </p>

        <div className="mt-8 flex items-center justify-between gap-4">
          <button
            onClick={onCancel}
            className="rounded-md border border-[var(--color-border)] px-6 py-2 text-sm font-medium hover:bg-[var(--color-surface-soft)] transition"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className="rounded-md bg-[var(--color-primary)] px-7 py-2 text-sm font-medium text-[var(--color-primary-text)] hover:opacity-85 transition"
          >
            Log out
          </button>
        </div>
      </div>
    </div>
  )
}